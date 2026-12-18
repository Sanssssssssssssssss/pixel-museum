import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const out = await build({
  absWorkingDir:process.cwd(), entryPoints:['elements.js'], outfile:'../web/kit.js', bundle:true,
  minify:true, target:'es2020', metafile:true, legalComments:'eof'
})
const packages = new Set()
for (const entry of Object.keys(out.metafile.inputs)){
  const match = entry.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)
  if(match) packages.add(match[1])
}
const notices = []
for (const name of [...packages].sort()){
  const dir = 'node_modules/'+name
  const pkg = JSON.parse(fs.readFileSync(dir+'/package.json','utf8'))
  const file = fs.readdirSync(dir).find(x=>/^license(\.\w+)?$/i.test(x))
  const source = file ? dir+'/'+file : name === 'embla-carousel' ? 'embla-LICENSE.txt' : 'node_modules/lit/LICENSE'
  if(!file && !['embla-carousel','@lit-labs/ssr-dom-shim'].includes(name)) throw Error(name)
  const license = fs.readFileSync(source,'utf8').replaceAll('\r','').trim()
  notices.push(name+' '+pkg.version+'\n'+license)
}
fs.writeFileSync('../THIRD_PARTY_NOTICES.txt',notices.join('\n\n---\n\n')+'\n')
console.log('UI bundled with',notices.length,'notices')
