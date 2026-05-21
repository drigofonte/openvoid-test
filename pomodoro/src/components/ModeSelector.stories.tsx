import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ModeSelector } from './ModeSelector';

const meta: Meta<typeof ModeSelector> = {
  component: ModeSelector,
  title: 'Pomodoro/ModeSelector',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ModeSelector>;

export const WorkMode: Story = {
  args: {
    mode: 'work',
  },
};

export const ShortBreakMode: Story = {
  args: {
    mode: 'short-break',
  },
};

export const LongBreakMode: Story = {
  args: {
    mode: 'long-break',
  },
};
