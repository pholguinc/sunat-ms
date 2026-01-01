import { Body, Controller, Post, HttpStatus } from '@nestjs/common';
import { BranchesCreateUseCase } from '../../application/use-cases/commands/branches-create.use-case';
import { BranchesCreateRequestDto } from '../../application/dtos/requests/branches-create-request.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { BranchesResponseDto } from '../../application/dtos/responses/branches-response.dto';

@ApiTags('Branches')
@Controller('branches')
export class BranchesController {
  constructor(private readonly createUseCase: BranchesCreateUseCase) { }

  @Post()
  @ApiOperation({ summary: 'Crear nueva sucursal' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Sucursal creada correctamente', BranchesResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  async create(@Body() request: BranchesCreateRequestDto) {
    return await this.createUseCase.execute(request);
  }
}