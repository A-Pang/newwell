import type { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
    title: '新威尔电池 - 专业的锂电池制造商 | B2B电池供应商',
    description: '新威尔电池专注高品质锂电池研发制造，提供18650电池、动力电池组、储能电池等产品。服务全球B2B客户，提供专业技术支持和定制解决方案。',
    keywords: '新威尔电池,18650电池,动力电池组,储能电池,B2B电池供应商,锂电池制造商',
    openGraph: {
        title: '新威尔电池 - 专业的锂电池制造商',
        description: '专注高品质锂电池研发制造，产品涵盖18650电池、动力电池组、储能电池等。',
        type: 'website',
        locale: 'zh_CN',
    },
};

// 获取首页产品数据
async function getFeaturedProducts() {
    const { data, error } = await supabase.from('products').select('*').limit(6).order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching products:', error);
        return [];
    }
    return data || [];
}

export default async function HomePage() {
    const featuredProducts = await getFeaturedProducts();

    return (
        <div className="min-h-screen">
            {/* 英雄区域 */}
            <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative container-width section-padding">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="fade-in">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                专业锂电池
                                <span className="block text-yellow-400">制造商</span>
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">服务全球B2B客户，提供高品质18650电池、动力电池组、储能电池等解决方案</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 font-bold">
                                    查看产品
                                </Link>
                                <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 font-bold">
                                    获取报价
                                </Link>
                            </div>
                        </div>
                        <div className="hidden lg:block fade-in">
                            <div className="relative">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                                    <div className="text-center">
                                        <div className="text-6xl font-bold text-yellow-400 mb-2">15+</div>
                                        <div className="text-lg mb-4">年专业经验</div>
                                        <div className="text-6xl font-bold text-yellow-400 mb-2">10000+</div>
                                        <div className="text-lg mb-4">全球客户</div>
                                        <div className="text-6xl font-bold text-yellow-400 mb-2">99.9%</div>
                                        <div className="text-lg">产品质量保证</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 产品优势 */}
            <section className="section-padding bg-gray-50">
                <div className="container-width">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">为什么选择新威尔电池？</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">我们致力于为客户提供最优质的锂电池产品和服务</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="card text-center p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">品质保证</h3>
                            <p className="text-gray-600">ISO 9001认证生产，严格的质量控制体系，确保每一款产品都符合国际标准</p>
                        </div>

                        <div className="card text-center p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">高性能</h3>
                            <p className="text-gray-600">采用先进的锂电芯技术，提供更高的能量密度和更长的循环寿命</p>
                        </div>

                        <div className="card text-center p-8 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5zm0 1.636a8.114 8.114 0 100 16.228 8.114 8.114 0 000-16.228z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">定制服务</h3>
                            <p className="text-gray-600">提供专业的定制化解决方案，满足不同客户的特殊需求和应用场景</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 热门产品 */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">热门产品</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">精选高品质电池产品，广泛应用于各个行业</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {featuredProducts.map((product) => (
                            <div key={product.id} className="card group hover:shadow-lg transition-shadow">
                                <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                                    <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <div className="p-6">
                                    <div className="text-sm text-primary-600 font-medium mb-2">{product.category}</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                                    <div className="flex justify-between items-center">
                                        <div className="text-sm text-gray-500">
                                            {product.specifications.voltage && <span className="mr-4">电压: {product.specifications.voltage}</span>}
                                            {product.specifications.capacity && <span>容量: {product.specifications.capacity}</span>}
                                        </div>
                                        <Link href={`/products/${product.id}`} className="text-primary-600 hover:text-primary-700 font-medium">
                                            查看详情 →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link href="/products" className="btn-primary">
                            查看全部产品
                        </Link>
                    </div>
                </div>
            </section>

            {/* 应用领域 */}
            <section className="section-padding bg-gray-50">
                <div className="container-width">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">应用领域</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">我们的产品广泛应用于各个行业和领域</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { name: '电动工具', icon: '🔧' },
                            { name: '电动交通工具', icon: '🛵' },
                            { name: '储能系统', icon: '⚡' },
                            { name: '消费电子', icon: '📱' },
                            { name: '工业设备', icon: '🏭' },
                            { name: '医疗设备', icon: '🏥' },
                            { name: '通信基站', icon: '📡' },
                            { name: '航空航天', icon: '✈️' },
                        ].map((item) => (
                            <div key={item.name} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <div className="font-medium text-gray-900">{item.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 关于我们 */}
            <section id="about" className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">关于新威尔电池</h2>
                            <p className="text-lg text-gray-600 mb-6">新威尔电池科技有限公司成立于2008年，是一家专业从事锂电池研发、生产和销售的高新技术企业。我们拥有现代化的生产基地和先进的技术团队，致力于为全球客户提供高品质的锂电池产品和解决方案。</p>
                            <p className="text-lg text-gray-600 mb-8">我们的产品已通过CE、UL、RoHS等国际认证，远销欧美、东南亚等国家和地区，深受客户信赖。我们将继续秉承"品质第一、客户至上"的经营理念，为推动新能源产业发展贡献力量。</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary-600">15+</div>
                                    <div className="text-gray-600">年专业经验</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary-600">500+</div>
                                    <div className="text-gray-600">专业团队</div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:order-first">
                            <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl p-8 text-center">
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <div className="text-4xl font-bold text-primary-600 mb-2">10000+</div>
                                        <div className="text-gray-600">全球客户</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
                                        <div className="text-gray-600">国家和地区</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-bold text-primary-600 mb-2">99.9%</div>
                                        <div className="text-gray-600">客户满意度</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
                                        <div className="text-gray-600">技术支持</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA区域 */}
            <section className="section-padding bg-primary-600 text-white">
                <div className="container-width text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">准备开始您的项目了吗？</h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">我们的专业团队随时为您提供技术支持和定制化解决方案。立即联系我们，获取详细报价和技术咨询。</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 font-bold">
                            联系我们
                        </Link>
                        <a href="tel:+86-400-888-9999" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 font-bold">
                            电话咨询: +86-400-888-9999
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
