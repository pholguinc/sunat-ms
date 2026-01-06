import { Test, TestingModule } from '@nestjs/testing';
import { ModulesPermissionsUpdateUseCase } from '../application/use-cases/commands/modules-permissions-update.use-case';
import { ModulesPermissionsUpdateService } from '../domain/services/commands/modules-permissions-update.service';
import { ModulesPermissionsUpdateRequestDto } from '../application/dtos/requests/modules-permissions-update-request.dto';
import { ModulesPermissionsResponseDto } from '../application/dtos/responses/permission-response.dto';
describe('ModulesPermissionsUpdateUseCase', () => {
  let useCase: ModulesPermissionsUpdateUseCase;
  let service: ModulesPermissionsUpdateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsUpdateUseCase,
        {
          provide: ModulesPermissionsUpdateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<ModulesPermissionsUpdateUseCase>(
      ModulesPermissionsUpdateUseCase,
    );
    service = module.get<ModulesPermissionsUpdateService>(
      ModulesPermissionsUpdateService,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar un rol correctamente', async () => {
    const id = '1';
    const dto: ModulesPermissionsUpdateRequestDto = {
      name: 'modulo de usuarios actualizado',
      isActive: true,
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined); 

    const result = await useCase.execute(id, dto);

    expect(service.execute).toHaveBeenCalledWith(id, dto);
    expect(result).toBeInstanceOf(ModulesPermissionsResponseDto);
    expect(result.message).toBe('Módulo de permisos actualizado correctamente');
  });

  it('debería propagar errores del servicio', async () => {
    const id = '1';
    const dto: ModulesPermissionsUpdateRequestDto = {
      name: 'modulo de usuarios actualizado',
      isActive: true,
    };
    const error = new Error('Error en actualización');
    (service.execute as jest.Mock).mockRejectedValue(error);

    await expect(useCase.execute(id, dto)).rejects.toThrow(
      'Error en actualización',
    );
    expect(service.execute).toHaveBeenCalledWith(id, dto);
  });
});
