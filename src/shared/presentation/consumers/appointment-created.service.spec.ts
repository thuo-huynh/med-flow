import { Test, TestingModule } from '@nestjs/testing';
import { AppointmentCreatedService } from './appointment-created.service';

describe('AppointmentCreatedService', () => {
  let service: AppointmentCreatedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppointmentCreatedService],
    }).compile();

    service = module.get<AppointmentCreatedService>(AppointmentCreatedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
