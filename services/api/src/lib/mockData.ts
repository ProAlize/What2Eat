import { Restaurant } from '../../../packages/shared/src/index.js';

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: '川味小馆',
    category: '川菜',
    rating: 4.5,
    distance: 0.8,
    address: '朝阳区建国路88号',
    latitude: 39.9042,
    longitude: 116.4074
  },
  {
    id: '2',
    name: '兰州拉面',
    category: '面馆',
    rating: 4.2,
    distance: 0.5,
    address: '朝阳区建国路100号',
    latitude: 39.9045,
    longitude: 116.4078
  },
  {
    id: '3',
    name: '麦当劳',
    category: '快餐',
    rating: 4.0,
    distance: 0.3,
    address: '朝阳区建国路120号',
    latitude: 39.9048,
    longitude: 116.4080
  },
  {
    id: '4',
    name: '寿司郎',
    category: '日料',
    rating: 4.8,
    distance: 1.2,
    address: '朝阳区建国路200号',
    latitude: 39.9050,
    longitude: 116.4085
  },
  {
    id: '5',
    name: '海底捞',
    category: '火锅',
    rating: 4.6,
    distance: 1.5,
    address: '朝阳区建国路250号',
    latitude: 39.9055,
    longitude: 116.4090
  },
  {
    id: '6',
    name: '沙县小吃',
    category: '小吃',
    rating: 3.8,
    distance: 0.2,
    address: '朝阳区建国路50号',
    latitude: 39.9040,
    longitude: 116.4070
  },
  {
    id: '7',
    name: '粤菜馆',
    category: '粤菜',
    rating: 4.3,
    distance: 2.0,
    address: '海淀区中关村大街1号',
    latitude: 39.9830,
    longitude: 116.3120
  },
  {
    id: '8',
    name: '必胜客',
    category: '披萨',
    rating: 4.1,
    distance: 0.6,
    address: '朝阳区建国路150号',
    latitude: 39.9046,
    longitude: 116.4076
  },
  {
    id: '9',
    name: '重庆火锅',
    category: '火锅',
    rating: 4.4,
    distance: 1.8,
    address: '朝阳区建国路300号',
    latitude: 39.9060,
    longitude: 116.4095
  },
  {
    id: '10',
    name: '绿茶餐厅',
    category: '江浙菜',
    rating: 4.2,
    distance: 1.0,
    address: '朝阳区建国路180号',
    latitude: 39.9049,
    longitude: 116.4082
  },
  {
    id: '11',
    name: '肯德基',
    category: '快餐',
    rating: 3.9,
    distance: 0.4,
    address: '朝阳区建国路110号',
    latitude: 39.9043,
    longitude: 116.4075
  },
  {
    id: '12',
    name: '西贝莜面村',
    category: '西北菜',
    rating: 4.3,
    distance: 0.9,
    address: '朝阳区建国路160号',
    latitude: 39.9047,
    longitude: 116.4079
  }
];

export function searchRestaurants(
  keyword?: string,
  category?: string,
  maxDistance?: number
): Restaurant[] {
  let results = [...mockRestaurants];

  if (keyword) {
    const kw = keyword.toLowerCase();
    results = results.filter(
      r =>
        r.name.toLowerCase().includes(kw) ||
        r.category.toLowerCase().includes(kw) ||
        r.address?.toLowerCase().includes(kw)
    );
  }

  if (category) {
    results = results.filter(r => r.category === category);
  }

  if (maxDistance) {
    results = results.filter(r => !r.distance || r.distance <= maxDistance);
  }

  return results;
}
