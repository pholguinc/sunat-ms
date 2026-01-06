import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@prisma/prisma.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { MINUTES_TTL } from '@/utils/utils-manager';
import { Logger } from '@nestjs/common';
import { PermissionsRepositoryImpl } from '../infrastructure/adapters/implements/permissions-repository.impl';
import { PermissionsFactory } from '../domain/factories/permissions.factory';
jest.mock('../domain/factories/permissions.factory');

describe('PermissionsRepositoryImpl', () => {
  let repository: PermissionsRepositoryImpl;
  let prisma: jest.Mocked<PrismaService>;
  let cacheManager: jest.Mocked<Cache>;

  beforeEach(async () => {
    const prismaMock = {
      permission: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
        count: jest.fn(),
      },
    };

    const cacheMock = {
      get: jest.fn(),
      set: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsRepositoryImpl,
        { provide: PrismaService, useValue: prismaMock },
        { provide: CACHE_MANAGER, useValue: cacheMock },
      ],
    }).compile();

    repository = module.get(PermissionsRepositoryImpl);
    prisma = module.get(PrismaService) as jest.Mocked<PrismaService>;
    cacheManager = module.get(CACHE_MANAGER) as jest.Mocked<Cache>;

    jest.spyOn(Logger.prototype, 'debug').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe crear un permiso correctamente', async () => {
    const dto = { name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };
    const dbRole = { id: '1', name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };
    const entity = { id: '1', name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };

    (prisma.permission.create as jest.Mock).mockResolvedValue(dbRole);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.create(dto as any);

    expect(prisma.permission.create).toHaveBeenCalledWith({ data: dto });
    expect(PermissionsFactory.createFromPrisma).toHaveBeenCalledWith(dbRole);
    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache si existe', async () => {
    const entity = { id: '1', name: 'Admin' };
    cacheManager.get.mockResolvedValue(JSON.stringify(entity));

    const result = await repository.findByOne('1');

    expect(cacheManager.get).toHaveBeenCalledWith('permission:1');
    expect(result).toEqual(entity);
    expect(prisma.permission.findUnique).not.toHaveBeenCalled();
  });

  it('debe retornar null si el permiso no existe en DB', async () => {
    cacheManager.get.mockResolvedValue(null);
    (prisma.permission.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await repository.findByOne('nonexistent-id');

    expect(prisma.permission.findUnique).toHaveBeenCalledWith({
      where: { id: 'nonexistent-id' },
    });
    expect(result).toBeNull();
  });

  it('debe buscar en DB y guardar en cache si no está cacheado', async () => {
    cacheManager.get.mockResolvedValue(null);
    const dbPermission = { id: '1', name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };
    const entity = { id: '1', name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };

    (prisma.permission.findUnique as jest.Mock).mockResolvedValue(dbPermission);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByOne('1');

    expect(prisma.permission.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(cacheManager.set).toHaveBeenCalledWith(
      'permission:1',
      JSON.stringify(entity),
      MINUTES_TTL,
    );
    expect(result).toEqual(entity);
  });

  it('debe manejar errores y buscar de nuevo en prisma', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const dbRole = { id: '1', name: 'Admin' };
    const entity = { id: '1', name: 'Admin' };
    (prisma.permission.findUnique as jest.Mock).mockResolvedValue(dbRole);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByOne('1');

    expect(Logger.prototype.error).toHaveBeenCalled();
    expect(prisma.permission.findUnique).toHaveBeenCalledTimes(1);
    expect(result).toEqual(entity);
  });

  it('debe retornar un permiso por nombre', async () => {
    const dbPermission = { id: '1', name: 'Admin', slug: 'admin', moduleId: 'mod1', isActive: true };
    const entity = { id: '1', name: 'Admin' };
    (prisma.permission.findUnique as jest.Mock).mockResolvedValue(dbPermission);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.findByName('Admin');

    expect(prisma.permission.findUnique).toHaveBeenCalledWith({
      where: { name: 'Admin' },
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar un permiso', async () => {
    const dbPermission = { id: '1', name: 'User', slug: 'user', moduleId: 'mod1', isActive: false };
    const entity = { id: '1', name: 'User' };
    (prisma.permission.update as jest.Mock).mockResolvedValue(dbPermission);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.update('1', {
      name: 'User', moduleId: 'mod1',
      slug: 'user',
      isActive: false
    });

    expect(prisma.permission.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { name: 'User', moduleId: 'mod1', slug: 'user', isActive: false },
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar el estado de un permiso', async () => {
    const req = { id: '1', isActive: false };
    const dbPermission = { id: '1', isActive: false };
    const entity = { id: '1', isActive: false };

    (prisma.permission.update as jest.Mock).mockResolvedValue(dbPermission);
    (PermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(entity);

    const result = await repository.updateStatus(req);

    expect(prisma.permission.update).toHaveBeenCalledWith({
      where: { id: req.id },
      data: { isActive: req.isActive },
    });
    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache en findAll', async () => {
    const permissions = [{ id: '1', name: 'Admin', moduleId: 'mod1' }];
    const cached = JSON.stringify([permissions, 1]);
    cacheManager.get.mockResolvedValue(cached);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: undefined,
    });

    expect(result).toEqual([permissions, 1]);
    expect(prisma.permission.findMany).not.toHaveBeenCalled();
  });

  it('debe buscar permisos y guardarlos en cache si no hay cache', async () => {
    cacheManager.get.mockResolvedValue(null);
    const permissions = [{ id: '1', name: 'Admin', moduleId: 'mod1' }];
    (prisma.permission.findMany as jest.Mock).mockResolvedValue(permissions);
    (prisma.permission.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Adm',
    });

    expect(prisma.permission.findMany).toHaveBeenCalledWith({
      where: { name: { contains: 'Adm', mode: 'insensitive' } },
      skip: 0,
      take: 10,
      orderBy: { name: 'asc' },
    });
    expect(cacheManager.set).toHaveBeenCalled();
    expect(result).toEqual([permissions, 1]);
  });

  it('debe manejar errores en findAll y retornar desde DB', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const permissions = [{ id: '1', name: 'Admin' }];
    (prisma.permission.findMany as jest.Mock).mockResolvedValue(permissions);
    (prisma.permission.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Admin',
    });

    expect(prisma.permission.findMany).toHaveBeenCalled();
    expect(result).toEqual([permissions, 1]);
  });
});
