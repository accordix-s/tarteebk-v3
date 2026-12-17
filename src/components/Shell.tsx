"use client";
import Link from "next/link";
import {LayoutDashboard,ArrowLeftRight,GitCompareArrows,Landmark,FileBarChart,Users,Settings,ShieldCheck} from "lucide-react";
import {useTranslation} from "@/lib/i18n";
export default function Shell({title,sub,children,active}:{title:string,sub:string,children:React.ReactNode,active:string}){
 const {language,toggleLanguage,isRTL}=useTranslation(); const ar=language==='ar';
 const items:[string,string,any][]=[["dashboard",ar?"لوحة التحويلات":"Dashboard",LayoutDashboard],["transfers",ar?"التحويلات":"Transfers",ArrowLeftRight],["matching",ar?"المطابقة":"Matching",GitCompareArrows],["banks",ar?"البنوك":"Banks",Landmark],["reports",ar?"التقارير":"Reports",FileBarChart],["users",ar?"المستخدمين":"Users",Users],["settings",ar?"الإعدادات":"Settings",Settings],["admin",ar?"تحكم المالك":"Owner",ShieldCheck]];
 return <main dir={isRTL?"rtl":"ltr"} style={{display:"flex",minHeight:"100vh",background:"#F8FAFC"}}>
 <aside className="side" style={{width:264,background:"linear-gradient(180deg,#0F172A,#111827)",color:"#fff",padding:20,display:"flex",flexDirection:"column",gap:4,position:"sticky",top:0,height:"100vh"}}>
  <div style={{textAlign:"center",marginBottom:14}}><img src="/logo-transparent.png" alt="Tarteebk" style={{width:145,height:145,objectFit:"contain"}}/></div>
  {items.map(([k,l,Icon])=><Link key={k} href={"/"+k} style={{display:"flex",alignItems:"center",gap:11,padding:"12px 14px",borderRadius:12,background:active===k?"#1E293B":"transparent",borderInlineStart:active===k?"3px solid #C69A4B":"3px solid transparent",color:active===k?"#FFFFFF":"#CBD5E1",fontWeight:active===k?800:600,fontSize:14}}><Icon size={19} strokeWidth={1.8} color={active===k?"#C69A4B":"#94A3B8"}/>{l}</Link>)}
  <div style={{marginTop:"auto",background:"#1E293B",border:"1px solid #334155",padding:16,borderRadius:16}}><b style={{color:"#CBD5E1",fontSize:12.5}}>{ar?"نسبة المطابقة":"Match Rate"}</b><div style={{fontSize:30,fontWeight:900}}>98.2%</div><div style={{height:7,background:"#334155",borderRadius:99,overflow:"hidden"}}><div style={{width:"98%",height:"100%",background:"#C69A4B"}}/></div></div>
 </aside>
 <div style={{flex:1,padding:28,minWidth:0}}>
  <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}><div><h1 style={{fontSize:29,color:"#0F172A"}}>{title}</h1><p style={{fontSize:14}}>{sub}</p></div><button onClick={toggleLanguage} className="btn-ghost">{ar?"English":"عربي"}</button></header>
  {children}
 </div><style>{`@media(max-width:900px){.side{display:none!important}}`}</style></main>
}
