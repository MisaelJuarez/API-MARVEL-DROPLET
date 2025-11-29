import https from 'https';
import fs from 'fs';
import express from 'express';
import cors from 'cors';
import router from './routes/web.js';
import Conexion from './config/Conexion.js';
import path from 'path';
import { fileURLToPath } from "url";

const app = express();
const PUERTO = process.env.PUERTO || 3011;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allowedOrigins = [
  'https://noveno.codeseiryu.com.mx',
  'https://novenosis.xyz',
  'http://localhost:3000',
  'http://localhost:8081'
];

const corsOptions = {
  origin:(origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log(' CORS bloqueado para:', origin);
      callback(new Error('CORS no permitido para este origen'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization','autorizacion'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ limit: "50mb", extended: true }));
//app.use("/api_marvel/imagen", express.static(path.join(process.cwd(), "uploads")));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.get("/testfile", (req, res) => {
   res.sendFile(path.join(__dirname, "../uploads", "Wolverine_1747963887547.jpg"));
});

Conexion();
app.use("/api_marvel", router);
//app.use("/api_marvel/imagen", express.static("uploads"));
const options = {
  key: fs.readFileSync('/etc/letsencrypt/live/novenosis.xyz/privkey.pem'),
  cert: fs.readFileSync('/etc/letsencrypt/live/novenosis.xyz/fullchain.pem')
};
https.createServer(options, app).listen(PUERTO, () => {
  console.log(`Servidor HTTPS corriendo en puerto ${PUERTO}`);
});
