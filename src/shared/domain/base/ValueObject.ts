/**
 * Base class for Value Objects
 * Value objects are immutable and compared by their properties
 */
export abstract class ValueObject<T> {
    protected readonly props: T;
  
    constructor(props: T) {
      this.props = Object.freeze(props); // Ensure immutability
    }
  
    /**
     * Compare value objects by their properties
     */
    public equals(other: ValueObject<T>): boolean {
      if (!other) return false;
      if (this === other) return true;
  
      return JSON.stringify(this.props) === JSON.stringify(other.props);
    }
  
    /**
     * Get the value
     */
    public get value(): T {
      return this.props;
    }
  }