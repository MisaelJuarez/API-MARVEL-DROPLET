import mongoose from "mongoose";
import dotenv from "dotenv";

//dotenv.config();
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../../.env") });

console.log("Ruta .env cargada:", path.join(__dirname, "../../.env"));
console.log("Valor MONGO_URI:", process.env?.MONGO_URI);

const Conexion = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 10,
      minPoolSize: 5
    });
    console.log("🟢 Conectado a MongoDB con Pooling");
  } catch (error) {
    console.error("❌ Error en la conexion a Mongo", error.message);
    process.exit(1);
  }
};

export default Conexion;
