/**
 * Base Entity class
 * All entities must have an identity
 */
export abstract class Entity<T = any> {
    protected readonly _id: string;
    protected readonly _createdAt: Date;
    protected _updatedAt: Date;
  
    constructor(id: string) {
      this._id = id;
      this._createdAt = new Date();
      this._updatedAt = new Date();
    }
  
    public get id(): string {
      return this._id;
    }
  
    public get createdAt(): Date {
      return this._createdAt;
    }
  
    public get updatedAt(): Date {
      return this._updatedAt;
    }
  
    /**
     * Update the updatedAt timestamp
     */
    protected touch(): void {
      this._updatedAt = new Date();
    }
  
    /**
     * Check equality based on ID
     */
    public equals(other: Entity<T>): boolean {
      if (!other) return false;
      if (this === other) return true;
      return this._id === other._id;
    }
  
    /**
     * Check if entity is new (not persisted yet)
     */
    public isNew(): boolean {
      // Can be implemented based on your persistence strategy
      // For example, check if ID is temporary or if createdAt is very recent
      return false;
    }
  }