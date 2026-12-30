import type { Metadata } from "next";
import "./globals.css";
import "./forms.css";
import "./dashboard.css";
export const metadata:Metadata={title:"Bechedaw — Good things find new homes",description:"A thoughtful corner of Bangladesh to buy and sell pre-loved things."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>;}
