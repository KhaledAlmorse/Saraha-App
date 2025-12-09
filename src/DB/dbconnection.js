import mongoose from "mongoose";

const dbConnection = async () => {
  await mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log(`DB Connected Successfully!`);
    })
    .catch((error) => {
      console.log(`Failed To Connect DB ${error.message}`);
    });
};

export default dbConnection;
