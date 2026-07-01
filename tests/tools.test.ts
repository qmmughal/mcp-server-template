import { describe, it, expect, beforeEach } from 'vitest';
import { handleExampleTool, getExampleToolDefinition } from '../src/tools/exampleTool.js';
import { ExampleService } from '../src/services/exampleService.js';

describe('Tools', () => {
  let service: ExampleService;

  beforeEach(() => {
    service = new ExampleService();
  });

  describe('exampleTool', () => {
    it('should return the correct tool definition', () => {
      const def = getExampleToolDefinition();
      expect(def.name).toBe('process_text');
      expect(def.inputSchema.properties).toHaveProperty('text');
    });

    it('should process text correctly', async () => {
      const result = await handleExampleTool({ text: 'hello' }, service);
      expect(result.content[0].type).toBe('text');
      expect(result.content[0].text).toBe('OLLEH');
    });

    it('should repeat text when specified', async () => {
      const result = await handleExampleTool({ text: 'abc', repeat: 2 }, service);
      if (result.content[0].type === 'text') {
        expect(result.content[0].text).toBe('CBA CBA');
      } else {
        throw new Error('Expected text content');
      }
    });

    it('should throw an error for invalid arguments', async () => {
      await expect(handleExampleTool({}, service)).rejects.toThrow();
    });
  });
});
