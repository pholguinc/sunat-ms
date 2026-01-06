import { Test, TestingModule } from "@nestjs/testing";
import { RolesCreateUseCase } from "../application/use-cases/commands/roles-create.use-case";
import { RolesCreateService } from "../domain/services/commands/roles-create.service";
import { CreateRoleRequestDto } from "../application/dtos/requests/roles-create-request.dto";
import { RolesResponseDto } from "../application/dtos/responses/roles-response.dto";


describe('RolesCreateUseCase', () => {
  let useCase: RolesCreateUseCase;
  let service: RolesCreateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesCreateUseCase,
        {
          provide: RolesCreateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<RolesCreateUseCase>(RolesCreateUseCase);
    service = module.get<RolesCreateService>(RolesCreateService);
  });

  it('debería crear un rol correctamente', async () => {
    const dto: CreateRoleRequestDto = {
      name: 'Admin',
      locationId: 'loc-1',
      isActive: false,
      permissionIds: [
        'perm1',
        'perm2',
      ]
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(RolesResponseDto);
    expect(result.message).toBe('Rol creado correctamente');
  });
});
