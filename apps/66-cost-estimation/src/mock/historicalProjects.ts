export interface HistoricalProject {
  id: string
  name: string
  type: string
  scale: string
  cost: number // 万元
  unitCost: number // 元/单位
  unitLabel: string
  year: number
  location: string
}

export const historicalProjects: HistoricalProject[] = [
  {
    id: 'h1',
    name: '城东大道延伸段（一期）',
    type: 'road',
    scale: '1.85 公里',
    cost: 2380,
    unitCost: 12864864,
    unitLabel: '元/公里',
    year: 2023,
    location: '江苏南通'
  },
  {
    id: 'h2',
    name: '滨河北路改造工程',
    type: 'road',
    scale: '2.10 公里',
    cost: 2760,
    unitCost: 13142857,
    unitLabel: '元/公里',
    year: 2024,
    location: '江苏盐城'
  },
  {
    id: 'h3',
    name: '高新区科创大道',
    type: 'road',
    scale: '1.65 公里',
    cost: 2080,
    unitCost: 12606060,
    unitLabel: '元/公里',
    year: 2023,
    location: '浙江嘉兴'
  },
  {
    id: 'h4',
    name: '开发区污水主干管工程',
    type: 'pipeline',
    scale: '3.20 公里',
    cost: 1720,
    unitCost: 5375000,
    unitLabel: '元/公里',
    year: 2024,
    location: '江苏苏州'
  },
  {
    id: 'h5',
    name: '城南给水管网改造',
    type: 'pipeline',
    scale: '2.80 公里',
    cost: 1520,
    unitCost: 5428571,
    unitLabel: '元/公里',
    year: 2023,
    location: '山东青岛'
  },
  {
    id: 'h6',
    name: '工业园区雨污分流',
    type: 'pipeline',
    scale: '4.10 公里',
    cost: 2240,
    unitCost: 5463414,
    unitLabel: '元/公里',
    year: 2024,
    location: '安徽合肥'
  },
  {
    id: 'h7',
    name: '运河大桥',
    type: 'bridge',
    scale: '480 延米',
    cost: 3250,
    unitCost: 67708,
    unitLabel: '元/延米',
    year: 2023,
    location: '江苏无锡'
  },
  {
    id: 'h8',
    name: '城西二环跨线桥',
    type: 'bridge',
    scale: '620 延米',
    cost: 4280,
    unitCost: 69032,
    unitLabel: '元/延米',
    year: 2024,
    location: '浙江绍兴'
  },
  {
    id: 'h9',
    name: '河滨景观桥',
    type: 'bridge',
    scale: '360 延米',
    cost: 2380,
    unitCost: 66111,
    unitLabel: '元/延米',
    year: 2023,
    location: '江苏镇江'
  }
]

export function findSimilar(type: string, _scale: number): HistoricalProject[] {
  return historicalProjects.filter((p) => p.type === type).slice(0, 3)
}
