import axios from 'axios';
import { http } from './http';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

const appImage = new URL('../../IKxlm.jpg', import.meta.url).href;

const defaultUsers = [
  { userId: '13800138000', password: '123456', userName: '演示用户', phone: '13800138000', userImg: '😊', userSex: 1 }
];

function loadUsers() {
  try { return JSON.parse(localStorage.getItem('mockUsers')) || defaultUsers; } catch { return defaultUsers; }
}
function saveUsers() { localStorage.setItem('mockUsers', JSON.stringify(users)); }

let users = loadUsers();

export const categories = [
  { id: 1, name: '美食' },
  { id: 2, name: '快餐' },
  { id: 3, name: '饮品' },
  { id: 4, name: '甜品' },
  { id: 5, name: '夜宵' },
  { id: 6, name: '超市' },
  { id: 7, name: '早餐' },
  { id: 8, name: '小吃' }
];

export const merchants = [
  {
    id: 1, categoryId: 1, name: '食地拌拌·校园店', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop', rating: 4.8, monthlySales: 2180, deliveryTime: 30, distance: 0.5, minOrder: 15, deliveryFee: 3, packingFee: 1, announcement: '欢迎光临，本店支持模拟下单，课堂演示放心点。', tags: ['满25减5', '新客立减', '免预约']
  },
  {
    id: 2, categoryId: 2, name: '青禾便当', image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop', rating: 4.7, monthlySales: 1634, deliveryTime: 26, distance: 0.8, minOrder: 18, deliveryFee: 2, packingFee: 1, announcement: '热销盖饭 20 分钟出餐，欢迎同学们品尝。', tags: ['销量高', '准时达']
  },
  {
    id: 3, categoryId: 3, name: '柠檬树饮品', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop', rating: 4.9, monthlySales: 2460, deliveryTime: 22, distance: 0.4, minOrder: 12, deliveryFee: 1, packingFee: 0.5, announcement: '少糖、去冰可备注，模拟支付后立即完成。', tags: ['第二杯半价', '距离近']
  },
  {
    id: 4, categoryId: 4, name: '甜心小姐烘焙', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop', rating: 4.6, monthlySales: 890, deliveryTime: 35, distance: 1.2, minOrder: 20, deliveryFee: 4, packingFee: 1.5, announcement: '当天现烤，动物奶油，提前 2 小时预约。', tags: ['动物奶油', '生日定制']
  },
  {
    id: 5, categoryId: 5, name: '深夜烧烤摊', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', rating: 4.5, monthlySales: 3200, deliveryTime: 45, distance: 0.7, minOrder: 25, deliveryFee: 3, packingFee: 1, announcement: '营业至凌晨 2:00，夜宵首选。', tags: ['深夜营业', '满50减10']
  },
  {
    id: 6, categoryId: 7, name: '晨光粥铺', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop', rating: 4.8, monthlySales: 1560, deliveryTime: 20, distance: 0.3, minOrder: 10, deliveryFee: 0, packingFee: 0.5, announcement: '6:00 开始营业，热粥现熬。', tags: ['免配送', '早餐推荐']
  },
  {
    id: 7, categoryId: 8, name: '巷子炸串', image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop', rating: 4.4, monthlySales: 2100, deliveryTime: 28, distance: 0.6, minOrder: 15, deliveryFee: 2, packingFee: 0.5, announcement: '秘制酱料，酥脆不油。', tags: ['必点炸串', '辣度可选']
  },
  {
    id: 8, categoryId: 1, name: '阿婆手工水饺', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop', rating: 4.9, monthlySales: 1780, deliveryTime: 32, distance: 0.9, minOrder: 18, deliveryFee: 3, packingFee: 1, announcement: '纯手工擀皮，鲜肉现包。', tags: ['手工现包', '份量大']
  },
  {
    id: 9, categoryId: 2, name: ' BurgerPlus汉堡', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', rating: 4.3, monthlySales: 1340, deliveryTime: 25, distance: 1.0, minOrder: 20, deliveryFee: 2, packingFee: 1, announcement: '100% 安格斯牛肉，新鲜不隔夜。', tags: ['安格斯牛肉', '买二送一']
  },
  {
    id: 10, categoryId: 3, name: '茶颜观色', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop', rating: 4.7, monthlySales: 2890, deliveryTime: 24, distance: 0.5, minOrder: 15, deliveryFee: 1, packingFee: 0.5, announcement: '国风茶饮，奶油顶现打。', tags: ['国风茶饮', '新品推荐']
  },
  {
    id: 11, categoryId: 6, name: '校园小超市', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop', rating: 4.6, monthlySales: 4200, deliveryTime: 18, distance: 0.2, minOrder: 8, deliveryFee: 0, packingFee: 0.5, announcement: '零食、饮料、日用品，满 8 元免配送。', tags: ['满8免配送', '日用品']
  },
  {
    id: 12, categoryId: 8, name: '麻辣香锅大王', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', rating: 4.5, monthlySales: 1950, deliveryTime: 38, distance: 0.7, minOrder: 22, deliveryFee: 3, packingFee: 1, announcement: '50+ 种食材自选，麻辣过瘾。', tags: ['自选食材', '麻辣过瘾']
  }
];

