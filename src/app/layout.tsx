import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: '新威尔电池 - 专业的锂电池制造商',
    description: '新威尔电池专注高品质锂电池研发制造，提供18650电池、动力电池组、储能电池等产品，服务全球B2B客户。',
    keywords: '锂电池,18650电池,动力电池,储能电池,B2B电池供应商',
    authors: [{ name: '新威尔电池' }],
    robots: 'index, follow',
    openGraph: {
        title: '新威尔电池 - 专业的锂电池制造商',
        description: '专注高品质锂电池研发制造，产品涵盖18650电池、动力电池组、储能电池等。',
        type: 'website',
        locale: 'zh_CN',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="zh-CN">
            <body className={inter.className}>
                <Header />
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
