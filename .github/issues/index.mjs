// Aggregated, ordered issue backlog for Operotter.design.
// Order here is the canonical order; keys must be sequential OPR-001..OPR-0NN.

import canvas from './seed-canvas.mjs';
import agents from './seed-agents.mjs';
import design from './seed-design.mjs';
import github from './seed-github.mjs';
import platform from './seed-platform.mjs';

export const ISSUES = [...canvas, ...agents, ...design, ...github, ...platform];
