import { CriticalResultDetectedEvent } from './critical-result-detected-event';

describe('CriticalResultDetectedEvent', () => {
  it('should be defined', () => {
    expect(new CriticalResultDetectedEvent()).toBeDefined();
  });
});
