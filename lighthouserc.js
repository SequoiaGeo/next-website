module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start',
      startServerReadyPattern: 'Ready',
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/pricing',
        'http://localhost:3000/ai-search-assessment',
        'http://localhost:3000/best-plumbing-marketing-agencies',
        'http://localhost:3000/best-hvac-marketing-agencies',
        'http://localhost:3000/best-roofing-marketing-agencies',
        'http://localhost:3000/best-ai-seo-agencies-home-services',
      ],
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['warn', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
  },
};
