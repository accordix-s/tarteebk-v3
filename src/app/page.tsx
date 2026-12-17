"use client";
import {useState} from "react"; import Link from "next/link";
import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Home(){
 const {language,toggleLanguage,isRTL}=useTranslation(); const ar=language==='ar'; const [show,setShow]=useState(false);
 return <main dir={isRTL?"rtl":"ltr"} style={{minHeight:"100vh",background:"radial-gradient(1000px 550px at 85% -10%,#99F6E4,transparent),radial-gradient(800px 500px at -10% 100%,#FDE68A,transparent),linear-gradient(180deg,#F8FCFD,#EEF6F9)"}}>
 <header style={{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.88)",backdropFilter:"blur(14px)",borderBottom:"1px solid #E2EAF2"}}>
  <div style={{maxWidth:1220,margin:"0 auto",padding:"10px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div style={{display:"flex",alignItems:"center",gap:12}}><img src="/logo-transparent.png" alt="Tarteebk ترتيبك" className="logo-img" style={{height:64,width:64,padding:4}}/><div><div style={{fontSize:22,fontWeight:900}}>Tarteebk <span style={{color:"#0E9A9A"}}>ترتيبك</span></div><div style={{fontSize:12,color:"#64748B"}}>{ar?"التحويلات البنكية":"Bank Transfers"}</div></div></div>
   <div style={{display:"flex",gap:10}}><button onClick={toggleLanguage} className="btn-ghost">{ar?"English":"عربي"}</button><Link href="/register" className="btn-gold">{ar?"ابدأ مجاناً":"Start Free"}</Link></div>
  </div></header>
 <section className="hero" style={{maxWidth:1220,margin:"0 auto",padding:"42px 20px 56px",display:"grid",gridTemplateColumns:"1.12fr .88fr",gap:34,alignItems:"start"}}>
  <div>
   <span className="badge">✨ {ar?"منصة #1 لمطابقة التحويلات البنكية في مصر":"#1 Bank Reconciliation in Egypt"}</span>
   <h1 style={{marginTop:18}}>{ar?<>مطابقة تحويلاتك<br/><span style={{background:"linear-gradient(90deg,#0E9A9A,#14C8C0)",WebkitBackgroundClip:"text",color:"transparent"}}>في دقيقتين،</span><br/><span style={{background:"linear-gradient(90deg,#B9821E,#D9A441,#F2CE84)",WebkitBackgroundClip:"text",color:"transparent"}}>مش في يومين.</span></>:<>Match transfers<br/><span style={{color:"#0E9A9A"}}>in 2 minutes,</span><br/><span style={{color:"#D9A441"}}>not 2 days.</span></>}</h1>
   <p style={{marginTop:16,fontSize:17,maxWidth:540}}>{ar?"ارفع كشف البنك، وترتيبك يطابق كل تحويل مع الفاتورة والمندوب تلقائياً، ويطلعلك الفروقات في لوحة واحدة تبهرك.":"Upload your bank statement and auto-match every transfer to invoice and rep."}</p>
   <div className="card" style={{marginTop:24,padding:22,maxWidth:580,background:"linear-gradient(180deg,#fff,#F7FEFE)"}}>
    <div style={{display:"flex",justifyContent:"space-between"}}><b>🏦 {ar?"لوحة المطابقة الحية":"Live Matching Board"}</b><span style={{background:"#DCFCE7",color:"#166534",padding:"5px 12px",borderRadius:99,fontSize:12,fontWeight:900}}>● LIVE 98.2%</span></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginTop:16,textAlign:"center"}}>
     <div style={{background:"linear-gradient(160deg,#ECFDF5,#fff)",padding:16,borderRadius:18}}><div style={{fontSize:24,fontWeight:900,color:"#059669"}}>142 ✓</div><div style={{fontSize:12,color:"#64748B"}}>{ar?"متطابق":"Matched"}</div></div>
     <div style={{background:"linear-gradient(160deg,#FFFBEB,#fff)",padding:16,borderRadius:18}}><div style={{fontSize:24,fontWeight:900,color:"#D97706"}}>3</div><div style={{fontSize:12,color:"#64748B"}}>{ar?"مراجعة":"Review"}</div></div>
     <div style={{background:"linear-gradient(160deg,#ECFEFF,#fff)",padding:16,borderRadius:18}}><div style={{fontSize:24,fontWeight:900,color:"#082A47"}}>2 د</div><div style={{fontSize:12,color:"#64748B"}}>{ar?"وقت المراجعة":"Review Time"}</div></div>
    </div>
    <div style={{height:10,background:"#EEF2F7",borderRadius:99,overflow:"hidden",marginTop:14}}><div style={{height:"100%",width:"98%",background:"linear-gradient(90deg,#0E9A9A,#14C8C0,#D9A441,#F2CE84)"}}/></div>
    <div style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}>{["CIB","QNB","Banque Misr","NBE","Alex Bank"].map(b=><span key={b} style={{background:"#082A47",color:"#fff",padding:"7px 13px",borderRadius:99,fontSize:12,fontWeight:800}}>{b}</span>)}</div>
   </div>
   <div style={{display:"flex",gap:10,marginTop:20,flexWrap:"wrap"}}><Link href="/dashboard" className="btn-teal">🚀 {ar?"شوف الداشبورد":"See Dashboard"}</Link><Link href="/register" className="btn-gold">✨ {ar?"اعمل حساب شركة":"Create Company"}</Link></div>
  </div>
  <div className="card" style={{padding:28,position:"sticky",top:96,background:"rgba(255,255,255,.94)"}}>
   <img src="/logo-transparent.png" alt="Tarteebk ترتيبك" style={{height:132,width:"100%",objectFit:"contain"}}/>
   <h2 style={{fontSize:25,textAlign:"center"}}>{ar?"تسجيل الدخول":"Welcome Back"}</h2>
   <p style={{textAlign:"center",fontSize:14}}>{ar?"ادخل حساب شركتك لمتابعة التحويلات":"Sign in to track transfers"}</p>
   <form style={{marginTop:20,display:"flex",flexDirection:"column",gap:15}} onSubmit={e=>e.preventDefault()}>
    <div><label>{ar?"البريد الإلكتروني":"Email"}</label><input className="input" style={{marginTop:8}} placeholder="name@company.com"/></div>
    <div><label>{ar?"كلمة المرور":"Password"}</label><div style={{position:"relative",marginTop:8}}><input className="input" type={show?"text":"password"} placeholder="••••••••"/><button type="button" onClick={()=>setShow(!show)} style={{position:"absolute",insetInlineEnd:12,top:"50%",transform:"translateY(-50%)",background:"none",fontSize:18}}>👁️</button></div></div>
    <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><label style={{display:"flex",gap:6}}><input type="checkbox"/>{ar?"تذكرني":"Remember me"}</label><Link href="/forgot-password" style={{fontWeight:900,color:"#0E9A9A"}}>{ar?"نسيت كلمة السر؟":"Forgot?"}</Link></div>
    <Link href="/dashboard" className="btn-navy" style={{width:"100%",padding:16,fontSize:16}}>{ar?"دخول لوحة التحويلات ←":"Enter Dashboard →"}</Link>
    <p style={{textAlign:"center",fontSize:14}}>{ar?"معندكش حساب؟ ":"No account? "}<Link href="/register" style={{fontWeight:900,color:"#B9821E"}}>{ar?"اعمل حساب":"Create"}</Link></p>
   </form>
  </div>
 </section>
 <footer style={{textAlign:"center",padding:22,color:"#94A3B8",fontSize:13,background:"#fff",borderTop:"1px solid #E2EAF2"}}>© {new Date().getFullYear()} Tarteebk ترتيبك — {ar?"التحويلات البنكية":"Bank Transfers"}</footer>
 <style>{`@media(max-width:920px){.hero{grid-template-columns:1fr!important}}`}</style></main>
}
