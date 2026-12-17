"use client";
import Link from "next/link"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Register(){
 const {language,toggleLanguage,isRTL}=useTranslation(); const ar=language==='ar';
 return <main dir={isRTL?"rtl":"ltr"} style={{minHeight:"100vh",background:"radial-gradient(900px 500px at 85% -10%,#99F6E4,transparent),radial-gradient(700px 450px at 0% 110%,#FDE68A,transparent),linear-gradient(160deg,#06203A,#0B4F57)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1.05fr",maxWidth:1020,width:"100%",background:"#fff",borderRadius:32,overflow:"hidden",boxShadow:"0 35px 90px rgba(0,0,0,.4)"}} className="authgrid">
  <div style={{background:"linear-gradient(165deg,#06203A,#082A47 55%,#0B6B6B)",padding:34,color:"#fff",display:"flex",flexDirection:"column",justifyContent:"center",gap:16}}>
   <div style={{background:"#fff",borderRadius:24,padding:14}}><img src="/logo-transparent.png" alt="Tarteebk ترتيبك" style={{width:"100%",height:190,objectFit:"contain"}}/></div>
   <h1 style={{fontSize:36}}>{ar?"ابدأ مع ترتيبك اليوم":"Start With Tarteebk"}</h1>
   <p style={{color:"#CDEFF0",fontSize:15}}>{ar?"مطابقة تحويلات بنكية سريعة وآمنة لشركتك، بألوان هويتنا الرسمية.":"Fast secure bank reconciliation in our official identity."}</p>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{["CIB","QNB","Banque Misr","NBE"].map(b=><span key={b} style={{background:"rgba(255,255,255,.14)",padding:"7px 13px",borderRadius:99,fontSize:12,fontWeight:800}}>{b}</span>)}</div>
  </div>
  <div style={{padding:32,position:"relative"}}>
   <button onClick={toggleLanguage} className="btn-ghost" style={{position:"absolute",top:16,insetInlineEnd:16,padding:"9px 15px"}}>{ar?"English":"عربي"}</button>
   <h2 style={{fontSize:27}}>{ar?"ابدأ مع ترتيبك اليوم":"Start With Tarteebk"}</h2>
   <form style={{marginTop:22,display:"flex",flexDirection:"column",gap:15}} onSubmit={e=>e.preventDefault()}>
    <div><label>{ar?"اسم الشركة":"Company"}</label><input className="input" style={{marginTop:8}} placeholder={ar?"شركة الأمل للتجارة":"Company name"}/></div><div><label>{ar?"اسم المسؤول":"Admin"}</label><input className="input" style={{marginTop:8}} placeholder={ar?"اسمك بالكامل":"Full name"}/></div><div><label>{ar?"البريد الإلكتروني":"Email"}</label><input className="input" style={{marginTop:8}} placeholder="name@company.com"/></div><div><label>{ar?"كلمة المرور":"Password"}</label><input className="input" style={{marginTop:8}} type="password" placeholder="••••••••"/></div>
    <button className="btn-teal" style={{width:"100%",padding:16,fontSize:16}}>{ar?"اعمل حساب وابدأ مجاناً":"Create Account Free"}</button>
    <p style={{textAlign:"center",fontSize:14}}>{ar?"عندك حساب؟ ":"Have account? "}<Link href="/login" style={{color:"#0E9A9A",fontWeight:900}}>{ar?"سجل دخول":"Sign in"}</Link></p>
   </form>
  </div>
 </div><style>{`@media(max-width:850px){.authgrid{grid-template-columns:1fr!important}}`}</style></main>
}
