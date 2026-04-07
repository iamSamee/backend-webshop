const getAdminHTMLTemplate = (message) => `
<!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Invoice</title>
      <style>
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        background-color: #000; /* Black background */
        color: #fff; /* White text */
      }
      .email-container {
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
        background-color: #121212; /* Slightly lighter black for contrast */
        border: 1px solid #F8841C; /* Primary color border */
        border-radius: 10px;
        overflow: hidden;
      }
      .header {
        background-color: #121212; /* Primary color */
        text-align: center;
        padding: 20px;
      }
      .header img {
        max-width: 150px;
      }
      .content {
        padding: 20px;
      }
      .content h1 {
        color: #F8841C !important; /* Primary color */
        font-size: 24px;
      }
      .font-strong {
        color: #F8841C !important; /* Primary color */
        font-size: 16px;
      }
      .content p, .content .details p {
        line-height: 1.6;
        margin-bottom: 10px;
        color: #fff !important; /* White text for all <p> */
      }
      .content .details {
        background-color: #1A1A1A;
        padding: 10px;
        border-radius: 5px;
      }
      .footer {
        background-color: #000;
        text-align: center;
        padding: 10px;
        font-size: 14px;
        color: #F8841C !important; /* Footer text in primary color */
      }
      .footer a {
        color: #F8841C !important; /* Link color */
        text-decoration: none;
      }
      </style>
    </head>
<body>
<div class="email-container">
  <!-- Header Section -->
  <div class="header">
    <img src="https://orange-dental.s3.us-east-1.amazonaws.com/2024/1731689943007-322182423.png" alt="Company Logo">
  </div>
  <!-- Content Section -->
  <div class="content">
    <h1>Invoice Details</h1>
     <p style="display: flex; flex-direction:column; align-items: center; gap: 10px; color: #fff !important;">
        ${message}
        </div>
        <!-- Footer Section -->
        <div class="footer">
          <p>Thank you for choosing us!</p>
          <p><a href="https://orange-dental.vercel.app/">Visit our website</a></p>
        </div>
      </div>
    </body>
    </html>
`;

const getCustomerHTMLTemplate = (message) => `
<!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Invoice</title>
      <style>
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        background-color: #000; /* Black background */
        color: #fff; /* White text */
      }
      .email-container {
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
        background-color: #121212; /* Slightly lighter black for contrast */
        border: 1px solid #F8841C; /* Primary color border */
        border-radius: 10px;
        overflow: hidden;
      }
      .header {
        background-color: #121212; /* Primary color */
        text-align: center;
        padding: 20px;
      }
      .header img {
        max-width: 150px;
      }
      .content {
        padding: 20px;
      }
      .content h1 {
        color: #F8841C !important; /* Primary color */
        font-size: 24px;
      }
      .content p, .content .details p {
        line-height: 1.6;
        margin-bottom: 10px;
        color: #fff !important; /* White text for all <p> */
      }
      .content .details {
        background-color: #1A1A1A;
        padding: 10px;
        border-radius: 5px;
      }
      .footer {
        background-color: #000;
        text-align: center;
        padding: 10px;
        font-size: 14px;
        color: #F8841C !important; /* Footer text in primary color */
      }
      .footer a {
        color: #F8841C !important; /* Link color */
        text-decoration: none;
      }
      </style>
    </head>
<body>
<div class="email-container">
  <!-- Header Section -->
  <div class="header">
    <img src="https://orange-dental.s3.us-east-1.amazonaws.com/2024/1731689943007-322182423.png" alt="Company Logo">
  </div>
  <!-- Content Section -->
  <div class="content">
    <h1>Thank you for trusting us with your purchase!</h1>
     <p style="display: flex; flex-direction:column; align-items: center; gap: 10px; color: #fff !important;">
     ${message}
     </div>   
     <!-- Footer Section -->
        <div class="footer">
          <p>Thank you for choosing us!</p>
          <p><a href="https://orange-dental.vercel.app/">Visit our website</a></p>
        </div>
      </div>
    </body>
    </html>
`;

module.exports = {getAdminHTMLTemplate, getCustomerHTMLTemplate};