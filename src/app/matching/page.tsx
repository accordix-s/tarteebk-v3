"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Matching(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="matching" title={ar?"المطابقة التلقائية":"Matching"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:15,marginTop:22}} className="grid3">
 <div className="card" style={{padding:24,textAlign:"center"}}><div style={{fontSize:42}}>✅</div><div style={{fontSize:30,fontWeight:900,color:"#059669"}}>1,261</div><p style={{fontSize:13}}>{ar?"متطابق تلقائياً":"Auto matched"}</p></div>
 <div className="card" style={{padding:24,textAlign:"center"}}><div style={{fontSize:42}}>⚠️</div><div style={{fontSize:30,fontWeight:900,color:"#D97706"}}>18</div><p style={{fontSize:13}}>{ar?"محتاج مراجعة":"Needs review"}</p></div>
 <div style={{padding:24,textAlign:"center",borderRadius:26,background:"linear-gradient(150deg,#06203A,#0B6B6B)",color:"#fff"}}><div style={{fontSize:42}}>⚡</div><div style={{fontSize:30,fontWeight:900,color:"#F2CE84"}}>98.2%</div><p style={{fontSize:13,color:"#CDEFF0"}}>{ar?"دقة المطابقة":"Accuracy"}</p></div>
</div>
<div className="card" style={{marginTop:16,padding:22}}><h3>{ar?"ازاي المطابقة شغالة؟":"How it works?"}</h3><p style={{marginTop:8}}>1️⃣ {ar?"ارفع كشف البنك":"Upload statement"} ← 2️⃣ {ar?"نقارن المبلغ والتاريخ والمرجع":"Compare amount/date/ref"} ← 3️⃣ {ar?"مطابقة تلقائية أو مراجعة":"Auto-match or review"}</p><button className="btn-gold" style={{marginTop:14}}>⚡ {ar?"ابدأ مطابقة جديدة":"Start Matching"}</button></div>
<style>{`@media(max-width:850px){.grid3{grid-template-columns:1fr!important}}`}</style>
</Shell>
}
