---
title: Josh Comeau：把 Flexbox 旋转九十度，哪条规则没变？
description: 保留同一组对齐参数，只切换排列方向，看清主轴和屏幕水平方向的区别。
pubDate: 2026-12-14
category: 工程实践
tags: [有趣的网站, Josh Comeau, CSS, 排版]
---

「`justify-content` 管水平居中」是个好记但容易用错的口诀。打开 Josh Comeau 的[交互式 Flexbox 指南](https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/)，找到 Alignment 小节。与其再读一条定义，不如亲手让这句口诀失效。

## 只改方向，不改对齐

先选 `row`，把 `justify-content` 设为 `space-between`。几个项目沿一行排开，剩余空间落在项目之间。保持后一个参数不动，只把 `row` 换成 `column`。在这个横排书写的示例里，间隔转到了竖直方向。若看不出差别，先看容器在主轴上有没有多余空间可分。

刚才真正保持不变的是「沿主轴分配剩余空间」，不是「在屏幕上从左往右排」。这个观察比背一个新口诀更稳，因为换成工具栏、窄屏按钮组或竖排菜单都能继续用。

## 为什么这篇教程适合边读边试

作者没让读者另开一个空项目来复现问题。控件、结果和解释挨在一起，变化发生时视线仍在原处。本站的[硬币实验台](/tools/coin-lab/)也让次数、比例和相对一半的偏差同时更新。把同一个量切换前后的两组数留在眼前，比在段落末尾补一句「如图所示」更有用。
