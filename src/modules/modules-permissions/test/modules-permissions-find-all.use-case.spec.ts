import { Test, TestingModule } from '@nestjs/testing';
import { ModulesPermissionsFindAllUseCase } from '../application/use-cases/queries/modules-permissions-find-all.use-case';
import { ModulesPermissionsFindAllService } from '../domain/services/queries/modules-permissions-find-all.service';
import { ModulesPermissionsPaginatedRequestDto } from '../application/dtos/requests/paginated-roles-request.dto';
import { ModulesPermissionsPaginatedResponseDto } from '../application/dtos/responses/permission-paginated-response.dto';
import { ModulesPermissionsAllResponseDto } from '../application/dtos/responses/permission-all-response.dto';


describe('ModulesPermissionsFindAllUseCase', () => {
  let useCase: ModulesPermissionsFindAllUseCase;
  let service: ModulesPermissionsFindAllService;

  const mockService = {
    execute: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesPermissionsFindAllUseCase,
        { provide: ModulesPermissionsFindAllService, useValue: mockService },
      ],
    }).compile();

    useCase = module.get<ModulesPermissionsFindAllUseCase>(ModulesPermissionsFindAllUseCase);
    service = module.get<ModulesPermissionsFindAllService>(ModulesPermissionsFindAllService);
  });

  it('should call service.execute with the correct DTO and return the result', async () => {
    const dto: ModulesPermissionsPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: 'admin',
    };

    const response: ModulesPermissionsPaginatedResponseDto = {
      items: [
        {
          id: '1',
          name: 'Admin',
          isActive: true,
          locationId: 'loc1',
          createdAt: new Date(),
        } as ModulesPermissionsAllResponseDto,
      ],
      currentPage: 1,
      totalPages: 1,
      totalItems: 1,
    };

    mockService.execute.mockResolvedValue(response);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
    expect(result).toEqual(response);
  });
});
