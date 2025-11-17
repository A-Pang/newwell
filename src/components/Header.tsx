'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            {/* 顶部联系信息栏 */}
            <div className="bg-primary-600 text-white">
                <div className="container-width">
                    <div className="flex justify-between items-center py-2 text-sm">
                        <div className="flex items-center space-x-6">
                            <span className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                <a href="tel:+86-400-888-9999" className="hover:text-primary-200">
                                    +86-400-888-9999
                                </a>
                            </span>
                            <span className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                                <a href="mailto:sales@newwell-battery.com" className="hover:text-primary-200">
                                    sales@newwell-battery.com
                                </a>
                            </span>
                        </div>
                        <div className="hidden md:block">
                            <span>专业锂电池制造商 | 服务全球B2B客户</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 主导航栏 */}
            <nav className="container-width">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">N</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-900">新威尔电池</span>
                            <span className="text-xs text-gray-500">NewWell Battery</span>
                        </div>
                    </Link>

                    {/* 桌面端导航菜单 */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="nav-link">
                            首页
                        </Link>
                        <Link href="/products" className="nav-link">
                            产品中心
                        </Link>
                        <Link href="/contact" className="nav-link">
                            联系我们
                        </Link>
                        <Link href="/#about" className="nav-link">
                            关于我们
                        </Link>
                        <Link href="/contact" className="btn-primary">
                            获取报价
                        </Link>
                    </div>

                    {/* 移动端菜单按钮 */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {/* 移动端导航菜单 */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
                            <Link href="/" className="nav-link block" onClick={() => setIsMenuOpen(false)}>
                                首页
                            </Link>
                            <Link href="/products" className="nav-link block" onClick={() => setIsMenuOpen(false)}>
                                产品中心
                            </Link>
                            <Link href="/contact" className="nav-link block" onClick={() => setIsMenuOpen(false)}>
                                联系我们
                            </Link>
                            <Link href="/#about" className="nav-link block" onClick={() => setIsMenuOpen(false)}>
                                关于我们
                            </Link>
                            <div className="pt-2">
                                <Link href="/contact" className="btn-primary w-full block text-center" onClick={() => setIsMenuOpen(false)}>
                                    获取报价
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
