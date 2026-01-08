import { Sequelize } from "sequelize";

const dialect = process.env.DB_DIALECT || (process.env.DB_PORT === "3306" ? "mysql" : "postgres");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
    dialect,
    logging: false,
  }
);

export default sequelize;
