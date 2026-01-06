import { Test, TestingModule } from "@nestjs/testing";
import { ModulesPermissionsCreateUseCase } from "../application/use-cases/commands/modules-permissions-create.use-case";
import { ModulesPermissionsCreateService } from "../domain/services/commands/modules-permissions-create.service";
import { CreateModulesPermissionsRequestDto } from "../application/dtos/requests/modules-permissions-create-request.dto";
import { ModulesPermissionsResponseDto } from "../application/dtos/responses/permission-response.dto";



describe('ModulesPermissionsCreateUseCase', () => {
  let useCase: ModulesPermissionsCreateUseCase;
  let service: ModulesPermissionsCreateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsCreateUseCase,
        {
          provide: ModulesPermissionsCreateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<ModulesPermissionsCreateUseCase>(
      ModulesPermissionsCreateUseCase,
    );
    service = module.get<ModulesPermissionsCreateService>(
      ModulesPermissionsCreateService,
    );
  });

  it('debería crear un módulo de permisos correctamente', async () => {
    const dto: CreateModulesPermissionsRequestDto = {
      name: 'modulo de usuarios',
      isActive: false,
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(ModulesPermissionsResponseDto);
    expect(result.message).toBe('Módulo de permisos creado correctamente');
  });
});