export const foods = [
  // 食地拌拌
  { id: 101, merchantId: 1, category: '热销', name: '招牌拌饭', desc: '牛肉、煎蛋、时蔬和秘制酱汁', price: 18, packingFee: 1, sales: 612, praise: 98, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 102, merchantId: 1, category: '主食', name: '鸡肉沙拉饭', desc: '低脂鸡胸肉配清爽蔬菜', price: 21, packingFee: 1, sales: 426, praise: 97, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 103, merchantId: 1, category: '主食', name: '韩式石锅拌饭', desc: '石锅保温，热辣鲜香', price: 22, packingFee: 1, sales: 380, praise: 96, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 104, merchantId: 1, category: '小吃', name: '香烤鸡肉串', desc: '外焦里嫩，适合加购', price: 9.5, packingFee: 0.5, sales: 380, praise: 96, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 105, merchantId: 1, category: '小吃', name: '脆皮年糕', desc: '外脆里糯，甜辣酱', price: 6, packingFee: 0.5, sales: 290, praise: 95, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 106, merchantId: 1, category: '饮品', name: '青柠气泡水', desc: '清爽解腻', price: 7, packingFee: 0, sales: 289, praise: 95, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  { id: 107, merchantId: 1, category: '饮品', name: '酸梅汤', desc: '冰镇酸甜，消暑神器', price: 5, packingFee: 0, sales: 210, praise: 94, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop' },
  // 青禾便当
  { id: 201, merchantId: 2, category: '热销', name: '黑椒牛肉饭', desc: '经典便当组合', price: 19, packingFee: 1, sales: 520, praise: 97, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop' },
  { id: 202, merchantId: 2, category: '主食', name: '照烧鸡腿饭', desc: '大块鸡腿肉，酱汁浓郁', price: 17, packingFee: 1, sales: 498, praise: 96, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop' },
  { id: 203, merchantId: 2, category: '主食', name: '咖喱猪排饭', desc: '日式咖喱，外酥里嫩', price: 20, packingFee: 1, sales: 340, praise: 95, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop' },
  { id: 204, merchantId: 2, category: '主食', name: '鳗鱼饭套餐', desc: '蒲烧鳗鱼配玉子烧', price: 28, packingFee: 1, sales: 180, praise: 98, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop' },
  { id: 205, merchantId: 2, category: '小吃', name: '唐扬炸鸡块', desc: '日式炸鸡，酥脆多汁', price: 12, packingFee: 0.5, sales: 310, praise: 95, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop' },
  // 柠檬树饮品
  { id: 301, merchantId: 3, category: '热销', name: '满杯鲜橙', desc: '鲜榨橙汁，默认少冰', price: 12, packingFee: 0.5, sales: 760, praise: 99, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
  { id: 302, merchantId: 3, category: '饮品', name: '杨枝甘露', desc: '芒果、西柚和椰奶', price: 15, packingFee: 0.5, sales: 621, praise: 98, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
  { id: 303, merchantId: 3, category: '饮品', name: '芝士莓莓', desc: '草莓+芝士奶盖', price: 16, packingFee: 0.5, sales: 450, praise: 97, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
  { id: 304, merchantId: 3, category: '饮品', name: '柠檬红茶', desc: '港式冻柠茶，少糖可选', price: 9, packingFee: 0, sales: 380, praise: 96, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
  { id: 305, merchantId: 3, category: '饮品', name: '多肉葡萄', desc: '手剥葡萄，Q弹脆波波', price: 18, packingFee: 0.5, sales: 520, praise: 98, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
  // 甜心小姐
  { id: 401, merchantId: 4, category: '热销', name: '草莓千层', desc: '20层可丽饼，动物奶油', price: 35, packingFee: 1.5, sales: 120, praise: 99, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  { id: 402, merchantId: 4, category: '蛋糕', name: '芒果慕斯', desc: '入口即化，鲜芒果肉', price: 28, packingFee: 1.5, sales: 98, praise: 97, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  { id: 403, merchantId: 4, category: '面包', name: '肉松小贝', desc: '4枚装，海苔肉松', price: 18, packingFee: 1, sales: 210, praise: 95, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  { id: 404, merchantId: 4, category: '面包', name: '法式可颂', desc: '黄油开酥，层层酥脆', price: 12, packingFee: 0.5, sales: 180, praise: 94, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  { id: 405, merchantId: 4, category: '定制', name: '6寸生日蛋糕', desc: '动物奶油，自选水果', price: 88, packingFee: 2, sales: 60, praise: 98, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  // 深夜烧烤摊
  { id: 501, merchantId: 5, category: '热销', name: '羊肉串（10串）', desc: '新鲜羊腿肉，炭火现烤', price: 28, packingFee: 1, sales: 620, praise: 96, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 502, merchantId: 5, category: '烤串', name: '烤生蚝（6只）', desc: '蒜蓉粉丝，个大肉肥', price: 36, packingFee: 1, sales: 340, praise: 97, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 503, merchantId: 5, category: '烤串', name: '烤茄子', desc: '蒜蓉肉末，软糯入味', price: 12, packingFee: 0.5, sales: 280, praise: 95, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 504, merchantId: 5, category: '主食', name: '炒方便面', desc: '配菜丰富，锅气十足', price: 14, packingFee: 1, sales: 410, praise: 94, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 505, merchantId: 5, category: '饮品', name: '冰啤酒', desc: '青岛啤酒，500ml', price: 8, packingFee: 0, sales: 560, praise: 93, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  // 晨光粥铺
  { id: 601, merchantId: 6, category: '热销', name: '皮蛋瘦肉粥', desc: '慢火熬2小时，绵密香滑', price: 10, packingFee: 0.5, sales: 520, praise: 98, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
  { id: 602, merchantId: 6, category: '粥品', name: '小米南瓜粥', desc: '养胃首选，微甜', price: 7, packingFee: 0.5, sales: 340, praise: 97, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
  { id: 603, merchantId: 6, category: '主食', name: '手工肉包', desc: '3个装，皮薄馅大', price: 8, packingFee: 0.5, sales: 460, praise: 96, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
  { id: 604, merchantId: 6, category: '主食', name: '茶叶蛋', desc: '卤香入味', price: 2, packingFee: 0, sales: 680, praise: 95, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
  { id: 605, merchantId: 6, category: '小吃', name: '油条', desc: '酥脆金黄', price: 3, packingFee: 0.5, sales: 540, praise: 94, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
  // 巷子炸串
  { id: 701, merchantId: 7, category: '热销', name: '大鸡排', desc: '比脸大，外酥里嫩', price: 15, packingFee: 0.5, sales: 720, praise: 95, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
  { id: 702, merchantId: 7, category: '炸串', name: '骨肉相连', desc: '5串装，脆骨弹牙', price: 10, packingFee: 0.5, sales: 380, praise: 94, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
  { id: 703, merchantId: 7, category: '炸串', name: '炸金针菇', desc: '酥脆不油腻', price: 6, packingFee: 0.5, sales: 290, praise: 93, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
  { id: 704, merchantId: 7, category: '炸串', name: '炸土豆片', desc: '薯片口感，撒辣椒粉', price: 5, packingFee: 0.5, sales: 410, praise: 95, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
  { id: 705, merchantId: 7, category: '饮品', name: '酸梅汁', desc: '解腻首选', price: 4, packingFee: 0, sales: 320, praise: 92, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
  // 阿婆手工水饺
  { id: 801, merchantId: 8, category: '热销', name: '猪肉白菜水饺', desc: '18个装，皮薄馅大', price: 16, packingFee: 1, sales: 560, praise: 98, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop' },
  { id: 802, merchantId: 8, category: '水饺', name: '韭菜鸡蛋水饺', desc: '素馅鲜灵，18个装', price: 14, packingFee: 1, sales: 380, praise: 96, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop' },
  { id: 803, merchantId: 8, category: '水饺', name: '三鲜虾仁水饺', desc: '整颗虾仁，鲜掉眉毛', price: 24, packingFee: 1, sales: 210, praise: 99, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop' },
  { id: 804, merchantId: 8, category: '主食', name: '酸汤水饺', desc: '酸辣开胃，10个装', price: 15, packingFee: 1, sales: 340, praise: 97, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop' },
  { id: 805, merchantId: 8, category: '小吃', name: '拍黄瓜', desc: '蒜香凉拌，清爽解腻', price: 8, packingFee: 0.5, sales: 180, praise: 95, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop' },
  // BurgerPlus
  { id: 901, merchantId: 9, category: '热销', name: '安格斯芝士堡', desc: '150g牛肉饼，芝士瀑布', price: 26, packingFee: 1, sales: 340, praise: 95, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  { id: 902, merchantId: 9, category: '汉堡', name: '双层牛堡', desc: '两层牛肉饼，超值满足', price: 35, packingFee: 1, sales: 180, praise: 96, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  { id: 903, merchantId: 9, category: '小食', name: '黄金薯条', desc: '粗薯现炸，外脆里绵', price: 10, packingFee: 0.5, sales: 420, praise: 94, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  { id: 904, merchantId: 9, category: '小食', name: '香辣鸡翅', desc: '一对装，腌制入味', price: 12, packingFee: 0.5, sales: 310, praise: 95, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  { id: 905, merchantId: 9, category: '饮品', name: '可乐（大杯）', desc: '加冰，500ml', price: 8, packingFee: 0, sales: 380, praise: 93, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  // 茶颜观色
  { id: 1001, merchantId: 10, category: '热销', name: '幽兰拿铁', desc: '锡兰红茶+奶油顶+碧根果', price: 16, packingFee: 0.5, sales: 680, praise: 98, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop' },
  { id: 1002, merchantId: 10, category: '茶饮', name: '声声乌龙', desc: '白桃乌龙，清香不腻', price: 14, packingFee: 0.5, sales: 450, praise: 97, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop' },
  { id: 1003, merchantId: 10, category: '茶饮', name: '桂花弄', desc: '桂花乌龙，奶香融合', price: 15, packingFee: 0.5, sales: 320, praise: 96, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop' },
  { id: 1004, merchantId: 10, category: '纯茶', name: '冷萃茉莉', desc: '冷泡茉莉，回甘悠长', price: 11, packingFee: 0, sales: 210, praise: 95, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop' },
  { id: 1005, merchantId: 10, category: '纯茶', name: '大红袍', desc: '武夷岩茶，醇厚浓郁', price: 12, packingFee: 0, sales: 180, praise: 94, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop' },
  // 校园小超市
  { id: 1101, merchantId: 11, category: '零食', name: '乐事薯片', desc: '原味/黄瓜/番茄 可选', price: 6, packingFee: 0, sales: 890, praise: 95, image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop' },
  { id: 1102, merchantId: 11, category: '饮料', name: '可口可乐', desc: '330ml 罐装', price: 3, packingFee: 0, sales: 1200, praise: 96, image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop' },
  { id: 1103, merchantId: 11, category: '饮料', name: '红牛维生素饮料', desc: '250ml 提神必备', price: 6, packingFee: 0, sales: 560, praise: 95, image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop' },
  { id: 1104, merchantId: 11, category: '日用品', name: '清风抽纸', desc: '3层120抽，3包', price: 10, packingFee: 0.5, sales: 340, praise: 94, image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop' },
  { id: 1105, merchantId: 11, category: '零食', name: '奥利奥夹心饼干', desc: '原味，116g', price: 7, packingFee: 0, sales: 420, praise: 95, image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=300&fit=crop' },
  // 麻辣香锅大王
  { id: 1201, merchantId: 12, category: '热销', name: '招牌麻辣香锅', desc: '自选5荤5素，默认中辣', price: 28, packingFee: 1, sales: 610, praise: 96, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' },
  { id: 1202, merchantId: 12, category: '香锅', name: '海鲜香锅', desc: '虾+鱿鱼+花甲', price: 38, packingFee: 1, sales: 280, praise: 97, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' },
  { id: 1203, merchantId: 12, category: '香锅', name: '素食香锅', desc: '全素+菌菇+豆制品', price: 22, packingFee: 1, sales: 190, praise: 95, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' },
  { id: 1204, merchantId: 12, category: '主食', name: '米饭', desc: '大份', price: 2, packingFee: 0, sales: 540, praise: 93, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' },
  { id: 1205, merchantId: 12, category: '饮品', name: '大窑橙诺', desc: '玻璃瓶，怀旧口味', price: 5, packingFee: 0, sales: 310, praise: 94, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' }
];

let addresses = [
  { id: 1, name: '王同学', tel: '13800138000', area: '当前校区', detail: '3 号宿舍楼 508', isDefault: true },
  { id: 2, name: '王同学', tel: '13800138000', area: '学校东门', detail: '东门取餐点', isDefault: false }
];

function getOrdersKey() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    return 'elm_orders_' + (user?.userId || 'guest');
  } catch { return 'elm_orders_guest'; }
}

function loadOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(getOrdersKey()));
    if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  } catch {}
  return [
    {
      id: 'OD20260625001',
      merchantId: 1,
      merchantName: '食地拌拌·校园店',
      status: '已完成',
      items: [{ id: 101, name: '招牌拌饭', price: 18, packingFee: 1, count: 1, image: '' }],
      total: 19,
      address: '当前校区 3号宿舍楼508',
      remark: '',
      paymentMethod: 'alipay',
      createdAt: '2026-06-25 12:20'
    }
  ];
}

function saveOrders(list) {
  try { localStorage.setItem(getOrdersKey(), JSON.stringify(list)); } catch {}
}

let orders = loadOrders();

function wait(data) {
  try {
    return new Promise((resolve) => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), 160));
  } catch (e) {
    return new Promise((resolve) => setTimeout(() => resolve(data), 160));
  }
}

// ========== 后端 API 封装 ==========
const backendApiImpl = {
  async login({ userId, password }) {
    const res = await http.post('/user/login', { userId, password });
    return res.data;
  },
  async register(payload) {
    const res = await http.post('/user/saveUser', payload);
    return res.data;
  },
  async listCategories() {
    return Promise.resolve(categories);
  },
  async listMerchants(categoryId) {
    const res = await http.get('/business/listBusinessByOrderTypeId', { params: { orderTypeId: categoryId } });
    return res.data;
  },
  async getMerchant(id) {
    const res = await http.get('/business/getBusinessById', { params: { businessId: id } });
    return res.data;
  },
  async listFoods(merchantId) {
    const res = await http.get('/food/listFoodByBusinessId', { params: { businessId: merchantId } });
    return res.data;
  },
  async listAddresses() {
    const res = await http.get('/deliveryAddress/listDeliveryAddressByUserId');
    return res.data;
  },
  async saveAddress(address) {
    const res = await http.post('/deliveryAddress/saveDeliveryAddress', address);
    return res.data;
  },
  async updateAddress(address) {
    const res = await http.post('/deliveryAddress/updateDeliveryAddress', address);
    return res.data;
  },
  async removeAddress(id) {
    const res = await http.post('/deliveryAddress/removeDeliveryAddress', null, { params: { daId: id } });
    return res.data;
  },
  async createOrder(order) {
    const res = await http.post('/orders/createOrders', {
      businessId: order.merchantId,
      daId: order.address?.daId || order.address?.id,
      items: order.items,
      total: order.total
    });
    return { ...res.data, id: res.data.orderId };
  },
  async payOrder(id) {
    const res = await http.post('/orders/payOrder', null, { params: { orderId: id } });
    return res.data;
  },
  async listOrders() {
    try {
      const res = await http.get('/orders/listOrdersByUserId');
      const orders = res.data;
      const result = [];
      const stateMap = { 0: '待支付', 1: '待接单', 2: '制作中', 3: '配送中', 4: '已完成' };
      for (const o of orders) {
        let items = [];
        try {
          const detailRes = await http.get('/orders/listOrderDetailetByOrderId', { params: { orderId: o.orderId } });
          items = detailRes.data.map(d => ({ id: d.foodId, name: d.foodName, price: d.foodPrice, count: d.quantity, image: d.foodImg || '' }));
        } catch {}
        let merchantName = '商家';
        try {
          const merchantRes = await http.get('/business/getBusinessById', { params: { businessId: o.businessId } });
          merchantName = merchantRes.data?.businessName || '商家';
        } catch {}
        result.push({
          id: o.orderId,
          merchantId: o.businessId,
          merchantName,
          status: stateMap[o.orderState] || '待支付',
          items,
          total: o.orderTotal,
          createdAt: o.orderDate
        });
      }
      return result;
    } catch { return []; }
  },
  async listCart() {
    const res = await http.get('/cart/listCart');
    return res.data;
  },
  async getMerchant(id) {
    const res = await http.get('/business/getBusinessById', { params: { businessId: id } });
    return res.data;
  },
  async saveCart(food, merchant) {
    const res = await http.post('/cart/saveCart', {
      foodId: food.id,
      businessId: merchant.id,
      quantity: food.quantity || 1,
      foodName: food.foodName || food.name,
      foodPrice: food.foodPrice || food.price,
      foodImg: food.foodImg || food.image || '',
      businessName: merchant.businessName || merchant.name
    });
    return res.data;
  },
  async updateCart(cartId, quantity) {
    const res = await http.post('/cart/updateCart', null, { params: { cartId, quantity } });
    return res.data;
  },
  async removeCart(cartId) {
    const res = await http.post('/cart/removeCart', null, { params: { cartId } });
    return res.data;
  },
  async updateUser(user) {
    const res = await http.post('/user/updateUser', user);
    return res.data;
  }
};

// ========== Mock API ==========
export const mockApi = {
  login({ userId, password }) {
    const user = users.find((item) => item.userId === userId && item.password === password);
    if (!user) throw new Error('用户名或密码错误');
    return wait({ token: 'mock-token-' + Date.now(), user: { ...user } });
  },
  register(payload) {
    if (users.some((item) => item.userId === payload.userId)) {
      throw new Error('该手机号已注册，请直接登录');
    }
    const user = { userId: payload.userId, password: payload.password, userName: payload.userName, phone: payload.phone || payload.userId, userImg: '😊', userSex: 1 };
    users.push(user);
    saveUsers();
    return wait({ token: 'mock-token-' + Date.now(), user: { ...user } });
  },
  listCategories: () => wait(categories),
  listMerchants: (categoryId) => wait(categoryId ? merchants.filter((item) => item.categoryId === Number(categoryId)) : merchants),
  getMerchant: (id) => wait(merchants.find((item) => item.id === Number(id))),
  listFoods: (merchantId) => wait(foods.filter((item) => item.merchantId === Number(merchantId))),
  listAddresses: () => wait(addresses),
  saveAddress(address) {
    const next = { ...address, id: Date.now() };
    if (next.isDefault) addresses = addresses.map((item) => ({ ...item, isDefault: false }));
    addresses.push(next);
    return wait(next);
  },
  updateAddress(address) {
    if (address.isDefault) addresses = addresses.map((item) => ({ ...item, isDefault: false }));
    addresses = addresses.map((item) => (item.id === Number(address.id) ? { ...item, ...address, id: Number(address.id) } : item));
    return wait(addresses.find((item) => item.id === Number(address.id)));
  },
  removeAddress(id) {
    addresses = addresses.filter((item) => item.id !== Number(id));
    return wait(true);
  },
  createOrder(order) {
    const merchant = merchants.find((item) => item.id === Number(order.merchantId));
    const addr = order.address;
    const created = {
      id: `OD${Date.now()}`,
      merchantId: order.merchantId,
      merchantName: merchant?.name || order.merchantName || '未知商家',
      status: '待支付',
      items: (order.items || []).map(i => ({
        id: i.id,
        name: i.name,
        price: i.price,
        packingFee: i.packingFee || 0,
        count: i.count || 1,
        image: i.image || ''
      })),
      total: order.total,
      address: addr ? `${addr.area || ''} ${addr.detail || ''}`.trim() : '',
      remark: order.remark || '',
      paymentMethod: order.paymentMethod || 'alipay',
      couponId: order.couponId || null,
      couponDiscount: order.couponDiscount || 0,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false })
    };
    orders.unshift(created);
    saveOrders(orders);
    return wait(created);
  },
  payOrder(id) {
    orders = orders.map((item) => (item.id === id ? { ...item, status: '待接单' } : item));
    saveOrders(orders);
    return wait(orders.find((item) => item.id === id));
  },
  advanceOrder(id) {
    const statusFlow = { '待接单': '制作中', '制作中': '配送中', '配送中': '已完成' };
    orders = orders.map((item) => {
      if (item.id === id && statusFlow[item.status]) {
        return { ...item, status: statusFlow[item.status] };
      }
      return item;
    });
    saveOrders(orders);
    return wait(orders.find((item) => item.id === id));
  },
  cancelOrder(id) {
    orders = orders.map((item) => (item.id === id && item.status === '待支付' ? { ...item, status: '已取消' } : item));
    saveOrders(orders);
    return wait(orders.find((item) => item.id === id));
  },
  removeOrder(id) {
    orders = orders.filter((item) => item.id !== id);
    saveOrders(orders);
    return wait(true);
  },
  listOrders: () => wait(orders),
  updateUser(user) {
    const idx = users.findIndex((item) => item.userId === user.userId);
    if (idx === -1) throw new Error('用户不存在');
    users[idx] = { ...users[idx], ...user };
    saveUsers();
    return wait(users[idx]);
  }
};

// ========== Mock Cart ==========
let mockCartItems = loadMockCart();

function loadMockCart() {
  try { return JSON.parse(localStorage.getItem('mockCart')) || []; } catch { return []; }
}

function saveMockCart() {
  localStorage.setItem('mockCart', JSON.stringify(mockCartItems));
}

mockApi.listCart = () => wait(mockCartItems);

mockApi.saveCart = (food, merchant) => {
  const existing = mockCartItems.find(item => item.foodId === food.id && item.businessId === merchant.id);
  if (existing) {
    existing.quantity += food.quantity || 1;
  } else {
    const item = {
      cartId: Date.now(),
      foodId: food.id,
      businessId: merchant.id,
      quantity: food.quantity || 1,
      foodName: food.foodName || food.name,
      foodPrice: food.foodPrice || food.price,
      foodImg: food.foodImg || food.image || '',
      businessName: merchant.businessName || merchant.name,
      userId: 'mock'
    };
    mockCartItems.push(item);
  }
  saveMockCart();
  return wait(mockCartItems.find(item => item.foodId === food.id && item.businessId === merchant.id));
};

mockApi.updateCart = (cartId, quantity) => {
  const item = mockCartItems.find(i => i.cartId === cartId);
  if (item) item.quantity = quantity;
  saveMockCart();
  return wait(true);
};

mockApi.removeCart = (cartId) => {
  mockCartItems = mockCartItems.filter(i => i.cartId !== cartId);
  saveMockCart();
  return wait(true);
};

export const backendApi = backendApiImpl;
export const api = USE_MOCK ? mockApi : backendApiImpl;
