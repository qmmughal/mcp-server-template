import { describe, it, expect, beforeEach } from 'vitest';
import { handleReadExampleResource, getExampleResourceTemplates } from '../src/resources/exampleResource.js';
import { ExampleService } from '../src/services/exampleService.js';

describe('Resources', () => {
  let service: ExampleService;

  beforeEach(() => {
    service = new ExampleService();
  });

  describe('exampleResource', () => {
    it('should return templates', () => {
      const templates = getExampleResourceTemplates();
      expect(templates.length).toBe(1);
      expect(templates[0].uriTemplate).toBe('mock://data/{id}');
    });

    it('should read valid resource URI correctly', async () => {
      const result = await handleReadExampleResource('mock://data/123', service);
      expect(result.contents.length).toBe(1);
      const content = result.contents[0];
      expect(content.uri).toBe('mock://data/123');
      
      if ('text' in content && typeof content.text === 'string') {
        const parsedData = JSON.parse(content.text);
        expect(parsedData.id).toBe('123');
        expect(parsedData.name).toBe('Resource-123');
      } else {
        throw new Error('Expected text content');
      }
    });

    it('should throw an error for invalid URI format', async () => {
      await expect(handleReadExampleResource('mock://invalid/uri', service)).rejects.toThrow();
    });
  });
});
