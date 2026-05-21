import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ControlButtons } from './ControlButtons';

const meta: Meta<typeof ControlButtons> = {
  component: ControlButtons,
  title: 'Pomodoro/ControlButtons',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    onToggle: fn(),
    onReset: fn(),
    onSkip: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ControlButtons>;

export const Paused: Story = {
  args: {
    running: false,
    mode: 'work',
  },
};

export const Running: Story = {
  args: {
    running: true,
    mode: 'work',
  },
};

export const PausedShortBreak: Story = {
  args: {
    running: false,
    mode: 'short-break',
  },
};

export const RunningLongBreak: Story = {
  args: {
    running: true,
    mode: 'long-break',
  },
};
