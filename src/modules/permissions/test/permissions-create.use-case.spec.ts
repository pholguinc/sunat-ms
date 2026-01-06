import { Test, TestingModule } from "@nestjs/testing";
import { PermissionsCreateUseCase } from "../application/use-cases/commands/permissions-create.use-case";
import { PermissionsCreateService } from "../domain/services/commands/permissions-create.service";
import { CreatePermissionRequestDto } from "../application/dtos/requests/permission-create-request.dto";


describe('PermissionsCreateUseCase', () => {
  let useCase: PermissionsCreateUseCase;
  let service: PermissionsCreateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsCreateUseCase,
        {
          provide: PermissionsCreateService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<PermissionsCreateUseCase>(PermissionsCreateUseCase);
    service = module.get<PermissionsCreateService>(PermissionsCreateService);
  });

  it('debería crear un permiso correctamente', async () => {
    const dto: CreatePermissionRequestDto = {
        name: 'Admin', 
        slug: 'admin',
        moduleId: 'mod-1',
        isActive: false
    };
    (service.execute as jest.Mock).mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
  });
});
