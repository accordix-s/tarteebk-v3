"use client";
import {useState} from "react";
import Shell from "@/components/Shell"; import {useTranslation} from "@/lib/i18n";
export const dynamic="force-dynamic";
export default function Admin(){
 const {language}=useTranslation(); const ar=language==='ar';
 const [users,setUsers]=useState([
  {name:"Michel Mofeed",username:"michel.owner",role:"مالك المنصة 👑",company:"Tarteebk",status:"نشط"},
  {name:"أحمد محمود",username:"ahmed.finance",role:"مدير مالي",company:"شركة الأمل",status:"نشط"},
  {name:"سارة علي",username:"sara.accountant",role:"محاسب",company:"شركة الأمل",status:"نشط"},
  {name:"محمد حسن",username:"mohamed.rep01",role:"مندوب",company:"شركة الأمل",status:"موقوف"},
 ]);
 const [form,setForm]=useState({name:"",username:"",role:"محاسب",company:""});
 const [msg,setMsg]=useState("أهلاً بيك في ترتيبك 👋 تحويلاتك النهاردة جاهزة للمطابقة");
 const add=()=>{ if(!form.name||!form.username) return; setUsers([{...form,status:"نشط"},...users]); setForm({name:"",username:"",role:"محاسب",company:""}); };
 return <Shell active="admin" title={ar?"تحكم مالك المنصة 👑":"Owner Control"} sub={ar?"انت المتحكم الرسمي الوحيد في كل اليوزرز والشركات":"You are the sole owner controlling all users"}>
  <div style={{background:"linear-gradient(135deg,#06203A,#0B6B6B)",color:"#fff",padding:22,borderRadius:26,marginTop:22,boxShadow:"0 20px 45px rgba(8,42,71,.3)"}}>
   <div style={{fontSize:13,color:"#F2CE84",fontWeight:900}}>👑 {ar?"صلاحيات المالك":"OWNER"}</div>
   <h2 style={{fontSize:26,marginTop:6}}>{ar?"أهلاً بيك يا صاحب المنصة":"Welcome, Platform Owner"}</h2>
   <p style={{color:"#CDEFF0",fontSize:14}}>{ar?"تقدر تعيّن أي يوزرنيم، توقف أي حساب، وتتحكم في كل الشركات من هنا.":"Assign any username, suspend any account, control all companies."}</p>
  </div>

  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:16}} className="grid2">
   <div className="card" style={{padding:20}}>
    <h3>➕ {ar?"تعيين مستخدم جديد":"Create User"}</h3>
    <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:14}}>
     <input className="input" placeholder={ar?"الاسم بالكامل":"Full name"} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
     <input className="input" placeholder={ar?"اليوزرنيم اللي انت تعيّنه - مثال: ahmed.01":"Username you assign"} value={form.username} onChange={e=>setForm({...form,username:e.target.value})} dir="ltr"/>
     <input className="input" placeholder={ar?"اسم الشركة":"Company"} value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
     <select className="input" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
      <option>مدير مالي</option><option>محاسب</option><option>مندوب</option><option>مدير شركة</option><option>مشاهدة فقط</option>
     </select>
     <button onClick={add} className="btn-gold" style={{width:"100%"}}>{ar?"تعيين اليوزر دلوقتي":"Assign User Now"}</button>
    </div>
   </div>

   <div className="card" style={{padding:20}}>
    <h3>💬 {ar?"الرسالة الترحيبية":"Welcome Message"}</h3>
    <p style={{fontSize:13,marginTop:6}}>{ar?"دي الرسالة اللي هتظهر لكل يوزر أول ما يدخل:":"Shown to every user on login:"}</p>
    <textarea className="input" style={{marginTop:12,minHeight:90,resize:"none"}} value={msg} onChange={e=>setMsg(e.target.value)}/>
    <div style={{background:"linear-gradient(90deg,#ECFEFF,#FFFBEB)",border:"1px solid #99F6E4",padding:14,borderRadius:16,marginTop:12,fontSize:14,fontWeight:700}}>👋 {msg}</div>
    <button className="btn-teal" style={{marginTop:12}}>{ar?"حفظ الرسالة الترحيبية":"Save Welcome Message"}</button>
    <div style={{marginTop:16,fontSize:13,color:"#64748B",lineHeight:2}}>
     ✅ {ar?"رسالة ترحيب عند الدخول":"Welcome on login"}<br/>✅ {ar?"رسالة عند إنشاء حساب جديد":"Welcome on new account"}<br/>✅ {ar?"تنبيه عند وجود فروقات":"Alert on differences"}
    </div>
   </div>
  </div>

  <div className="card" style={{marginTop:16,padding:20}}>
   <h3>👥 {ar?"كل المستخدمين في السيستم":"All System Users"} ({users.length})</h3>
   <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:14,marginTop:12,minWidth:680}}>
    <thead><tr style={{color:"#64748B",fontSize:12}}><th style={{textAlign:"start",padding:10}}>{ar?"الاسم":"Name"}</th><th style={{textAlign:"start"}}>Username</th><th style={{textAlign:"start"}}>{ar?"الدور":"Role"}</th><th style={{textAlign:"start"}}>{ar?"الشركة":"Company"}</th><th style={{textAlign:"start"}}>{ar?"الحالة":"Status"}</th><th style={{textAlign:"start"}}>{ar?"تحكمك":"Control"}</th></tr></thead>
    <tbody>{users.map((u,i)=><tr key={i} style={{borderTop:"1px solid #EEF3F7"}}><td style={{padding:12,fontWeight:900}}>{u.name}</td><td dir="ltr" style={{fontWeight:800,color:"#0B6B6B"}}>@{u.username}</td><td>{u.role}</td><td>{u.company}</td><td><span style={{background:u.status==="نشط"?"#DCFCE7":"#FEE2E2",color:u.status==="نشط"?"#166534":"#991B1B",padding:"6px 12px",borderRadius:99,fontSize:12,fontWeight:900}}>{u.status}</span></td><td><button onClick={()=>setUsers(users.map((x,j)=>j===i?{...x,status:x.status==="نشط"?"موقوف":"نشط"}:x))} style={{background:"#F8FAFC",border:"1px solid #E2E8F0",padding:"7px 13px",borderRadius:11,fontWeight:800,fontSize:12}}>{u.status==="نشط"?(ar?"إيقاف":"Suspend"):(ar?"تفعيل":"Activate")}</button></td></tr>)}</tbody>
   </table></div>
  </div>
  <style>{`@media(max-width:850px){.grid2{grid-template-columns:1fr!important}}`}</style>
 </Shell>
}
