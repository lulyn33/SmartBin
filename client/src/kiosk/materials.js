import { IconBottle, IconCylinder, IconGlassFull, IconNews, IconBox } from '@tabler/icons-react';

// Each material goes into its own physical slot on the bin. The slot number
// is what the bin lights up; colour helps customers find it at a glance.
// co2 is a rough per-item saving in kg, shown only as an approximate figure.
export const MATERIALS = {
  Plastic:   { slot: 1, color: '#0b7a3e', tint: '#e3f4ea', icon: IconBottle,    co2: 0.08 },
  Metal:     { slot: 2, color: '#c2410c', tint: '#fdeee4', icon: IconCylinder,  co2: 0.17 },
  Glass:     { slot: 3, color: '#0e7490', tint: '#e0f3f7', icon: IconGlassFull, co2: 0.3 },
  Paper:     { slot: 4, color: '#7c5a1e', tint: '#f6efe1', icon: IconNews,      co2: 0.05 },
  Cardboard: { slot: 4, color: '#7c5a1e', tint: '#f6efe1', icon: IconBox,       co2: 0.05 },
};

export const ACCEPTED_ON_HOME = [
  { key: 'Plastic', points: 10 },
  { key: 'Metal', points: 15 },
  { key: 'Glass', points: 20 },
  { key: 'Cardboard', points: 7 },
];

export function materialOf(name) {
  return MATERIALS[name] || MATERIALS.Plastic;
}
