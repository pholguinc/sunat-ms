import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ModulesPermissionsCreateUseCase } from '../../application/use-cases/commands/modules-permissions-create.use-case';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

import { CreateModulesPermissionsRequestDto } from '../../application/dtos/requests/modules-permissions-create-request.dto';
import { ModulesPermissionsResponseDto } from '../../application/dtos/responses/permission-response.dto';
import { ModulesPermissionsUpdateUseCase } from '../../application/use-cases/commands/modules-permissions-update.use-case';
import { ModulesPermissionsUpdateRequestDto } from '../../application/dtos/requests/modules-permissions-update-request.dto';
import { ModulesPermissionsUpdateStatusRequestDto } from '../../application/dtos/requests/modules-permissions-update-status-request.dto';
import { ModulesPermissionsUpdateStatusUseCase } from '../../application/use-cases/commands/modules-permissions-update-status.use-case';
import { ModulesPermissionsPaginatedRequestDto } from '../../application/dtos/requests/paginated-roles-request.dto';
import { ModulesPermissionsFindAllUseCase } from '../../application/use-cases/queries/modules-permissions-find-all.use-case';
import { ModulesPermissionsFindOneUseCase } from '../../application/use-cases/queries/modules-permissions-find-one.use-case';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';

@ApiTags('Módulos')
@Controller('modules')
export class ModulesPermissionsController {
  constructor(
    private readonly createUseCase: ModulesPermissionsCreateUseCase,
    private readonly updateUseCase: ModulesPermissionsUpdateUseCase,
    private readonly updateStatusUseCase: ModulesPermissionsUpdateStatusUseCase,
    private readonly findAllUseCase: ModulesPermissionsFindAllUseCase,
    private readonly findOneUseCase: ModulesPermissionsFindOneUseCase,
  ) { }

  @Post()
  @ApiOperation({
    summary: 'Crear nuevo registro de un módulo',
    description: 'Permite registrar un nuevo módulo',
  })
  @ApiSuccessResponse(
    HttpStatus.OK,
    'Módulo registrado correctamente',
    ModulesPermissionsResponseDto,
  )
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async create(@Body() dto: CreateModulesPermissionsRequestDto) {
    return this.createUseCase.execute(dto);
  }

  @Get('list')
  @ApiOperation({
    summary: 'Obtener la lista de todos los roles paginada',
    description: 'Permite obtener todos los roles registrados',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  @ApiSuccessResponse(HttpStatus.OK, 'Lista de roles obtenida correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async findAll(@Query() query: ModulesPermissionsPaginatedRequestDto) {
    return this.findAllUseCase.execute(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.findOneUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Actualizar un registro de un módulo',
    description: 'Permite actualizar un módulo existente',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Módulo actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async update(
    @Param('id') id: string,
    @Body() dto: ModulesPermissionsUpdateRequestDto,
  ) {
    return this.updateUseCase.execute(id, dto);
  }

  @Patch('status')
  @ApiSuccessResponse(HttpStatus.OK, 'Estado actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async updateStatus(@Body() dto: ModulesPermissionsUpdateStatusRequestDto) {
    return this.updateStatusUseCase.execute(dto);
  }
}
