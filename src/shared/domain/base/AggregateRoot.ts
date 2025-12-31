import { Entity } from './Entity';
import { DomainEvent } from './DomainEvent';

/**
 * AggregateRoot is the root entity of an aggregate
 * 
 * Key Responsibilities:
 * 1. Maintain aggregate boundaries
 * 2. Collect and dispatch domain events
 * 3. Ensure consistency within the aggregate
 * 4. Coordinate changes to child entities
 */
export abstract class AggregateRoot<T = any> extends Entity<T> {
  private _domainEvents: DomainEvent[] = [];
  private _version: number = 0; // For optimistic locking

  constructor(id: string) {
    super(id);
  }

  /**
   * Get all domain events that occurred
   */
  public getDomainEvents(): DomainEvent[] {
    return [...this._domainEvents]; // Return copy to prevent external modification
  }

  /**
   * Add a domain event to the aggregate
   * Events will be published after aggregate is persisted
   */
  protected addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
    this.markModified(); // Mark aggregate as modified
  }

  /**
   * Clear all domain events
   * Called after events are published
   */
  public clearDomainEvents(): void {
    this._domainEvents = [];
  }

  /**
   * Check if aggregate has pending domain events
   */
  public hasDomainEvents(): boolean {
    return this._domainEvents.length > 0;
  }

  /**
   * Get specific type of event
   */
  public getEventsByType<T extends DomainEvent>(eventType: new (...args: any[]) => T): T[] {
    return this._domainEvents.filter(event => event instanceof eventType) as T[];
  }

  /**
   * Version for optimistic locking
   * Incremented on each modification
   */
  public get version(): number {
    return this._version;
  }

  /**
   * Increment version (called when aggregate is modified)
   */
  protected incrementVersion(): void {
    this._version++;
  }

  /**
   * Mark aggregate as modified
   */
  private markModified(): void {
    this.incrementVersion();
  }

  /**
   * Check if two aggregates are the same
   */
  public equals(other: AggregateRoot<T>): boolean {
    if (!other) return false;
    if (this === other) return true;
    return this.id === other.id;
  }

  /**
   * Validate aggregate invariants
   * Override in concrete aggregates to add specific validation
   */
  protected abstract validateInvariants(): void;
}