import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { RolesRepositoryPort } from '../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../domain/entities/roles.entity';
import { RolesPaginatedRequestDto } from '../application/dtos/requests/roles-paginated-request.dto';
import { RolesFindAllService } from '../domain/services/queries/roles-find-all.service';

describe('RolesFindAllService', () => {
  let service: RolesFindAllService;
  let repository: jest.Mocked<RolesRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesFindAllService,
        {
          provide: RolesRepositoryPort,
          useValue: {
            findAll: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<RolesFindAllService>(RolesFindAllService);
    repository = module.get(
      RolesRepositoryPort,
    ) as jest.Mocked<RolesRepositoryPort>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe lanzar BadRequestException si page o limit son menores a 1', async () => {
    await expect(
      service.execute({ page: 0, limit: 10, search: '' }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      service.execute({ page: 1, limit: 0, search: '' }),
    ).rejects.toThrow(BadRequestException);
  });


  it('debe retornar paginación correcta con items mapeados', async () => {
    const request: RolesPaginatedRequestDto = {
      page: 2,
      limit: 2,
      search: 'Admin',
    };

    const roles: RolesEntity[] = [
      {
          id: '1', name: 'Admin', isActive: true, locationId: 'loc1',
          createdAt: new Date(),
          updatedAt: null
      },
      { id: '2', name: 'User', isActive: false, locationId: 'loc2', createdAt: new Date(), updatedAt: null },
    ];

    repository.findAll.mockResolvedValue([roles, 5]); 

    const result = await service.execute(request);

    expect(repository.findAll).toHaveBeenCalledWith({
      skip: 2,
      take: 2,
      search: 'Admin',
    });

    expect(result).toEqual({
      items: [
        { id: '1', name: 'Admin', isActive: true, locationId: 'loc1' },
        { id: '2', name: 'User', isActive: false, locationId: 'loc2' },
      ],
      currentPage: 2,
      totalPages: 3, 
      totalItems: 5,
    });
  });


  it('debe manejar search undefined correctamente', async () => {
    const request: RolesPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: undefined,
    };
    const roles: RolesEntity[] = [
      {
        id: '1',
        name: 'Admin',
        isActive: true,
        locationId: 'loc1',
        createdAt: new Date(),
        updatedAt: null,
      },
    ];

    repository.findAll.mockResolvedValue([roles, 1]);

    const result = await service.execute(request);

    expect(repository.findAll).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      search: undefined,
    });

    expect(result.items.length).toBe(1);
    expect(result.totalPages).toBe(1);
  });
});
