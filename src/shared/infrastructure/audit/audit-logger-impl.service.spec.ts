import { Test, TestingModule } from '@nestjs/testing';
import { AuditLoggerImplService } from './audit-logger-impl.service';

describe('AuditLoggerImplService', () => {
  let service: AuditLoggerImplService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuditLoggerImplService],
    }).compile();

    service = module.get<AuditLoggerImplService>(AuditLoggerImplService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
