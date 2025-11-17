import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 类型定义
export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    specifications: {
        voltage?: string;
        capacity?: string;
        application?: string;
        [key: string]: any;
    };
    image_url: string;
    category: string;
    created_at: string;
}

export interface Lead {
    id: string;
    name: string;
    company?: string;
    phone: string;
    product_interest?: string;
    message?: string;
    created_at: string;
}
