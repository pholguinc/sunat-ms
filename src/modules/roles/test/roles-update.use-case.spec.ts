import { Test, TestingModule } from '@nestjs/testing';
import { RolesUpdateUseCase } from '../application/use-cases/commands/roles-update.use-case';
import { RolesUpdateService } from '../domain/services/commands/roles-update.service';
import { UpdateRoleRequestDto } from '../application/dtos/requests/roles-updated-request.dto';
import { RolesResponseDto } from '../application/dtos/responses/roles-response.dto';

describe('RolesUpdateUseCase', () => {
  let useCase: RolesUpdateUseCase;
  let service: RolesUpdateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesUpdateUseCase,
        {
          provide: RolesUpdateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<RolesUpdateUseCase>(RolesUpdateUseCase);
    service = module.get<RolesUpdateService>(RolesUpdateService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar un rol correctamente', async () => {
    const id = '1';
    const dto: UpdateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc1',
      isActive: true,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3',
      ]
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined); // el servicio no retorna nada

    const result = await useCase.execute(id, dto);

    expect(service.execute).toHaveBeenCalledWith(id, dto);
    expect(result).toBeInstanceOf(RolesResponseDto);
    expect(result.message).toBe('Rol actualizado correctamente');
  });

  it('debería propagar errores del servicio', async () => {
    const id = '1';
    const dto: UpdateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc1',
      isActive: true,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3',
      ]
    };
    const error = new Error('Error en actualización');
    (service.execute as jest.Mock).mockRejectedValue(error);

    await expect(useCase.execute(id, dto)).rejects.toThrow(
      'Error en actualización',
    );
    expect(service.execute).toHaveBeenCalledWith(id, dto);
  });
});
