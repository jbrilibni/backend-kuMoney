import mongoose from "mongoose";

const connectDB = async () => {
  try {

    const mongoUrI = process.env.MONGO_URI;
    if (!mongoUrI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    const dbName = 'ku-money';

    // Koneksi ke MongoDB menggunakan URL dari .env
    const conn = await mongoose.connect(mongoUrI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: dbName,
    });

    console.log( 'MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // keluar dari proses jika koneksi gagal
  }
};

export default connectDB;