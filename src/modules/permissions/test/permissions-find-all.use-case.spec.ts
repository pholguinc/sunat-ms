import { Test, TestingModule } from '@nestjs/testing';
import { PermissionsFindAllUseCase } from '../application/use-cases/queries/permissions-find-all.use-case';
import { PermissionsFindAllService } from '../domain/services/queries/permissions-find-all.service';
import { PermissionPaginatedRequestDto } from '../application/dtos/requests/permission-paginated-request.dto';
import { PermissionPaginatedResponseDto } from '../application/dtos/responses/permission-paginated-response.dto';
import { PermissionAllResponseDto } from '../application/dtos/responses/permission-all-response.dto';

describe('PermissionsFindAllUseCase', () => {
  let useCase: PermissionsFindAllUseCase;
  let service: PermissionsFindAllService;

  const mockService = {
    execute: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsFindAllUseCase,
        { provide: PermissionsFindAllService, useValue: mockService },
      ],
    }).compile();

    useCase = module.get<PermissionsFindAllUseCase>(PermissionsFindAllUseCase);
    service = module.get<PermissionsFindAllService>(PermissionsFindAllService);
  });

  it('should call service.execute with the correct DTO and return the result', async () => {
    const dto: PermissionPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: 'admin',
    };

    const response: PermissionPaginatedResponseDto = {
      items: [
        {
          id: '1',
          name: 'Admin',
          isActive: true,
          moduleId: 'mod-1',
          createdAt: new Date(),
        } as unknown as PermissionAllResponseDto,
      ],
      currentPage: 1,
      totalPages: 1,
      totalItems: 1,
    };

    mockService.execute.mockResolvedValue(response);

    const result = await useCase.execute(dto);

    expect(service.execute).toHaveBeenCalledWith(dto);
  });
});
