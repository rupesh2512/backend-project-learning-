import mailgen from "mailgen";
import nodemailer from "nodemailer"
import Mailgen from "mailgen";
const sendEmail = async (options) =>{
  const mailGenerator = new mailgen({
    theme: 'default',
    product: {
      name: 'TaskMannager',
      link: 'http://taskmanagerlink.com',
    },
  });

  const emailHTML = mailGenerator.generate(options.mailgencontent);
  const emailTextual = mailGenerator.generatePlaintext(options.mailgencontent);

  // const transporter = nodemailer.createTransport({
  //   host: process.env.MAILTRAP_SMTP_HOST,
  //   port: process.env.MAILTRAP_SMTP_PORT,
  //   auth: {
  //     user: process.env.MAILTRAP_SMTP_USER,
  //     pass: process.env.MAILTRAP_SMTP_PASS,
  //   },
  // });
  // Looking to send emails in production? Check out our Email API/SMTP product!
  const transporter = nodemailer.createTransport({
    host: 'sandbox.smtp.mailtrap.io',
    port: 2525,
    auth: {
      user: '51e282946e312c',
      pass: '5a91cecdf8206e',
    },
  });

  const mail = {
    from: 'mail.taskmailer@example.com',
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHTML,
  };

  try {
    await transporter.sendMail(mail);
  } catch (err) {
    console.error(
      'email server failed siliently. check once if you have provided credential properly in .env file',
    );
    console.error('error ::', err);
  }
}
const emailVerificationMailgenContent = (username, verificationUrl) =>{
    return {
        body: {
            name: username,
            intro: "Welcome to our platform! We're very excited to have you on board.",
            action: {
                instructions: "To get started with our platform, please click here:",
                button: {
                    color: "#22BC66",
                    text: "Confirm your email",
                    link: verificationUrl,
                },
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help."
        },
    };
}
const forgotPasswordMailgenContent = (username, ResetPasswordUrl) => {
  return {
    body: {
      name: username,
      intro: 'we got a reset password request from your side ',
      action: {
        instructions: 'To reset password please click on given link:',
        button: {
          color: '#22BC66',
          text: 'Confirm your email',
          link: ResetPasswordUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
  emailVerificationMailgenContent,
  forgotPasswordMailgenContent,
  sendEmail,
};