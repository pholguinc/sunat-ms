import { Controller, Get, Param, Res, NotFoundException, Query, Post, UseInterceptors, UploadedFile } from '@nestjs/common';
import { Response } from 'express';
import { join } from 'path';
import * as fs from 'fs';
import { cwd } from 'process';
import { AppService } from './app.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('media')
export class AppController {
  constructor(private readonly appService: AppService) {}

  private basePath = join(cwd(), 'media', 'facturador');

  @Get(':tipo/:filename')
  async download(
    @Param('tipo') tipo: string, // BOLETAS, FACTURAS, NOTA_CREDITO
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const filePath = join(this.basePath, tipo.toUpperCase(), 'CDR', filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException(`Archivo no encontrado: ${filename}`);
    }

    res.download(filePath, filename, (err) => {
      if (err) {
        console.error('Error al descargar archivo:', err);
        res.status(500).send('Error al descargar el archivo');
      }
    });
  }
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file: Express.Multer.File) {
    return this.appService.uploadFile(file);
  }
}
