import {createServer} from 'node:http';
import fs from 'node:fs';
const host='127.0.0.1',port=4367;
createServer(async(req,res)=>{try{let data=[];for await(const chunk of req)data.push(chunk);let worker=(await import('../worker/index.js?t='+fs.statSync('worker/index.js').mtimeMs)).default;
let out=await worker.fetch(new Request('http://'+host+':'+port+req.url,{method:req.method,headers:req.headers,...(data.length?{body:Buffer.concat(data)}:{})}),process.env);
res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()))}catch(e){console.error(e.message);res.writeHead(500);res.end('Error')}}).listen(port,host,()=>console.log('Local http://'+host+':'+port))
