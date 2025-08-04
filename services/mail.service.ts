import config from "@/config";
import edge from "@/libs/edge";
import transporter from "@/libs/nodemailer";

export const MailService = {
  async sendEmail(to: string, subject: string, html: string) {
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
  },

  async sendVerificationEmail(email: string, name: string, token: string) {
    const verificationUrl = `${
      process.env.FRONTEND_URL || "http://localhost:3000"
    }/verify-email?token=${token}`;

    const html = await edge.render("email/verification", {
      name,
      verificationUrl,
      appName: config.appName,
    });

    return this.sendEmail(email, "Email Verification", html);
  },

  async sendPasswordResetEmail(email: string, name: string, token: string) {
    const resetUrl = `${
      process.env.FRONTEND_URL || "http://localhost:3000"
    }/reset-password?token=${token}`;

    const html = await edge.render("email/password-reset", {
      name,
      resetUrl,
      appName: config.appName,
    });

    return this.sendEmail(email, "Password Reset", html);
  },
};
