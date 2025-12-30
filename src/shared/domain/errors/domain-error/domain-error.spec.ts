import { DomainError } from './domain-error';

describe('DomainError', () => {
  it('should be defined', () => {
    expect(new DomainError()).toBeDefined();
  });
});
