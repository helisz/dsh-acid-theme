/** Host half of the acid-industrial theme bundle; the Client module owns the look and chrome. */
import Schema from '@deepseek-ai/schemastery';

/**
 * Where Trajectory, Context and Fleet open:
 * - bottom: lower half of the main chat column (default)
 * - top: upper half of the main chat column
 * - full: the full chat column (original behavior)
 */
export const Config = Schema.object({
  viewDock: Schema.union(['bottom', 'top', 'full'])
    .default('bottom')
    .description('Placement of Trajectory, Context and Fleet: bottom half, top half, or full chat column')
    .volatile(),
});

export function apply() {}
