import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ModulesPermissionsPaginatedRequestDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Número de página (1 por defecto)',
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1;

  @ApiPropertyOptional({
    example: 10,
    description: 'Cantidad de registros por página',
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit = 10;

  @ApiPropertyOptional({
    example: 'data scientist',
    description: 'Filtro de búsqueda',
  })
  @IsOptional()
  @IsString()
  search?: string;
}
