
import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  let service: CommunitiesService;

  const mockCommunitiesService = {
    findAll: jest.fn().mockReturnValue([
      {
        id: 1,
        name: 'Digital Learning Community',
        description: 'Supporting digital education',
        type: 'Education',
      },
    ]),

    create: jest.fn().mockImplementation((data) => ({
      id: 2,
      ...data,
    })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [
        {
          provide: CommunitiesService,
          useValue: mockCommunitiesService,
        },
      ],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );

    service = module.get<CommunitiesService>(
      CommunitiesService,
    );

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should retrieve all communities', () => {
    expect(controller.findAll()).toEqual([
      {
        id: 1,
        name: 'Digital Learning Community',
        description: 'Supporting digital education',
        type: 'Education',
      },
    ]);

    expect(service.findAll).toHaveBeenCalled();
  });

  it('should create a new community', () => {
    const communityData = {
      name: 'Youth Learning Community',
      description: 'Supporting youth education',
      type: 'Education',
    };

    expect(controller.create(communityData)).toEqual({
      id: 2,
      ...communityData,
    });

    expect(service.create).toHaveBeenCalledWith(communityData);
  });
});
