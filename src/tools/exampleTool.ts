import { z } from "zod";
import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { validateArgs, withErrorHandling } from "../utils/errors.js";
import { ExampleService } from "../services/exampleService.js";

const processTextArgsSchema = z.object({
  text: z.string().describe("The text to process"),
  repeat: z.number().int().min(1).max(10).optional().describe("Number of times to repeat the output")
});

export function getExampleToolDefinition(): Tool {
  return {
    name: "process_text",
    description: "Processes text by reversing and uppercasing it, optionally repeating the output.",
    inputSchema: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "The text to process"
        },
        repeat: {
          type: "number",
          description: "Number of times to repeat the output (1-10)"
        }
      },
      required: ["text"]
    }
  };
}

export async function handleExampleTool(args: unknown, service: ExampleService) {
  return withErrorHandling("process_text", async () => {
    const { text, repeat } = validateArgs(processTextArgsSchema, args);
    const result = await service.processText(text, repeat);
    
    return {
      content: [
        {
          type: "text",
          text: result
        }
      ]
    };
  });
}
