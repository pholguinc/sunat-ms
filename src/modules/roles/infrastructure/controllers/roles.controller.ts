import { Controller, Post, Get, Put, Patch, Param, Body, Query, Delete, HttpStatus, UseInterceptors, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { RolesCreateUseCase } from '../../application/use-cases/commands/roles-create.use-case';
import { RolesUpdateUseCase } from '../../application/use-cases/commands/roles-update.use-case';
import { RolesUpdateStatusUseCase } from '../../application/use-cases/commands/roles-update-status.use-case';
import { RolesFindAllUseCase } from '../../application/use-cases/queries/roles-find-all.use-case';
import { RolesFindOneUseCase } from '../../application/use-cases/queries/roles-find-one.use-case';
import { CreateRoleRequestDto } from '../../application/dtos/requests/roles-create-request.dto';
import { UpdateRoleRequestDto } from '../../application/dtos/requests/roles-updated-request.dto';
import { UpdateRoleStatusRequestDto } from '../../application/dtos/requests/update-role-status-request.dto';


import { RolesPaginatedRequestDto } from '../../application/dtos/requests/roles-paginated-request.dto';
import { CustomResponseInterceptor } from 'src/utils/interceptors/custom-response.interceptor';
import { AuthGuard } from 'src/modules/auth/infrastructure/guards/auth.guard';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';

@Controller('roles')
// @UseGuards(AuthGuard)
export class RolesController {
  constructor(
    private readonly createUseCase: RolesCreateUseCase,
    private readonly findOneUseCase: RolesFindOneUseCase,
    private readonly updateUseCase: RolesUpdateUseCase,
    private readonly updateStatusUseCase: RolesUpdateStatusUseCase,
    private readonly findAllUseCase: RolesFindAllUseCase,
  ) { }

  @Post()
  @ApiOperation({
    summary: 'Crear nuevo registro de un rol',
    description: 'Permite registrar un nuevo rol',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Rol registrado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async create(@Body() dto: CreateRoleRequestDto) {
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
  async findAll(@Query() query: RolesPaginatedRequestDto) {
    return this.findAllUseCase.execute(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.findOneUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Actualizar un registro de un rol',
    description: 'Permite actualizar un rol existente',
  })
  @ApiSuccessResponse(HttpStatus.OK, 'Rol actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async update(@Param('id') id: string, @Body() dto: UpdateRoleRequestDto) {
    return this.updateUseCase.execute(id, dto);
  }

  @Patch('status')
  @ApiSuccessResponse(HttpStatus.OK, 'Estado actualizado correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async updateStatus(@Body() dto: UpdateRoleStatusRequestDto) {
    return this.updateStatusUseCase.execute(dto);
  }
}