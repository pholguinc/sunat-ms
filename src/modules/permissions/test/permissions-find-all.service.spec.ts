import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsFindAllService } from '../domain/services/queries/permissions-find-all.service';
import { PermissionsRepositoryPort } from '../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionPaginatedRequestDto } from '../application/dtos/requests/permission-paginated-request.dto';
import { PermissionsEntity } from '../domain/entities/permissions.entity';

describe('PermissionsFindAllService', () => {
  let service: PermissionsFindAllService;
  let repository: jest.Mocked<PermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsFindAllService,
        {
          provide: PermissionsRepositoryPort,
          useValue: {
            findAll: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PermissionsFindAllService>(PermissionsFindAllService);
    repository = module.get(
      PermissionsRepositoryPort,
    ) as jest.Mocked<PermissionsRepositoryPort>;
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
    const request: PermissionPaginatedRequestDto = {
      page: 2,
      limit: 2,
      search: 'Admin',
    };

    const permissions: PermissionsEntity[] = [
      {
        id: '1',
        name: 'Admin',
        slug: 'admin',
        moduleId: 'mod-1',
        isActive: true,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        id: '2',
        name: 'User',
        slug: 'user',
        moduleId: 'mod-1',
        isActive: false,
        createdAt: new Date(),
        updatedAt: null,
      },
    ];

    repository.findAll.mockResolvedValue([permissions, 5]);

    const result = await service.execute(request);

    expect(repository.findAll).toHaveBeenCalledWith({
      skip: (request.page - 1) * request.limit, // 2
      take: request.limit, // 2
      search: request.search,
    });

    expect(result).toEqual({
      items: [
        {
          id: '1',
          name: 'Admin',
          slug: 'admin',
          isActive: true,
          moduleId: 'mod-1',
        },
        {
          id: '2',
          name: 'User',
          slug: 'user',
          isActive: false,
          moduleId: 'mod-1',
        },
      ],
      currentPage: 2,
      totalPages: Math.ceil(5 / request.limit),
      totalItems: 5,
    });
  });

  it('debe manejar search undefined correctamente', async () => {
    const request: PermissionPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: undefined,
    };

    const permissions: PermissionsEntity[] = [
      {
        id: '1',
        name: 'Admin',
        slug: 'admin',
        moduleId: 'mod-1',
        isActive: true,
        createdAt: new Date(),
        updatedAt: null,
      },
    ];

    repository.findAll.mockResolvedValue([permissions, 1]);

    const result = await service.execute(request);

    expect(repository.findAll).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      search: undefined,
    });

    expect(result.items.length).toBe(1);
    expect(result.totalPages).toBe(1);
    expect(result.totalItems).toBe(1);
  });
});
