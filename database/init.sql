-- 创建products表
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  specifications JSONB, -- 用于存储电压、容量等动态规格
  image_url TEXT,
  category VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建leads表（客户线索）
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(50) NOT NULL,
  product_interest VARCHAR(255),
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 插入一些示例电池产品
INSERT INTO products (name, slug, description, specifications, image_url, category) VALUES
(
  '新威尔 18650 高容量锂电池',
  'newwell-18650-high-capacity',
  '高性能18650锂电池，广泛应用于电动工具和数码设备。采用优质锂电芯，安全可靠，循环寿命长。',
  '{"voltage": "3.7V", "capacity": "3000mAh", "application": "电动工具, 数码设备", "cycle_life": "500+", "temperature_range": "-20°C to 60°C"}',
  '/images/18650-battery.jpg',
  '18650系列'
),
(
  '新威尔 48V 动力电池组',
  'newwell-48v-power-pack',
  '大功率动力电池组，为电动自行车和储能系统提供持久动力。模块化设计，易于安装和维护。',
  '{"voltage": "48V", "capacity": "20Ah", "application": "电动自行车, 储能系统", "power": "960W", "weight": "7.2kg", "dimensions": "385x105x95mm"}',
  '/images/power-battery-pack.jpg',
  '动力电池组'
),
(
  '新威尔 18650 动力电池组',
  'newwell-18650-power-pack',
  '专为电动工具设计的高功率18650电池组，提供稳定的电流输出和快速充电能力。',
  '{"voltage": "36V", "capacity": "2500mAh", "application": "电动工具", "power": "90W", "charging_time": "2小时", "discharge_rate": "20C"}',
  '/images/18650-power-pack.jpg',
  '18650系列'
),
(
  '新威尔 大容量储能电池',
  'newwell-energy-storage-battery',
  '专为家庭和商业储能设计的长寿命锂电池，支持深度充放电，效率高。',
  '{"voltage": "12V", "capacity": "100Ah", "application": "家庭储能, 商业储能", "cycle_life": "2000+", "efficiency": "95%", "warranty": "5年"}',
  '/images/energy-storage-battery.jpg',
  '储能电池'
),
(
  '新威尔 26650 高功率电池',
  'newwell-26650-high-power',
  '26650大尺寸电池，提供更高的容量和功率输出，适用于需要大容量电源的应用。',
  '{"voltage": "3.2V", "capacity": "5000mAh", "application": "移动电源, 户外设备", "weight": "85g", "dimensions": "26mm x 65mm"}',
  '/images/26650-battery.jpg',
  '26650系列'
),
(
  '新威尔 12V 铅酸电池替代',
  'newwell-12v-lead-acid-replacement',
  '高性能锂电池完美替代传统铅酸电池，重量轻、寿命长、环保无污染。',
  '{"voltage": "12V", "capacity": "50Ah", "application": "UPS, 太阳能, 通信基站", "weight": "6.5kg", "cycle_life": "1000+", "dimension": "197mm x 165mm x 170mm"}',
  '/images/12v-lithium-battery.jpg',
  '替代电池'
);

-- 创建索引以提高查询性能
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_leads_created_at ON leads(created_at);

-- 启用行级安全（可选）
-- ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- 创建公开读取products表的策略
-- CREATE POLICY "Anyone can read products" ON products FOR SELECT USING (true);

-- 创建公开插入leads表的策略
-- CREATE POLICY "Anyone can insert leads" ON leads FOR INSERT WITH CHECK (true);
