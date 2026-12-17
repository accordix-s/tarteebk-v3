"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Users(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="users" title={ar?"المستخدمين والمناديب":"Users"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div className="card" style={{marginTop:22,padding:20}}>
 {[["أحمد محمود","ahmed@company.com","مدير مالي"],["سارة علي","sara@company.com","محاسب"],["محمد حسن","mohamed@company.com","مندوب تحصيل"]].map((u,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 0",borderTop:i?"1px solid #EEF3F7":"none"}}><div style={{display:"flex",gap:12,alignItems:"center"}}><div style={{width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,#0E9A9A,#D9A441)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:18}}>{u[0][0]}</div><div><b>{u[0]}</b><div style={{fontSize:13,color:"#64748B"}}>{u[1]}</div></div></div><span className="badge">{u[2]}</span></div>)}
</div><button className="btn-gold" style={{marginTop:16}}>+ {ar?"إضافة مستخدم":"Add User"}</button>
</Shell>
}
