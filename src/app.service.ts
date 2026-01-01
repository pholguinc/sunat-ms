import { Injectable } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { App } from 'supertest/types';

@Injectable()
export class AppService {
  private s3: S3Client;
  private bucket: string;
  private region: string;

  constructor(private readonly configService: ConfigService) {
    const region = this.configService.get<string>('AWS_REGION');
    const accessKeyId = this.configService.get<string>('AWS_ACCESS_KEY_ID');
    const secretAccessKey = this.configService.get<string>(
      'AWS_SECRET_ACCESS_KEY',
    );

    // console.log('🔍 AWS_REGION:', region);
    // console.log('🔍 AWS_ACCESS_KEY_ID:', accessKeyId);
    // console.log(
    //   '🔍 AWS_SECRET_ACCESS_KEY:',
    //   secretAccessKey
    // );

    this.region = region!;
    this.bucket = this.configService.get<string>('AWS_S3_BUCKET')!;

    this.s3 = new S3Client({
      region: this.region,
      credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
      },
    });
  }

  async uploadFile(file: Express.Multer.File) {
    if (!file) throw new Error('No se recibió ningún archivo');

    const key = `${randomUUID()}-${file.originalname}`;

    const params = {
      Bucket: this.bucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    };

    await this.s3.send(new PutObjectCommand(params));

    const url = `https://${this.bucket}.s3.${this.region}.amazonaws.com/${key}`;

    return {
      message: 'Archivo subido correctamente',
      key,
      url,
    };
  }
}
