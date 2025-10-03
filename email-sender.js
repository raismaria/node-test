const nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "huh@gmail.com",
    pass: "meowmeow",
  },
});

let mailOptions = {
  from: "marou213@gmail.com",
  to: "marou212@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log("Error:", error);
  }
  console.log("Email sent:", info.response);
});
