import { logger } from "../utils/logger.js";

/**
 * Example service to demonstrate business logic decoupling.
 */
export class ExampleService {
  /**
   * Processes some input by reversing and uppercasing it.
   */
  public async processText(input: string, repeat: number = 1): Promise<string> {
    logger.debug({ input, repeat }, "ExampleService.processText called");
    
    // Simulate some async work (e.g. database call or external API)
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const processed = input.split('').reverse().join('').toUpperCase();
    return Array(repeat).fill(processed).join(' ');
  }

  /**
   * Fetches mock dynamic data based on an ID.
   */
  public async getMockData(id: string): Promise<{ id: string, name: string, status: string }> {
    logger.debug({ id }, "ExampleService.getMockData called");
    
    if (!id) {
      throw new Error("ID cannot be empty");
    }

    return {
      id,
      name: `Resource-${id}`,
      status: "active"
    };
  }
}
