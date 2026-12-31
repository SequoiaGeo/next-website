module.exports = { ci: {
  collect: {
    url: ["/", "/contact", "/hvac-seo", "/local-seo-fresno"].map(path => "http://127.0.0.1:3947" + path),
    startServerCommand: "npm run start -- -H 127.0.0.1 -p 3947",
    startServerReadyPattern: "Ready in",
    numberOfRuns: 1,
    settings: {onlyCategories: ["performance","accessibility","seo","best-practices"]}
  },
  assert: { assertions: {
    "http-status-code": "error",
    "categories:performance": ["warn",{minScore:0.85}],
    "categories:accessibility": ["warn",{minScore:0.95}],
    "categories:seo": ["error",{minScore:0.9}],
    "largest-contentful-paint": ["warn",{maxNumericValue:2500}],
    "total-blocking-time": ["warn",{maxNumericValue:200}],
    "cumulative-layout-shift": ["warn",{maxNumericValue:0.1}]
  }}
}};
