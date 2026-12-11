/**
 * 三组等权组合的对照数据。
 *
 * 口径：全部为港股。price 是 2026-12-04 11:59 建仓价，latest 是 2026-12-11 13:02 延时行情。
 * 价格会变，所以这一页从 12/04 开始记账，不是实时行情，更不是推荐。
 * PE 为负代表公司亏损，不做平均、不参与比较；ipo 当年的 YTD 不能和完整年度直接比。
 */

export interface Holding {
  /** 港交所代码 */
  code: string;
  name: string;
  /** 一句话定位，不是荐股理由 */
  role: string;
  weight: number;
  /** 亏损则为 null */
  pe: number | null;
  pb: number;
  /** 股息率 TTM，% */
  dividend: number;
  /** 12/04 快照时的年初至今涨跌，%，仅作历史快照留存 */
  ytd: number;
  /** 距 52 周最高价的回撤，% （负数） */
  fromHigh: number;
  /** 换手率，% */
  turnover: number;
  /** 总市值，亿港元 */
  cap: number;
  /** 12/04 建仓价，港元。用于按整手推算建仓基准 */
  price: number;
  /** 最新延时价，港元。用于计算自 12/04 以来的变化 */
  latest: number;
  /** 每手股数（港交所 lot） */
  lot: number;
}

/** 三年实验的记账规则 */
export const experiment = {
  /** 每个组合的启动资金，港元 */
  capital: 1_000_000,
  /** 单只标的的建仓预算 */
  perHolding: 500_000,
  /** 建仓时点：港股午休前的上午收盘价，实盘从这里起算 */
  start: '2026-12-04',
  startAt: '2026-12-04 11:59:59',
  /** 开箱日 */
  review: '2029-12-04',
  rule: '每组两只各 50 万，按 2026-12-04 午间收盘价整手买入；收到的股息自动买入同一只股票；三年内不看净值，2029-12-04 一起开箱。',
};

/** 按整手推算建仓基准；不预测未来价格 */
export const entryPlan = (h: Holding) => {
  const lotCost = h.price * h.lot;
  const lots = Math.floor(experiment.perHolding / lotCost);
  const cost = lots * lotCost;
  const shares = lots * h.lot;
  return {
    lotCost,
    lots,
    shares,
    cost,
    cash: experiment.perHolding - cost,
    annualDividend: cost * (h.dividend / 100),
  };
};

export interface Portfolio {
  no: string;
  name: string;
  style: string;
  /** 这个组合在买什么 */
  thesis: string;
  /** 组合层面的结构性问题 */
  watch: string;
  holdings: Holding[];
}

export const snapshot = {
  date: '2026-12-04',
  liveAt: '2026-12-11 13:02',
  market: '12/04 建仓价 + 12/11 延时行情',
  source: 'westock-data / 腾讯行情',
  note: '建仓价取 2026-12-04 11:59，最新价取 2026-12-11 13:02 港股延时行情；不同平台会有差异，仅用于横向比较。',
};

export const portfolios: Portfolio[] = [
  {
    no: '01',
    name: '巴菲特组合',
    style: '质量消费 / 平台',
    thesis: '用合理价格买两个各自行业里最难被替代的生意：一个做潮玩 IP，一个做社交与游戏平台。两家的 PE 都在 11 倍附近，靠的是现金流和品牌，不是高增长故事。',
    watch: '两只都是消费/平台，宏观消费疲软时同向；泡泡玛特 PB 7.04、腾讯 PB 2.19，同一个「11 倍 PE」背后的资产定价完全不同。',
    holdings: [
      {
        code: '09992.HK', name: '泡泡玛特', role: '潮玩 IP 与零售', weight: 50,
        pe: 11.65, pb: 7.04, dividend: 2.06, ytd: -27.94, fromHigh: -50.9, turnover: 0.11, cap: 1775.3,
        price: 133.3, latest: 132.0, lot: 200,
      },
      {
        code: '00700.HK', name: '腾讯控股', role: '社交、游戏与广告平台', weight: 50,
        pe: 11.22, pb: 2.19, dividend: 1.57, ytd: -42.87, fromHigh: -46.5, turnover: 0.08, cap: 30842.3,
        price: 339.2, latest: 343.6, lot: 100,
      },
    ],
  },
  {
    no: '02',
    name: '大模型组合',
    style: '未盈利成长 / 新股',
    thesis: '押注两家刚上市的通用大模型公司，赌的是模型能力和商业化速度。这不是「便宜」的组合——两家都亏损、都不分红，买的纯粹是未来。',
    watch: 'PE 为负，估值没有锚；换手率 18.79% / 8.54%，是另外四只的几十倍。距 52 周高点回撤都在 87% 以上，上市初期的价格发现远没有结束。',
    holdings: [
      {
        code: '00100.HK', name: 'MINIMAX-W', role: '通用大模型（WVR 架构）', weight: 50,
        pe: null, pb: 2.98, dividend: 0, ytd: 2.36, fromHigh: -87.3, turnover: 18.79, cap: 595.3,
        price: 168.9, latest: 217.4, lot: 20,
      },
      {
        code: '02513.HK', name: '智谱', role: '通用大模型，2026-01-08 上市', weight: 50,
        pe: null, pb: 3.29, dividend: 0, ytd: 202.24, fromHigh: -88.2, turnover: 8.54, cap: 1712.4,
        price: 351.2, latest: 417.2, lot: 100,
      },
    ],
  },
  {
    no: '03',
    name: '周期组合',
    style: '资源 + 保险 / 低估值高股息',
    thesis: '一只上游油气、一只财险，都是 6~7 倍 PE、5%~7% 股息率的现金流资产。赚的是周期位置和分红，不指望估值扩张。',
    watch: '两只都吃宏观周期，但驱动因子不同（油价 vs 承保与投资），比另外两组更分散。中国财险距 52 周高点只差 3.8%，是六只里唯一在高位附近的。',
    holdings: [
      {
        code: '00883.HK', name: '中国海洋石油', role: '上游油气开采', weight: 50,
        pe: 6.25, pb: 1.03, dividend: 6.98, ytd: 7.72, fromHigh: -27.6, turnover: 0.03, cap: 10142.9,
        price: 21.34, latest: 21.14, lot: 1000,
      },
      {
        code: '02328.HK', name: '中国财险', role: '财产险承保与投资', weight: 50,
        pe: 6.8, pb: 1.08, dividend: 5.31, ytd: 9.77, fromHigh: -3.8, turnover: 0.10, cap: 3774.6,
        price: 16.97, latest: 16.78, lot: 2000,
      },
    ],
  },
];

/** 等权算术平均，仅用于画像展示，不是组合真实净值收益 */
export const average = (portfolio: Portfolio, key: 'pe' | 'pb' | 'dividend' | 'ytd' | 'fromHigh' | 'turnover'): number | null => {
  const values = portfolio.holdings.map((h) => h[key]);
  if (values.some((v) => v === null)) return null;
  return (values.reduce((sum, v) => sum + (v as number), 0) / values.length);
};
