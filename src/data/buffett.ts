/**
 * 巴菲特信条 · 每日一句
 *
 * 原文与出处经溯源核对（伯克希尔股东信原文、PBS 访谈、哥伦比亚商学院讲话报道）。
 * 中文为意译，不是逐字翻译；流传很广但出处不明的句子不收。
 * 页面按日期确定性轮换，不依赖网络也不需要每天改代码。
 */

export interface Maxim {
  /** 中文意译 */
  text: string;
  /** 英文原句 */
  en: string;
  /** 出处 */
  source: string;
  /** 原文链接（一手来源优先） */
  url?: string;
  /** 容易被误传的地方，简短注明 */
  note?: string;
}

export const maxins: Maxim[] = [
  {
    text: '我们只是试着在别人贪婪时恐惧，在别人恐惧时贪婪。',
    en: 'We simply attempt to be fearful when others are greedy and to be greedy only when others are fearful.',
    source: '1986 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1986.html',
    note: '流传的「别人贪婪我恐惧」是对句提炼；原句有「我们只是试着」，语气更谦虚。',
  },
  {
    text: '价格是你付出的，价值是你得到的。',
    en: 'Price is what you pay; value is what you get.',
    source: '2008 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/2008ltr.pdf',
    note: '巴菲特在信里说明这是格雷厄姆教他的，不是他原创。',
  },
  {
    text: '以合理的价格买下一家卓越的公司，远胜于以极好的价格买下一家平庸的公司。',
    en: "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
    source: '1989 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1989.html',
  },
  {
    text: '当我们持有优秀企业的一部分，而它又有优秀的管理层时，我们最喜欢的持有期是永远。',
    en: 'When we own portions of outstanding businesses with outstanding managements, our favorite holding period is forever.',
    source: '1988 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1988.html',
    note: '前提是「优秀企业 + 优秀管理层」，不是泛指任何股票。',
  },
  {
    text: '时间是优秀企业的朋友，是平庸企业的敌人。',
    en: 'Time is the friend of the wonderful business, the enemy of the mediocre.',
    source: '1989 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1989.html',
    note: '原文是 business，流传版常写成 company。',
  },
  {
    text: '只有当潮水退去，你才知道谁一直在裸泳。',
    en: "It's only when the tide goes out that you learn who's been swimming naked.",
    source: '1992 年致股东信（保险业务一节）',
    url: 'https://www.berkshirehathaway.com/letters/1992.html',
    note: '2001 年信里有措辞不同的复述；语境是再保险风险，不是股市泡沫。',
  },
  {
    text: '风险来自你不知道自己在做什么。',
    en: "Risk comes from not knowing what you're doing.",
    source: '1993 年 10 月哥伦比亚商学院讲话',
    note: '出自 1994-01-02《奥马哈世界先驱报》报道，不在 1993 年股东信正文里。',
  },
  {
    text: '投资的第一条规则是：不要亏。第二条规则是：别忘了第一条。',
    en: 'The first rule of an investment is: Don’t lose. And the second rule of investment is: Don’t forget the first rule.',
    source: '1985 年 PBS《Money World》访谈',
    note: '原文是 Don’t lose，流传版写成 Never lose money 是后来的口语化改写。',
  },
  {
    text: '你不需要成为每家公司的专家，甚至不需要懂很多家。你只需能评估能力圈之内的公司。能力圈的大小不重要，知道它的边界才至关重要。',
    en: 'You only have to be able to evaluate companies within your circle of competence. The size of that circle is not very important; knowing its boundaries, however, is vital.',
    source: '1996 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1996.html',
    note: '完整原句前面还有「注意 selected 这个词」——投资是排除法。',
  },
  {
    text: '如果你不愿意持有一只股票十年，那就连十分钟都不要考虑持有。',
    en: "If you aren't willing to own a stock for ten years, don't even think about owning it for ten minutes.",
    source: '1996 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1996.html',
  },
  {
    text: '机会不常来。下金子雨的时候，要拿桶去接，别拿顶针。',
    en: 'Opportunities come infrequently. When it rains gold, put out the bucket, not the thimble.',
    source: '2009 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/2009ltr.pdf',
  },
  {
    text: '我们早就认为，股票预测者唯一的价值，就是让算命先生显得靠谱些。',
    en: "We've long felt that the only value of stock forecasters is to make fortune tellers look good.",
    source: '1992 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1992.html',
  },
  {
    text: '要做出非凡的结果，并不需要做什么非凡的事。',
    en: 'It is not necessary to do extraordinary things to get extraordinary results.',
    source: '1994 年致股东信（回忆格雷厄姆）',
    url: 'https://www.berkshirehathaway.com/letters/1994.html',
  },
  {
    text: '对大多数投资者来说，重要的不是他们知道多少，而是他们能否现实地界定自己不知道什么。',
    en: 'What counts for most people in investing is not how much they know, but rather how realistically they define what they don’t know.',
    source: '1992 年致股东信',
    url: 'https://www.berkshirehathaway.com/letters/1992.html',
  },
];

/** 按本地日期确定性取一条：同一个自然日内所有人看到同一条，隔天自动换 */
export const dailyIndex = (date = new Date()): number => {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.floor(day / 86_400_000);
  return ((days % maxins.length) + maxins.length) % maxins.length;
};
