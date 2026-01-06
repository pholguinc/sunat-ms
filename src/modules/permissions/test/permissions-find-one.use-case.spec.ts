import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { PermissionsFindOneUseCase } from '../application/use-cases/queries/permissions-find-one.use-case';
import { PermissionsFindOneService } from '../domain/services/queries/permissions-find-one.service';
import { PermissionsEntity } from '../domain/entities/permissions.entity';

describe('PermissionsFindOneUseCase', () => {
  let useCase: PermissionsFindOneUseCase;
  let service: PermissionsFindOneService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsFindOneUseCase,
        {
          provide: PermissionsFindOneService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<PermissionsFindOneUseCase>(PermissionsFindOneUseCase);
    service = module.get<PermissionsFindOneService>(PermissionsFindOneService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería retornar un permiso correctamente', async () => {
    const permission: PermissionsEntity = {
        id: '1',
        name: 'Admin',
        isActive: true,
        slug: 'admin',
        moduleId: 'mod-1',
        createdAt: new Date(),
        updatedAt: null
    };
    (service.execute as jest.Mock).mockResolvedValue(permission);

    const result = await useCase.execute('1');

    expect(service.execute).toHaveBeenCalledWith('1');
    expect(result).toEqual(permission);
  });

  it('debería lanzar NotFoundException si el permiso no existe', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new NotFoundException());

    await expect(useCase.execute('1')).rejects.toThrow(NotFoundException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });

  it('debería lanzar BadRequestException si el permiso está inactivo', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new BadRequestException());

    await expect(useCase.execute('1')).rejects.toThrow(BadRequestException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });
});
