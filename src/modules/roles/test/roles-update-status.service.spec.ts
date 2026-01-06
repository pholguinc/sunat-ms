import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { RolesUpdateStatusService } from '../domain/services/commands/roles-update-status.service';
import { RolesRepositoryPort } from '../infrastructure/adapters/ports/roles-repository.port';
import { RolesResponseDto } from '../application/dtos/responses/roles-response.dto';
import { UpdateRoleStatusRequestDto } from '../application/dtos/requests/update-role-status-request.dto';
import { RolesEntity } from '../domain/entities/roles.entity';

describe('RolesUpdateStatusService', () => {
  let service: RolesUpdateStatusService;
  let repository: jest.Mocked<RolesRepositoryPort>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesUpdateStatusService,
        {
          provide: RolesRepositoryPort,
          useValue: {
            findByOne: jest.fn(),
            updateStatus: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(RolesUpdateStatusService);
    repository = module.get(RolesRepositoryPort);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería actualizar el estado de un rol correctamente', async () => {
    const dto: UpdateRoleStatusRequestDto = {
      id: '1',
      isActive: false,
    };

    const role: RolesEntity = {
      id: '1',
      name: 'Admin',
      locationId: 'loc-1',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repository.findByOne.mockResolvedValue(role);
    repository.updateStatus.mockResolvedValue({
      ...role,
      isActive: dto.isActive,
      updatedAt: new Date(),
    });

    const result = await service.execute(dto);

    expect(repository.findByOne).toHaveBeenCalledWith(dto.id);
    expect(repository.updateStatus).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(RolesResponseDto);
    expect(result.message).toBe('Estado actualizado correctamente');
  });

  it('❌ debería lanzar NotFoundException si el rol no existe', async () => {
    const dto: UpdateRoleStatusRequestDto = { id: '999', isActive: true };
    repository.findByOne.mockResolvedValue(null);

    await expect(service.execute(dto)).rejects.toThrow(
      new NotFoundException(`El rol con ID "999" no existe.`),
    );

    expect(repository.updateStatus).not.toHaveBeenCalled();
  });
});
