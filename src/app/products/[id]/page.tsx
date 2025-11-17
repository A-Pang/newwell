import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';

// 获取产品数据
async function getProduct(id: string) {
    const { data, error } = await supabase.from('products').select('*').eq('id', id).single();

    if (error || !data) {
        console.error('Error fetching product:', error);
        return null;
    }
    return data;
}

// 获取相关产品
async function getRelatedProducts(category: string, excludeId: string) {
    const { data, error } = await supabase.from('products').select('*').eq('category', category).neq('id', excludeId).limit(3);

    if (error) {
        console.error('Error fetching related products:', error);
        return [];
    }
    return data || [];
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
    const product = await getProduct(params.id);

    if (!product) {
        return {
            title: '产品未找到 - 新威尔电池',
        };
    }

    return {
        title: `${product.name} - 新威尔电池`,
        description: product.description,
        keywords: `${product.category},锂电池,电池规格,${Object.keys(product.specifications).join(',')}`,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.image_url],
            type: 'article',
        },
    };
}

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
    const product = await getProduct(params.id);

    if (!product) {
        notFound();
    }

    const relatedProducts = await getRelatedProducts(product.category, product.id);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 面包屑导航 */}
            <section className="bg-white border-b">
                <div className="container-width py-4">
                    <nav className="flex items-center space-x-2 text-sm text-gray-500">
                        <Link href="/" className="hover:text-primary-600">
                            首页
                        </Link>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                        <Link href="/products" className="hover:text-primary-600">
                            产品中心
                        </Link>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-900">{product.name}</span>
                    </nav>
                </div>
            </section>

            {/* 产品详情 */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        {/* 产品图片 */}
                        <div className="space-y-4">
                            <div className="aspect-w-1 aspect-h-1 bg-white rounded-lg overflow-hidden shadow-sm">
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="w-full h-96 object-cover"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = '/images/placeholder-battery.jpg';
                                    }}
                                />
                            </div>
                        </div>

                        {/* 产品信息 */}
                        <div className="space-y-6">
                            <div>
                                <div className="text-sm text-primary-600 font-medium mb-2">{product.category}</div>
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                                <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
                            </div>

                            {/* 产品规格 */}
                            <div className="bg-white rounded-lg p-6 shadow-sm">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">技术规格</h3>
                                <div className="space-y-3">
                                    {Object.entries(product.specifications).map(([key, value]) => {
                                        const keyMap: { [key: string]: string } = {
                                            voltage: '电压',
                                            capacity: '容量',
                                            application: '应用场景',
                                            cycle_life: '循环寿命',
                                            temperature_range: '工作温度',
                                            power: '功率',
                                            weight: '重量',
                                            dimensions: '尺寸',
                                            charging_time: '充电时间',
                                            discharge_rate: '放电倍率',
                                            efficiency: '效率',
                                            warranty: '质保期',
                                        };

                                        const displayKey = keyMap[key] || key;

                                        return (
                                            <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                                <span className="text-gray-600">{displayKey}:</span>
                                                <span className="font-medium text-gray-900">{value}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 联系咨询 */}
                            <div className="bg-primary-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">需要技术支持？</h3>
                                <p className="text-gray-600 mb-4">我们的技术专家将为您提供详细的技术参数和选型建议</p>
                                <div className="space-y-3">
                                    <Link href={`/contact?product=${encodeURIComponent(product.name)}`} className="btn-primary w-full block text-center">
                                        立即获取报价
                                    </Link>
                                    <div className="flex gap-3">
                                        <a href="tel:+86-400-888-9999" className="btn-secondary flex-1 text-center">
                                            电话咨询
                                        </a>
                                        <a href="mailto:sales@newwell-battery.com" className="btn-secondary flex-1 text-center">
                                            邮件咨询
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 产品详情选项卡 */}
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div className="border-b border-gray-200">
                            <nav className="flex space-x-8 px-6">
                                <button className="py-4 px-1 border-b-2 border-primary-500 text-primary-600 font-medium text-sm">产品详情</button>
                                <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">技术参数</button>
                                <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">应用案例</button>
                            </nav>
                        </div>
                        <div className="p-6">
                            <div className="prose max-w-none">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">产品特点</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">高性能</h4>
                                        <p className="text-gray-600 text-sm">采用先进的锂电芯技术，提供更高的能量密度和更长的循环寿命。</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">安全可靠</h4>
                                        <p className="text-gray-600 text-sm">内置多重安全保护机制，确保使用过程中的安全性和稳定性。</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">环保节能</h4>
                                        <p className="text-gray-600 text-sm">符合国际环保标准，绿色无污染，可循环使用。</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">定制服务</h4>
                                        <p className="text-gray-600 text-sm">提供专业的定制化解决方案，满足不同客户的特殊需求。</p>
                                    </div>
                                </div>

                                <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-8">应用领域</h3>
                                <p className="text-gray-600 mb-4">{product.specifications.application}</p>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="text-sm text-gray-600">如果您需要更多关于该产品的技术信息或定制化服务，请联系我们的技术团队。 我们将为您提供专业的选型建议和技术支持。</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 相关产品 */}
            {relatedProducts.length > 0 && (
                <section className="section-padding bg-white">
                    <div className="container-width">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">相关产品</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedProducts.map((relatedProduct) => (
                                <div key={relatedProduct.id} className="card group hover:shadow-lg transition-shadow">
                                    <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                                        <img
                                            src={relatedProduct.image_url}
                                            alt={relatedProduct.name}
                                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.src = '/images/placeholder-battery.jpg';
                                            }}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="text-sm text-primary-600 font-medium mb-2">{relatedProduct.category}</div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                                        <p className="text-gray-600 mb-4 line-clamp-2">{relatedProduct.description}</p>
                                        <div className="flex justify-between items-center">
                                            <div className="text-sm text-gray-500">
                                                {relatedProduct.specifications.voltage && <span className="mr-4">电压: {relatedProduct.specifications.voltage}</span>}
                                                {relatedProduct.specifications.capacity && <span>容量: {relatedProduct.specifications.capacity}</span>}
                                            </div>
                                            <Link href={`/products/${relatedProduct.id}`} className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                                                查看详情 →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
