import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  StreamableFile,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

interface StandardResponse {
  statusCode: number;
  message: string;
  data?: any;
}

@Injectable()
export class CustomResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<StandardResponse | StreamableFile | Buffer> {
    const http = context.switchToHttp();
    const response = http.getResponse();
    const request = http.getRequest<Request>();
    const method = request.method;
    const url = request.url;

    const isFileDownloadEndpoint = [
      '/download-pdf',
      '/download-xml',
      '/download-cdr'
    ].some(path => url.includes(path));

    if (isFileDownloadEndpoint) {
      console.log('Interceptor: Skipping file download endpoint:', url);
      return next.handle(); // Pasar sin procesar
    }

    return next.handle().pipe(
      map((data) => {
        if (data instanceof StreamableFile) {
          console.log('Interceptor: Returning StreamableFile directly');
          return data;
        }

        if (Buffer.isBuffer(data)) {
          console.log('Interceptor: Returning Buffer directly');
          return data;
        }

        const clientMessage =
          response.statusCode >= 200 && response.statusCode < 300
            ? 'Success'
            : 'Error';

        const isWriteOperation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(
          method,
        );

        let payload: any = null;
        if (data) {
          if (
            isWriteOperation &&
            typeof data === 'object' &&
            'message' in data &&
            Object.keys(data).length === 1
          ) {
            // Solo tiene message (por ejemplo, en delete/update)
            payload = { message: data.message };
          } else {
            // ✅ Devuelve el objeto completo (message + token u otros campos)
            payload = data;
          }
        }

        return {
          statusCode: response.statusCode ?? 200,
          message: clientMessage,
          data: payload,
        } as StandardResponse;
      }),
      catchError((err) => {
        console.error('❌ Interceptor caught error:', err?.message || err);

        let statusCode = 500;
        let payload: any = { message: 'Internal server error' };

        if (err instanceof HttpException) {
          statusCode = err.getStatus?.() ?? 500;
          const res = err.getResponse();

          // Evitar convertir Buffer/StreamableFile a JSON en errores
          if (res instanceof StreamableFile || Buffer.isBuffer(res)) {
            return throwError(() => err);
          }

          if (typeof res === 'object' && res !== null) {
            payload = res;
          } else if (typeof res === 'string') {
            payload = { message: res };
          }
        } else if (err?.message) {
          payload = { message: err.message };
        }

        // Clean up payload to avoid redundancy
        // If payload is standard nestjs error object { message, error, statusCode }, just use it directly
        // Instead of nesting it inside "data"

        if (payload && typeof payload === 'object') {
          delete payload.statusCode;
        }

        return throwError(() => new HttpException(
          {
            statusCode,
            message: payload?.message || 'Error',
            error: payload?.error || null,
            data: (Object.keys(payload || {}).length > 2 || (Array.isArray(payload?.message))) ? payload : null,
          },
          statusCode,
        ));
      })
    );
  }
}
