import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { ModulesPermissionsCreateService } from '../domain/services/commands/modules-permissions-create.service';
import { ModulesPermissionsRepositoryPort } from '../infrastructure/adapters/ports/modules-permissions-repository.port';
import { CreateModulesPermissionsRequestDto } from '../application/dtos/requests/modules-permissions-create-request.dto';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';


describe('ModulesPermissionsCreateService', () => {
  let service: ModulesPermissionsCreateService;
  let repository: jest.Mocked<ModulesPermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsCreateService,
        {
          provide: ModulesPermissionsRepositoryPort,
          useValue: {
            findByName: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ModulesPermissionsCreateService>(
      ModulesPermissionsCreateService,
    );
    repository = module.get(ModulesPermissionsRepositoryPort);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería crear un nuevo módulo si no existe', async () => {
    const dto: CreateModulesPermissionsRequestDto = {
      name: 'modulo de usuarios',
      isActive: true,
    };

    const newRole: ModulesPermissionsEntity = {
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
    );
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(newRole);
  });

  it('❌ debería lanzar BadRequestException si el módulo ya existe', async () => {
    const dto: CreateModulesPermissionsRequestDto = {
      name: 'modulo de usuarios',
      isActive: true,
    };

    const existingRole: ModulesPermissionsEntity = {
      id: '1',
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByName.mockResolvedValue(existingRole);

    await expect(service.execute(dto)).rejects.toThrow(
      new BadRequestException(`El módulo ${dto.name} ya existe.`),
    );

    expect(repository.create).not.toHaveBeenCalled();
  });
});
