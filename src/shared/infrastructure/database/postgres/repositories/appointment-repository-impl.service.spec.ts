import { Test, TestingModule } from '@nestjs/testing';
import { AppointmentRepositoryImplService } from './appointment-repository-impl.service';

describe('AppointmentRepositoryImplService', () => {
  let service: AppointmentRepositoryImplService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppointmentRepositoryImplService],
    }).compile();

    service = module.get<AppointmentRepositoryImplService>(AppointmentRepositoryImplService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
