import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  targets: [
    {
      engine: web(),
      app: {
        url: 'http://localhost:3100',
        command: { executable: 'npm', args: ['run', 'dev', '--', '-p', '3100'], reuseExisting: true },
      },
    },
  ],
} satisfies E2EConfig;
