import { Test, TestingModule } from '@nestjs/testing';
import { RabbitMqpublisherService } from './rabbit-mqpublisher.service';

describe('RabbitMqpublisherService', () => {
  let service: RabbitMqpublisherService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RabbitMqpublisherService],
    }).compile();

    service = module.get<RabbitMqpublisherService>(RabbitMqpublisherService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
