'use client';

import type { Metadata } from 'next';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
    title: '联系我们 - 新威尔电池 | 技术支持与报价咨询',
    description: '联系新威尔电池技术团队，获取锂电池产品报价和技术支持。提供电话、邮件、在线表单多种联系方式，专业团队为您提供定制化解决方案。',
    keywords: '新威尔电池联系,技术支持,产品报价,锂电池咨询,客户服务',
    openGraph: {
        title: '联系我们 - 新威尔电池',
        description: '专业锂电池技术团队随时为您提供服务',
        type: 'website',
        locale: 'zh_CN',
    },
};

interface FormData {
    name: string;
    company: string;
    phone: string;
    product_interest: string;
    message: string;
}

export default function ContactPage() {
    const searchParams = useSearchParams();
    const [formData, setFormData] = useState<FormData>({
        name: '',
        company: '',
        phone: '',
        product_interest: searchParams.get('product') || '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<Partial<FormData>>({});

    // 产品选项
    const productOptions = ['18650 高容量锂电池', '48V 动力电池组', '18650 动力电池组', '大容量储能电池', '26650 高功率电池', '12V 铅酸电池替代', '定制化解决方案', '其他产品咨询'];

    useEffect(() => {
        const product = searchParams.get('product');
        if (product) {
            setFormData((prev) => ({
                ...prev,
                product_interest: product,
            }));
        }
    }, [searchParams]);

    // 表单验证
    const validateForm = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = '请输入您的姓名';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = '请输入联系电话';
        } else if (!/^1[3-9]\d{9}$/.test(formData.phone) && !/^\+?[\d\s\-()]+$/.test(formData.phone)) {
            newErrors.phone = '请输入有效的联系电话';
        }

        if (!formData.product_interest.trim()) {
            newErrors.product_interest = '请选择感兴趣的产品';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // 提交表单
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const { error } = await supabase.from('leads').insert([formData]);

            if (error) {
                throw error;
            }

            setSubmitStatus('success');
            setFormData({
                name: '',
                company: '',
                phone: '',
                product_interest: '',
                message: '',
            });
            setErrors({});
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // 更新表单数据
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // 清除对应字段的错误
        if (errors[name as keyof FormData]) {
            setErrors((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 页面标题 */}
            <section className="bg-primary-600 text-white py-16">
                <div className="container-width">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">联系我们</h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">我们的技术团队随时为您提供专业的锂电池解决方案和技术支持</p>
                    </div>
                </div>
            </section>

            <div className="container-width py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* 联系信息 */}
                    <div className="lg:col-span-1 space-y-8">
                        {/* 联系卡片 */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6">联系方式</h3>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                                        <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">服务热线</h4>
                                        <p className="text-gray-600">+86-400-888-9999</p>
                                        <p className="text-sm text-gray-500">工作日 9:00-18:00</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                                        <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">商务邮箱</h4>
                                        <p className="text-gray-600">sales@newwell-battery.com</p>
                                        <p className="text-sm text-gray-500">24小时内回复</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                                        <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">公司地址</h4>
                                        <p className="text-gray-600">中国广东省深圳市南山区科技园</p>
                                        <p className="text-sm text-gray-500">欢迎预约参观</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 技术支持 */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">技术支持</h3>
                            <p className="text-gray-600 mb-4">我们的技术团队拥有丰富的锂电池应用经验，为您提供专业的选型建议和技术支持。</p>
                            <div className="space-y-2 text-sm text-gray-500">
                                <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    免费技术选型咨询
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    定制化解决方案
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    24/7 技术热线支持
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    产品样品提供
                                </div>
                            </div>
                        </div>

                        {/* 快速联系 */}
                        <div className="bg-primary-50 rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">需要紧急联系？</h3>
                            <p className="text-gray-600 mb-4 text-sm">如果您有紧急技术问题或需要快速报价，我们的客服团队随时为您服务。</p>
                            <div className="space-y-2">
                                <a href="tel:+86-400-888-9999" className="btn-primary w-full block text-center">
                                    立即致电
                                </a>
                                <a href="mailto:sales@newwell-battery.com" className="btn-secondary w-full block text-center">
                                    发送邮件
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* 联系表单 */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">获取报价与技术咨询</h2>
                                <p className="text-gray-600">请填写以下信息，我们的销售工程师将在24小时内与您联系</p>
                            </div>

                            {/* 提交状态 */}
                            {submitStatus === 'success' && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <div>
                                            <h4 className="text-green-800 font-medium">提交成功！</h4>
                                            <p className="text-green-700 text-sm">感谢您的咨询，我们的销售工程师将在24小时内与您联系。</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <div>
                                            <h4 className="text-red-800 font-medium">提交失败</h4>
                                            <p className="text-red-700 text-sm">网络错误，请稍后重试或直接致电联系我们。</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="form-label">
                                            姓名 <span className="text-red-500">*</span>
                                        </label>
                                        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className={`form-input ${errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`} placeholder="请输入您的姓名" />
                                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="company" className="form-label">
                                            公司名称
                                        </label>
                                        <input type="text" id="company" name="company" value={formData.company} onChange={handleInputChange} className="form-input" placeholder="请输入公司名称" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="phone" className="form-label">
                                            联系电话 <span className="text-red-500">*</span>
                                        </label>
                                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className={`form-input ${errors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`} placeholder="请输入联系电话" />
                                        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="product_interest" className="form-label">
                                            感兴趣的产品 <span className="text-red-500">*</span>
                                        </label>
                                        <select id="product_interest" name="product_interest" value={formData.product_interest} onChange={handleInputChange} className={`form-input ${errors.product_interest ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}>
                                            <option value="">请选择产品</option>
                                            {productOptions.map((product) => (
                                                <option key={product} value={product}>
                                                    {product}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.product_interest && <p className="mt-1 text-sm text-red-600">{errors.product_interest}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="form-label">
                                        详细需求
                                    </label>
                                    <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleInputChange} className="form-input" placeholder="请详细描述您的需求，包括应用场景、技术要求、数量等，这将帮助我们为您提供更精准的解决方案..." />
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="text-sm text-gray-600 mb-3">
                                        <strong>隐私保护承诺：</strong>
                                    </p>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 我们承诺保护您的隐私，不会向第三方透露您的信息</li>
                                        <li>• 您提供的信息仅用于产品咨询和技术服务</li>
                                        <li>• 您可以随时要求删除或修改您的信息</li>
                                    </ul>
                                </div>

                                <div className="flex items-center">
                                    <button type="submit" disabled={isSubmitting} className={`btn-primary ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                        {isSubmitting ? (
                                            <span className="flex items-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                提交中...
                                            </span>
                                        ) : (
                                            '提交咨询'
                                        )}
                                    </button>
                                    <p className="text-sm text-gray-500 ml-4">提交后，我们将在24小时内与您联系</p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
