import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("social_app", "root", "root", {
  host: "127.0.0.1",
  port: 3306,
  dialect: "mysql",
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const syncTables = async () => {
  try {
    await sequelize.sync({ force: false, alter: false });
    console.log("Tables Synced");
  } catch (error) {
    console.log("unable to sync database", error.message);
  }
};
