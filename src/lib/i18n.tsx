"use client";
import React,{createContext,useContext,useState} from "react";
const Ctx=createContext<any>(null);
export function LanguageProvider({children}:{children:React.ReactNode}){
 const [language,setLanguage]=useState<'ar'|'en'>('ar');
 const toggleLanguage=()=>setLanguage(l=>l==='ar'?'en':'ar');
 return <Ctx.Provider value={{language,toggleLanguage,isRTL:language==='ar'}}>{children}</Ctx.Provider>
}
export function useTranslation(){const c=useContext(Ctx); if(!c) throw new Error("useTranslation must be used within a LanguageProvider"); return c;}
