import type { APIRoute } from 'astro';
import { getAllPosts } from '../utils/posts';
import { games } from '../data/games';
import { prompts } from '../data/prompts';
import { tools } from '../data/tools';

export const GET: APIRoute = async () => {
  const posts = await getAllPosts();

  const items = [
    {title:'图片压缩台',desc:'浏览器本地换格式、调画质和尺寸，拖动对比压缩前后，直接下载。',category:'工具',tags:['图片压缩','WebP','Squoosh'],url:'/tools/image/',type:'页面' as const},
    {title:'SQL 索引实验台',desc:'执行 SQLite 查询，比较索引前后的执行计划。',category:'工具',tags:['SQL','数据库','sql.js'],url:'/tools/sql-lab/',type:'页面' as const},
    {title:'游戏 GIF 录制',desc:'在幸存者里录制三秒，下载精彩瞬间。',category:'游戏',tags:['动图','gifenc'],url:'/play/survivor/',type:'页面' as const},
    {title:'截图识字 OCR',desc:'识别中英文并校对，送入提示词。',category:'工具',tags:['OCR','图片','Tesseract'],url:'/tools/ocr/',type:'页面' as const},
    {title:'Mermaid 架构图编辑器',desc:'编辑架构图并导出 SVG。',category:'工具',tags:['流程图','Mermaid','RAG'],url:'/tools/diagram/',type:'页面' as const},
    { title: '硬币实验台', desc: '预测、抛硬币、比较偏差并下载 CSV。', category: '工具', tags: ['概率', '交互实验'], url: '/tools/coin-lab/', type: '页面' as const },
    ...posts.map((p) => ({
      title: p.data.title,
      desc: p.data.description,
      category: p.data.category,
      tags: p.data.tags,
      url: `/blog/${p.id}/`,
      type: '文章' as const,
    })),
    ...games.map((g) => ({
      title: g.title,
      desc: g.desc,
      category: g.tag,
      tags: [g.tag],
      url: `/games/${g.slug}/`,
      type: '游戏' as const,
    })),
    ...prompts.map((p) => ({
      title: p.title,
      desc: p.desc,
      category: p.category,
      tags: p.tags,
      url: `/prompts/#${p.id}`,
      type: '提示词' as const,
    })),
    ...tools.map((t) => ({
      title: t.name,
      desc: t.desc,
      category: t.category,
      tags: t.tags,
      url: `/tools/#${t.id}`,
      type: '工具' as const,
    })),
    { title: '首页', desc: '小天的AI作坊，技术手记与 AI 小游戏', category: '页面', tags: [], url: '/', type: '页面' as const },
    { title: '全部文章', desc: '按分类或标签筛选，搜索所有技术手记', category: '页面', tags: [], url: '/blog/', type: '页面' as const },
    { title: '小游戏合集', desc: '用 AI 做的轻松一刻，点开即玩', category: '页面', tags: [], url: '/games/', type: '页面' as const },
    { title: 'AI 提示词库', desc: '结构化提示词模板，按分类筛选、一键复制', category: '页面', tags: [], url: '/prompts/', type: '页面' as const },
    { title: '开源 AI 工具', desc: '精选开源 AI 项目，按分类筛选、直达 GitHub', category: '页面', tags: [], url: '/tools/', type: '页面' as const },
    { title: '养老金测算器', desc: '微信小程序：选城市、填年限，按官方公式测算退休后每月能领多少，支持方案保存与结果分享', category: '创业', tags: ['小程序', '工具', '养老金'], url: '/startup/#pension-calculator', type: '产品' as const },
    { title: '已上线的产品', desc: '创业专栏里的产品清单：微信小程序与网页小游戏，附状态与入口', category: '创业', tags: ['产品', '小程序', '小游戏'], url: '/startup/#shipped', type: '页面' as const },
    { title: '创业专栏', desc: '一个人用 AI 做产品、上架、算账的过程记录：在做的项目、选题计划与复盘', category: '页面', tags: ['创业', '独立开发', '小程序'], url: '/startup/', type: '页面' as const },
    { title: 'AI 虚拟产品实战手册', desc: '选品、对标、封面标题、开店上架、数据复盘，10 章完整流程与判断标准', category: '创业', tags: ['虚拟产品', '小红书', '选品', '副业'], url: '/startup/handbook/', type: '页面' as const },
    { title: 'Chrome 插件实战手册', desc: '用 AI 写浏览器插件并上架收费：选需求、搭骨架、过审核、定价、获客与止损，附六个真实案例', category: '创业', tags: ['Chrome 插件', '浏览器扩展', 'AI 编程', '独立开发'], url: '/startup/plugin-handbook/', type: '页面' as const },
    { title: 'GEO 获客实战手册', desc: '让 AI 在被问到「哪家好」时说得出你：品牌诊断、事实台账、内容写法、信源投放、五层验证与止损节奏', category: '创业', tags: ['GEO', '生成式引擎优化', '获客', '品牌'], url: '/startup/geo-handbook/', type: '页面' as const },
    { title: '投资专栏', desc: '用工资里剩下的钱按固定纪律买宽基指数基金：挑指数、定配比、设卖出条件、一年一次再平衡。不推票、不承诺收益', category: '页面', tags: ['投资', '指数基金', '定投', '资产配置'], url: '/invest/', type: '页面' as const },
    { title: '指数基金定投入门', desc: '10 章完整流程：先算三个数、挑指数与基金、定投的真实数学、配比与再平衡、什么时候卖、五种死法与复盘表', category: '投资', tags: ['指数基金', '定投', '宽基', '费率', '再平衡'], url: '/invest/handbook/', type: '页面' as const },
    { title: '笔记封面制作器', desc: '生成笔记封面，裁剪 3:4 图片或 1:1 头像，预览圆形安全区并下载 PNG。', category: '工具', tags: ['小红书', '封面', '图片'], url: '/tools/cover/', type: '页面' as const },
    { title: '创业手册工作表', desc: '填写选品验证单、插件上架清单或 GEO 核验记录，导出中文 PDF 或 Markdown。', category: '创业', tags: ['工作表', '选品', '插件上架', 'GEO'], url: '/startup/worksheets/', type: '页面' as const },
    { title: '股票组合对比', desc: '三组各 100 万，从 2026-12-04 午间起算：整手建仓、现金零头、股息自动买入，2029-12-04 开箱。含逐只建仓明细、12/04 以来净值曲线与最新行情对照', category: '投资', tags: ['股票组合', '港股', '股息再投', '泡泡玛特', '腾讯', 'MiniMax', '智谱', '中海油', '中国财险'], url: '/invest/portfolios/', type: '页面' as const },
    { title: '关于作坊', desc: '关于小天和这间作坊，含联系方式', category: '页面', tags: [], url: '/about/', type: '页面' as const },
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
