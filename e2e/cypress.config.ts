import { defineConfig } from 'cypress';
import webpack from '@cypress/webpack-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';

const configs = {
  local: {
    baseUrl: 'http://localhost:3000',
    apiUrl: 'http://localhost:8000',
  },
  staging: {
    baseUrl: 'https://staging.aquasage.example.com',
    apiUrl: 'https://staging.aquasage.example.com/api',
  },
  production: {
    baseUrl: 'https://aquasage.example.com',
    apiUrl: 'https://aquasage.example.com/api',
  },
};

export default defineConfig({
  e2e: {
    specPattern: '**/*.feature',
    supportFile: 'cypress/support/e2e.ts',
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        'file:preprocessor',
        createBundler({
          define: {
            global: 'window',
          },
        })
      );
      return config;
    },
    env: {
      ...configs[config.env.configFile || 'local'],
    },
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    viewportWidth: 1280,
    viewportHeight: 720,
  },
}); 