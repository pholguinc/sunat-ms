import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { RolesUpdateService } from '../domain/services/commands/roles-update.service';
import { RolesRepositoryPort } from '../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../domain/entities/roles.entity';
import { UpdateRoleRequestDto } from '../application/dtos/requests/roles-updated-request.dto';

describe('RolesUpdateService', () => {
  let service: RolesUpdateService;
  let repository: jest.Mocked<RolesRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesUpdateService,
        {
          provide: RolesRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            findByName: jest.fn(),
            update: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(RolesUpdateService);
    repository = module.get(RolesRepositoryPort);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería actualizar un rol correctamente', async () => {
    const id = '1';
    const dto: UpdateRoleRequestDto = {
      name: 'Gerente',
      locationId: 'loc-1',
      isActive: true,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3',
      ]
    };

    const existing: RolesEntity = {
      id,
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updated: RolesEntity = {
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
      dto.locationId,
    );
    expect(repository.update).toHaveBeenCalledWith(id, dto);
    expect(result).toEqual(updated);
  });

  it('debería lanzar NotFoundException si el rol no existe', async () => {
    repository.findByOne.mockResolvedValue(null);

    await expect(
      service.execute('999', {
        name: 'x', locationId: 'loc-1',
        isActive: false,
        permissionIds: [
          'perm1',
          'perm2',
          'perm3',
        ]
      }),
    ).rejects.toThrow(new NotFoundException('El rol con ID "999" no existe.'));
  });

  it('debería lanzar BadRequestException si ya existe otro rol con el mismo nombre', async () => {
    const id = '1';
    const dto: UpdateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: false,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3',
      ]
    };

    const existing = { id, ...dto } as unknown as RolesEntity;
    const duplicated = { id: '2', ...dto } as unknown as RolesEntity;

    repository.findByOne.mockResolvedValue(existing);
    repository.findByName.mockResolvedValue(duplicated);

    await expect(service.execute(id, dto)).rejects.toThrow(
      new BadRequestException(
        `El rol "${dto.name}" ya existe en esta ubicación.`,
      ),
    );

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('debería lanzar BadRequestException si permissionIds está vacío', async () => {
    const id = '1';
    const dto: UpdateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      permissionIds: [], 
    };

    repository.findByOne.mockResolvedValue({
      id,
      name: 'AdminOld',
      locationId: 'loc-1',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as RolesEntity);

    await expect(service.execute(id, dto)).rejects.toThrow(
      new BadRequestException('Debe asignar al menos un permiso al rol.'),
    );

    expect(repository.update).not.toHaveBeenCalled();
  });
  
});
