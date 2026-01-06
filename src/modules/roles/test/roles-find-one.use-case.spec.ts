import { Test, TestingModule } from '@nestjs/testing';
import { RolesFindOneUseCase } from '../application/use-cases/queries/roles-find-one.use-case';
import { RolesFindOneService } from '../domain/services/queries/roles-find-one.service';
import { RolesEntity } from '../domain/entities/roles.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('RolesFindOneUseCase', () => {
  let useCase: RolesFindOneUseCase;
  let service: RolesFindOneService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesFindOneUseCase,
        {
          provide: RolesFindOneService,
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile();

    useCase = module.get<RolesFindOneUseCase>(RolesFindOneUseCase);
    service = module.get<RolesFindOneService>(RolesFindOneService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería retornar un rol correctamente', async () => {
    const role: RolesEntity = {
        id: '1',
        name: 'Admin',
        isActive: true,
        locationId: 'loc1',
        createdAt: new Date(),
        updatedAt: null
    };
    (service.execute as jest.Mock).mockResolvedValue(role);

    const result = await useCase.execute('1');

    expect(service.execute).toHaveBeenCalledWith('1');
    expect(result).toEqual(role);
  });

  it('debería lanzar NotFoundException si el rol no existe', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new NotFoundException());

    await expect(useCase.execute('1')).rejects.toThrow(NotFoundException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });

  it('debería lanzar BadRequestException si el rol está inactivo o sin location', async () => {
    (service.execute as jest.Mock).mockRejectedValue(new BadRequestException());

    await expect(useCase.execute('1')).rejects.toThrow(BadRequestException);
    expect(service.execute).toHaveBeenCalledWith('1');
  });
});
