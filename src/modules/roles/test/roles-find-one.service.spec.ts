import { Test, TestingModule } from '@nestjs/testing';
import { RolesRepositoryPort } from '../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../domain/entities/roles.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { RolesFindOneService } from '../domain/services/queries/roles-find-one.service';

describe('RolesFindOneService', () => {
  let service: RolesFindOneService;
  let repository: jest.Mocked<RolesRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesFindOneService,
        {
          provide: RolesRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(RolesFindOneService);
    repository = module.get(
      RolesRepositoryPort,
    ) as jest.Mocked<RolesRepositoryPort>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe retornar el rol correctamente si es válido', async () => {
    const role: RolesEntity = {
      id: '1',
      name: 'Admin',
      isActive: true,
      locationId: 'loc1',
    } as RolesEntity;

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

  it('debe lanzar BadRequestException si el rol está inactivo', async () => {
    const role: RolesEntity = {
      id: '1',
      name: 'Admin',
      isActive: false,
      locationId: 'loc1',
    } as RolesEntity;

    repository.findByOne.mockResolvedValue(role);

    await expect(service.execute('1')).rejects.toThrow(BadRequestException);
  });

  it('debe lanzar BadRequestException si el rol no tiene locationId', async () => {
    const role: RolesEntity = {
        id: '1',
        name: 'Admin',
        isActive: true,
        locationId: null,
    } as unknown as RolesEntity;

    repository.findByOne.mockResolvedValue(role);

    await expect(service.execute('1')).rejects.toThrow(BadRequestException);
  });
});
