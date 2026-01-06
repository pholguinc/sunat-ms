import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsFindOneService } from '../domain/services/queries/permissions-find-one.service';
import { PermissionsRepositoryPort } from '../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionsEntity } from '../domain/entities/permissions.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';


describe('PermissionsFindOneService', () => {
  let service: PermissionsFindOneService;
  let repository: jest.Mocked<PermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsFindOneService,
        {
          provide: PermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(PermissionsFindOneService);
    repository = module.get(
      PermissionsRepositoryPort,
    ) as jest.Mocked<PermissionsRepositoryPort>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe retornar el permiso correctamente si es válido', async () => {
    const permission: PermissionsEntity = {
      id: '1',
      name: 'Admin',
      isActive: true,
      moduleId: 'mod-1',
    } as PermissionsEntity;

    repository.findByOne.mockResolvedValue(permission);

    const result = await service.execute('1');

    expect(repository.findByOne).toHaveBeenCalledWith('1');
    expect(result).toEqual(permission);
  });

  it('debe lanzar NotFoundException si el permiso no existe', async () => {
    repository.findByOne.mockResolvedValue(null);

    await expect(service.execute('1')).rejects.toThrow(NotFoundException);
    expect(repository.findByOne).toHaveBeenCalledWith('1');
  });

  it('debe lanzar BadRequestException si el permiso está inactivo', async () => {
    const permission: PermissionsEntity = {
      id: '1',
      name: 'Admin',
      isActive: false,
      moduleId: 'mod-1',
    } as PermissionsEntity;

    repository.findByOne.mockResolvedValue(permission);

    await expect(service.execute('1')).rejects.toThrow(BadRequestException);
  });

  it('debe lanzar BadRequestException si el permiso no tiene moduleId', async () => {
    const permission: PermissionsEntity = {
        id: '1',
        name: 'Admin',
        isActive: true,
        moduleId: null,
    } as unknown as PermissionsEntity;

    repository.findByOne.mockResolvedValue(permission);

    await expect(service.execute('1')).rejects.toThrow(BadRequestException);
  });
});
