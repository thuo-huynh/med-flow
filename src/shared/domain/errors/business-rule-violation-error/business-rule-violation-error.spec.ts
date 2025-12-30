import { BusinessRuleViolationError } from './business-rule-violation-error';

describe('BusinessRuleViolationError', () => {
  it('should be defined', () => {
    expect(new BusinessRuleViolationError()).toBeDefined();
  });
});
