import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { AIMessageChunk } from '@langchain/core/messages';
import 'dotenv/config';

const model = new ChatGoogleGenerativeAI({
  model: 'gemini-2.5-flash-lite',
  temperature: 0,
});

const systemTemplate = 'Translate the following from English into {language}';
const promptTemplate = ChatPromptTemplate.fromMessages([
  ['system', systemTemplate],
  ['user', '{text}'],
]);

export async function testLLM() {
  console.log('Testing LLM interaction with streaming response...\n');
  try {
    const promptValue = await promptTemplate.invoke({
      language: 'Spanish',
      text: 'Hello, how are you?',
    });
    const stream = await model.stream(promptValue);
    console.log('Streaming response:');
    const chunks: AIMessageChunk[] = [];
    for await (const chunk of stream) {
      chunks.push(chunk);
      process.stdout.write(`${chunk.content}`);
    }
    console.log('\n\nComplete');
  } catch (error) {
    console.error('Error during LLM interaction:', error);
  }
}
