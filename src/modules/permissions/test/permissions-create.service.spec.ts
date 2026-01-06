import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { PermissionsCreateService } from '../domain/services/commands/permissions-create.service';
import { PermissionsRepositoryPort } from '../infrastructure/adapters/ports/permissions-repository.port';
import { CreatePermissionRequestDto } from '../application/dtos/requests/permission-create-request.dto';
import { PermissionsEntity } from '../domain/entities/permissions.entity';


describe('PermissionsCreateService', () => {
  let service: PermissionsCreateService;
  let repository: jest.Mocked<PermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsCreateService,
        {
          provide: PermissionsRepositoryPort,
          useValue: {
            findByName: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PermissionsCreateService>(
      PermissionsCreateService,
    );
    repository = module.get(PermissionsRepositoryPort);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería crear un nuevo permiso si no existe', async () => {
    const dto: CreatePermissionRequestDto = {
      name: 'modulo de usuarios',
      slug: 'modulo_de_usuarios',
      moduleId: '1',
      isActive: true,
    };

    const newPermission: PermissionsEntity = {
      id: '1',
      name: dto.name,
      slug: dto.slug,
      moduleId: dto.moduleId,
      isActive: dto.isActive ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByName.mockResolvedValue(null);
    repository.create.mockResolvedValue(newPermission);

    const result = await service.execute(dto);

    expect(repository.findByName).toHaveBeenCalledWith(
      dto.name,
    );
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(newPermission);
  });

  it('❌ debería lanzar BadRequestException si el módulo ya existe', async () => {
    const dto: CreatePermissionRequestDto = {
      name: 'modulo de usuarios',
      isActive: true,
      slug: 'modulo_de_usuarios',
      moduleId: '1',
    };

    const existingPermission: PermissionsEntity = {
      id: '1',
      name: dto.name,
      slug: dto.slug,
      moduleId: dto.moduleId,
      isActive: dto.isActive ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByName.mockResolvedValue(existingPermission);

    await expect(service.execute(dto)).rejects.toThrow(BadRequestException);

    expect(repository.create).not.toHaveBeenCalled();
  });
  
});
