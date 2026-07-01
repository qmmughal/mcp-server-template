import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { ListResourcesRequestSchema, ReadResourceRequestSchema, ListResourceTemplatesRequestSchema, ErrorCode, McpError } from "@modelcontextprotocol/sdk/types.js";
import { ExampleService } from "../services/exampleService.js";
import { getExampleResourceTemplates, handleReadExampleResource } from "./exampleResource.js";

export function registerResources(server: Server, service: ExampleService) {
  server.setRequestHandler(ListResourcesRequestSchema, async () => {
    return {
      resources: [] // Static resources would go here
    };
  });

  server.setRequestHandler(ListResourceTemplatesRequestSchema, async () => {
    return {
      templates: getExampleResourceTemplates()
    };
  });

  server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    const uri = request.params.uri;
    
    if (uri.startsWith("mock://data/")) {
      return await handleReadExampleResource(uri, service);
    }
    
    throw new McpError(ErrorCode.InvalidRequest, `Unknown resource URI: ${uri}`);
  });
}
