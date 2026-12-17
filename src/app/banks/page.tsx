"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Banks(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="banks" title={ar?"البنوك المربوطة":"Banks"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:15,marginTop:22}} className="grid3">
 {["CIB","QNB Alahli","Banque Misr","National Bank of Egypt","Alex Bank","HSBC Egypt"].map((b,i)=><div key={b} className="card" style={{padding:20,display:"flex",gap:13,alignItems:"center"}}><div style={{width:52,height:52,borderRadius:16,background:i%2?"linear-gradient(135deg,#D9A441,#F2CE84)":"linear-gradient(135deg,#087F87,#14C8C0)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>🏦</div><div><b>{b}</b><div style={{fontSize:12,color:"#059669",fontWeight:900}}>● {ar?"مربوط":"Connected"}</div></div></div>)}
</div><button className="btn-gold" style={{marginTop:18}}>+ {ar?"اربط بنك جديد":"Connect Bank"}</button>
<style>{`@media(max-width:850px){.grid3{grid-template-columns:1fr!important}}`}</style>
</Shell>
}
