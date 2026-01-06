import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@prisma/prisma.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { MINUTES_TTL } from '@/utils/utils-manager';
import { Logger } from '@nestjs/common';
import { ModulesPermissionsRepositoryImpl } from '../infrastructure/adapters/implements/modules-permissions-repository.impl';
import { ModulesPermissionsFactory } from '../domain/factories/modules-permissions.factory';

jest.mock('../domain/factories/modules-permissions.factory');

describe('ModulesPermissionsRepositoryImpl', () => {
  let repository: ModulesPermissionsRepositoryImpl;
  let prisma: jest.Mocked<PrismaService>;
  let cacheManager: jest.Mocked<Cache>;

  beforeEach(async () => {
    const prismaMock = {
      module: {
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
        ModulesPermissionsRepositoryImpl,
        { provide: PrismaService, useValue: prismaMock },
        { provide: CACHE_MANAGER, useValue: cacheMock },
      ],
    }).compile();

    repository = module.get(ModulesPermissionsRepositoryImpl);
    prisma = module.get(PrismaService) as jest.Mocked<PrismaService>;
    cacheManager = module.get(CACHE_MANAGER) as jest.Mocked<Cache>;

    jest.spyOn(Logger.prototype, 'debug').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe crear un módulo de permisos correctamente', async () => {
    const dto = { name: 'Admin' };
    const dbModule = { id: '1', name: 'Admin' };
    const entity = { id: '1', name: 'Admin' };

    (prisma.module.create as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.create(dto as any);

    expect(prisma.module.create).toHaveBeenCalledWith({ data: dto });
    expect(ModulesPermissionsFactory.createFromPrisma).toHaveBeenCalledWith(
      dbModule,
    );
    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache si existe', async () => {
    const entity = { id: '1', name: 'Admin' };
    cacheManager.get.mockResolvedValue(JSON.stringify(entity));

    const result = await repository.findByOne('1');

    // ✅ key correcta
    expect(cacheManager.get).toHaveBeenCalledWith('modules:1');
    expect(result).toEqual(entity);
    expect(prisma.module.findUnique).not.toHaveBeenCalled();
  });

  it('debe retornar null si el módulo de permisos no existe en DB', async () => {
    cacheManager.get.mockResolvedValue(null);
    (prisma.module.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await repository.findByOne('nonexistent-id');

    expect(prisma.module.findUnique).toHaveBeenCalledWith({
      where: { id: 'nonexistent-id' },
    });
    expect(result).toBeNull();
  });

  it('debe buscar en DB y guardar en cache si no está cacheado', async () => {
    cacheManager.get.mockResolvedValue(null);
    const dbModule = { id: '1', name: 'Admin' };
    const entity = { id: '1', name: 'Admin' };

    (prisma.module.findUnique as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.findByOne('1');

    expect(prisma.module.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });

    expect(cacheManager.set).toHaveBeenCalledWith(
      'modules:1',
      JSON.stringify(entity),
      MINUTES_TTL,
    );
    expect(result).toEqual(entity);
  });

  it('debe manejar errores y buscar de nuevo en prisma', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const dbModule = { id: '1', name: 'Admin' };
    const entity = { id: '1', name: 'Admin' };
    (prisma.module.findUnique as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.findByOne('1');

    expect(Logger.prototype.error).toHaveBeenCalled();
    expect(prisma.module.findUnique).toHaveBeenCalledTimes(1);
    expect(result).toEqual(entity);
  });

  it('debe retornar un módulo de permisos por nombre', async () => {
    const dbModule = { id: '1', name: 'Admin' };
    const entity = { id: '1', name: 'Admin' };

    (prisma.module.findUnique as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.findByName('Admin');

    expect(prisma.module.findUnique).toHaveBeenCalledWith({
      where: { name: 'Admin' },
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar un módulo de permisos', async () => {
    const dbModule = { id: '1', name: 'User' };
    const entity = { id: '1', name: 'User' };
    (prisma.module.update as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.update('1', {
      name: 'User',
      isActive: true,
    });

    expect(prisma.module.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { name: 'User', isActive: true },
    });
    expect(result).toEqual(entity);
  });

  it('debe actualizar el estado de un módulo de permisos', async () => {
    const req = { id: '1', isActive: false };
    const dbModule = { id: '1', isActive: false };
    const entity = { id: '1', isActive: false };

    (prisma.module.update as jest.Mock).mockResolvedValue(dbModule);
    (ModulesPermissionsFactory.createFromPrisma as jest.Mock).mockReturnValue(
      entity,
    );

    const result = await repository.updateStatus(req);

    expect(prisma.module.update).toHaveBeenCalledWith({
      where: { id: req.id },
      data: { isActive: req.isActive },
    });
    expect(result).toEqual(entity);
  });

  it('debe retornar desde cache en findAll', async () => {
    const modules = [{ id: '1', name: 'Admin' }];
    const cached = JSON.stringify([modules, 1]);
    cacheManager.get.mockResolvedValue(cached);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: undefined,
    });

    expect(result).toEqual([modules, 1]);
    expect(prisma.module.findMany).not.toHaveBeenCalled();
  });

  it('debe buscar módulos de permisos y guardarlos en cache si no hay cache', async () => {
    cacheManager.get.mockResolvedValue(null);
    const modules = [{ id: '1', name: 'Admin' }];
    (prisma.module.findMany as jest.Mock).mockResolvedValue(modules);
    (prisma.module.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Adm',
    });

    expect(prisma.module.findMany).toHaveBeenCalledWith({
      where: { name: { contains: 'Adm', mode: 'insensitive' } },
      skip: 0,
      take: 10,
      orderBy: { name: 'asc' },
    });
    expect(cacheManager.set).toHaveBeenCalled();
    expect(result).toEqual([modules, 1]);
  });

  it('debe manejar errores en findAll y retornar desde DB', async () => {
    cacheManager.get.mockRejectedValue(new Error('Cache error'));
    const modules = [{ id: '1', name: 'Admin' }];
    (prisma.module.findMany as jest.Mock).mockResolvedValue(modules);
    (prisma.module.count as jest.Mock).mockResolvedValue(1);

    const result = await repository.findAll({
      skip: 0,
      take: 10,
      search: 'Admin',
    });

    expect(prisma.module.findMany).toHaveBeenCalled();
    expect(result).toEqual([modules, 1]);
  });
});
