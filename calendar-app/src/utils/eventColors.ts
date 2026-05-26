import { EventColor } from '../types';

export const COLOR_OPTIONS: { value: EventColor; label: string }[] = [
  { value: 'blue', label: 'Blue' },
  { value: 'red', label: 'Red' },
  { value: 'green', label: 'Green' },
  { value: 'purple', label: 'Purple' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'pink', label: 'Pink' },
  { value: 'indigo', label: 'Indigo' },
  { value: 'orange', label: 'Orange' },
];

export const COLOR_CLASSES: Record<EventColor, { bg: string; text: string; dot: string; light: string; border: string }> = {
  blue:   { bg: 'bg-blue-500',   text: 'text-white',     dot: 'bg-blue-500',   light: 'bg-blue-100 text-blue-800',   border: 'border-blue-500' },
  red:    { bg: 'bg-red-500',    text: 'text-white',     dot: 'bg-red-500',    light: 'bg-red-100 text-red-800',     border: 'border-red-500' },
  green:  { bg: 'bg-green-500',  text: 'text-white',     dot: 'bg-green-500',  light: 'bg-green-100 text-green-800', border: 'border-green-500' },
  purple: { bg: 'bg-purple-500', text: 'text-white',     dot: 'bg-purple-500', light: 'bg-purple-100 text-purple-800', border: 'border-purple-500' },
  yellow: { bg: 'bg-yellow-400', text: 'text-yellow-900', dot: 'bg-yellow-400', light: 'bg-yellow-100 text-yellow-800', border: 'border-yellow-400' },
  pink:   { bg: 'bg-pink-500',   text: 'text-white',     dot: 'bg-pink-500',   light: 'bg-pink-100 text-pink-800',   border: 'border-pink-500' },
  indigo: { bg: 'bg-indigo-500', text: 'text-white',     dot: 'bg-indigo-500', light: 'bg-indigo-100 text-indigo-800', border: 'border-indigo-500' },
  orange: { bg: 'bg-orange-500', text: 'text-white',     dot: 'bg-orange-500', light: 'bg-orange-100 text-orange-800', border: 'border-orange-500' },
};
