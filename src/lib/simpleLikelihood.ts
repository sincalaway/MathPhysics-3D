export const LIKELIHOOD_EVENT_CHOICES = [
  { value: 0, label: '转到红色' },
  { value: 1, label: '转到紫色' },
  { value: 2, label: '转到任意颜色' },
] as const;

export type LikelihoodClass = '可能' | '不可能' | '必然';
export type LikelihoodEvent = (typeof LIKELIHOOD_EVENT_CHOICES)[number]['value'];

const COLORS = [
  { key: 'red', label: '红色', color: '#ef6f6c' },
  { key: 'blue', label: '蓝色', color: '#6aa9e9' },
  { key: 'yellow', label: '黄色', color: '#f0c66f' },
  { key: 'green', label: '绿色', color: '#70c69b' },
] as const;

export type LikelihoodSummary = {
  event: LikelihoodEvent;
  eventLabel: string;
  classification: LikelihoodClass;
  explanation: string;
  colors: typeof COLORS;
};

function normalizeEvent(input: number | undefined): LikelihoodEvent {
  // The UI exposes only these discrete events; missing or invalid persisted inputs use the initial event.
  if (input === 0 || input === 1 || input === 2) return input;
  return 0;
}

export function classifySimpleLikelihood(input: number | undefined): LikelihoodSummary {
  const event = normalizeEvent(input);
  const eventLabel = LIKELIHOOD_EVENT_CHOICES[event].label;
  const classification: LikelihoodClass = event === 0 ? '可能' : event === 1 ? '不可能' : '必然';
  const explanation = event === 0
    ? '转盘上有红色格，所以可能转到红色；但还有蓝、黄、绿三种颜色，因此不是必然。'
    : event === 1
      ? '转盘上没有紫色格，所以不可能转到紫色。'
      : '转盘的四格都是颜色，转盘一定会停在红、蓝、黄、绿中的一种，所以转到任意颜色是必然。';
  return { event, eventLabel, classification, explanation, colors: COLORS };
}
