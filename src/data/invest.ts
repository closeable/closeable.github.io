/**
 * 投资专栏的数据：栏目定位、手册清单、章节预览、后续选题。
 * 原则和创业专栏一致：只写自己真正做过、能拿出数字的部分；
 * 不写「三招翻倍」「稳赚不亏」这类爽文，也不做任何收益承诺。
 */

export interface Handbook {
  /** 用于卡片编号，如 01 */
  no: string;
  title: string;
  /** 一句话说清这本解决什么问题 */
  desc: string;
  chapters: number;
  /** 已发布的指向具体页面；计划中的留空 */
  href?: string;
  status: '已发布' | '写作中' | '计划中';
}

export interface Chapter {
  id: string;
  n: string;
  title: string;
  /** 一句话概括，落地页直接展示，不用点进去也知道写了什么 */
  gist: string;
}

export interface Topic {
  title: string;
  desc: string;
  status: '已发布' | '写作中' | '计划中';
}

/** 栏目纪律：写在最前面，也是这套东西唯一真正有用的部分 */
export const principles = [
  '先算能亏多少，再算能赚多少。回撤 40% 的时候还睡得着，这个仓位才是你的。',
  '只买看得懂规则的东西：指数基金编制规则公开、费率写在合同里，个股的下一季财报我猜不到。',
  '把决策变成纪律：定投日、再平衡日、复盘日写进日历，其余时间不看盘。',
];

export const handbooks: Handbook[] = [
  {
    no: '01',
    title: '指数基金定投入门',
    desc: '从「先算出三个数」到「一年一次再平衡」，十章的完整流程：挑指数、挑基金、定金额、设卖出条件、防五种死法。',
    chapters: 10,
    href: '/invest/handbook/',
    status: '已发布',
  },
  {
    no: '02',
    title: '财报怎么读',
    desc: '三张表各看什么、哪些科目最容易做手脚、怎么用五分钟判断一家公司是不是在硬撑。',
    chapters: 10,
    status: '写作中',
  },
  {
    no: '03',
    title: '一个人的资产盘点',
    desc: '把存款、公积金、保单、负债摊在一张表上，算出真实的净资产和可投金额。',
    chapters: 8,
    status: '计划中',
  },
];

/** 手册 01 的章节预览：落地页就能看到十节各写什么，不用点进去猜 */
export const handbookChapters: Chapter[] = [
  { id: 'overview', n: '00', title: '一页速览', gist: '五个动作、时间怎么分配、钱花在哪' },
  { id: 'why', n: '01', title: '为什么是指数基金', gist: '不是因为它一定涨，是因为我不知道哪家公司会赢' },
  { id: 'three-numbers', n: '02', title: '开始之前：三个数', gist: '能投多久、能亏多少、每月投多少' },
  { id: 'pick-index', n: '03', title: '挑指数', gist: '宽基、行业、海外三类，以及它们的重合陷阱' },
  { id: 'pick-fund', n: '04', title: '挑基金', gist: '同一个指数，费率能差一倍，长期就是真金白银' },
  { id: 'dca-truth', n: '05', title: '定投的真相', gist: '它摊薄的是买点运气，不是市场风险' },
  { id: 'allocation', n: '06', title: '配比与再平衡', gist: '四笔钱怎么分，偏离多少才动手' },
  { id: 'when-sell', n: '07', title: '什么时候卖', gist: '三种该卖的理由，和四种不该卖的情绪' },
  { id: 'death', n: '08', title: '五种死法', gist: '追高、频繁切换、杠杆、听消息、用短钱' },
  { id: 'record', n: '09', title: '一张表与一条纪律', gist: '记下当时为什么买，半年后回看' },
];

export const topics: Topic[] = [
  {
    title: '我自己的持仓长什么样：比例、成本、这四年真实收益',
    desc: '把账户截图脱敏后贴出来，包括跑输沪深300 的那两年。',
    status: '写作中',
  },
  {
    title: '同一条指数，七只基金摆一起比：费率、跟踪误差、规模',
    desc: '用真实数据说明「随便买一只」和「挑一挑」的差别有多大。',
    status: '计划中',
  },
  {
    title: '定投三年还是亏的：复盘我做错的三件事',
    desc: '不是市场的问题，是买点、配比和一次计划外的加仓。',
    status: '计划中',
  },
  {
    title: 'QDII 溢价吃掉了我多少收益',
    desc: '场内买入时溢价 6%，后来溢价回落到 1%，这笔账怎么算。',
    status: '计划中',
  },
  {
    title: '保险、公积金、养老金：那些不在账户里但确实是我的钱',
    desc: '把它们算进资产表之后，我对风险的判断变了。',
    status: '计划中',
  },
];
