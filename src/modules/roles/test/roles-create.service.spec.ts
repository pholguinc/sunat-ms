import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { RolesCreateService } from '../domain/services/commands/roles-create.service';
import { RolesRepositoryPort } from '../infrastructure/adapters/ports/roles-repository.port';
import { CreateRoleRequestDto } from '../application/dtos/requests/roles-create-request.dto';
import { RolesEntity } from '../domain/entities/roles.entity';

describe('RolesCreateService', () => {
  let service: RolesCreateService;
  let repository: jest.Mocked<RolesRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesCreateService,
        {
          provide: RolesRepositoryPort,
          useValue: {
            findByName: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<RolesCreateService>(RolesCreateService);
    repository = module.get(RolesRepositoryPort);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería crear un nuevo rol si no existe', async () => {
    const dto: CreateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3'
      ]
    };

    const newRole: RolesEntity = {
      id: '1',
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByName.mockResolvedValue(null); 
    repository.create.mockResolvedValue(newRole);

    const result = await service.execute(dto);

    expect(repository.findByName).toHaveBeenCalledWith(
      dto.name,
      dto.locationId,
    );
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(newRole);
  });

  it('debería lanzar BadRequestException si el rol ya existe', async () => {
    const dto: CreateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      permissionIds: [
        'perm1',
        'perm2',
        'perm3'
      ]
    };

    const existingRole: RolesEntity = {
      id: '1',
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByName.mockResolvedValue(existingRole);

    await expect(service.execute(dto)).rejects.toThrow(
      new BadRequestException(`El rol ${dto.name} ya existe.`),
    );

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('debería lanzar BadRequestException si permissionIds está vacío', async () => {
    const dto: CreateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      permissionIds: [], 
    };

    repository.findByName.mockResolvedValue(null); 

    await expect(service.execute(dto)).rejects.toThrow(
      new BadRequestException('Debe asignar al menos un permiso al rol.'),
    );

    expect(repository.create).not.toHaveBeenCalled();
  });
  
});
