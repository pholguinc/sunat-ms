import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ModulesPermissionsUpdateStatusService } from '../domain/services/commands/modules-permissions-update-status.service';
import { ModulesPermissionsRepositoryPort } from '../infrastructure/adapters/ports/modules-permissions-repository.port';
import { ModulesPermissionsUpdateStatusRequestDto } from '../application/dtos/requests/modules-permissions-update-status-request.dto';
import { ModulesPermissionsEntity } from '../domain/entities/modules-permissions.entity';

describe('ModulesPermissionsUpdateStatusService', () => {
  let service: ModulesPermissionsUpdateStatusService;
  let repository: jest.Mocked<ModulesPermissionsRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsUpdateStatusService,
        {
          provide: ModulesPermissionsRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            updateStatus: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(ModulesPermissionsUpdateStatusService);
    repository = module.get(
      ModulesPermissionsRepositoryPort,
    ) as jest.Mocked<ModulesPermissionsRepositoryPort>;
  });

  afterEach(() => jest.clearAllMocks());

  it('debería llamar a updateStatus correctamente si el módulo existe', async () => {
    const dto: ModulesPermissionsUpdateStatusRequestDto = {
      id: '1',
      isActive: false,
    };

    const moduleEntity: ModulesPermissionsEntity = {
      id: '1',
      name: 'Gestión de roles',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByOne.mockResolvedValue(moduleEntity);
    repository.updateStatus.mockResolvedValue({
      ...moduleEntity,
      isActive: dto.isActive,
    });

    await service.execute(dto);

    expect(repository.findByOne).toHaveBeenCalledWith(dto.id);
    expect(repository.updateStatus).toHaveBeenCalledWith(dto);
  });

  it('debería lanzar NotFoundException si el módulo no existe', async () => {
    const dto: ModulesPermissionsUpdateStatusRequestDto = {
      id: '999',
      isActive: true,
    };
    repository.findByOne.mockResolvedValue(null);

    await expect(service.execute(dto)).rejects.toThrow(
      new NotFoundException(
        `El módulo de permisos con ID "${dto.id}" no existe.`,
      ),
    );

    expect(repository.updateStatus).not.toHaveBeenCalled();
  });
});
