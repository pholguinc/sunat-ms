import { Test, TestingModule } from '@nestjs/testing';

import { NotFoundException, BadRequestException } from '@nestjs/common';
import Module from 'module';
import { ModulesPermissionsFindOneUseCase } from '../application/use-cases/queries/modules-permissions-find-one.use-case';
import { ModulesPermissionsFindOneService } from '../domain/services/queries/modules-permissions-find-one.service';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';

describe('ModulesPermissionsFindOneUseCase', () => {
  let useCase: ModulesPermissionsFindOneUseCase;
  let service: ModulesPermissionsFindOneService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsFindOneUseCase,
        {
          provide: ModulesPermissionsFindOneService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<ModulesPermissionsFindOneUseCase>(ModulesPermissionsFindOneUseCase);
    service = module.get<ModulesPermissionsFindOneService>(ModulesPermissionsFindOneService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería retornar un rol correctamente', async () => {
    const role: ModulesPermissionsEntity = {
        id: '1',
        name: 'Admin',
        isActive: true,
        createdAt: new Date(),
        updatedAt: null
    };
    (service.execute as jest.Mock).mockResolvedValue(role);

    const result = await useCase.execute('1');

    expect(service.execute).toHaveBeenCalledWith('1');
    expect(result).toEqual(role);
  });

  it('debería lanzar NotFoundException si el módulo de permisos no existe', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new NotFoundException());

    await expect(useCase.execute('1')).rejects.toThrow(NotFoundException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });

  it('debería lanzar BadRequestException si el módulo de permisos está inactivo o sin location', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new BadRequestException());

    await expect(useCase.execute('1')).rejects.toThrow(BadRequestException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });
});
