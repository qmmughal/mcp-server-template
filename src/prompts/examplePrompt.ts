import { Prompt } from "@modelcontextprotocol/sdk/types.js";
import { withErrorHandling } from "../utils/errors.js";

export function getExamplePromptDefinition(): Prompt {
  return {
    name: "code_review",
    description: "A prompt template for requesting a code review",
    arguments: [
      {
        name: "language",
        description: "The programming language of the code",
        required: true
      },
      {
        name: "focus",
        description: "Specific areas to focus on (e.g., performance, security)",
        required: false
      }
    ]
  };
}

export async function handleGetExamplePrompt(args: Record<string, string> | undefined) {
  return withErrorHandling("get_prompt:code_review", async () => {
    const language = args?.language || "unknown";
    const focus = args?.focus || "general quality and best practices";
    
    return {
      description: `Code review prompt for ${language}`,
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Please review the following ${language} code. Focus specifically on ${focus}. Provide actionable feedback and point out any potential bugs or anti-patterns.`
          }
        }
      ]
    };
  });
}
