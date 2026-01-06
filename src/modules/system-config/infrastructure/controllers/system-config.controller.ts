import { Controller, Get, Param, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SystemConfigFindByBranchUseCase } from '../../application/use-cases/queries/system-config-find-by-branch.use-case';
import { SystemConfigResponseDto } from '../../application/dtos/responses/system-config-response.dto';

@ApiTags('System Configuration')
@Controller('system-config')
export class SystemConfigController {
    constructor(private readonly findByBranchUseCase: SystemConfigFindByBranchUseCase) { }

    @Get(':branchId')
    @ApiOperation({ summary: 'Obtener configuración del sistema por sucursal' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Configuración encontrada',
        type: SystemConfigResponseDto,
    })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Configuración no encontrada' })
    async findByBranch(@Param('branchId') branchId: string): Promise<SystemConfigResponseDto> {
        return this.findByBranchUseCase.execute(branchId);
    }
}