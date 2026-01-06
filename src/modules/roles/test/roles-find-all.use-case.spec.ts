import { Test, TestingModule } from '@nestjs/testing';
import { RolesFindAllUseCase } from '../application/use-cases/queries/roles-find-all.use-case';
import { RolesFindAllService } from '../domain/services/queries/roles-find-all.service';
import { RolesPaginatedRequestDto } from '../application/dtos/requests/roles-paginated-request.dto';
import { RolesPaginatedResponseDto } from '../application/dtos/responses/roles-paginated-response.dto';
import { RolesAllResponseDto } from '../application/dtos/responses/roles-all-response.dto';

describe('RolesFindAllUseCase', () => {
  let useCase: RolesFindAllUseCase;
  let service: RolesFindAllService;

  const mockService = {
    execute: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesFindAllUseCase,
        { provide: RolesFindAllService, useValue: mockService },
      ],
    }).compile();

    useCase = module.get<RolesFindAllUseCase>(RolesFindAllUseCase);
    service = module.get<RolesFindAllService>(RolesFindAllService);
  });

  it('should call service.execute with the correct DTO and return the result', async () => {
    const dto: RolesPaginatedRequestDto = {
      page: 1,
      limit: 10,
      search: 'admin',
    };

    const response: RolesPaginatedResponseDto = {
      items: [
        {
          id: '1',
          name: 'Admin',
          isActive: true,
          locationId: 'loc1',
          createdAt: new Date(),
        } as RolesAllResponseDto,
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
