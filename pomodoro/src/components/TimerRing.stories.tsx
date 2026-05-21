import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimerRing } from './TimerRing';

const meta: Meta<typeof TimerRing> = {
  component: TimerRing,
  title: 'Pomodoro/TimerRing',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof TimerRing>;

export const WorkFull: Story = {
  args: {
    progress: 1,
    mode: 'work',
    timeLeft: 25 * 60,
  },
};

export const WorkHalfway: Story = {
  args: {
    progress: 0.5,
    mode: 'work',
    timeLeft: 12 * 60 + 30,
  },
};

export const WorkAlmostDone: Story = {
  args: {
    progress: 0.05,
    mode: 'work',
    timeLeft: 75,
  },
};

export const ShortBreak: Story = {
  args: {
    progress: 0.7,
    mode: 'short-break',
    timeLeft: 3 * 60 + 30,
  },
};

export const LongBreak: Story = {
  args: {
    progress: 0.4,
    mode: 'long-break',
    timeLeft: 9 * 60,
  },
};

export const ZeroTime: Story = {
  args: {
    progress: 0,
    mode: 'work',
    timeLeft: 0,
  },
};
