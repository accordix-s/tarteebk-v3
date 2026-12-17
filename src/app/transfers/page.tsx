"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Transfers(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="transfers" title={ar?"التحويلات":"Transfers"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div className="card" style={{marginTop:22,padding:20}}><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><input className="input" style={{maxWidth:320}} placeholder={ar?"ابحث بالبنك أو المرجع...":"Search..."}/><button className="btn-teal">⬇ Excel</button><button className="btn-gold">+ {ar?"استيراد":"Import"}</button></div>
<table style={{width:"100%",borderCollapse:"collapse",fontSize:14,marginTop:16}}><tbody>{[["17 Dec","CIB","125,000 ج.م","TR-8821","متطابق"],["17 Dec","QNB","48,500 ج.م","TR-8822","مراجعة"],["16 Dec","NBE","15,200 ج.م","TR-8823","فرق"]].map((r,i)=><tr key={i} style={{borderTop:"1px solid #EEF3F7"}}>{r.map((c,j)=><td key={j} style={{padding:13,fontWeight:j===1||j===2?900:600}}>{c}</td>)}</tr>)}</tbody></table></div>
</Shell>
}
