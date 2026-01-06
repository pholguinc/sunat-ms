import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  Query,
  HttpStatus,
  Patch,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiBody,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PermissionsCreateUseCase } from '../../application/use-cases/commands/permissions-create.use-case';
import { PermissionsUpdateUseCase } from '../../application/use-cases/commands/permissions-update.use-case';
import { PermissionsFindAllUseCase } from '../../application/use-cases/queries/permissions-find-all.use-case';
import { PermissionsFindOneUseCase } from '../../application/use-cases/queries/permissions-find-one.use-case';


import { CreatePermissionRequestDto } from '../../application/dtos/requests/permission-create-request.dto';
import { UpdatePermissionRequestDto } from '../../application/dtos/requests/permission-update-request.dto';
import { PermissionPaginatedResponseDto } from '../../application/dtos/responses/permission-paginated-response.dto';
import { PermissionPaginatedRequestDto } from '../../application/dtos/requests/permission-paginated-request.dto';
import { UpdatePermissionStatusRequestDto } from '../../application/dtos/requests/permission-update-status-request.dto';
import { PermissionsUpdateStatusService } from '../../domain/services/commands/permission-update-status.service';
import { CustomResponseInterceptor } from 'src/utils/interceptors/custom-response.interceptor';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';

@Controller('permissions')
export class PermissionsController {
  constructor(
    private readonly createUseCase: PermissionsCreateUseCase,
    private readonly updateUseCase: PermissionsUpdateUseCase,
    private readonly findAllUseCase: PermissionsFindAllUseCase,
    private readonly findOneUseCase: PermissionsFindOneUseCase,
    private readonly updateStatusUseCase: PermissionsUpdateStatusService,
  ) { }

  @Post()
  @ApiOperation({
    summary: 'Crear nuevo registro de un permiso',
    description: 'Permite registrar un nuevo permiso',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Permiso registrado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async create(@Body() dto: CreatePermissionRequestDto) {
    return this.createUseCase.execute(dto);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Actualizar un registro de un permiso',
    description: 'Permite actualizar un permiso existente',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Permiso actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async update(
    @Param('id') id: string,
    @Body() dto: UpdatePermissionRequestDto,
  ) {
    return this.updateUseCase.execute(id, dto);
  }

  @Get('list')
  @ApiOperation({
    summary: 'Obtener la lista de todos los permisos paginada',
    description: 'Permite obtener todos los permisos registrados',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  @ApiSuccessResponse(
    HttpStatus.OK,
    'Lista de permisos obtenida correctamente',
    PermissionPaginatedResponseDto,
  )
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async findAll(@Query() query: PermissionPaginatedRequestDto) {
    return this.findAllUseCase.execute(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener un registro de un permiso',
    description: 'Permite obtener un permiso existente',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Permiso obtenido correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.NOT_FOUND,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async findOne(@Param('id') id: string) {
    return this.findOneUseCase.execute(id);
  }

  @Patch('status')
  @ApiOperation({
    summary: 'Actualizar el estado de un permiso',
    description: 'Permite actualizar el estado de un permiso existente',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Estado actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async updateStatus(@Body() dto: UpdatePermissionStatusRequestDto) {
    return this.updateStatusUseCase.execute(dto);
  }
}
