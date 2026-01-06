import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsUpdateStatusUseCase } from '../application/use-cases/commands/permission-update-status.use-case';
import { PermissionsUpdateStatusService } from '../domain/services/commands/permission-update-status.service';
import { UpdatePermissionStatusRequestDto } from '../application/dtos/requests/permission-update-status-request.dto';

describe('PermissionsUpdateStatusUseCase', () => {
  let useCase: PermissionsUpdateStatusUseCase;
  let service: PermissionsUpdateStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsUpdateStatusUseCase,
        {
          provide: PermissionsUpdateStatusService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<PermissionsUpdateStatusUseCase>(PermissionsUpdateStatusUseCase);
    service = module.get<PermissionsUpdateStatusService>(PermissionsUpdateStatusService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar el estado de un permiso correctamente', async () => {
    const dto: UpdatePermissionStatusRequestDto = { id: '1', isActive: true };
    (service.execute as jest.Mock).mockResolvedValue(undefined); 

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
  });

  it('debería propagar errores del servicio', async () => {
    const dto: UpdatePermissionStatusRequestDto = { id: '1', isActive: true };
    const error = new Error('Error al actualizar estado');
    (service.execute as jest.Mock).mockRejectedValue(error);

    await expect(useCase.execute(dto)).rejects.toThrow(
      'Error al actualizar estado',
    );
    expect(service.execute).toHaveBeenCalledWith(dto);
  });
});
