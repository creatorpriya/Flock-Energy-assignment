import dotenv from "dotenv";

dotenv.config();

export default {
  PORT: process.env.PORT,
  BASE_URL: process.env.BASE_URL,
  EMAIL: process.env.EMAIL,
  PASSWORD: process.env.PASSWORD,
};