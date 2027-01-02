
import { Injectable } from '@nestjs/common';

interface Community {
  id: number;
  name: string;
  description: string;
  type: string;
}

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    {
      id: 1,
      name: 'ICT Learning Community',
      description: 'A community for learning information technology.',
      type: 'Technology',
    },
    {
      id: 2,
      name: 'Software Engineering Community',
      description: 'A community for software development learners.',
      type: 'Education',
    },
    {
      id: 3,
      name: 'Digital Skills Community',
      description: 'A community for developing digital skills.',
      type: 'Training',
    },
  ];

  findAll(): Community[] {
    return this.communities;
  }
}
