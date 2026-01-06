import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { PermissionsUpdateStatusService } from '../domain/services/commands/permission-update-status.service';
import { PermissionsRepositoryPort } from '../infrastructure/adapters/ports/permissions-repository.port';
import { UpdatePermissionStatusRequestDto } from '../application/dtos/requests/permission-update-status-request.dto';
import { PermissionsEntity } from '../domain/entities/permissions.entity';


describe('PermissionsUpdateStatusService', () => {
  let service: PermissionsUpdateStatusService;
  let repository: jest.Mocked<PermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsUpdateStatusService,
        {
          provide: PermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            updateStatus: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(PermissionsUpdateStatusService);
    repository = module.get(PermissionsRepositoryPort);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería actualizar el estado de un permiso correctamente', async () => {
    const dto: UpdatePermissionStatusRequestDto = {
      id: '1',
      isActive: false,
    };

    const permission: PermissionsEntity = {
      id: '1',
      name: 'Admin',
      slug: 'admin',
      moduleId: 'mod-1',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByOne.mockResolvedValue(permission);
    repository.updateStatus.mockResolvedValue({
      ...permission,
      isActive: dto.isActive,
      updatedAt: new Date(),
    });

    const result = await service.execute(dto);

    expect(repository.findByOne).toHaveBeenCalledWith(dto.id);
    expect(repository.updateStatus).toHaveBeenCalledWith(dto);
  });

  it('❌ debería lanzar NotFoundException si el permiso no existe', async () => {
    const dto: UpdatePermissionStatusRequestDto = { id: '999', isActive: true };
    repository.findByOne.mockResolvedValue(null);

    await expect(service.execute(dto)).rejects.toThrow(
      new NotFoundException(`El permiso con ID "999" no existe.`),
    );

    expect(repository.updateStatus).not.toHaveBeenCalled();
  });
});
