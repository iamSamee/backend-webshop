const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.hostinger.com',
    port: 465,
    secure: true,
    auth: {
        user: "no-reply@vamonos-designs.com",
        pass: "S86kYZLcxtynWzT#"
    },
})
module.exports = transporter;