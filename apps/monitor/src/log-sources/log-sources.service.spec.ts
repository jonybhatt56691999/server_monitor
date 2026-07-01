import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { LogSourcesService } from './log-sources.service';
import { LogSource, LogSourceStatus } from './entities/log-source.entity';

describe('LogSourcesService', () => {
  let service: LogSourcesService;
  let repository: jest.Mocked<Repository<LogSource>>;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LogSourcesService,
        {
          provide: getRepositoryToken(LogSource),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<LogSourcesService>(LogSourcesService);
    repository = module.get(getRepositoryToken(LogSource));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a log source with the owner and default status', async () => {
      const dto = {
        name: 'App logs',
        type: 'prometheus' as any,
        config: { endpoint: 'http://localhost:9090' },
      };
      const ownerId = 'owner-1';
      const createdLogSource = {
        id: 'log-1',
        ...dto,
        ownerId,
        status: LogSourceStatus.UNKOWN,
      };

      repository.create.mockReturnValue(createdLogSource as LogSource);
      repository.save.mockResolvedValue(createdLogSource as LogSource);

      const result = await service.create(dto as any, ownerId);

      expect(repository.create).toHaveBeenCalledWith({
        ...dto,
        ownerId,
        status: LogSourceStatus.UNKOWN,
      });
      expect(repository.save).toHaveBeenCalledWith(createdLogSource);
      expect(result).toEqual(createdLogSource);
    });
  });

  describe('findAll', () => {
    it('should return all log sources', async () => {
      const logSources = [{ id: '1' }, { id: '2' }];
      repository.find.mockResolvedValue(logSources as LogSource[]);

      const result = await service.findAll();

      expect(repository.find).toHaveBeenCalled();
      expect(result).toEqual(logSources);
    });
  });

  describe('findOne', () => {
    it('should find a log source by id and owner', async () => {
      const logSource = { id: '1', ownerId: 'owner-1' };
      repository.findOne.mockResolvedValue(logSource as LogSource);

      const result = await service.findOne('1', 'owner-1');

      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: '1', ownerId: 'owner-1' },
      });
      expect(result).toEqual(logSource);
    });
  });

  describe('update', () => {
    it('should update a log source for the matching owner', async () => {
      const updateDto = { name: 'Updated logs' };
      const updateResult = { affected: 1, raw: {} };
      repository.update.mockResolvedValue(updateResult as any);

      const result = await service.update('1', updateDto as any, 'owner-1');

      expect(repository.update).toHaveBeenCalledWith(
        { id: '1', ownerId: 'owner-1' },
        updateDto,
      );
      expect(result).toEqual(updateResult);
    });
  });

  describe('remove', () => {
    it('should delete a log source for the matching owner', async () => {
      const deleteResult = { affected: 1, raw: {} };
      repository.delete.mockResolvedValue(deleteResult as any);

      const result = await service.remove('1', 'owner-1');

      expect(repository.delete).toHaveBeenCalledWith({ id: '1', ownerId: 'owner-1' });
      expect(result).toEqual(deleteResult);
    });
  });
});
