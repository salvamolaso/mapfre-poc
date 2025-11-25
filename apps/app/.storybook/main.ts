// Reference all stories you want to include in the storybook of this project in "stories"
// Example:
// "../../../libs/YOUR_LIB/**/*.stories.mdx"
// "../../../libs/YOUR_LIB/*.stories.@(ts|tsx)"
// "../../../libs/YOUR_LIB/*.component.ts"

import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: [
    '../src/app/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    'docs/**/*.stories.mdx',
  ],
  addons: ['@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
};

export default config;

// To customize your webpack configuration you can use the webpackFinal field.
// Check https://storybook.js.org/docs/react/builders/webpack#extending-storybooks-webpack-config
// and https://nx.dev/recipes/storybook/custom-builder-configs
