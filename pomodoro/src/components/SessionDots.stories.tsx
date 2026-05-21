import type { Meta, StoryObj } from '@storybook/react-vite';
import { SessionDots } from './SessionDots';

const meta: Meta<typeof SessionDots> = {
  component: SessionDots,
  title: 'Pomodoro/SessionDots',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof SessionDots>;

export const NoneCompleted: Story = {
  args: {
    completed: 0,
    total: 4,
    mode: 'work',
  },
};

export const TwoCompleted: Story = {
  args: {
    completed: 2,
    total: 4,
    mode: 'work',
  },
};

export const AllCompleted: Story = {
  args: {
    completed: 4,
    total: 4,
    mode: 'work',
  },
};

export const ShortBreakMode: Story = {
  args: {
    completed: 1,
    total: 4,
    mode: 'short-break',
  },
};
