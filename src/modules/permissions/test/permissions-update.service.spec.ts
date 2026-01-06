import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PermissionsUpdateService } from '../domain/services/commands/permissions-update.service';
import { PermissionsRepositoryPort } from '../infrastructure/adapters/ports/permissions-repository.port';
import { UpdatePermissionRequestDto } from '../application/dtos/requests/permission-update-request.dto';
import { PermissionsEntity } from '../domain/entities/permissions.entity';

describe('PermissionsUpdateService', () => {
  let service: PermissionsUpdateService;
  let repository: jest.Mocked<PermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsUpdateService,
        {
          provide: PermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            findByName: jest.fn(),
            update: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(PermissionsUpdateService);
    repository = module.get(PermissionsRepositoryPort);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería actualizar un permiso correctamente', async () => {
    const id = '1';
    const dto: UpdatePermissionRequestDto = {
      name: 'ver-usuarios',
      slug: 'ver_usuarios',
      moduleId: '1',
      isActive: true,
    };

    const existing: PermissionsEntity = {
      id,
      name: 'ver usuarios',
      slug: 'ver_usuarios',
      moduleId: '1',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updated: PermissionsEntity = {
      ...existing,
      ...dto,
    };

    repository.findByOne.mockResolvedValue(existing);
    repository.findByName.mockResolvedValue(null);
    repository.update.mockResolvedValue(updated);

    const result = await service.execute(id, dto);

    expect(repository.findByOne).toHaveBeenCalledWith(id);
    expect(repository.findByName).toHaveBeenCalledWith(dto.name);
    expect(repository.update).toHaveBeenCalledWith(id, dto);
    expect(result).toEqual(updated);
  });

  it('debería lanzar NotFoundException si el permiso no existe', async () => {
    repository.findByOne.mockResolvedValue(null);

    await expect(
      service.execute('999', {
        name: 'ver usuarios',
        moduleId: 'mod-1',
        isActive: false,
        slug: 'ver_usuarios',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('debería lanzar BadRequestException si ya existe otro permiso con el mismo nombre', async () => {
    const id = '1';
    const dto: UpdatePermissionRequestDto = {
      name: 'Admin',
      moduleId: 'mod-1',
      isActive: false,
      slug: 'admin',
    };

    const existing = { id, ...dto } as PermissionsEntity;
    const duplicated = { id: '2', ...dto } as PermissionsEntity;

    repository.findByOne.mockResolvedValue(existing);
    repository.findByName.mockResolvedValue(duplicated);

    await expect(service.execute(id, dto)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(repository.update).not.toHaveBeenCalled();
  });
});
