"use client";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Settings(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="settings" title={ar?"الإعدادات":"Settings"} sub={ar?"ترتيبك — التحويلات البنكية":"Tarteebk Bank Transfers"}>
<div className="card" style={{marginTop:22,padding:24,maxWidth:640}}>
 <img src="/logo-transparent.png" alt="Tarteebk" style={{height:120,width:"100%",objectFit:"contain"}}/>
 <div style={{display:"flex",flexDirection:"column",gap:15,marginTop:16}}>
  <div><label>{ar?"اسم الشركة":"Company"}</label><input className="input" style={{marginTop:8}} defaultValue="شركة الأمل للتجارة"/></div>
  <div><label>{ar?"البريد الإلكتروني":"Email"}</label><input className="input" style={{marginTop:8}} defaultValue="name@company.com"/></div>
  <button className="btn-teal" style={{width:"fit-content"}}>💾 {ar?"حفظ التغييرات":"Save"}</button>
 </div>
</div>
</Shell>
}
