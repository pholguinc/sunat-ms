import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { ModulesPermissionsFindAllService } from '../domain/services/queries/modules-permissions-find-all.service';
import { ModulesPermissionsRepositoryPort } from '../infrastructure/adapters/ports/modules-permissions-repository.port';
import { ModulesPermissionsPaginatedRequestDto } from '../application/dtos/requests/paginated-roles-request.dto';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';

describe('ModulesPermissionsFindAllService', () => {
  let service: ModulesPermissionsFindAllService;
  let repository: jest.Mocked<ModulesPermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsFindAllService,
        {
          provide: ModulesPermissionsRepositoryPort,
          useValue: {
            findAll: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ModulesPermissionsFindAllService>(
      ModulesPermissionsFindAllService,
    );
    repository = module.get(
      ModulesPermissionsRepositoryPort,
    ) as jest.Mocked<ModulesPermissionsRepositoryPort>;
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
    const request: ModulesPermissionsPaginatedRequestDto = {
      page: 2,
      limit: 2,
      search: 'modulo',
    };

    const modules: ModulesPermissionsEntity[] = [
      {
        id: '1',
        name: 'modulo',
        isActive: true,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        id: '2',
        name: 'modulo 2',
        isActive: false,
        createdAt: new Date(),
        updatedAt: null,
      },
    ];

    repository.findAll.mockResolvedValue([modules, 5]);

    const result = await service.execute(request);

    expect(repository.findAll).toHaveBeenCalledWith({
      skip: 2, // skip = (page - 1) * limit
      take: 2,
      search: 'modulo',
    });

    expect(result).toEqual({
      items: [
        { id: '1', name: 'modulo', isActive: true },
        { id: '2', name: 'modulo 2', isActive: false },
      ],
      currentPage: 2,
      totalPages: 3,
      totalItems: 5,
    });
  });

  it('debe manejar search undefined correctamente', async () => {
    const request: ModulesPermissionsPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: undefined,
    };
    const modules: ModulesPermissionsEntity[] = [
      {
        id: '1',
        name: 'modulo 2',
        isActive: true,
        createdAt: new Date(),
        updatedAt: null,
      },
    ];

    repository.findAll.mockResolvedValue([modules, 1]);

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
