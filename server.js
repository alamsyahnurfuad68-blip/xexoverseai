import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.use(helmet({contentSecurityPolicy:false}));
app.use(express.json({limit:'2mb'}));
app.use('/api/',rateLimit({windowMs:60000,limit:Number(process.env.RATE_LIMIT_PER_MINUTE||8),standardHeaders:true,legacyHeaders:false}));
const client = process.env.OPENAI_API_KEY ? new OpenAI({apiKey:process.env.OPENAI_API_KEY}) : null;
app.post('/api/chat',async(req,res)=>{
 try {
  if(!client) return res.status(503).json({error:'API belum dikonfigurasi. Tambahkan OPENAI_API_KEY di environment hosting.'});
  const message=String(req.body?.message||'').trim();
  if(!message) return res.status(400).json({error:'Pesan tidak boleh kosong.'});
  const response=await client.responses.create({model:process.env.OPENAI_MODEL||'gpt-6.2-sol',input:message});
  res.json({text:response.output_text||'Belum ada jawaban.'});
 } catch(err){console.error(err);res.status(500).json({error:'Terjadi kendala saat menghubungi AI.'});}
});
app.use(express.static(path.join(root,'dist')));
app.get('*',(_req,res)=>res.sendFile(path.join(root,'dist','index.html')));
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log('XexoVerse AI running on '+port));