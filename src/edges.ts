import type { State } from './types';

/**
 * Conditional edges
 */

export const processMessageEdges = (
  state: State,
): 'process-feedback' | 'process-support' | 'process-other' | '__end__' => {
  switch (state.messageType) {
    case 'Feedback':
      return 'process-feedback';
    case 'Support':
      return 'process-support';
    case 'Other':
      return 'process-other';
    default:
      return '__end__';
  }
};

export const processFeedbackEdges = (
  state: State,
): 'feedback-positive' | 'feedback-negative' => {
  return state.feedback.isPositive ? 'feedback-positive' : 'feedback-negative';
};

export const processSupportEdges = (
  state: State,
): 'support-bug' | 'support-question' => {
  return state.support.supportType === 'Bug'
    ? 'support-bug'
    : 'support-question';
};

export const processSupportBugEdges = (
  state: State,
): 'bug-severity-low' | 'bug-severity-medium' | 'bug-severity-heigh' => {
  switch (state.support.bug?.severity) {
    case 'high':
      return 'bug-severity-heigh';
    case 'medium':
      return 'bug-severity-medium';
    default:
      return 'bug-severity-low';
  }
};
