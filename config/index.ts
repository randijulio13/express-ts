import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  jwt: {
    secret: process.env.JWT_SECRET || "secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },

  redis: {
    url: process.env.REDIS_URL || "redis://localhost:6379",
  },

  db: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306"),
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME,
    dialect: process.env.DB_DIALECT || "mysql",
  },

  smtp: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },

  appName: process.env.APP_NAME || "Express TS App",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  appSecret: process.env.APP_SECRET || "app-secret",
};

export default config;
