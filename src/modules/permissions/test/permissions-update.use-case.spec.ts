import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsUpdateUseCase } from '../application/use-cases/commands/permissions-update.use-case';
import { PermissionsUpdateService } from '../domain/services/commands/permissions-update.service';
import { UpdatePermissionRequestDto } from '../application/dtos/requests/permission-update-request.dto';


describe('PermissionsUpdateUseCase', () => {
  let useCase: PermissionsUpdateUseCase;
  let service: PermissionsUpdateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsUpdateUseCase,
        {
          provide: PermissionsUpdateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<PermissionsUpdateUseCase>(PermissionsUpdateUseCase);
    service = module.get<PermissionsUpdateService>(PermissionsUpdateService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar un permiso correctamente', async () => {
    const id = '1';
    const dto: UpdatePermissionRequestDto = {
      name: 'Admin',
      slug: 'admin',
      moduleId: 'mod-1',
      isActive: true,
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined); // el servicio no retorna nada

    const result = await useCase.execute(id, dto);

    expect(service.execute).toHaveBeenCalledWith(id, dto);
  });

  it('debería propagar errores del servicio', async () => {
    const id = '1';
    const dto: UpdatePermissionRequestDto = {
      name: 'Admin',
      slug: 'admin',
      moduleId: 'mod-1',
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
