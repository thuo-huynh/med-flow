import { RabbitMqconfig } from './rabbit-mqconfig';

describe('RabbitMqconfig', () => {
  it('should be defined', () => {
    expect(new RabbitMqconfig()).toBeDefined();
  });
});
