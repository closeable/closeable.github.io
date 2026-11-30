export interface Game {
  slug: string;       // 游戏文件位于 public/play/<slug>/index.html
  title: string;
  emoji: string;      // 卡片封面（无 cover 时使用）
  cover?: string;     // 可选：卡片封面图，位于 /play/<slug>/xxx.png
  aspect?: string;    // 可选：播放页 iframe 宽高比，默认 4 / 3
  desc: string;
  tag: string;
  date: string;       // 展示用，YYYY-MM-DD
}

// 新增游戏：1) 把单文件 HTML 放到 public/play/<slug>/index.html
//          2) 在下面数组里加一条即可
export const games: Game[] = [
  {
    slug: 'survivor',
    title: '小天幸存者',
    emoji: '⚔️',
    desc: '割草生存：怪物从四面涌来，你自动开火，走位躲怪、捡经验球升级。十种强化自由搭配，从单发弱鸟长成满屏弹幕；每 60 秒一场 Boss 弹幕战，环形、螺旋、散射轮番上，贴着弹丸擦过去还能加分。',
    tag: '割草',
    aspect: '4 / 3',
    date: '2026-11-30',
  },
  {
    slug: 'gomoku',
    title: '小天五子棋',
    emoji: '⚫',
    cover: '/play/gomoku/preview.png',
    desc: '经典五子棋人机对战：你执黑先行，AI 执白应战。四档难度（新手 / 会攻防 / 六层算路 / 会算杀），AI 会堵四防三、抢双威胁、连续冲四追胜，配上柔和的背景音乐与落子音效，支持悔棋与胜负战绩统计。',
    tag: '益智',
    aspect: '1 / 1',
    date: '2026-11-25',
  },
  {
    slug: 'devour-planet',
    title: '吞噬星球',
    emoji: '🌍',
    cover: '/play/devour-planet/preview.png',
    desc: 'agar.io 式成长竞技：鼠标或 WASD 控制细胞，吃掉比自己小的粒子不断变大，躲开比你大的家伙——长大只是暂时的，被吞噬才是常态。R 键随时重开。',
    tag: '竞技',
    aspect: '16 / 10',
    date: '2026-11-24',
  },
  {
    slug: 'jump',
    title: '小天跳跃',
    emoji: '🏃',
    desc: '无尽跑酷躲避：空格 / ↑ / 触屏点击跳跃，长按跳更高，空中还能二段跳。躲开地刺和飞鸟，速度会越跑越快，本地记录最高分。',
    tag: '跑酷',
    aspect: '2 / 1',
    date: '2026-11-24',
  },
  {
    slug: 'snake',
    title: '小天贪吃蛇',
    emoji: '🐍',
    desc: '经典贪吃蛇的小天定制版。方向键 / WASD / 空格 / 触屏滑动操控，吃豆变长、连击加分、金豆限时，撞墙或咬到自己即结束，本地记录最高分。',
    tag: '街机',
    aspect: '1 / 1',
    date: '2026-11-24',
  },
];
