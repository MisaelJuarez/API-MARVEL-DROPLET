import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagenes = (recibido, respuesta) => {
    const rutaImagenes = path.join(__dirname, '../../uploads');
    console.log(rutaImagenes);
    fs.readdir(rutaImagenes, (error, files) => {
        if (error)  return respuesta.status(500).json({ message: 'Error al leer la carpeta de imagenes' });
        const extensionesImagen = ['.jpg', '.jpeg', '.png', '.webp' ,'.gif'];
        const imageData = files
        .filter(archivo => extensionesImagen.includes(path.extname(archivo).toLowerCase()))
        .map(archivo => {
            const ruta = path.join(rutaImagenes, archivo);
            const caracteristicas = fs.statSync(ruta);
            return {
                nombre: archivo,
                url: `${recibido.protocol}://${recibido.get('host')}/uploads/${archivo}`,
                peso: `${Math.round((caracteristicas.size / 1024))} KB`,
                fecha: caracteristicas.birthtime.toLocaleString('es-MX')

            };
        });
        respuesta.status(201).json({estatus:"Correcto",imagenes: imageData });
    });
};

const cargar_imagen = async (req, res) => {
  const { alias, url } = req.body;

  if (!url) return res.status(400).json({ estatus: 'error', msj: 'Falta la URL' });

  try {
    const extension = path.extname(url).toLowerCase();
    const nombre = `${alias}_${Date.now()}${extension}`;
    //const ruta = path.join('uploads', nombre);
    const ruta = path.join(__dirname, '../../uploads', nombre);	
    const respuesta = await axios.get(url, { responseType: 'stream' });
    const escribir = fs.createWriteStream(ruta);
    respuesta.data.pipe(escribir);

    escribir.on('finish', () => {
      res.status(200).json({ estatus: 'correcto', archivo: nombre });
    });

    escribir.on('error', () => {
      res.status(500).json({ estatus: 'error', msj: 'No se pudo guardar la imagen' });
    });

  } catch (error) {
    res.status(500).json({ estatus: 'error', msj: 'Error al descargar la imagen' });
  }
};

export { cargar_imagen, imagenes };
