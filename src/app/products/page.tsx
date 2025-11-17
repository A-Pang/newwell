import type { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
    title: '产品中心 - 新威尔电池 | 锂电池产品大全',
    description: '查看新威尔电池全系列产品，包括18650锂电池、动力电池组、储能电池等。提供详细技术规格和应用信息，助力您的项目选型。',
    keywords: '18650电池,动力电池组,储能电池,锂电池产品,电池规格',
    openGraph: {
        title: '产品中心 - 新威尔电池',
        description: '全系列锂电池产品，满足不同应用需求',
        type: 'website',
        locale: 'zh_CN',
    },
};

// 获取产品数据
async function getProducts(category?: string) {
    let query = supabase.from('products').select('*').order('created_at', { ascending: false });

    if (category) {
        query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching products:', error);
        return [];
    }
    return data || [];
}

// 获取所有分类
async function getCategories() {
    const { data, error } = await supabase.from('products').select('category').not('category', 'is', null);

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }

    // 去重
    const categories = [...new Set(data.map((item) => item.category))];
    return categories;
}

export default async function ProductsPage({ searchParams }: { searchParams: { category?: string } }) {
    const { category } = searchParams;
    const [products, categories] = await Promise.all([getProducts(category), getCategories()]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 页面标题 */}
            <section className="bg-primary-600 text-white py-16">
                <div className="container-width">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">产品中心</h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">专业锂电池产品系列，满足您的各种应用需求</p>
                    </div>
                </div>
            </section>

            <div className="container-width py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* 侧边栏分类筛选 */}
                    <aside className="lg:w-1/4">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">产品分类</h3>
                            <nav className="space-y-2">
                                <Link href="/products" className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${!category ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'}`}>
                                    全部产品
                                </Link>
                                {categories.map((cat) => (
                                    <Link key={cat} href={`/products?category=${encodeURIComponent(cat)}`} className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${category === cat ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'}`}>
                                        {cat}
                                    </Link>
                                ))}
                            </nav>

                            {/* 快速联系 */}
                            <div className="mt-8 p-4 bg-primary-50 rounded-lg">
                                <h4 className="font-medium text-gray-900 mb-2">需要技术支持？</h4>
                                <p className="text-sm text-gray-600 mb-3">我们的技术专家为您提供专业选型建议</p>
                                <Link href="/contact" className="btn-primary w-full text-center">
                                    立即咨询
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* 产品列表 */}
                    <main className="lg:w-3/4">
                        <div className="mb-6 flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {category ? `${category}` : '全部产品'}
                                <span className="text-lg font-normal text-gray-500 ml-2">共 {products.length} 款产品</span>
                            </h2>
                        </div>

                        {products.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8v4a2 2 0 01-2 2H9a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">暂无产品</h3>
                                <p className="text-gray-500">{category ? '该分类下暂无产品，请查看其他分类' : '暂无可用产品'}</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {products.map((product) => (
                                    <div key={product.id} className="card group hover:shadow-lg transition-all duration-300">
                                        <div className="aspect-w-16 aspect-h-9 bg-gray-100 overflow-hidden">
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.src = '/images/placeholder-battery.jpg';
                                                }}
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="text-sm text-primary-600 font-medium mb-2">{product.category}</div>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{product.name}</h3>
                                            <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                                            {/* 产品规格 */}
                                            <div className="mb-4 space-y-1">
                                                {product.specifications.voltage && (
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-500">电压:</span>
                                                        <span className="font-medium">{product.specifications.voltage}</span>
                                                    </div>
                                                )}
                                                {product.specifications.capacity && (
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-500">容量:</span>
                                                        <span className="font-medium">{product.specifications.capacity}</span>
                                                    </div>
                                                )}
                                                {product.specifications.application && (
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-500">应用:</span>
                                                        <span className="font-medium text-right">{product.specifications.application}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                                <Link href={`/products/${product.id}`} className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                                                    查看详情 →
                                                </Link>
                                                <Link href={`/contact?product=${encodeURIComponent(product.name)}`} className="btn-primary text-xs py-2 px-4">
                                                    查询价格
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 如果有产品，显示联系CTA */}
                        {products.length > 0 && (
                            <div className="mt-12 text-center bg-white rounded-lg p-8 shadow-sm">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">需要定制化解决方案？</h3>
                                <p className="text-gray-600 mb-6">我们的技术团队可以为您定制特殊规格的电池产品，满足您的特殊需求</p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/contact" className="btn-primary">
                                        联系我们
                                    </Link>
                                    <a href="tel:+86-400-888-9999" className="btn-secondary">
                                        电话咨询: +86-400-888-9999
                                    </a>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
