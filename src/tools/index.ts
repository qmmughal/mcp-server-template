import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { ErrorCode, McpError } from "@modelcontextprotocol/sdk/types.js";
import { ExampleService } from "../services/exampleService.js";
import { getExampleToolDefinition, handleExampleTool } from "./exampleTool.js";

export function registerTools(server: Server, service: ExampleService) {
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        getExampleToolDefinition()
      ]
    };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    switch (request.params.name) {
      case "process_text":
        return await handleExampleTool(request.params.arguments, service);
      default:
        throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${request.params.name}`);
    }
  });
}
