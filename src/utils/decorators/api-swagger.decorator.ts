import { applyDecorators, HttpStatus, StreamableFile } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { HttpErrorResponseDto } from 'src/common/http-error-response.dto';


export function ApiSuccessResponse(
  status: HttpStatus.OK | HttpStatus.CREATED,
  description: string,
  type?: any,
) {
  if (type === StreamableFile) {
    return applyDecorators(
      ApiResponse({
        status,
        description,
        content: {
          'application/octet-stream': {
            schema: {
              type: 'string',
              format: 'binary',
            },
          },
          'application/pdf': {
            schema: {
              type: 'string',
              format: 'binary',
            },
          },
          'application/xml': {
            schema: {
              type: 'string',
              format: 'binary',
            },
          }
        },
      }),
    );
  }

  return applyDecorators(
    ApiResponse({
      status,
      description,
      type,
    }),
  );
}


export function ApiErrorResponses(...statuses: HttpStatus[]) {
  const defaultStatuses: HttpStatus[] = [
    HttpStatus.BAD_REQUEST,
    HttpStatus.UNAUTHORIZED,
    HttpStatus.FORBIDDEN,
    HttpStatus.NOT_FOUND,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  ];

  const finalStatuses = statuses.length > 0 ? statuses : defaultStatuses;

  const STATUS_DESCRIPTIONS = {
    [HttpStatus.CONTINUE]: 'Continuar con la solicitud',
    [HttpStatus.SWITCHING_PROTOCOLS]: 'Cambio de protocolo',
    [HttpStatus.PROCESSING]: 'Procesando solicitud',
    [HttpStatus.OK]: 'Solicitud exitosa',
    [HttpStatus.CREATED]: 'Recurso creado exitosamente',
    [HttpStatus.ACCEPTED]: 'Solicitud aceptada para procesamiento',
    [HttpStatus.NO_CONTENT]: 'Sin contenido',
    [HttpStatus.RESET_CONTENT]: 'Reiniciar contenido',
    [HttpStatus.PARTIAL_CONTENT]: 'Contenido parcial',
    [HttpStatus.MOVED_PERMANENTLY]: 'Recurso movido permanentemente',
    [HttpStatus.FOUND]: 'Recurso encontrado',
    [HttpStatus.SEE_OTHER]: 'Vea otro recurso',
    [HttpStatus.NOT_MODIFIED]: 'No modificado',
    [HttpStatus.TEMPORARY_REDIRECT]: 'Redirección temporal',
    [HttpStatus.BAD_REQUEST]: 'Solicitud inválida (Datos incorrectos)',
    [HttpStatus.UNAUTHORIZED]: 'No autorizado (Token faltante o inválido)',
    [HttpStatus.FORBIDDEN]: 'Prohibido (Sin permisos suficientes)',
    [HttpStatus.NOT_FOUND]: 'Recurso no encontrado',
    [HttpStatus.CONFLICT]: 'Conflicto (El recurso ya existe o estado incompatible)',
    [HttpStatus.GONE]: 'Recurso ya no disponible',
    [HttpStatus.LENGTH_REQUIRED]: 'Longitud requerida',
    [HttpStatus.PRECONDITION_FAILED]: 'Precondición fallida',
    [HttpStatus.PAYLOAD_TOO_LARGE]: 'Carga demasiado grande',
    [HttpStatus.UNSUPPORTED_MEDIA_TYPE]: 'Tipo de medio no soportado',
    [HttpStatus.UNPROCESSABLE_ENTITY]: 'Entidad no procesable',
    [HttpStatus.TOO_MANY_REQUESTS]: 'Demasiadas solicitudes',
    [HttpStatus.INTERNAL_SERVER_ERROR]: 'Error interno del servidor',
    [HttpStatus.NOT_IMPLEMENTED]: 'No implementado',
    [HttpStatus.BAD_GATEWAY]: 'Puerta de enlace incorrecta',
    [HttpStatus.SERVICE_UNAVAILABLE]: 'Servicio no disponible',
    [HttpStatus.GATEWAY_TIMEOUT]: 'Tiempo de espera agotado',
  };

  const STATUS_NAMES = {
    [HttpStatus.BAD_REQUEST]: 'Bad Request',
    [HttpStatus.UNAUTHORIZED]: 'Unauthorized',
    [HttpStatus.FORBIDDEN]: 'Forbidden',
    [HttpStatus.NOT_FOUND]: 'Not Found',
    [HttpStatus.CONFLICT]: 'Conflict',
    [HttpStatus.INTERNAL_SERVER_ERROR]: 'Internal Server Error',
  };

  // 🧱 Genera los decoradores dinámicamente según los códigos
  const responses = finalStatuses.map((status) => {
    return ApiResponse({
      status,
      description: STATUS_DESCRIPTIONS[status] || 'Error desconocido',
      content: {
        'application/json': {
          schema: {
            $ref: getSchemaPath(HttpErrorResponseDto)
          },
          example: {
            statusCode: status,
            message: STATUS_DESCRIPTIONS[status],
            error: STATUS_NAMES[status] || 'Error',
          }
        }
      }
    });
  });

  // 🪄 Aplica todos juntos + extra model para que Swagger resuelva el schema
  return applyDecorators(
    ApiExtraModels(HttpErrorResponseDto),
    ...responses
  );
}
