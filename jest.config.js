/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable no-undef */

const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

const customJestConfig = {};

module.exports = createJestConfig(customJestConfig);
