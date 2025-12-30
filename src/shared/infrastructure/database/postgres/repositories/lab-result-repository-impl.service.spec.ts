import { Test, TestingModule } from '@nestjs/testing';
import { LabResultRepositoryImplService } from './lab-result-repository-impl.service';

describe('LabResultRepositoryImplService', () => {
  let service: LabResultRepositoryImplService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LabResultRepositoryImplService],
    }).compile();

    service = module.get<LabResultRepositoryImplService>(LabResultRepositoryImplService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
