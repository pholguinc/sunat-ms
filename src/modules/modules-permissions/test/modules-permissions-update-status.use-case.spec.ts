import { Test, TestingModule } from '@nestjs/testing';
import { ModulesPermissionsUpdateStatusUseCase } from '../application/use-cases/commands/modules-permissions-update-status.use-case';
import { ModulesPermissionsUpdateStatusService } from '../domain/services/commands/modules-permissions-update-status.service';
import { ModulesPermissionsUpdateStatusRequestDto } from '../application/dtos/requests/modules-permissions-update-status-request.dto';
import { ModulesPermissionsResponseDto } from '../application/dtos/responses/permission-response.dto';


describe('ModulesPermissionsUpdateStatusUseCase', () => {
  let useCase: ModulesPermissionsUpdateStatusUseCase;
  let service: ModulesPermissionsUpdateStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsUpdateStatusUseCase,
        {
          provide: ModulesPermissionsUpdateStatusService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<ModulesPermissionsUpdateStatusUseCase>(
      ModulesPermissionsUpdateStatusUseCase,
    );
    service = module.get<ModulesPermissionsUpdateStatusService>(
      ModulesPermissionsUpdateStatusService,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar el estado de un rol correctamente', async () => {
    const dto: ModulesPermissionsUpdateStatusRequestDto = {
      id: '1',
      isActive: true,
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(ModulesPermissionsResponseDto);
    expect(result.message).toBe('Estado actualizado con éxito');
  });

  it('debería propagar errores del servicio', async () => {
    const dto: ModulesPermissionsUpdateStatusRequestDto = {
      id: '1',
      isActive: true,
    };
    const error = new Error('Error al actualizar estado');
    (service.execute as jest.Mock).mockRejectedValue(error);

    await expect(useCase.execute(dto)).rejects.toThrow(
      'Error al actualizar estado',
    );

    expect(service.execute).toHaveBeenCalledWith(dto);
  });
});
