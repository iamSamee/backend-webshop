const AsyncHandler = require('express-async-handler');
const Invoices = require('../model/Invoices');
const { uploadFileToS3 } = require('../utils/S3');
const fs = require('fs');
const { deleteFile } = require('../middlewares/uploadHnadler');
const {getAdminHTMLTemplate, getCustomerHTMLTemplate} = require('../utils/emailTemplate');
const transporter = require('../config/mail');
const { calculateTax } = require('../utils/taxCalculator');
const Product = require('../model/Products');
const Cart = require('../model/Cart');
const Tool = require('../model/Tools');
const { formatPrice } = require('../utils/formatPrice');

exports.createInvoice = AsyncHandler(async (req, res) => {
    let selfieFileName = '';
    let prescription = '';
    let prescriptionFileName = '';
    let productTitle = '';
    
    
    const { files, body } = req;
    const { name, email } = body;
 
    // Handle thumbnail image upload
    if (files['prescription'] && files['prescription'][0]) {
      const file = files['prescription'][0];
      const fileContent = fs.readFileSync(file.path);
      prescriptionFileName = file.filename;
      prescription = await uploadFileToS3(fileContent, file.filename, file.mimetype);
      deleteFile(file.filename);
    }

    // ✅ Create invoice with cart data
    const invoice = await Invoices.create({ 
      name: body.name,
      surname: body.surname,
      labName: body.labName,
      street: body.street,
      streetNumber: body.streetNumber,
      phoneNumber: body.phoneNumber,
      zipCode: body.zipCode,
      town: body.town,
      country: body.country,
      email: body.email,
      product: body.product,
      cart: body.cart,
      prescription,
      orderDetails: body.orderDetails, // ✅ Full cart as JSON string
      prefferedDistributor: body.prefferedDistributor, // ✅ ADD THIS

    });
    const subject = `${email} has an Invoice`;
    const orderDetails = JSON.parse(invoice?.orderDetails);
    let productSummary = '';
    
    let totalPrice = orderDetails?.totalPrice || 0;
    
    if (orderDetails?.product) {
      const product = await Product.findOne({ _id: orderDetails?.product });
      productTitle = product?.name || 'Product';

      // Build table rows for email
      
      // Frame size
      if (orderDetails?.frameSize && product?.frameSize) {
        const frameSize = product.frameSize.find(f => f._id.toString() === orderDetails.frameSize);
        if (frameSize) {
          const displayTitle = frameSize.title.replace('frameSizes.', '').replace(/_/g, ' ');
          productSummary += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
              <td style="padding: 12px 0;"><strong>Rahmengröße:</strong></td>
              <td style="padding: 12px 0; text-align: right;">${displayTitle}</td>
              <td style="padding: 12px 0; text-align: right;">0,00€</td>
            </tr>`;
        }
      }

      // Magnification
      if (orderDetails?.magnification && product?.magnifications) {
        const magnification = product.magnifications.find(m => m._id.toString() === orderDetails.magnification);
        if (magnification) {
          productSummary += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
              <td style="padding: 12px 0;"><strong>Vergrößerung:</strong></td>
              <td style="padding: 12px 0; text-align: right;">${magnification.title}</td>
              <td style="padding: 12px 0; text-align: right;">${formatPrice(magnification.price)}</td>
            </tr>`;
        }
      }

      // Color
      if (orderDetails?.color && product?.colors) {
        const color = product.colors.find(c => c._id.toString() === orderDetails.color);
        if (color) {
          const displayTitle = color.title.replace('colors.', '').replace(/_/g, ' ');
          productSummary += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
              <td style="padding: 12px 0;"><strong>Farbe:</strong></td>
              <td style="padding: 12px 0; text-align: right;">${displayTitle}</td>
              <td style="padding: 12px 0; text-align: right;">${formatPrice(color.price)}</td>
            </tr>`;
        }
      }

      // Light systems
      if (orderDetails?.lightSystem?.length && product?.lightSystem) {
        orderDetails.lightSystem.forEach((lightId) => {
          const light = product.lightSystem.find(l => l._id.toString() === lightId);
          if (light) {
            const displayTitle = light.title.replace('lightSystems.', '').replace(/_/g, ' ');
              productSummary += `
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0;"><strong>Lichtsystem:</strong></td>
                <td style="padding: 12px 0; text-align: right;">${displayTitle}</td>
                <td style="padding: 12px 0; text-align: right;">${formatPrice(light.price)}</td>
              </tr>`;
          }
        });
      }

      // Accessories
      if (orderDetails?.lightSystemAccessories?.length) {
        const accessories = await Tool.find({ _id: { $in: orderDetails.lightSystemAccessories } });
        if (accessories.length) {
          productSummary += `
            <tr>
              <td colspan="3" style="padding: 20px 0 10px 0;"><strong>Zubehör:</strong></td>
            </tr>`;
          accessories.forEach((accessory) => {
            const displayTitle = accessory.name.replace('accessories.', '').replace(/_/g, ' ');
            productSummary += `
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; padding-left: 20px;">• ${displayTitle}</td>
                <td style="padding: 12px 0; text-align: right;"></td>
                <td style="padding: 12px 0; text-align: right;">${formatPrice(accessory.price)}</td>
              </tr>`;
          });
        }
      }

      // Engravement
      if (orderDetails?.engravementPrice) {
        productSummary += `
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px 0;"><strong>Gravur:</strong></td>
            <td style="padding: 12px 0; text-align: right;">${orderDetails?.engravementText || 'Ja'}</td>
            <td style="padding: 12px 0; text-align: right;">${formatPrice(orderDetails.engravementPrice)}</td>
          </tr>`;
      }

      // Working distance
      if (orderDetails?.workingDistance) {
        productSummary += `
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px 0;"><strong>Arbeitsabstand:</strong></td>
            <td style="padding: 12px 0; text-align: right;" colspan="2">${orderDetails.workingDistance} cm</td>
          </tr>`;
      }

      // Pupilar distance
      if (orderDetails?.pupilarDistance) {
        if (orderDetails.pupilarDistance.left && orderDetails.pupilarDistance.right) {
          productSummary += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
              <td style="padding: 12px 0;"><strong>Pupillendistanz:</strong></td>
              <td style="padding: 12px 0; text-align: right;" colspan="2">Links ${orderDetails.pupilarDistance.left} mm / Rechts ${orderDetails.pupilarDistance.right} mm</td>
            </tr>`;
        }
        if (orderDetails.pupilarDistance.pdTotal) {
          productSummary += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
              <td style="padding: 12px 0;"><strong>PD Total:</strong></td>
              <td style="padding: 12px 0; text-align: right;" colspan="2">${orderDetails.pupilarDistance.pdTotal} mm</td>
            </tr>`;
        }
      }

      // Correction glasses
      if (orderDetails?.correctionGlassesPrice || product?.correctionGlassesPrice) {
        const corrPrice = orderDetails?.correctionGlassesPrice || product?.correctionGlassesPrice;
        productSummary += `
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px 0;"><strong>Korrektionsadapter:</strong></td>
            <td style="padding: 12px 0; text-align: right;">Ja</td>
            <td style="padding: 12px 0; text-align: right;">${formatPrice(corrPrice)}</td>
          </tr>`;
      }
    }

    // Handle tool orders (if exists)
    if(orderDetails?.tool?.length) {
      const cart = await Cart.findById(orderDetails?._id).populate('tool.id');
      if (cart?.tool?.length) {
        cart.tool.forEach((el) => {
          productSummary += `
            <p>${el?.id?.name}: ${formatPrice(el?.id?.price)} × ${el?.quantity} = ${formatPrice(el?.id?.price * el?.quantity)}</p>
            <p>ToolId: ${el?.id?.toolId}</p>
          `;
          totalPrice += el?.id?.price * el?.quantity;
        });
      }
    }


  const messages = `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; color: #333;">
      <div style="background: linear-gradient(135deg, #f8841c 0%, #ff6b00 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px;">Bestellbestätigung</h1>
        <p style="color: white; margin: 10px 0 0 0;">Vielen Dank für Ihre Bestellung!</p>
      </div>
      
      <div style="background: #f9f9f9; padding: 30px; border-left: 4px solid #f8841c;">
        <h2 style="color: #f8841c; margin-top: 0; border-bottom: 2px solid #f8841c; padding-bottom: 10px;">
          Kundeninformationen
        </h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; width: 40%;"><strong>Name:</strong></td>
            <td style="padding: 8px 0;">${invoice?.name} ${invoice?.surname}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Praxis/Labor:</strong></td>
            <td style="padding: 8px 0;">${invoice?.labName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Adresse:</strong></td>
            <td style="padding: 8px 0;">${invoice?.street} ${invoice?.streetNumber || ''}<br>${invoice?.zipCode} ${invoice?.town}<br>${invoice?.country}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>E-Mail:</strong></td>
            <td style="padding: 8px 0;">${invoice?.email}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Telefon:</strong></td>
            <td style="padding: 8px 0;">${invoice?.phoneNumber}</td>
          </tr>
          ${invoice?.prefferedDistributor ? `
          <tr>
            <td style="padding: 8px 0;"><strong>Bevorzugter Distributor:</strong></td>
            <td style="padding: 8px 0;">${invoice?.prefferedDistributor}</td>
          </tr>
        ` : ''}
        </table>
      </div>

      <div style="background: white; padding: 30px; margin-top: 20px; border: 1px solid #e0e0e0;">
        <h2 style="color: #f8841c; margin-top: 0; border-bottom: 2px solid #f8841c; padding-bottom: 10px;">
          Bestelldetails
        </h2>

        ${productTitle ? `<p style="font-size: 18px; color: black; margin: 20px 0;"><strong>Produkt:</strong> ${productTitle}</p>` : ''}

        ${orderDetails?.quantity ? `
          <div style="background: #fff4e6; color: padding: 15px; border-radius: 5px; margin: 15px 0;">
            <strong>Menge:</strong> ${orderDetails.quantity}
          </div>
        ` : ''}

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          ${productSummary}
          
          ${orderDetails?.isFileUploaded ? `
            <tr style="border-bottom: 1px solid #e0e0e0; color: #28a745;">
              <td style="padding: 12px 0;"><strong>Rabatt:</strong></td>
              <td style="padding: 12px 0; text-align: right;">Rezept hochgeladen</td>
              <td style="padding: 12px 0; text-align: right;">-50,00€</td>
            </tr>
          ` : ''}
          
          <tr style="background: #f8841c; color: white; font-size: 18px;">
            <td style="padding: 20px 10px;"><strong>Gesamtpreis:</strong></td>
            <td style="padding: 20px 10px; text-align: right;"></td>
            <td style="padding: 20px 10px; text-align: right;"><strong>${formatPrice(totalPrice)}</strong></td>
          </tr>
        </table>

        
      </div>

      <div style="background: #f8841c; color: white; padding: 20px; text-align: center; margin-top: 30px;">
        <p style="margin: 0; font-size: 16px;">
          Wir werden Ihre Bestellung prüfen und Sie benachrichtigen.
        </p>
      </div>

      <div style="text-align: center; padding: 20px; color: #888; font-size: 12px;">
        <p>OrangeDental - Premium Innovations</p>
        <p>Bei Fragen kontaktieren Sie uns unter: info@orangedental.de</p>
      </div>
    </div>
  `;

  const confirmationMsg = `
    <strong style="color: #fff !important;">We will confirm your order and will let you know</strong>
    </p>`;
  
    let attachments = [];

    if(invoice.prescription) {
      attachments.push({
        path: invoice?.prescription,
        filename: prescriptionFileName
      })
    }
    const adminMailOptions = {
      from: "no-reply@vamonos-designs.com",
      to: ["patrick@vamonos.digital", email],
      subject,
      html: getAdminHTMLTemplate(messages),
      attachments: attachments,
    }
    const customerOptions = {
      from: "no-reply@vamonos-designs.com",
      to: [email],
      subject,
      // html: getCustomerHTMLTemplate(confirmationMsg),
      html: getAdminHTMLTemplate(messages),
      // attachments: [
      //   {
      //     path: invoice?.selfie,
      //     filename: selfieFileName
      //   }
      // ]
    }
  const adminMailInfo = await transporter.sendMail(adminMailOptions);
  // const customerMailInfo = await transporter.sendMail(customerOptions);
  // console.log('customerMailInfo', customerMailInfo);
  res.status(200).json({
    status: 'success',
    message: 'Invoice created successfully',
    data: invoice,
  });
});

exports.uploadInvoice = AsyncHandler(async (req, res) => {
  const { files } = req;
  const galleryUrls = [];
  //console.log('req', req.file);

    if (files['galleryImages']) {
      await Promise.all(files['galleryImages'].map(async (file) => {
          const fileContent = fs.readFileSync(file.path);
          const fileUrl = await uploadFileToS3(fileContent, file.filename, file.mimetype);
          galleryUrls.push(fileUrl);
          deleteFile(file.filename);
      }));
  }

  // const invoice = await Invoices.create({ ...req.body, selfie });
res.status(200).json({
  status: 'success',
  message: 'Invoice created successfully',
  data: galleryUrls,
});
});

exports.updateInvoice = AsyncHandler(async (req, res) => {
    const { body } = req;
    const { invoiceId } = body;
    const updatedInvoice = await Invoices.findOneAndUpdate({ _id: invoiceId },{ ...body }, {new: true});
    if(!updatedInvoice) {
        res.status(400).json({
            status: 'error',
            message: 'Invoice could not updated',
            data: updatedInvoice,
          });
    } else
    res.status(200).json({
      status: 'success',
      message: 'Invoice updated successfully',
      data: updatedInvoice,
    });
});

exports.getInvoiceById = AsyncHandler(async (req, res) => {
  const { productId } = req.params;
  // check if exist
  const product = await Invoices.findById(productId);
  if (!product) {
    throw new Error('This invoice does not exist');
  }


  res.status(201).json({
    status: 'success',
    message: 'Product fetched successfully',
    data: product,
  });
});

exports.getAllInvoices = AsyncHandler(async (req, res) => {
    const { productId } = req.params;
    // check if exist
    const product = await Invoices.findById(productId);
    if (!product) {
      throw new Error('This product does not exist');
    }

    res.status(201).json({
      status: 'success',
      message: 'Product fetched successfully',
      data: product,
    });
  });