import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            {/* 主要内容区域 */}
            <div className="container-width">
                <div className="py-16 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* 公司信息 */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center space-x-2 mb-6">
                                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">N</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold">新威尔电池</span>
                                    <span className="text-sm text-gray-400">NewWell Battery</span>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-6 max-w-md">专业的锂电池制造商，专注于高品质电池产品的研发、生产和销售。产品广泛应用于电动工具、储能系统、电动交通工具等领域，为全球B2B客户提供可靠的动力解决方案。</p>
                            <div className="space-y-3">
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 mr-3 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                    <div>
                                        <div className="font-medium">服务热线</div>
                                        <a href="tel:+86-400-888-9999" className="text-primary-400 hover:text-primary-300">
                                            +86-400-888-9999
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 mr-3 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                    <div>
                                        <div className="font-medium">商务邮箱</div>
                                        <a href="mailto:sales@newwell-battery.com" className="text-primary-400 hover:text-primary-300">
                                            sales@newwell-battery.com
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <svg className="w-5 h-5 mr-3 text-primary-400 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    <div>
                                        <div className="font-medium">公司地址</div>
                                        <div className="text-gray-300">中国广东省深圳市南山区科技园</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 快速链接 */}
                        <div>
                            <h3 className="text-lg font-semibold mb-6">快速链接</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        首页
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        产品中心
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        联系我们
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#about" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        关于我们
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* 产品分类 */}
                        <div>
                            <h3 className="text-lg font-semibold mb-6">产品分类</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/products?category=18650系列" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        18650系列
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products?category=动力电池组" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        动力电池组
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products?category=储能电池" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        储能电池
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products?category=26650系列" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        26650系列
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products?category=替代电池" className="text-gray-300 hover:text-primary-400 transition-colors">
                                        替代电池
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* 底部版权信息 */}
            <div className="border-t border-gray-800">
                <div className="container-width">
                    <div className="py-6 px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="text-gray-400 text-sm mb-4 md:mb-0">
                                <p>&copy; 2024 新威尔电池科技有限公司. 保留所有权利.</p>
                            </div>
                            <div className="flex space-x-6 text-sm">
                                <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                                    隐私政策
                                </Link>
                                <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                                    服务条款
                                </Link>
                                <Link href="/sitemap" className="text-gray-400 hover:text-primary-400 transition-colors">
                                    网站地图
                                </Link>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-800 text-center">
                            <p className="text-gray-500 text-xs">
                                粤ICP备2024123456号-1 |<span className="mx-2">|</span>
                                营业执照：91440300MA5XXXXXX
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
