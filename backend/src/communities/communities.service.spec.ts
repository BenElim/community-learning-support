
import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(
      CommunitiesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should retrieve all communities', () => {
    const communities = service.findAll();

    expect(Array.isArray(communities)).toBe(true);
  });

  it('should create a new community', () => {
    const communityData = {
      name: 'Youth Learning Community',
      description: 'Supporting youth education',
      type: 'Education',
    };

    const community = service.create(communityData);

    expect(community).toHaveProperty('id');
    expect(community.name).toBe(communityData.name);
    expect(community.description).toBe(
      communityData.description,
    );
    expect(community.type).toBe(communityData.type);
  });
});
