import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: string | object = 'Internal server error';
        let errorDetail: any = null;

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
                // Si el response ya es un objeto (ej: devuelto por class-validator o manual)
                message = (exceptionResponse as any).message || exceptionResponse;
                errorDetail = (exceptionResponse as any).error || null;

                // Caso especial: class-validator devuelve array de mensajes
                if (Array.isArray((exceptionResponse as any).message)) {
                    message = (exceptionResponse as any).message[0]; // Tomamos el primero o unimos
                    errorDetail = (exceptionResponse as any).message;
                }

            } else {
                message = exceptionResponse;
            }

        } else if (exception instanceof Error) {
            // Manejo de errores genéricos (incluyendo Axios)
            message = exception.message;

            // Detectar errores de Axios/Conexión
            if ((exception as any).isAxiosError) {
                const axiosError = exception as any;
                const upstreamStatus = axiosError.response?.status;
                const upstreamData = axiosError.response?.data;

                this.logger.error(`Axios Error a ${axiosError.config?.url}: ${axiosError.message}`);

                if (upstreamStatus) {
                    // Si el upstream respondió con error (ej: 400, 500)
                    status = upstreamStatus;
                    message = upstreamData?.message || axiosError.message;
                    errorDetail = upstreamData;
                } else if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ENOTFOUND') {
                    // Error de red / DNS
                    status = HttpStatus.SERVICE_UNAVAILABLE;
                    message = 'No se pudo conectar con el servicio externo';
                    errorDetail = { code: axiosError.code, url: axiosError.config?.url };
                }
            }
        }

        // Log del error real en el servidor
        this.logger.error(
            `Error processing request ${request.method} ${request.url}:`,
            exception instanceof Error ? exception.stack : exception
        );

        const errorResponse = {
            statusCode: status,
            message: typeof message === 'string' ? message : 'Error inesperado',
            error: errorDetail || (status === 500 ? 'Internal Server Error' : 'Bad Request'),
            path: request.url,
            timestamp: new Date().toISOString(),
        };

        response.status(status).json(errorResponse);
    }
}
