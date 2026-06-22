import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let service: jest.Mocked<UsersService>;

  const mockUsersService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get(UsersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a user', async () => {
      const dto = {
        name: 'john',
        email: 'john@gmail.com',
      };

      const res = {
        id: '1',
        ...dto,
      };

      service.create.mockResolvedValue(res);

      expect(await controller.create(dto)).toEqual(res);
      expect(service.create).toHaveBeenCalledWith(dto);
      expect(service.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('find users', () => {
    it('should find all users', async () => {
      const user = [];
      service.findAll.mockResolvedValue(user);

      const users = await controller.findAll();

      expect(service.findAll).toHaveBeenCalledTimes(1);
      expect(users).toEqual(user);
    });
  });
});
