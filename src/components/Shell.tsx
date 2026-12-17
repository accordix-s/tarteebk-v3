"use client";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
export default function Shell({title,sub,children,active}:{title:string,sub:string,children:React.ReactNode,active:string}){
 const {language,toggleLanguage,isRTL}=useTranslation(); const ar=language==='ar';
 const items=[["dashboard",ar?"لوحة التحويلات":"Dashboard"],["transfers",ar?"التحويلات":"Transfers"],["matching",ar?"المطابقة":"Matching"],["banks",ar?"البنوك":"Banks"],["reports",ar?"التقارير":"Reports"],["users",ar?"المستخدمين":"Users"],["settings",ar?"الإعدادات":"Settings"]];
 return <main dir={isRTL?"rtl":"ltr"} style={{display:"flex",minHeight:"100vh",background:"radial-gradient(900px 500px at 90% -10%,#CFFAFE,transparent),radial-gradient(700px 400px at 0% 110%,#FEF3C7,transparent),#F4F8FB"}}>
 <aside className="side" style={{width:272,background:"linear-gradient(180deg,#06203A,#082A47 55%,#0B4F57)",color:"#fff",padding:22,display:"flex",flexDirection:"column",gap:6,position:"sticky",top:0,height:"100vh"}}>
  <div style={{background:"transparent",padding:4,textAlign:"center",marginBottom:18}}><img src="/logo-transparent.png" alt="Tarteebk ترتيبك" style={{width:"100%",height:112,objectFit:"contain"}}/></div>
  {items.map(([k,l])=><Link key={k} href={"/"+k} style={{padding:"13px 16px",borderRadius:15,background:active===k?"linear-gradient(135deg,#D9A441,#F2CE84)":"transparent",color:active===k?"#082A47":"#DCEBF5",fontWeight:900,fontSize:14,boxShadow:active===k?"0 12px 26px rgba(217,164,65,.4)":"none"}}>{l}</Link>)}
  <div style={{marginTop:"auto",background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.16)",padding:16,borderRadius:20}}><b style={{color:"#F2CE84",fontSize:13}}>{ar?"نسبة المطابقة":"Match Rate"}</b><div style={{fontSize:30,fontWeight:900}}>98.2%</div><div style={{height:9,background:"rgba(255,255,255,.18)",borderRadius:99,overflow:"hidden"}}><div style={{width:"98%",height:"100%",background:"linear-gradient(90deg,#14C8C0,#F2CE84)"}}/></div></div>
 </aside>
 <div style={{flex:1,padding:28,minWidth:0}}>
  <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}><div><h1 style={{fontSize:30}}>{title}</h1><p style={{fontSize:14}}>{sub}</p></div><button onClick={toggleLanguage} className="btn-ghost">{ar?"English":"عربي"}</button></header>
  {children}
 </div><style>{`@media(max-width:900px){.side{display:none!important}}`}</style></main>
}
