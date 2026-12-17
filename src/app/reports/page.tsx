"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Reports(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="reports" title={ar?"التقارير":"Reports"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:15,marginTop:22}} className="grid3">
 {[["تقرير المطابقة الشهري","ديسمبر 2026 • 1,284 تحويل • نجاح 99.8%","/report-matching.webp"],["تقرير الفروقات المالية","5 فروقات معلقة • 5,400 ج.م للتسوية","/report-differences.webp"],["تقرير أداء المناديب","أداء التحصيل لكل مندوب • التزام 94%","/report-collectors.webp"]].map(([t,d,img],i)=><article key={i} className="card" style={{overflow:"hidden",borderRadius:18,boxShadow:"0 18px 45px rgba(6,30,51,.14)"}}><div style={{position:"relative",height:195}}><img src={img} alt={t} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/><div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 35%,rgba(6,30,51,.85))"}}/><b style={{position:"absolute",bottom:14,insetInlineStart:18,color:"#fff",fontSize:19}}>{t}</b></div><div style={{padding:20}}><p style={{fontSize:13.5}}>{d}</p><div style={{display:"flex",gap:10,marginTop:16}}><button className="btn-navy" style={{flex:1}}>⬇ تحميل PDF</button><button className="btn-ghost">Excel</button></div></div></article>)}
</div><style>{`@media(max-width:850px){.grid3{grid-template-columns:1fr!important}}`}</style>
</Shell>
}
