import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ModulesPermissionsUpdateService } from '../domain/services/commands/modules-permissions-update.service';
import { ModulesPermissionsRepositoryPort } from '../infrastructure/adapters/ports/modules-permissions-repository.port';
import { ModulesPermissionsUpdateRequestDto } from '../application/dtos/requests/modules-permissions-update-request.dto';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';

describe('ModulesPermissionsUpdateService', () => {
  let service: ModulesPermissionsUpdateService;
  let repository: jest.Mocked<ModulesPermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsUpdateService,
        {
          provide: ModulesPermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            findByName: jest.fn(),
            update: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(ModulesPermissionsUpdateService);
    repository = module.get(ModulesPermissionsRepositoryPort);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería actualizar un módulo correctamente', async () => {
    const id = '1';
    const dto: ModulesPermissionsUpdateRequestDto = {
      name: 'modulo de usuarios actualizado',
      isActive: true,
    };

    const existing: ModulesPermissionsEntity = {
      id,
      name: 'Admin',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updated: ModulesPermissionsEntity = {
      ...existing,
      ...dto,
    };

    repository.findByOne.mockResolvedValue(existing);
    repository.findByName.mockResolvedValue(null);
    repository.update.mockResolvedValue(updated);

    const result = await service.execute(id, dto);

    expect(repository.findByOne).toHaveBeenCalledWith(id);
    expect(repository.findByName).toHaveBeenCalledWith(
      dto.name,
    );
    expect(repository.update).toHaveBeenCalledWith(id, dto);
    expect(result).toEqual(updated);
  });

  it('debería lanzar NotFoundException si el módulo no existe', async () => {
    repository.findByOne.mockResolvedValue(null);

    await expect(
      service.execute('999', { name: 'x', isActive: false }),
    ).rejects.toThrow(new NotFoundException('El módulo no existe.'));
  });

  it('debería lanzar BadRequestException si ya existe otro módulo con el mismo nombre', async () => {
    const id = '1';
    const dto: ModulesPermissionsUpdateRequestDto = {
      name: 'Admin',
      isActive: false
    };

    const existing = { id, ...dto } as ModulesPermissionsEntity;
    const duplicated = { id: '2', ...dto } as ModulesPermissionsEntity;

    repository.findByOne.mockResolvedValue(existing);
    repository.findByName.mockResolvedValue(duplicated);

    await expect(service.execute(id, dto)).rejects.toThrow(
      new BadRequestException('El módulo ya existe.'),
    );

    expect(repository.update).not.toHaveBeenCalled();
  });
});
