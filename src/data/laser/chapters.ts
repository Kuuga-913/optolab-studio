import type { ChapterMeta } from '../../types/curriculum';

export const laserChapters: ChapterMeta[] = [
  {
    id: 'laser-ch1',
    subject: 'laser',
    code: 'Ch.1',
    title: '第一章 概论',
    subtitle: 'LASER 全称与历程 · 四大特性 · 线宽换算与相干长度 · 激光器三要素',
    examFocusNote:
      '必考填空/选择/简答/计算起点：牢记 LASER 全称、1960 梅曼红宝石 (694.3 nm, 三能级)、四大特性归因于高光子简并度、Δλ↔Δν 微分换算与 Lc 公式、激光三要素。',
  },
  {
    id: 'laser-ch2',
    subject: 'laser',
    code: 'Ch.2',
    title: '第二章 激光的物理学基础',
    subtitle: '光波模式与相格 · 光子简并度 · 爱因斯坦三过程 · 均匀/非均匀加宽',
    examFocusNote:
      '高频概念与计算：模式≡量子态≡相格≡相干体积；爱因斯坦 A21/B21/B12 关系（勘误：书 P22 自发辐射箭头应为 E2→E1）；洛伦兹均匀加宽 vs 高斯多普勒非均匀加宽。',
  },
  {
    id: 'laser-ch3',
    subject: 'laser',
    code: 'Ch.3',
    title: '第三章 激光器的工作原理',
    subtitle: '粒子数反转 · 三/四能级速率方程 · 增益饱和与烧孔 · 阈值与输出特性 · 模竞争与牵引',
    examFocusNote:
      '全书理论核心：二能级不可稳态反转；四能级阈值远低于三能级必背简答；均匀饱和 vs 强非均匀“烧孔效应”；光-光效率 η 与斜率效率 ηs 区分；频率牵引。',
  },
  {
    id: 'laser-ch4',
    subject: 'laser',
    code: 'Ch.4',
    title: '第四章 光学谐振腔',
    subtitle: '两大作用 · 纵/横模 · 光子寿命与 Q 值 · ABCD 传输矩阵 · g1g2 稳区图与非稳腔',
    examFocusNote:
      '10 分计算题高发区！ABCD 矩阵必须“从右往左左乘”并用 det(M)=1 自检；会求含介质棒/内透镜的稳定腔范围、判断 g1-g2 稳区象限；掌握非稳腔四大优点与选横模方法。',
  },
  {
    id: 'laser-ch5',
    subject: 'laser',
    code: 'Ch.5',
    title: '第五章 高斯光束',
    subtitle: '四大核心参数 · q(z) 与 ABCD 定律 · 薄透镜聚焦 · 伽利略/开普勒扩束 · M² 与光纤耦合',
    examFocusNote:
      '高频计算+简答：w0, zR, R(z)（z=0 平面、z=±zR 最小）, θ0（勿混半角与全角）；高功率扩束必选倒置伽利略系统（无实焦点防空气击穿）；M² 因子与光纤耦合两条件。',
  },
  {
    id: 'laser-ch6',
    subject: 'laser',
    code: 'Ch.6',
    title: '第六章 典型激光器',
    subtitle: 'He-Ne 与 CO2 气体激光器 · 半导体激光器 LD · Nd:YAG 固体激光器 10 分光路设计',
    examFocusNote:
      '10 分压轴设计题大本营！He-Ne (632.8 nm, Ne 发射/He 共振转移) 与 CO2 (10.6 μm)；LD 能带反转条件与 0.3 nm/°C 温漂；熟练绘制 808 nm LD 端泵 Nd:YAG（调 Q / 腔内倍频）光路及镀膜。',
  },
  {
    id: 'laser-ch7',
    subject: 'laser',
    code: 'Ch.7',
    title: '第七章 典型激光技术',
    subtitle: '调 Q 原理与声光/电光开关 · 锁模原理与超短脉冲 · 稳频 · 腔内倍频 SHG',
    examFocusNote:
      '简答+选择+计算高频：调 Q 三阶段与声光布拉格衍射调制；锁模锁的是“纵模”（非横模），Δt=2L\'/c, τp≈1/Δν_osc（勘误：书 P239 1 fs=10⁻¹⁵ s）；腔内倍频高转换效率原因。',
  },
  {
    id: 'laser-ch8',
    subject: 'laser',
    code: 'Ch.8',
    title: '第八章 典型激光应用',
    subtitle: '激光全息三维成像 · 激光通信与外差探测 · 激光测距/雷达/陀螺 · 激光加工与医学',
    examFocusNote:
      '简答/选择重点：全息成像两步原理（干涉记录振幅与相位 + 衍射再现三维像）；激光通信三环节（发射调制→传输→外差相干接收）与四大优势。',
  },
];
