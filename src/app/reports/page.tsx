"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Reports(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="reports" title={ar?"التقارير":"Reports"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:15,marginTop:22}} className="grid3">
 {[["تقرير المطابقة الشهري","ديسمبر 2026 • 1,284 تحويل","linear-gradient(135deg,#082A47,#0E9A9A)"],["تقرير الفروقات","5 فروقات • 5,400 ج.م","linear-gradient(135deg,#B9821E,#F2CE84)"],["تقرير المناديب","أداء التحصيل لكل مندوب","linear-gradient(135deg,#087F87,#14C8C0)"]].map(([t,d,g],i)=><div key={i} className="card" style={{overflow:"hidden"}}><div style={{height:110,background:g,display:"flex",alignItems:"center",justifyContent:"center",fontSize:44}}>📊</div><div style={{padding:18}}><b>{t}</b><p style={{fontSize:13,marginTop:5}}>{d}</p><button className="btn-navy" style={{marginTop:12,padding:"11px 20px",fontSize:13}}>⬇ PDF</button></div></div>)}
</div><style>{`@media(max-width:850px){.grid3{grid-template-columns:1fr!important}}`}</style>
</Shell>
}
