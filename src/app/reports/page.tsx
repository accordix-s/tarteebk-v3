"use client";
import Shell from "@/components/Shell";
import {useTranslation} from "@/lib/i18n";
import {Users,Scale,GitCompareArrows,Download,FileSpreadsheet} from "lucide-react";
export const dynamic="force-dynamic";
function Spark({data,color}:{data:number[],color:string}){
 const max=Math.max(...data),min=Math.min(...data);
 const pts=data.map((v,i)=>`${(i/(data.length-1))*260},${54-((v-min)/(max-min||1))*46}`).join(" ");
 return <svg viewBox="0 0 260 60" style={{width:"100%",height:60}}><polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><polygon points={`0,60 ${pts} 260,60`} fill={color} opacity="0.08"/></svg>;
}
const cards=[
{key:"collectors",icon:Users,color:"#0F766E",bg:"#F0FDFA",title:"تقرير أداء المناديب",en:"Collectors Performance",num:"94%",desc:"معدل التزام التحصيل",data:[82,85,84,88,90,92,94]},
{key:"differences",icon:Scale,color:"#B45309",bg:"#FFFBEB",title:"تقرير الفروقات المالية",en:"Financial Differences",num:"5,400 ج.م",desc:"5 فروقات معلقة بحاجة لتسوية",data:[9,7,8,6,7,5,5]},
{key:"matching",icon:GitCompareArrows,color:"#1E3A8A",bg:"#EFF6FF",title:"تقرير المطابقة الشهري",en:"Monthly Matching",num:"1,284",desc:"تحويل في ديسمبر 2026 • نجاح 99.8%",data:[940,1020,990,1110,1180,1210,1284]}];
async function downloadPdf(c:any){
 const {jsPDF}=await import("jspdf"); const doc=new jsPDF();
 doc.setFontSize(18); doc.text("Tarteebk - "+c.en,14,20);
 doc.setFontSize(12); doc.text("Generated: "+new Date().toLocaleString(),14,32);
 doc.text("Value: "+c.num,14,44); doc.text("Last 7 periods: "+c.data.join(", "),14,56);
 doc.save("tarteebk-"+c.key+".pdf");
}
function downloadExcel(c:any){
 const csv="period,value\n"+c.data.map((v:number,i:number)=>(i+1)+","+v).join("\n");
 const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="tarteebk-"+c.key+".csv"; a.click();
}
export default function Reports(){
 const {language}=useTranslation(); const ar=language==='ar';
 return <Shell active="reports" title={ar?"التقارير":"Reports"} sub={ar?"ترتيبك — التحويلات البنكية والتقارير المالية":"Tarteebk Bank Transfers"}>
 <div className="grid3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20,marginTop:24}}>
 {cards.map(c=>{const Icon=c.icon;return <article key={c.key} className="card" style={{padding:22,borderRadius:16}}>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
   <div><b style={{fontSize:16,color:"#0F172A"}}>{ar?c.title:c.en}</b><p style={{fontSize:13,marginTop:4}}>{c.desc}</p></div>
   <div style={{background:c.bg,borderRadius:12,padding:11}}><Icon size={24} strokeWidth={1.8} color={c.color}/></div>
  </div>
  <div style={{fontSize:34,fontWeight:900,color:"#0F172A",margin:"14px 0 2px"}}>{c.num}</div>
  <Spark data={c.data} color={c.color}/>
  <div style={{display:"flex",gap:10,marginTop:14}}>
   <button onClick={()=>downloadPdf(c)} className="btn-navy" style={{flex:1,display:"flex",gap:7,alignItems:"center",justifyContent:"center"}}><Download size={16}/>PDF</button>
   <button onClick={()=>downloadExcel(c)} className="btn-ghost" style={{display:"flex",gap:7,alignItems:"center"}}><FileSpreadsheet size={16}/>Excel</button>
  </div></article>})}
 </div>
 <style>{`@media(max-width:900px){.grid3{grid-template-columns:1fr!important}}`}</style>
 </Shell>;
}
