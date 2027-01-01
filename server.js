const express=require('express');
const path=require('path');
const app=express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname,'public')));
app.post('/api/generate',async(req,res)=>{
  const {notes,subject}=req.body;
  if(!notes)return res.status(400).json({error:'Paste notes first'});
  const prompt=`You are StudyPadi for Nigerian students. Subject: ${subject}. From these notes make: 1) Simple Summary 2) 10 Quiz Questions with Answers 3) 8 Flashcards (Q/A) 4) 5 WAEC/JAMB style questions with answers. Use clear headings. Notes: ${notes}`;
  try{
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
    const d=await r.json();
    const text=d.candidates?.[0]?.content?.parts?.[0]?.text||JSON.stringify(d);
    res.json({result:text});
  }catch(e){res.status(500).json({error:e.message});}
});
app.get('/health',(req,res)=>res.json({ok:true,app:'StudyPadi'}));
app.listen(process.env.PORT||3000,()=>console.log('StudyPadi running'));
