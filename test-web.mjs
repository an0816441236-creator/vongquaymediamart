import { preview } from 'vite'
import { spawn } from 'node:child_process'
import { once } from 'node:events'

const server = await preview({preview:{host:'127.0.0.1',port:4188,open:false}})
try {
 const url=server.resolvedUrls.local[0].replace(/\/$/,'')
 const child=spawn('python',['verify.py',url],{stdio:'inherit'})
 const [code]=await once(child,'exit')
 process.exitCode=code ?? 1
} finally { await server.close() }

