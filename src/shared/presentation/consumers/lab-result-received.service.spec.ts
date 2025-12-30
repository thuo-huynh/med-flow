import { Test, TestingModule } from '@nestjs/testing';
import { LabResultReceivedService } from './lab-result-received.service';

describe('LabResultReceivedService', () => {
  let service: LabResultReceivedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LabResultReceivedService],
    }).compile();

    service = module.get<LabResultReceivedService>(LabResultReceivedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
