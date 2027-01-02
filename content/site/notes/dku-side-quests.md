---
title: "在 DKU 整了点活"
slug: "dku-side-quests"
content_type: "note"
summary: "CS-306 校园生活模拟游戏，以及在昆山杜克大学完成的插画与社团设计。"
tags:
  - "DKU"
  - "游戏"
  - "设计"
  - "插画"
topics:
  - "DKU"
created: "2026-12-17"
updated: "2027-01-02"
---

## Re:DKU · 从零开始的 DKU 生活

*CS-306 操作系统课程期末项目 · 网页版已上线*

Re:DKU 是一款以昆山杜克大学为背景的校园生活模拟游戏，由团队使用 Flutter 开发。玩家从迎新周开始，在选课、科研、社团活动和人际交往之间安排时间。游戏提供七周短局和二十四周长线模式，短局通关后的存档可继续进入长线模式。

[网页版](https://re-dku.guyong.site/) · [Android 下载](https://github.com/guyong1449/Re0-DKU-Campus-Life/releases/latest) · [项目 README 和源码](https://github.com/guyong1449/Re0-DKU-Campus-Life#readme)

![Re:DKU 首页，显示图书馆场景和两种游戏模式](assets/re-dku-campus-home.webp "width=275px") ![校园活动列表及精力、技能等状态](assets/re-dku-campus-activities.webp "width=275px")

### 玩法与角色

课堂、科研、社交与兼职等活动会影响角色状态，并推动不同的故事路线。任务连击和装备搭配会改变行动收益。连续完成任务会积累连击，影响下一次行动的收益和精力返还。剧情包含 20 个结局，其中有 9 条常规路线和 11 条隐藏支线及彩蛋路线。每局结束后，系统会生成结局海报和生涯报告。

角色编辑器支持调整服装、发型和配色，也可以导入照片或插画，在本地生成角色形象。项目按学科整理了 239 位教师的角色资料，可按姓名或学科检索，亦可通过角色包导入。游戏的 87 个校园场景和 76 种角色动画用于校园事件和小型互动。玩家也可以在场景工坊组合地点、人物、动作和表情，导出场景图或结局海报。

![角色编辑器的服装和配色选项](assets/re-dku-character-studio.webp "width=275px") ![场景工坊中的图书馆预览和校园场景列表](assets/re-dku-scene-workshop.webp "width=275px")

### 操作系统课程设计

一次行动从界面提交后，调度模块在存档副本上计算状态变化，存储模块写入结果，界面在保存成功后才更新。Android 版使用 Dart isolate 分担计时、结算与存储。网页版使用浏览器计时器和本地存储，并沿用先保存、再更新界面的顺序。网页版支持在首页导入和导出存档，便于在设备之间迁移进度。

![傍晚骑行经过大渔湾的场景](assets/dku-side-quests-dayuwan.gif "width=600px | align=center")

截图来自项目仓库。角色立绘与其他素材的出处见 [README 署名](https://github.com/guyong1449/Re0-DKU-Campus-Life#credits)。

## 板绘社的明信片

*2026.03 · 春季漫展*

春季漫展期间，板绘社将两幅角色插画制成明信片。高松灯伏在本子旁写字，身旁摆着一罐金平糖。另一幅画里，素世坐在一杯红茶旁。

![高松灯伏在本子旁写字，身旁摆着一罐金平糖](assets/art-tomori-sakura.webp) ![素世和一大杯红茶](assets/art-soyo-tea.webp)

[灯和金平糖](/gallery/tomori-sakura) · [素世的下午茶](/gallery/soyo-tea) · [金鱼](/gallery/goldfish) · [祥子和贝雷帽](/gallery/saki-beret)

## 两扇像素小窗

*2026.03.07 · AMF 投稿*

给两张画套上了老电脑的窗口。明知道是张图，还是很想点一下右上角的叉。

![Before the First Strike，鼓棒旁悬着的手](assets/dku-amf-drums.webp) ![The Hand Reaching Out，月光下伸向画面外的手](assets/dku-amf-moon.webp)

原画 · [第一声鼓响之前](/gallery/before-the-first-strike) · [伸出的手](/gallery/the-hand-reaching-out)

## 板绘社的社刊征稿

*2026.02.09*

想把大家硬盘里的画变成一本能翻的书。先让海报上的小人来催稿。

![板绘社社刊征稿海报，画笔字、绘画软件图标和竖起大拇指的小人](assets/dku-illustration-zine.webp "width=640px | align=center")

## 剑道社的御守

*2026.01.24*

正面是「一剑入魂」，背面藏了个小剑士。

![御守正面，松枝和云纹中写着一剑入魂](assets/dku-kendo-omamori-front.webp) ![御守背面，花瓣中的剑道面罩和下方的雪山](assets/dku-kendo-omamori-back.webp)

## DKU 企鹅咖啡

*2025.11.30*

照着椰树椰汁的包装，给期末周设计了一罐咖啡。

**这杯喝下去，论文有思路。**

![DKU Penguin Coffee 海报，戴红蓝眼镜的企鹅端着咖啡，旁边是蓝黄配色的咖啡罐](assets/dku-side-quests-coffee.webp "width=460px | align=center")

罐子上写的是 PENGUIN，海报上写成了 PENDUIN。看来最需要这杯咖啡的是我。

## DKU 通行证

*2025.11.22*

南门那座塔每天看大家刷卡进校，自己连张卡都没有。

给它做了一张。背面还印了句 **FOR THE GPA**。

![DKU 通行证正反面，正面是南门的银色塔楼和旗帜，背面是绿色剪影](assets/dku-side-quests-pass.webp "width=460px | align=center")

## 如果《明日方舟》叫《昆山杜克》

*2025.11.22*

四个字刚好。罗德岛的三角标也换成了校徽。

博士，您还有两篇 paper 没交，现在还不能休息哦。

![上方是重新绘制的「昆山杜克」字标，下方是「明日方舟」原标志](assets/dku-side-quests-wordmark.webp "width=460px | align=center")

## 板绘社招新

*2025.09.04*

人还没招进来，画里的人先跑出来了。

![板绘社秋季招新海报，女孩从绘画软件的画布中跃出](assets/dku-illustration-club.webp "width=640px | align=center")

## 剑道社的招新小册子

*2025.08.28*

五个人做了本招新「小」册子。足足 54 页。

![昆山杜克大学剑道社招新册扉页，列出五位作者和版权说明](assets/dku-kendo-credits.webp) ![剑道社招新册中英双语目录](assets/dku-kendo-contents.webp)
