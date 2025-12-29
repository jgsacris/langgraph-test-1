// import { testLLM } from './test-llm';

// testLLM();

import { createGraph } from './graph';

const graph = createGraph();

const response = graph.invoke({
  message: {
    sender: 'me@dynatrace.com',
    message: 'I am not able to log in!',
  },
});
