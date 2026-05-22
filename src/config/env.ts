import { config } from "dotenv";

config();

const PORT = process.env.PORT;
const ACCESS_KEY = process.env.ACCESS_KEY
const REFRESH_KEY = process.env.REFRESH_KEY

const NODE_ENV = process.env.NODE_ENV!

const env = {
  PORT,
  ACCESS_KEY,
  REFRESH_KEY,
  NODE_ENV

};

export default env;
