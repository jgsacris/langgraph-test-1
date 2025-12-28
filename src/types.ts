import { Annotation } from '@langchain/langgraph';

export type MessageType = 'Feedback' | 'Support' | 'Spam' | 'Other';

export type SupportType = 'Bug' | 'TechnicalQuesiton';

export type Message = {
  sender: string;
  message: string;
};

export type Feedback = {
  userId?: string;
  text: string;
  isPossitive: boolean;
};

export type Support = {
  userId?: string;
  supportType: SupportType;
  bug?: {
    description: string;
    severity: 'high' | 'medium' | 'low';
  };
  techinacalQuestion?: {
    question: string;
    answer?: string;
    links: string[];
    answerFound: boolean;
  };
};

export const graphAnnotation = Annotation.Root({
  message: Annotation<Message>(),
  messageType: Annotation<MessageType>(),
  support: Annotation<Support>(),
  feedback: Annotation<Feedback>(),
});

export type State = typeof graphAnnotation.State;
export type Update = typeof graphAnnotation.Update;
