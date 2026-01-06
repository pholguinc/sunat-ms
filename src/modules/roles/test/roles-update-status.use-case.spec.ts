import { Test, TestingModule } from '@nestjs/testing';
import { RolesUpdateStatusUseCase } from '../application/use-cases/commands/roles-update-status.use-case';
import { RolesUpdateStatusService } from '../domain/services/commands/roles-update-status.service';
import { UpdateRoleStatusRequestDto } from '../application/dtos/requests/update-role-status-request.dto';
import { RolesResponseDto } from '../application/dtos/responses/roles-response.dto';

describe('RolesUpdateStatusUseCase', () => {
  let useCase: RolesUpdateStatusUseCase;
  let service: RolesUpdateStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesUpdateStatusUseCase,
        {
          provide: RolesUpdateStatusService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<RolesUpdateStatusUseCase>(RolesUpdateStatusUseCase);
    service = module.get<RolesUpdateStatusService>(RolesUpdateStatusService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería actualizar el estado de un rol correctamente', async () => {
    const dto: UpdateRoleStatusRequestDto = { id: '1', isActive: true };
    (service.execute as jest.Mock).mockResolvedValue(undefined); // el servicio no retorna nada

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(RolesResponseDto);
    expect(result.message).toBe('Estado actualizado con éxito');
  });

  it('debería propagar errores del servicio', async () => {
    const dto: UpdateRoleStatusRequestDto = { id: '1', isActive: true };
    const error = new Error('Error al actualizar estado');
    (service.execute as jest.Mock).mockRejectedValue(error);

    await expect(useCase.execute(dto)).rejects.toThrow(
      'Error al actualizar estado',
    );
    expect(service.execute).toHaveBeenCalledWith(dto);
  });
});
