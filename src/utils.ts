export function getUserFromEmail(email: string) {
  const [_, domain] = email.split('@');
  if (domain) {
    return domailToId[domain];
  }
  return undefined;
}

const domailToId: Record<string, string> = {
  'meta.com': '1',
  'instagram.com': '3',
  'mc-donalds.com': '1231',
};

export const helpcenterResponse = [
  {
    article: 'When to use Dashboards or Notebooks',
    link: 'https://docs.dynatrace.com/docs/analyze-explore-automate/dashboards-and-notebooks/differences-dashboards-notebooks',
  },
  {
    article: 'What is Dynatrace Grail?',
    link: 'https://docs.dynatrace.com/docs/discover-dynatrace/platform/grail/dynatrace-grail',
  },
  {
    article: 'How to ingest data',
    link: 'https://docs.dynatrace.com/docs/discover-dynatrace/platform/openpipeline/getting-started/how-to-ingestion',
  },
];
