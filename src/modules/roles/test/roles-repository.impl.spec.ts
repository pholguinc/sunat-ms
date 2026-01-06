import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@prisma/prisma.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { MINUTES_TTL } from '@/utils/utils-manager';
import { Logger } from '@nestjs/common';
import { RolesRepositoryImpl } from '../infrastructure/adapters/implements/roles-repository.impl';
import { RolesFactory } from '../domain/factories/roles.factory';

jest.mock('../domain/factories/roles.factory');

describe('RolesRepositoryImpl', () => {
  let repository: RolesRepositoryImpl;
  let prisma: jest.Mocked<PrismaService>;
  let cacheManager: jest.Mocked<Cache>;

  beforeEach(async () => {
    const prismaMock = {
      role: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
        count: jest.fn(),
      },
      $transaction: jest.fn(),
    };

    const cacheMock = {
      get: jest.fn(),
      set: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesRepositoryImpl,
        { provide: PrismaService, useValue: prismaMock },
        { provide: CACHE_MANAGER, useValue: cacheMock },
      ],
    }).compile();

    repository = module.get(RolesRepositoryImpl);
    prisma = module.get(PrismaService) as jest.Mocked<PrismaService>;
    cacheManager = module.get(CACHE_MANAGER) as jest.Mocked<Cache>;

    jest.spyOn(Logger.prototype, 'debug').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {});

    // Mock para $transaction para crear y actualizar roles
    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => {
      const tx = {
        role: {
          create: jest.fn().mockImplementation(async ({ data }) => ({
            id: '1',
            ...data,
          })),
          update: jest.fn().mockImplementation(async ({ where, data }) => ({
            id: where.id,
            ...data,
          })),
          findUnique: jest.fn().mockImplementation(async ({ where }) => ({
            id: where.id,
            name: 'Admin',
            isActive: true,
            locationId: 'loc1',
            permissions: [
              { permission: { id: 'perm1' } },
              { permission: { id: 'perm2' } },
              { permission: { id: 'perm3' } },
            ],
          })),
        },
        rolePermission: {
          createMany: jest.fn().mockResolvedValue({ count: 3 }),
          deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
        },
      };
      return cb(tx);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe crear un rol correctamente', async () => {
    const dto = {
      name: 'Admin',
      isActive: true,
      locationId: 'loc1',
      permissionIds: ['perm1', 'perm2', 'perm3'],
    };

    const entity = {
      id: '1',
      ...dto,
    };

    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.create(dto as any);

    expect(RolesFactory.createFromPrisma).toHaveBeenCalledWith({
      id: '1',
      name: 'Admin',
      isActive: true,
      locationId: 'loc1',
      permissions: [
        { permission: { id: 'perm1' } },
        { permission: { id: 'perm2' } },
        { permission: { id: 'perm3' } },
      ],
    });
    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache si existe', async () => {
    const entity = { id: '1', name: 'Admin' };
    cacheManager.get.mockResolvedValue(JSON.stringify(entity));

    const result = await repository.findByOne('1');

    expect(cacheManager.get).toHaveBeenCalledWith('role:1');
    expect(result).toEqual(entity);
    expect(prisma.role.findUnique).not.toHaveBeenCalled();
  });

  it('debe retornar null si el rol no existe en DB', async () => {
    cacheManager.get.mockResolvedValue(null);
    (prisma.role.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await repository.findByOne('nonexistent-id');

    expect(prisma.role.findUnique).toHaveBeenCalledWith({
      where: { id: 'nonexistent-id' },
    });
    expect(result).toBeNull();
  });

  it('debe buscar en DB y guardar en cache si no está cacheado', async () => {
    cacheManager.get.mockResolvedValue(null);
    const dbRole = { id: '1', name: 'Admin', locationId: 'loc1' };
    const entity = { id: '1', name: 'Admin' };

    (prisma.role.findUnique as jest.Mock).mockResolvedValue(dbRole);
    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByOne('1');

    expect(prisma.role.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(cacheManager.set).toHaveBeenCalledWith(
      'role:1',
      JSON.stringify(entity),
      MINUTES_TTL,
    );
    expect(result).toEqual(entity);
  });

  it('debe manejar errores y buscar de nuevo en prisma', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const dbRole = { id: '1', name: 'Admin', locationId: 'loc1' };
    const entity = { id: '1', name: 'Admin' };

    (prisma.role.findUnique as jest.Mock).mockResolvedValue(dbRole);
    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByOne('1');

    expect(Logger.prototype.error).toHaveBeenCalled();
    expect(prisma.role.findUnique).toHaveBeenCalledTimes(1);
    expect(result).toEqual(entity);
  });

  it('debe retornar un rol por nombre y locationId', async () => {
    const dbRole = { id: '1', name: 'Admin', locationId: 'loc1' };
    const entity = { id: '1', name: 'Admin' };
    (prisma.role.findUnique as jest.Mock).mockResolvedValue(dbRole);
    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByName('Admin', 'loc1');

    expect(prisma.role.findUnique).toHaveBeenCalledWith({
      where: { name_locationId: { name: 'Admin', locationId: 'loc1' } },
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar un rol', async () => {
    const dto = {
      name: 'User',
      isActive: false,
      locationId: 'loc1',
      permissionIds: ['perm1', 'perm2', 'perm3'],
    };
    const entity = { id: '1', ...dto };

    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.update('1', dto);

    expect(RolesFactory.createFromPrisma).toHaveBeenCalledWith({
      id: '1',
      name: 'Admin',
      isActive: true,
      locationId: 'loc1',
      permissions: [
        { permission: { id: 'perm1' } },
        { permission: { id: 'perm2' } },
        { permission: { id: 'perm3' } },
      ],
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar el estado de un rol', async () => {
    const req = { id: '1', isActive: false };
    const entity = { id: '1', isActive: false };

    (RolesFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.updateStatus(req);

    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache en findAll', async () => {
    const roles = [{ id: '1', name: 'Admin' }];
    const cached = JSON.stringify([roles, 1]);
    cacheManager.get.mockResolvedValue(cached);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: undefined,
    });

    expect(result).toEqual([roles, 1]);
    expect(prisma.role.findMany).not.toHaveBeenCalled();
  });

  it('debe buscar roles y guardarlos en cache si no hay cache', async () => {
    cacheManager.get.mockResolvedValue(null);
    const roles = [{ id: '1', name: 'Admin' }];
    (prisma.role.findMany as jest.Mock).mockResolvedValue(roles);
    (prisma.role.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Adm',
    });

    expect(prisma.role.findMany).toHaveBeenCalledWith({
      where: { name: { contains: 'Adm', mode: 'insensitive' } },
      skip: 0,
      take: 10,
      orderBy: { name: 'asc' },
    });
    expect(cacheManager.set).toHaveBeenCalled();
    expect(result).toEqual([roles, 1]);
  });

  it('debe manejar errores en findAll y retornar desde DB', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const roles = [{ id: '1', name: 'Admin' }];
    (prisma.role.findMany as jest.Mock).mockResolvedValue(roles);
    (prisma.role.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Admin',
    });

    expect(prisma.role.findMany).toHaveBeenCalled();
    expect(result).toEqual([roles, 1]);
  });
});
