import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class VoidedReasonsPaginatedRequestDto {
  @ApiProperty({
    example: 1,
    description: 'Número de página (obligatorio)',
  })
  @Type(() => Number)
  @IsInt({ message: 'page debe ser un número entero' })
  @Min(1, { message: 'page debe ser mayor o igual a 1' })
  page: number;

  @ApiProperty({
    example: 10,
    description: 'Cantidad de registros por página (obligatorio)',
  })
  @Type(() => Number)
  @IsInt({ message: 'limit debe ser un número entero' })
  @Min(1, { message: 'limit debe ser mayor o igual a 1' })
  limit: number;

  @ApiPropertyOptional({
    example: 'ERR_RUC',
    description: 'Filtro de búsqueda por código o nombre del motivo de anulación',
  })
  @IsOptional()
  @IsString({ message: 'search debe ser un string' })
  search?: string;



}
