import config from "@/config";
import transporter from "@/libs/nodemailer";

export const sendEmail = async (to: string, subject: string, html: string) => {
  const mailOptions = {
    from: config.smtp.auth.user,
    to,
    subject,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
