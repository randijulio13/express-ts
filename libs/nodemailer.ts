import nodemailer from "nodemailer";
import config from "@/config";

export const createTransporter = () => {
  return nodemailer.createTransport({
    ...config.smtp,
  });
};

const transporter = createTransporter();
export default transporter;
