import mongoose from "mongoose";

async function connectDB(params) {
  try {
    await mongoose.connect("mongodb://localhost:27017/phones");

    console.log("Успешное подключение к БД");
  } catch (err) {
    console.log("Ошибка при подключении к БД: " + err);
    process.exit(1)
  }
}
export default connectDB