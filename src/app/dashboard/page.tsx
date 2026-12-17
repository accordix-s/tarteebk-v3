"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Dashboard(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="dashboard" title={ar?"لوحة التحويلات البنكية":"Dashboard"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:15,marginTop:22}} className="kpis">
 {[["إجمالي التحويلات","1,284","linear-gradient(135deg,#082A47,#0E3A5F)"],["المتطابق","1,261 ✓","linear-gradient(135deg,#087F87,#14C8C0)"],["تحت المراجعة","18","linear-gradient(135deg,#D97706,#F59E0B)"],["فروقات","5","linear-gradient(135deg,#B9821E,#F2CE84)"]].map(([t,v,g],i)=><div key={i} style={{background:g,color:"#fff",padding:20,borderRadius:24,boxShadow:"0 18px 38px rgba(8,42,71,.22)"}}><div style={{fontSize:13,opacity:.9,fontWeight:700}}>{t}</div><div style={{fontSize:30,fontWeight:900,margin:"6px 0"}}>{v}</div><div style={{fontSize:12,opacity:.9}}>↗ {ar?"هذا الشهر":"This month"}</div></div>)}
</div>
<div className="card" style={{marginTop:18,padding:20}}>
 <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}><h3>{ar?"أحدث التحويلات":"Latest Transfers"}</h3><button className="btn-gold" style={{padding:"11px 20px"}}>+ {ar?"استيراد كشف بنك":"Import Statement"}</button></div>
 <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:14,marginTop:12,minWidth:620}}><thead><tr style={{color:"#64748B",fontSize:12}}><th style={{textAlign:"start",padding:10}}>{ar?"البنك":"Bank"}</th><th style={{textAlign:"start"}}>{ar?"المبلغ":"Amount"}</th><th style={{textAlign:"start"}}>{ar?"الفاتورة":"Invoice"}</th><th style={{textAlign:"start"}}>{ar?"الحالة":"Status"}</th></tr></thead>
 <tbody>{[["CIB","125,000 ج.م","INV-1042","متطابق","#059669","#DCFCE7"],["QNB","48,500 ج.م","INV-1043","مراجعة","#D97706","#FEF3C7"],["Banque Misr","92,000 ج.م","INV-1044","متطابق","#059669","#DCFCE7"],["NBE","15,200 ج.م","—","فرق","#DC2626","#FEE2E2"]].map((r,i)=><tr key={i} style={{borderTop:"1px solid #EEF3F7"}}><td style={{padding:13,fontWeight:900}}>🏦 {r[0]}</td><td style={{fontWeight:900}}>{r[1]}</td><td>{r[2]}</td><td><span style={{background:r[5],color:r[4],padding:"6px 13px",borderRadius:99,fontSize:12,fontWeight:900}}>{r[3]}</span></td></tr>)}</tbody></table></div>
</div><style>{`@media(max-width:900px){.kpis{grid-template-columns:1fr 1fr!important}}`}</style>
</Shell>
}
