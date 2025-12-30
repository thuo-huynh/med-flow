import { Test, TestingModule } from '@nestjs/testing';
import { RabbitMqconsumerService } from './rabbit-mqconsumer.service';

describe('RabbitMqconsumerService', () => {
  let service: RabbitMqconsumerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RabbitMqconsumerService],
    }).compile();

    service = module.get<RabbitMqconsumerService>(RabbitMqconsumerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
