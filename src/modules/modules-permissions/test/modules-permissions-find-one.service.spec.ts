import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { ModulesPermissionsFindOneService } from '../domain/services/queries/modules-permissions-find-one.service';
import { ModulesPermissionsRepositoryPort } from '../infrastructure/adapters/ports/modules-permissions-repository.port';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';


describe('ModulesPermissionsFindOneService', () => {
  let service: ModulesPermissionsFindOneService;
  let repository: jest.Mocked<ModulesPermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsFindOneService,
        {
          provide: ModulesPermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(ModulesPermissionsFindOneService);
    repository = module.get(
      ModulesPermissionsRepositoryPort,
    ) as jest.Mocked<ModulesPermissionsRepositoryPort>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe retornar el rol correctamente si es válido', async () => {
    const role: ModulesPermissionsEntity = {
      id: '1',
      name: 'Modulo de usuarios',
      isActive: true,
    } as ModulesPermissionsEntity;

    repository.findByOne.mockResolvedValue(role);

    const result = await service.execute('1');

    expect(repository.findByOne).toHaveBeenCalledWith('1');
    expect(result).toEqual(role);
  });

  it('debe lanzar NotFoundException si el rol no existe', async () => {
    repository.findByOne.mockResolvedValue(null);

    await expect(service.execute('1')).rejects.toThrow(NotFoundException);
    expect(repository.findByOne).toHaveBeenCalledWith('1');
  });



  
});
