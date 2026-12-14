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
    slug: 'moondrop',
    title: '月面弹珠台',
    emoji: '●',
    cover: '/play/moondrop/preview.png',
    desc: '月兔发球，动物接板。把弹珠斜弹进狮子群，抓准时机引爆星爆；100 关里轮流挑战萤火连锁、破壳和回击，每次过关奖励 3 颗备用球。支持鼠标、键盘和触屏。',
    tag: '街机',
    aspect: '4 / 3',
    date: '2026-12-14',
  },
  {
    slug: 'idiom-chain',
    title: '小天成语接龙',
    emoji: '🀄',
    cover: '/play/idiom-chain/preview.png',
    desc: '成语抢链对战：双方共用一条链，接上就抢分，连击 10→15→20 分。牌上的「难N」角标越小越能卡住对手；用 2 次断链符改写链尾（自己扣 1 心），对手接上就被截胡 +8。手牌烂可换牌，但对手白得 5 分。抢先 120 分或打空对方的心就赢，还有每日挑战和战绩海报。',
    tag: '卡牌',
    aspect: '4 / 3',
    date: '2026-12-01',
  },
  {
    slug: 'survivor',
    title: '小天幸存者',
    emoji: '⚔️',
    cover: '/play/survivor/preview.png',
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
    desc: '经典五子棋人机对战：你执黑先行，AI 执白应战。四档难度（新手 / 会攻防 / 六层算路 / 会算杀），AI 会堵四防三、抢双威胁、连续冲四追胜。落子有弹性回弹与粒子飞溅，五连时全屏闪光、连珠逐颗点亮，支持悔棋与战绩统计。',
    tag: '益智',
    aspect: '1 / 1',
    date: '2026-11-25',
  },
  {
    slug: 'devour-planet',
    title: '吞噬星球',
    emoji: '🌍',
    cover: '/play/devour-planet/preview.png',
    desc: 'agar.io 式成长竞技：鼠标或 WASD 控制细胞，吃掉比自己小的粒子不断变大，躲开比你大的家伙。连吃有 combo 爆发、吞噬有吸入轨迹、进化有满屏冲击环，被吃掉会先来一段慢镜爆裂。长大只是暂时的，R 键随时重开。',
    tag: '竞技',
    aspect: '16 / 10',
    date: '2026-11-24',
  },
  {
    slug: 'jump',
    title: '小天跳跃',
    emoji: '🏃',
    cover: '/play/jump/preview.png',
    desc: '无尽跑酷躲避：空格 / ↑ / 触屏点击跳跃，长按跳更高，空中还能二段跳。贴着障碍擦过去有险过加分，重落地砸出冲击波，速度越快屏幕越有冲刺感。每百分一个里程碑，本地记录最高分。',
    tag: '跑酷',
    aspect: '2 / 1',
    date: '2026-11-24',
  },
  {
    slug: 'snake',
    title: '小天贪吃蛇',
    emoji: '🐍',
    cover: '/play/snake/preview.png',
    desc: '经典贪吃蛇的小天定制版。方向键 / WASD / 空格 / 触屏滑动操控，吃豆变长、连击越高粒子爆得越猛、限时金豆触发满屏金光，蛇头会随吃豆弹跳。撞墙或咬到自己即结束，本地记录最高分。',
    tag: '街机',
    aspect: '1 / 1',
    date: '2026-11-24',
  },
];
