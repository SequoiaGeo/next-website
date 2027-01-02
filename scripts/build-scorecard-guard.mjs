import {build} from 'esbuild'
// Standalone HTML uses the same Basic verification as the Next homepage.
await build({
  entryPoints:['src/lib/scorecard-client.ts'],bundle:true,platform:'browser',
  outfile:'public/scorecard-assets/guard.js',minify:true,
  define:{'process.env.NODE_ENV':'"production"'}
})
