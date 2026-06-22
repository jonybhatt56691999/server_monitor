import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository, DeleteResult } from 'typeorm';

import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;
  let repository: jest.Mocked<Repository<User>>;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOneBy: jest.fn(),
    findOneByOrFail: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get(getRepositoryToken(User));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a user', async () => {
      const dto = {
        name: 'John',
        email: 'john@test.com',
      };

      const user = {
        id: '1',
        ...dto,
      };

      repository.create.mockReturnValue(user as User);
      repository.save.mockResolvedValue(user as User);

      const result = await service.create(dto as any);

      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(repository.save).toHaveBeenCalledWith(user);
      expect(result).toEqual(user);
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const users = [
        { id: '1', name: 'John' },
        { id: '2', name: 'Jane' },
      ];

      repository.find.mockResolvedValue(users as User[]);

      const result = await service.findAll();

      expect(repository.find).toHaveBeenCalled();
      expect(result).toEqual(users);
    });
  });

  describe('findOne', () => {
    it('should return one user', async () => {
      const user = {
        id: '1',
        name: 'John',
      };

      repository.findOneByOrFail.mockResolvedValue(user as User);

      const result = await service.findOne('1');

      expect(repository.findOneByOrFail).toHaveBeenCalledWith({
        id: '1',
      });
      expect(result).toEqual(user);
    });
  });

  // describe('update', () => {
  //   it('should update and return the user', async () => {
  //     const user = {
  //       id: '1',
  //       name: 'John',
  //       email: 'john@test.com',
  //     };

  //     const updateDto = {
  //       name: 'Johnny',
  //     };

  //     const updatedUser = {
  //       ...user,
  //       ...updateDto,
  //     };

  //     repository.findOneBy.mockResolvedValue(user as User);
  //     repository.save.mockResolvedValue(updatedUser as User);

  //     const result = await service.update('1', updateDto as any);

  //     expect(repository.findOneBy).toHaveBeenCalledWith({
  //       id: '1',
  //     });
  //     expect(repository.save).toHaveBeenCalledWith(updatedUser);
  //     expect(result).toEqual(updatedUser);
  //   });

  //   it('should throw NotFoundException if user does not exist', async () => {
  //     repository.findOneBy.mockResolvedValue(null);

  //     await expect(service.update('1', {} as any)).rejects.toThrow(
  //       NotFoundException,
  //     );
  //   });
  // });

  describe('remove', () => {
    it('should delete a user', async () => {
      const deleteResult: DeleteResult = {
        raw: {},
        affected: 1,
      };

      repository.delete.mockResolvedValue(deleteResult);

      const result = await service.remove('1');

      expect(repository.delete).toHaveBeenCalledWith('1');
      expect(result).toEqual(deleteResult);
    });
  });
});
