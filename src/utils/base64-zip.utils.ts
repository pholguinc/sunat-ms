import * as fs from "fs";
import * as path from "path";
import * as unzipper from 'unzipper';

export async function base64ToZip(
  base64String: string,
  route_cdr: string,
  filename: string,
): Promise<{ status: boolean; message?: string; error?: string }> {
  try {
    // Carpeta base del proyecto
    const proyectoDir = process.cwd();

    // Carpeta destino del CDR
    const dirPath = path.join(proyectoDir, 'media');
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    // Ruta completa del archivo ZIP
    const filePath = path.join(dirPath, `${filename}.zip`);

    // Escribir archivo ZIP
    const decodedData = Buffer.from(base64String, 'base64');
    fs.writeFileSync(filePath, decodedData);

    // Verificar que se creó correctamente
    if (!fs.existsSync(filePath) || fs.statSync(filePath).size === 0) {
      return {
        status: false,
        error: 'El archivo ZIP no fue creado correctamente o está vacío.',
      };
    }

    // Descomprimir el ZIP para generar el CDR
    await decompressCDR(route_cdr, filename);

    return {
      status: true,
      message: 'Archivo descomprimido creado correctamente',
    };
  } catch (error) {
    return {
      status: false,
      error: `Error al crear el archivo ZIP: ${(error as Error).message}`,
    };
  }
}
export async function decompressCDR(
  route_cdr: string,
  filename: string,
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const proyectoDir = process.cwd();

      // Ruta del ZIP
      const zipfile = path.join(
        proyectoDir,
        'media',
        'facturador',
        route_cdr,
        `${filename}.zip`,
      );
      if (!fs.existsSync(zipfile)) {
        return reject(`El archivo ZIP no existe: ${zipfile}`);
      }

      // Carpeta de destino
      const unzipDir = path.join(proyectoDir, 'media', 'facturador', route_cdr);
      if (!fs.existsSync(unzipDir)) fs.mkdirSync(unzipDir, { recursive: true });

      fs.createReadStream(zipfile)
        .pipe(unzipper.Extract({ path: unzipDir }))
        .on('close', async () => {
          try {
            await deleteCDRCompressed(route_cdr, filename);
            resolve();
          } catch (error) {
            reject(
              `Error al eliminar el archivo comprimido: ${(error as Error).message}`,
            );
          }
        })
        .on('error', (err) => {
          reject(`Error al descomprimir el archivo: ${err}`);
        });
    } catch (err) {
      reject(
        `Error inesperado al descomprimir el archivo: ${(err as Error).message}`,
      );
    }
  });
}

export async function deleteCDRCompressed(
  route_cdr: string,
  filename: string,
): Promise<void> {
  try {
    const proyectoDir = process.cwd();
    const zipfile = path.join(
      proyectoDir,
      'media',
      'facturador',
      route_cdr,
      `${filename}.zip`,
    );

    if (fs.existsSync(zipfile)) {
      await fs.promises.unlink(zipfile);
      console.log(`Archivo ZIP eliminado correctamente: ${zipfile}`);
    } else {
      console.warn(`Archivo ZIP no encontrado para eliminar: ${zipfile}`);
    }
  } catch (error) {
    console.error(
      `Error al eliminar archivo comprimido: ${(error as Error).message}`,
    );
  }
}