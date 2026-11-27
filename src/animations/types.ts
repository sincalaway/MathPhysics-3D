export type Quality = 'low' | 'medium' | 'high';

export type AnimationProps = {
  params: Record<string, number>;
  progress: number;
  quality: Quality;
};
