import { defineConfig } from 'cypress';
import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';

export default defineConfig({
  e2e: {
    viewportWidth: 1025,
    viewportHeight: 768,
    ...nxE2EPreset(__dirname),
  },
});
