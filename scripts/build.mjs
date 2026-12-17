import { mkdirSync,copyFileSync,existsSync } from 'node:fs'
import './assemble.mjs'
mkdirSync('dist/server',{recursive:true})
mkdirSync('dist/.openai',{recursive:true})
copyFileSync('worker/index.js','dist/server/index.js')
if(existsSync('.openai/hosting.json'))copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
