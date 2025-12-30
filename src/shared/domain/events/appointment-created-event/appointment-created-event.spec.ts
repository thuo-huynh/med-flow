import { AppointmentCreatedEvent } from './appointment-created-event';

describe('AppointmentCreatedEvent', () => {
  it('should be defined', () => {
    expect(new AppointmentCreatedEvent()).toBeDefined();
  });
});
