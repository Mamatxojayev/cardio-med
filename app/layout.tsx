import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
export const metadata: Metadata = { title: 'CARDIO MED — Sog‘liq uchun zamonaviy yechim', description: 'Shifokorlar, klinikalar va tibbiy xizmatlarni yagona platformada toping.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="uz"><body><Header/>{children}<footer className="footer"><div className="container footer-inner"><div className="brand"><span className="brand-mark">✚</span> CARDIO <b>MED</b></div><span>Sog‘liq uchun zamonaviy yechim</span><span>© 2026 CARDIO MED</span></div><div className="container disclaimer">CARDIO MED tibbiy maslahat yoki tashxis o‘rnini bosmaydi. Tibbiy qarorlar uchun malakali shifokorga murojaat qiling.</div></footer></body></html> }
