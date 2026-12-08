export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  description: string;
}

export const statsData: StatItem[] = [
  {
    id: "cgpa",
    value: 9.05,
    decimals: 2,
    label: "Academic CGPA",
    description: "Bhagwan Parshuram Institute of Technology (2023–2027)",
  },
  {
    id: "dsa",
    value: 400,
    suffix: "+",
    label: "DSA Solved",
    description: "Problems solved on LeetCode & GeeksforGeeks",
  },
  {
    id: "jobs",
    value: 1000,
    suffix: "+",
    label: "Queued Jobs",
    description: "Load-tested through the OutSkill BullMQ queue at concurrency 15",
  },
  {
    id: "fps",
    value: 60,
    suffix: " FPS",
    label: "Reels Smoothness",
    description: "Smooth short-video feed in Reel Food",
  },
  {
    id: "ml-tuning",
    value: 41.7,
    suffix: "%",
    decimals: 1,
    label: "ML R² Improvement",
    description: "Over the linear baseline, tuned with Optuna",
  },
  {
    id: "tests",
    value: 90,
    suffix: "%+",
    label: "Test Coverage",
    description: "On checkout & auth flows at NK Enterprises (Jest, Vitest, Supertest)",
  },
];
