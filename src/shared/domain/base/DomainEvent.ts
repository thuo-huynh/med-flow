/**
 * Base class for all domain events
 */
export abstract class DomainEvent {
    public readonly occurredOn: Date;
    public readonly eventId: string;
    public readonly aggregateId: string;
  
    constructor(aggregateId: string) {
      this.eventId = this.generateEventId();
      this.aggregateId = aggregateId;
      this.occurredOn = new Date();
    }
  
    /**
     * Get event name (used for routing in message broker)
     */
    public abstract getEventName(): string;
  
    /**
     * Get event version (for event versioning/migration)
     */
    public getEventVersion(): string {
      return '1.0';
    }
  
    /**
     * Serialize event to JSON
     */
    public toJSON(): any {
      return {
        eventId: this.eventId,
        eventName: this.getEventName(),
        eventVersion: this.getEventVersion(),
        aggregateId: this.aggregateId,
        occurredOn: this.occurredOn.toISOString(),
        payload: this.getPayload(),
      };
    }
  
    /**
     * Get event payload (override in concrete events)
     */
    protected abstract getPayload(): any;
  
    private generateEventId(): string {
      return `evt_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    }
  }