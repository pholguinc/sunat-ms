import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Put,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  HttpStatus,
} from '@nestjs/common';
import { CreateCompanyRequestDto } from '../../application/dtos/requests/create-company-request.dto';
import { CompanyCreateUseCase } from '../../application/use-cases/commands/company-create.use-case';
import { CompanyFindAllUseCase } from '../../application/use-cases/queries/company-find-all.use-case';
import { CompanyFindByIdUseCase } from '../../application/use-cases/queries/company-find-by-id.use-case';
import { CompanyUpdateUseCase } from '../../application/use-cases/commands/company-update.use-case';
import { UpdateCompanyRequestDto } from '../../application/dtos/requests/update-compnay-request.dto';
import { AuthGuard } from 'src/modules/auth/infrastructure/guards/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { CompanyResponseDto } from '../../application/dtos/responses/company-response.dto';
import { CompanyPaginatedResponseDto } from '../../application/dtos/responses/company-paginated-response.dto';
import { CompanyAllResponseDto } from '../../application/dtos/responses/company-all-response.dto';

@ApiTags('Company')
@ApiErrorResponses(
  HttpStatus.BAD_REQUEST,
  HttpStatus.INTERNAL_SERVER_ERROR,
  HttpStatus.UNAUTHORIZED
)
@Controller('companies')
// @UseGuards(AuthGuard)
export class CompanyController {
  constructor(
    private readonly createUseCase: CompanyCreateUseCase,
    private readonly findAllUseCase: CompanyFindAllUseCase,
    private readonly findByIdUseCase: CompanyFindByIdUseCase,
    private readonly updateUseCase: CompanyUpdateUseCase,
  ) { }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva empresa', description: 'Crea una empresa con certificado digital' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Datos de la empresa y certificado',
    type: CreateCompanyRequestDto,
  })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Empresa creada exitosamente', CompanyResponseDto)
  @UseInterceptors(
    FileInterceptor('certificado', {
      storage: diskStorage({
        destination: './uploads/certificados', // carpeta temporal
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  async create(
    @UploadedFile() certificado: Express.Multer.File,
    @Body() request: CreateCompanyRequestDto,
  ) {
    return this.createUseCase.execute(request, certificado);
  }

  @Get('list')
  @ApiOperation({ summary: 'Listar empresas', description: 'Obtiene una lista paginada de empresas' })
  @ApiSuccessResponse(HttpStatus.OK, 'Lista de empresas', CompanyPaginatedResponseDto)
  async findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('search') search?: string | null,
  ) {
    return this.findAllUseCase.execute(page, limit, search ?? null);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener empresa por ID', description: 'Devuelve los detalles de una empresa específica' })
  @ApiSuccessResponse(HttpStatus.OK, 'Detalle de la empresa', CompanyAllResponseDto)
  async findById(@Param('id') id: string) {
    return this.findByIdUseCase.execute(id);
  }

  @Put('/:id')
  @ApiOperation({ summary: 'Actualizar empresa', description: 'Actualiza los datos de una empresa existente' })
  @ApiSuccessResponse(HttpStatus.OK, 'Empresa actualizada', CompanyResponseDto)
  async update(
    @Param('id') id: string,
    @Body() request: UpdateCompanyRequestDto,
  ) {
    return this.updateUseCase.execute(id, request);
  }
}


