import { ResourceTemplate } from "@modelcontextprotocol/sdk/types.js";
import { withErrorHandling } from "../utils/errors.js";
import { ExampleService } from "../services/exampleService.js";

export function getExampleResourceTemplates(): ResourceTemplate[] {
  return [
    {
      uriTemplate: "mock://data/{id}",
      name: "Mock Data Resource",
      description: "A dynamically generated mock data resource based on ID."
    }
  ];
}

export async function handleReadExampleResource(uri: string, service: ExampleService) {
  return withErrorHandling(`read_resource:${uri}`, async () => {
    // Extract ID from URI: mock://data/{id}
    const match = uri.match(/^mock:\/\/data\/([^/]+)$/);
    if (!match) {
      throw new Error("Invalid resource URI format");
    }
    
    const id = match[1];
    const data = await service.getMockData(id);
    
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(data, null, 2)
        }
      ]
    };
  });
}
