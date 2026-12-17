import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
export const metadata={title:"ترتيبك | التحويلات البنكية - Tarteebk",description:"منصة مطابقة التحويلات البنكية للشركات"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ar" dir="rtl"><body><LanguageProvider>{children}</LanguageProvider></body></html>
}
