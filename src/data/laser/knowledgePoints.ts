import type { KnowledgePoint } from '../../types/curriculum';

export const laserKnowledgePoints: KnowledgePoint[] = [
  // =========================================================================
  // 第一章 概论 (laser-ch1)
  // =========================================================================
  {
    id: 'laser-kp-1-1',
    subject: 'laser',
    chapterId: 'laser-ch1',
    order: 1,
    title: 'LASER 全称、历史里程碑与 1960 梅曼红宝石激光器',
    summary:
      '掌握 LASER 英文全称与中文原意，牢记 1960 年梅曼研制的世界首台脉冲红宝石激光器（694.3 nm，三能级系统）及其与典型四能级激光器的必考对比。',
    examTags: ['填空', '选择'],
    importance: 3,
    crashWeight: 86,
    isCrashHighYield: true,
    keyPoints: [
      '英文全称：Light Amplification by Stimulated Emission of Radiation（受激辐射的光放大），1964 年由钱学森建议定名为“激光”。',
      '理论溯源：1917 年爱因斯坦预言受激辐射；1954 年汤斯制成氨分子微波量子振荡器（MASER）；1958 年汤斯与肖洛提出开放式光学谐振腔（F-P 腔）概念。',
      '世界第一台激光器：1960 年 5 月美国物理学家梅曼（T. H. Maiman）研制成功脉冲红宝石激光器（Cr³⁺:Al₂O₃），输出中心波长为 694.3 nm，脉冲氙灯泵浦。',
      '能级归属对比（高频考点）：红宝石激光器（694.3 nm）是本课程学习的唯一典型三能级系统；He-Ne（632.8 nm）、Nd:YAG（1064 nm）、CO₂（10.6 μm）均为四能级系统。',
    ],
    formulas: [],
    pitfalls: [
      '填空题拼写易错：注意 Stimulated（受激的）与 Emission（辐射）的正确拼写，切勿写成 Simulation 或 Emitting。',
      '红宝石波长 694.3 nm 属可见深红光，且因是三能级系统在室温下通常脉冲运转，不要与四能级 Nd:YAG 的 1064 nm 混淆。',
    ],
    prerequisiteIds: [],
    relatedKpIds: ['laser-kp-1-4', 'laser-kp-3-1', 'laser-kp-3-2', 'laser-kp-6-3'],
    linkedExerciseIds: ['laser-ex-1-1'],
    ankiCard: {
      front: 'LASER 的英文全称、中文含义，以及 1960 年世界首台激光器的工作物质、输出波长与能级类型分别是什么？',
      back: '1) Light Amplification by Stimulated Emission of Radiation（受激辐射的光放大）。<br>2) 1960 年梅曼研制脉冲红宝石激光器（$\\text{Cr}^{3+}:\\text{Al}_2\\text{O}_3$），输出波长 $694.3\\text{ nm}$，属于本课程唯一典型的**三能级**系统。',
      extraTags: ['历史', '必背填空'],
    },
  },
  {
    id: 'laser-kp-1-2',
    subject: 'laser',
    chapterId: 'laser-ch1',
    order: 2,
    title: '激光的四大特性与光子简并度的微观统一',
    summary:
      '系统理解高单色性、高相干性、高方向性、高亮度四大宏观特性，区分时间相干性与空间相干性的决定因素，并掌握四者归根结底源于“高光子简并度”的本质。',
    examTags: ['填空', '选择', '简答'],
    importance: 3,
    crashWeight: 90,
    isCrashHighYield: true,
    keyPoints: [
      '四大特性：高单色性、高相干性、高方向性、高亮度（其中高单色性与高相干性可统一归为窄线宽特性）。',
      '微观本质：激光四大特性在量子统计上归根结底源于极高的光子简并度 $D$（同一模式内的平均光子数可达 $10^{10}\\sim 10^{16}$，而热光源在可见光波段仅 $\\sim 10^{-3}$）。',
      '时间相干性：指传播方向上空间同一点不同时刻光波场的相位相关性，由光谱线宽 $\\Delta\\nu$（或 $\\Delta\\lambda$）决定，线宽越窄则相干长度 $L_c$ 越长。',
      '空间相干性：指横截面内垂直传播方向上各点的相位相关性，主要由谐振腔横模结构与光束发散角决定，基横模 $\\text{TEM}_{00}$ 具有接近 1 的完全空间相干性。',
      '例外提醒：普通边发射半导体激光器（LD）由于有源区极薄衍射强烈，其发散角较大且快慢轴不对称，方向性相对较差。',
    ],
    formulas: [
      {
        id: 'laser-f-1-2-1',
        name: '光源单色定向亮度定义',
        latex: 'B = \\frac{P}{\\Delta S \\cdot \\Delta\\Omega \\cdot \\Delta\\nu}',
        variablesNote:
          'P 为辐射光功率，ΔS 为发光面积，ΔΩ 为辐射立体角，Δν 为频谱宽度；单位常用 W/(cm²·sr·Hz)。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '定向辐射亮度构造',
            latex: 'L_{\\text{rad}} = \\frac{dP}{\\Delta S \\cdot \\Delta\\Omega}',
            explanation: '通过单位横截面积、单位立体角辐射出的总光功率即为光源亮度。',
          },
          {
            stepNumber: 2,
            title: '引入频谱间隔归一化',
            latex: 'B_\\nu = \\frac{L_{\\text{rad}}}{\\Delta\\nu} = \\frac{P}{\\Delta S \\cdot \\Delta\\Omega \\cdot \\Delta\\nu}',
            explanation:
              '进一步除以频宽 Δν 得到单色定向亮度；激光器因功率集中于极小 ΔΩ 与极窄 Δν 内，亮度可比太阳高百亿倍。',
          },
        ],
      },
    ],
    pitfalls: [
      '选择题常把“时间相干性与空间相干性的决定因素”对调：记住时间看纵向（谱线宽度/单色性），空间看横向（横模与发散角）。',
      '四大特性在微观统计上统一于“光子简并度”，不要误选“量子效率”或“自发辐射几率”。',
    ],
    prerequisiteIds: ['laser-kp-1-1'],
    relatedKpIds: ['laser-kp-1-3', 'laser-kp-2-2', 'laser-kp-4-2', 'laser-kp-5-1'],
    linkedExerciseIds: ['laser-ex-1-2'],
    ankiCard: {
      front: '激光的四大特性是什么？微观量子统计上它们归根结底源于什么？时间与空间相干性各由什么决定？',
      back: '四大特性：高单色性、高相干性、高方向性、高亮度，均源于极高的**光子简并度**。<br>时间相干性由**谱线宽度**（$\\Delta\\lambda/\\Delta\\nu$）决定；空间相干性由**横模分布与发散角**决定（$\\text{TEM}_{00}$ 最佳）。',
      extraTags: ['核心简答', '四大特性'],
    },
  },
  {
    id: 'laser-kp-1-3',
    subject: 'laser',
    chapterId: 'laser-ch1',
    order: 3,
    title: '光谱宽度 Δλ 与频谱宽度 Δν 换算及相干长度 Lc',
    summary:
      '掌握波长域线宽 Δλ 与频率域线宽 Δν 的微分推导换算关系，以及时间相干性的定量指标——相干长度 Lc 和相干时间 τc 的计算。',
    examTags: ['填空', '计算', '名解'],
    importance: 3,
    crashWeight: 94,
    isCrashHighYield: true,
    keyPoints: [
      'Δλ（波长域，单位 nm 或 pm）与 Δν（频率域，单位 Hz/MHz/GHz）物理量纲与数值完全不同，不能直接混用。',
      '小线宽近似下（Δλ ≪ λ），两者满足 Δν = (c / λ²) Δλ。',
      '相干时间 τc ≈ 1 / Δν，相干长度 Lc = c τc = c / Δν = λ² / Δλ（真空中 n = 1；折射率 n 介质中光程相干长度仍对应真空波长换算，几何相干长度除以 n）。',
      '典型数值感：单色性最好的氪灯 Δλ = 4.7×10⁻³ nm，Lc ≈ 385 cm；稳频 He-Ne 激光器 Δλ 可窄至 10⁻⁹ nm 量级，相干长度达数十千米。',
    ],
    formulas: [
      {
        id: 'laser-f-1-3-1',
        name: '线宽换算与相干长度公式',
        latex: '\\Delta\\nu = \\frac{c}{\\lambda^2}\\Delta\\lambda, \\qquad L_c = c\\tau_c = \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda}',
        variablesNote: 'c = 2.99792458×10⁸ m/s（考场常取 3.0×10⁸ m/s），λ 与 Δλ 必须统一换算为米 (m)。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由光波频率与波长基本关系出发',
            latex: '\\nu = \\frac{c}{\\lambda}',
            explanation: '真空（或空气近似）中光波频率与波长成反比。',
          },
          {
            stepNumber: 2,
            title: '两边求微分并取绝对值',
            latex: 'd\\nu = -\\frac{c}{\\lambda^2}d\\lambda \\implies |\\Delta\\nu| \\approx \\frac{c}{\\lambda^2}\\Delta\\lambda',
            explanation: '负号仅表示波长增加对应频率减小，取正值即得小线宽条件下的频宽与波宽换算关系。',
          },
          {
            stepNumber: 3,
            title: '由时间-频率不确定关系得相干时间与相干长度',
            latex: '\\tau_c \\approx \\frac{1}{\\Delta\\nu} \\implies L_c = c\\tau_c = \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda}',
            explanation: '在相干时间 τc 内光传播的距离即为相干长度 Lc，代表光波产生清晰干涉所允许的最大光程差。',
          },
        ],
        examPitfall:
          '考场极易在“nm → m”单位换算出错！例如 λ = 1064 nm = 1.064×10⁻⁶ m，Δλ = 0.02 nm = 2×10⁻¹¹ m，直接代 λ²/Δλ 时必须统一单位后计算（结果应为 mm 或 m）。',
      },
    ],
    pitfalls: [
      '计算 Lc = λ² / Δλ 时，切勿把 λ 写成 μm 而 Δλ 写成 nm，必须全部统一为 SI 单位米（m）。',
      '相干长度与中心波长的平方成正比、与线宽成反比，而非与波长成反比。',
    ],
    prerequisiteIds: ['laser-kp-1-2'],
    relatedKpIds: ['laser-kp-4-3', 'laser-kp-5-1', 'laser-kp-7-2'],
    linkedExerciseIds: ['laser-ex-1-3'],
    simulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: '1064 nm Nd:YAG 基模光束参数对照（Exam A 题1）',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 2000,
        lensFocalMm: null,
      },
    },
    ankiCard: {
      front: '请写出光谱宽度 $\\Delta\\lambda$ 与频谱宽度 $\\Delta\\nu$ 的换算关系，以及相干长度 $L_c$ 的两种等价表达式。',
      back: '由 $\\nu = c/\\lambda$ 微分得：$$\\Delta\\nu = \\frac{c}{\\lambda^2}\\Delta\\lambda$$<br>相干长度：$$L_c = c\\tau_c = \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda}$$（计算时 $\\lambda, \\Delta\\lambda$ 均须换算为 m）。',
      extraTags: ['核心公式', '推导必背'],
    },
  },
  {
    id: 'laser-kp-1-4',
    subject: 'laser',
    chapterId: 'laser-ch1',
    order: 4,
    title: '激光产生的三个条件（激光器三要素）与分类体系',
    summary:
      '牢记构成激光器的三大核心要素及其物理职能，并熟悉按增益介质、泵浦方式和运转方式划分的激光器分类。',
    examTags: ['填空', '简答'],
    importance: 3,
    crashWeight: 88,
    isCrashHighYield: true,
    keyPoints: [
      '激光器三要素：① 增益介质（工作物质/激活介质）：具备适于受激辐射的能级结构，提供光放大增益；② 外界激励源（泵浦源/抽运源）：破坏热平衡，建立粒子数反转；③ 光学谐振腔：提供光学正反馈使受激辐射多次往返放大建立振荡，并选择模式、控制方向与频率。',
      '物理条件对应：必须同时满足“粒子数反转分布”（放大前提）和“阈值条件”（增益抵消腔内总损耗）。',
      '按工作物质分类：气体（He-Ne、CO₂、Ar⁺）、固体（红宝石、Nd:YAG、Nd:Glass）、液体染料（如罗丹明 6G）、半导体（LD）、光纤（Er³⁺/Yb³⁺）、化学（HF/DF）、自由电子（FEL）。',
      '按泵浦方式与运转方式：光泵浦/电激励/化学泵浦/核泵浦；连续运转（CW）与脉冲运转（自由振荡、调 Q、锁模）。',
    ],
    formulas: [],
    pitfalls: [
      '6 分简答或 10 分设计题第一问经常要求写出“激光器三大基本组成要素”，千万不要漏掉“泵浦源”或把“电源/冷却系统”写成基本三要素之一（它们是辅助/驱动系统）。',
    ],
    prerequisiteIds: ['laser-kp-1-1'],
    relatedKpIds: ['laser-kp-3-1', 'laser-kp-3-4', 'laser-kp-4-1', 'laser-kp-6-4'],
    linkedExerciseIds: ['laser-ex-1-4'],
    ankiCard: {
      front: '产生激光必须具备的三个基本组成要素（激光器三要素）是什么？各自承担什么核心作用？',
      back: '1) **增益工作物质**：提供适宜能级结构与受激辐射光放大；<br>2) **泵浦源（激励源）**：向工作物质注入能量破坏热平衡，实现粒子数反转分布；<br>3) **光学谐振腔**：提供光学正反馈建立振荡，并控制输出激光的模式、单色性与方向性。',
      extraTags: ['必背三要素'],
    },
  },

  // =========================================================================
  // 第二章 激光的物理学基础 (laser-ch2)
  // =========================================================================
  {
    id: 'laser-kp-2-1',
    subject: 'laser',
    chapterId: 'laser-ch2',
    order: 1,
    title: '光波模式、光子量子态、相格与相干体积四等价',
    summary:
      '从电磁波动理论和量子粒子统计双重视角理解“光的模式”，掌握四概念等价性及单位体积内单色模式密度公式。',
    examTags: ['选择', '名解'],
    importance: 2,
    crashWeight: 62,
    isCrashHighYield: false,
    keyPoints: [
      '波动定义：在给定边界条件下麦克斯韦方程组的一组本征解（电磁场本征分布），由确定的频率 $\\nu$、传播方向 $\\mathbf{k}$、偏振态和寿命唯一标识；在封闭腔内表现为驻波。',
      '四概念等价：光波模式 $\\equiv$ 光子量子状态 $\\equiv$ 6 维相空间中体积为 $h^3$ 的相格 $\\equiv$ 真实空间中的相干体积 $V_c$。',
      '光子相干规则：处于同一模式（同一相格/同一量子态）的光子彼此完全相干，且因光子为玻色子（自旋为整数），同一模式内光子数不受泡利不相容原理限制；不同模式光子彼此不相干。',
      '模式密度结论：不论从波矢衍射分辨角还是相格体积推导，单位体积 $V$ 在频率间隔 $d\\nu$ 内的模式数均完全一致。',
    ],
    formulas: [
      {
        id: 'laser-f-2-1-1',
        name: '体积 V 内频率间隔 dν 的光模式数（单色模式密度）',
        latex: 'g(\\nu)\\,d\\nu = \\frac{8\\pi \\nu^2}{c^3} V\\,d\\nu',
        variablesNote:
          '已计入两个独立偏振态因子 2；在折射率为 n 的均匀介质中将光速 c 替换为 c/n（即乘以 n³）。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '相空间总体积与单个相格体积',
            latex: '\\Delta \\tau = V \\cdot 4\\pi p^2\\,dp, \\qquad h^3 = \\Delta x\\Delta y\\Delta z\\,\\Delta p_x\\Delta p_y\\Delta p_z',
            explanation: '位置空间占体积 V，动量空间中能量对应动量球壳体积为 4πp²dp，由海森堡不确定关系每个量子态占相格 h³。',
          },
          {
            stepNumber: 2,
            title: '代入光子动量 p = hν/c 并乘偏振因子 2',
            latex: 'g(\\nu)\\,d\\nu = 2 \\cdot \\frac{V \\cdot 4\\pi (h\\nu/c)^2 (h\\,d\\nu/c)}{h^3} = \\frac{8\\pi \\nu^2}{c^3} V\\,d\\nu',
            explanation: '普朗克常数 h³ 恰好消去，结果与经典电磁波在封闭腔中计及两个独立线偏振的本征模数目完全相同。',
          },
        ],
      },
    ],
    pitfalls: [
      '不要漏掉两个独立偏振态的因子 2，否则模式密度会少一半（成为 4πν²/c³）。',
      '区分“不同模式不相干”与“同模式相干”：单模高光子数正是激光高相干性的统计根源。',
    ],
    prerequisiteIds: ['laser-kp-1-2'],
    relatedKpIds: ['laser-kp-2-2', 'laser-kp-4-1', 'laser-kp-4-2'],
    linkedExerciseIds: ['laser-ex-2-1'],
    ankiCard: {
      front: '什么是“光的模式”？它与量子态、相格、相干体积之间有何等价关系？单色模式密度公式是什么？',
      back: '光的模式是边界条件下麦克斯韦方程组的一个本征电磁场状态（具有确定频率、方向、偏振与寿命）。<br>四者等价：**光波模式 $\\equiv$ 光子量子状态 $\\equiv$ 相格体积 $h^3$ $\\equiv$ 相干体积 $V_c$**。<br>模式数：$$g(\\nu)d\\nu = \\frac{8\\pi \\nu^2}{c^3} V d\\nu$$',
      extraTags: ['物理基础', '名解'],
    },
  },
  {
    id: 'laser-kp-2-2',
    subject: 'laser',
    chapterId: 'laser-ch2',
    order: 2,
    title: '光子简并度 D 与普朗克黑体辐射公式',
    summary:
      '理解光子简并度 D 的严格定义、其与黑体平均光子数及单色定向亮度的定量关系，并掌握 D ≫ 1 时受激辐射占优的物理判据。',
    examTags: ['名解', '填空', '选择', '计算'],
    importance: 3,
    crashWeight: 86,
    isCrashHighYield: true,
    keyPoints: [
      '定义：处于同一光波模式（同一量子态、同一相格或同一相干体积）内的平均光子数称为光子简并度，记作 $D$（或 $\\bar{n}$）。',
      '热平衡黑体中的光子简并度服从玻色-爱因斯坦分布：$D = \\frac{1}{e^{h\\nu/(kT)} - 1}$。对 $T = 6000\\text{ K}$ 的太阳表面可见光，$D \\approx 10^{-3} \\ll 1$。',
      '单色定向亮度关系：$D = \\frac{c^2}{h\\nu^3} B_\\nu = \\frac{\\lambda^3}{h c} B_\\nu$（注意 $B_\\nu$ 为单色定向亮度，单位 $\\text{W/(m}^2\\cdot\\text{sr}\\cdot\\text{Hz)}$），表明 $D$ 正比于光源单色亮度。',
      '物理意义：在平衡/光场中，$D$ 等于受激辐射跃迁几率与自发辐射跃迁几率之比 $W_{21}/A_{21} = B_{21}\\rho_\\nu / A_{21}$。当 $D \\gg 1$ 时受激辐射占绝对优势；激光的 $D$ 高达 $10^{10}\\sim 10^{16}$。',
    ],
    formulas: [
      {
        id: 'laser-f-2-2-1',
        name: '光子简并度与单色亮度、普朗克公式',
        latex: 'D = \\frac{W_{21}}{A_{21}} = \\frac{c^2}{h\\nu^3} B_\\nu, \\qquad \\rho_\\nu = \\frac{8\\pi h\\nu^3}{c^3}\\frac{1}{e^{h\\nu/(kT)}-1}',
        variablesNote:
          'B_ν 为单色定向亮度，ρ_ν 为单色辐射能量密度，k = 1.38×10⁻²³ J/K 为玻尔兹曼常数。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由平均光功率与相干体积内光子数导出',
            latex: '\\Delta N_{\\text{ph}} = \\frac{P \\Delta t}{h\\nu}, \\qquad \\Delta N_{\\text{mode}} = \\frac{\\Delta S \\Delta\\Omega \\Delta\\nu \\cdot c\\Delta t}{c^3/\\nu^2} \\cdot (\\text{单偏振})',
            explanation: '准单色、准平行辐射在 Δt 内穿过截面 ΔS、立体角 ΔΩ、频宽 Δν 的空间内包含的有效模式数与总光子数之比即为 D（计及偏振时分母有对应因子 2 与 π 规范）。',
          },
          {
            stepNumber: 2,
            title: '黑体辐射单色能量密度 ρ_ν',
            latex: '\\rho_\\nu = \\frac{g(\\nu)}{V}\\cdot h\\nu\\cdot D = \\frac{8\\pi\\nu^2}{c^3}\\cdot \\frac{h\\nu}{e^{h\\nu/(kT)}-1}',
            explanation: '用单色模式密度乘以单个光子能量 hν 及该模式的平均光子数（即玻色-爱因斯坦分布 D），即得普朗克黑体辐射公式。',
          },
        ],
      },
    ],
    pitfalls: [
      '受激辐射占优势的条件是 $D \\gg 1$，而不是 $D \\ll 1$（$D \\ll 1$ 时自发辐射占主导）。',
      '名词解释作答时切忌只写“光子数很多”，必须写全“同一光波模式（相格/相干体积）内的平均光子数”+ 亮度/跃迁比表达式 + 激光与热光源量级对比。',
    ],
    prerequisiteIds: ['laser-kp-1-2', 'laser-kp-2-1'],
    relatedKpIds: ['laser-kp-2-3'],
    linkedExerciseIds: ['laser-ex-2-2', 'laser-ex-1-2'],
    ankiCard: {
      front: '名词解释：光子简并度 $D$（定义 + 与单色亮度的关系 + 物理意义）。',
      back: '【定义】同一光波模式（同一相格或相干体积）内的平均光子数。<br>【公式】$D = \\frac{c^2}{h\\nu^3}B_\\nu = \\frac{B_{21}\\rho_\\nu}{A_{21}}$。<br>【意义】衡量光源相干性与单色亮度的微观本质指标；热光源 $D\\ll 1$（约 $10^{-3}$），激光 $D\\gg 1$（可达 $10^{10}\\sim 10^{16}$），此时受激辐射占绝对优势。',
      extraTags: ['名解必背', '高高频'],
    },
  },
  {
    id: 'laser-kp-2-3',
    subject: 'laser',
    chapterId: 'laser-ch2',
    order: 3,
    title: '爱因斯坦三过程与 A₂₁, B₂₁, B₁₂ 系数关系（含教材 P22 勘误）',
    summary:
      '掌握自发辐射、受激吸收、受激辐射三大过程的触发条件、能级跃迁方向与光场特性差异，精通由黑体辐射热平衡推导爱因斯坦三系数关系，并牢记教材 P22 印刷勘误。',
    examTags: ['名解', '简答', '选择', '填空'],
    importance: 3,
    crashWeight: 96,
    isCrashHighYield: true,
    keyPoints: [
      '自发辐射（$E_2 \\to E_1$）：无外来光子作用，高能级粒子自发向下跃迁释放光子，几率 $A_{21} = 1/\\tau_{\\text{sp}}$（仅与原子本身性质有关）；辐射光的频率、相位、偏振、方向均随机，是非相干光，也是激光谱线自然加宽与噪声的来源。',
      '【教材勘误警示】书 P22（PDF P26）图 2.4-1「自发辐射过程」能级跃迁箭头印刷错误！自发辐射是从高能级向低能级跃迁，正确方向必为 $E_2 \\to E_1$（向下箭头），原书误画成了 $E_1 \\to E_2$。',
      '受激吸收（$E_1 \\to E_2$）：存在能量 $h\\nu = E_2 - E_1$ 的外来光子，低能级粒子吸收光子跃迁至高能级，跃迁几率 $W_{12} = B_{12}\\rho_\\nu$，导致入射光衰减。',
      '受激辐射（$E_2 \\to E_1$）：外来共振光子诱发高能级粒子向低能级跃迁，辐射出与外来光子具有完全相同频率、相位、偏振态和传播方向的“全同光子”，跃迁几率 $W_{21} = B_{21}\\rho_\\nu$，是激光产生同态光子放大与高相干性的物理根源。',
    ],
    formulas: [
      {
        id: 'laser-f-2-3-1',
        name: '爱因斯坦 A/B 系数关系',
        latex: 'g_1 B_{12} = g_2 B_{21}, \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}',
        variablesNote:
          'g₁, g₂ 分别为能级 E₁, E₂ 的简并度（统计权重）；当非简并 g₁=g₂ 时，B₁₂ = B₂₁，即受激吸收与受激辐射几率常数相等。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '建立热平衡态下上下能级粒子数平衡方程',
            latex: 'n_2 (A_{21} + B_{21}\\rho_\\nu) = n_1 B_{12}\\rho_\\nu',
            explanation: '黑体辐射场与原子处于热平衡时，单位时间由 E₂ 跃迁到 E₁ 的总速率等于由 E₁ 吸收跃迁到 E₂ 的速率。',
          },
          {
            stepNumber: 2,
            title: '代入玻尔兹曼分布解出辐射能量密度 ρ_ν',
            latex: '\\frac{n_2}{n_1} = \\frac{g_2}{g_1}e^{-h\\nu/(kT)} \\implies \\rho_\\nu = \\frac{A_{21}/B_{21}}{\\frac{g_1 B_{12}}{g_2 B_{21}}e^{h\\nu/(kT)} - 1}',
            explanation: '将热平衡粒子数比代入并求解 ρ_ν，使其形式上接近普朗克黑体辐射公式。',
          },
          {
            stepNumber: 3,
            title: '与普朗克公式对比系数',
            latex: '\\rho_\\nu = \\frac{8\\pi h\\nu^3}{c^3}\\frac{1}{e^{h\\nu/(kT)}-1} \\implies g_1 B_{12} = g_2 B_{21},\\quad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}',
            explanation:
              '由于 A、B 系数仅取决于原子内部结构而与温度 T 无关，系数比对任意温度均须恒成立，即得爱因斯坦两大关系式（同时说明 A₂₁/B₂₁ 正比于 ν³，短波长 X 光波段极难实现高增益受激辐射）。',
          },
        ],
        examPitfall:
          '自发辐射几率 A₂₁ 与受激辐射系数 B₂₁ 之比正比于 ν³，且教材 P22 图自发辐射箭头误向上指，做题务必认准 E₂→E₁。',
      },
    ],
    pitfalls: [
      '【教材 P22 勘误】自发辐射跃迁方向必为高能级 $E_2 \\to$ 低能级 $E_1$！',
      '当 $g_1 = g_2$ 时 $B_{12} = B_{21}$，但热平衡下因 $n_1 > n_2$ 总是受激吸收远大于受激辐射，故必须先实现粒子数反转（$n_2 > n_1$）才能光放大。',
      '受激辐射与自发辐射几率之比 $\\frac{W_{21}}{A_{21}} = \\frac{B_{21}\\rho_\\nu}{A_{21}} = D$，等于光子简并度。',
    ],
    prerequisiteIds: ['laser-kp-2-2'],
    relatedKpIds: ['laser-kp-3-1', 'laser-kp-3-3'],
    linkedExerciseIds: ['laser-ex-2-3', 'laser-ex-2-5'],
    ankiCard: {
      front: '写出爱因斯坦 $A_{21}, B_{21}, B_{12}$ 关系式，并指出自发辐射与受激辐射光子的本质区别（附教材 P22 勘误）。',
      back: '$g_1 B_{12} = g_2 B_{21}$，$\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}$。<br>自发辐射（$E_2\\to E_1$，**勘误：书 P22 箭头画反**）相位/方向/偏振随机、非相干；受激辐射产生与入射光子频率、相位、偏振、传播方向完全相同的相干光子。',
      extraTags: ['爱因斯坦系数', '教材勘误'],
    },
  },
  {
    id: 'laser-kp-2-4',
    subject: 'laser',
    chapterId: 'laser-ch2',
    order: 4,
    title: '光谱线加宽分类：均匀加宽（洛伦兹）vs 非均匀加宽（高斯多普勒）',
    summary:
      '清晰辨析均匀加宽与非均匀加宽的物理本质、典型机制归属、线型函数，并掌握气体多普勒加宽半高全宽 Δν_D 的公式推导与参数依赖规律。',
    examTags: ['填空', '选择', '名解', '简答'],
    importance: 3,
    crashWeight: 95,
    isCrashHighYield: true,
    keyPoints: [
      '均匀加宽（粒子不可区分，洛伦兹型）：介质中每个发光原子具有相同的中心频率和线型，对谱线内任意频率贡献相等。典型机制：① 自然加宽（寿命加宽，Δν_N = (A₂+A₁)/(2π)）；② 碰撞加宽（气压升高加宽增大）；③ 固体晶体热声子（晶格热振动）加宽（如室温 Nd:YAG）。',
      '非均匀加宽（粒子可区分，高斯型）：不同发光原子具有不同的表观中心频率，各粒子仅对特定共振频率有贡献，整体线型是大量单粒子谱线的统计包络。典型机制：① 低压气体热运动多普勒加宽（如常规气压 He-Ne）；② 固体晶格局部缺陷引起的非均匀晶场加宽。',
      '三大易混函数快速区分：洛伦兹函数 → 均匀加宽线型；高斯函数 → 多普勒非均匀加宽线型；玻尔兹曼分布 → 热平衡态各能级粒子数分布。',
      '气体多普勒线宽 Δν_D ∝ ν₀ √(T/M)：温度 T 越高、原子/分子质量 M 越小（运动越快），多普勒频移分布越宽，线宽越大。',
    ],
    formulas: [
      {
        id: 'laser-f-2-4-1',
        name: '洛伦兹线型与气体多普勒高斯加宽公式',
        latex: 'g_L(\\nu) = \\frac{\\Delta\\nu_H / (2\\pi)}{(\\nu - \\nu_0)^2 + (\\Delta\\nu_H / 2)^2}, \\qquad \\Delta\\nu_D = 2\\nu_0 \\sqrt{\\frac{2kT\\ln 2}{Mc^2}}',
        variablesNote:
          'Δν_H 为均匀加宽半高全宽（FWHM），Δν_D 为多普勒加宽半高全宽，M 为单个发光原子/分子质量，T 为热力学温度，k 为玻尔兹曼常数。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '一维热运动速度导致的光学多普勒频移',
            latex: '\\nu = \\nu_0\\left(1 + \\frac{v_x}{c}\\right) \\implies v_x = \\frac{c(\\nu - \\nu_0)}{\\nu_0}',
            explanation: '沿观测方向速度为 v_x 的气体原子，其表观中心频率相对静止频率 ν₀ 发生线性频移。',
          },
          {
            stepNumber: 2,
            title: '代入麦克斯韦速度分布函数',
            latex: 'P(v_x)\\,dv_x = \\sqrt{\\frac{M}{2\\pi kT}}\\exp\\left(-\\frac{M v_x^2}{2kT}\\right)dv_x',
            explanation: '热平衡下气体原子沿 x 轴速度分量服从正态（高斯）分布。',
          },
          {
            stepNumber: 3,
            title: '变量代换为频率分布并求半高全宽 Δν_D',
            latex: 'g_D(\\nu) = \\frac{1}{\\Delta\\nu_D}\\sqrt{\\frac{4\\ln 2}{\\pi}}\\exp\\left[-4\\ln 2\\left(\\frac{\\nu-\\nu_0}{\\Delta\\nu_D}\\right)^2\\right],\\quad \\Delta\\nu_D = 2\\nu_0\\sqrt{\\frac{2kT\\ln 2}{Mc^2}}',
            explanation: '令高斯指数项在 ν - ν₀ = ±Δν_D/2 时等于 1/2（即 exp(-ln 2)），直接解得半高全宽 Δν_D。',
          },
        ],
      },
    ],
    pitfalls: [
      '极高频陷阱：晶体中的“晶格热振动（热声子）加宽”属于【均匀加宽】（洛伦兹型），而“晶格缺陷加宽”才属于【非均匀加宽】；低压气体（He-Ne）主导的是多普勒【非均匀加宽】（高斯型）。',
      '两种加宽同时存在时综合线型为佛克脱（Voigt）线型。',
    ],
    prerequisiteIds: ['laser-kp-2-3'],
    relatedKpIds: ['laser-kp-3-3', 'laser-kp-3-5', 'laser-kp-6-1'],
    linkedExerciseIds: ['laser-ex-2-4'],
    simulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '对比均匀加宽 vs 非均匀加宽线型与饱和行为',
      params: {
        broadening: 'inhomogeneous',
        lineWidthGHz: 1.5,
        cavityOpticalLengthMm: 300,
        pumpRatio: 2.5,
        saturationIntensityRatio: 2.0,
        holeBurnDetuningGHz: 0.35,
      },
    },
    ankiCard: {
      front: '均匀加宽与非均匀加宽的本质区别、常见机制归属及对应线型函数是什么？写出气体多普勒线宽 $\\Delta\\nu_D$ 公式。',
      back: '1) **均匀加宽**（粒子不可区分，**洛伦兹型**）：自然加宽、碰撞加宽、晶体晶格热振动加宽；<br>2) **非均匀加宽**（粒子可区分，**高斯型**）：气体多普勒加宽、固体晶格缺陷加宽。<br>3) 多普勒线宽：$$\\Delta\\nu_D = 2\\nu_0\\sqrt{\\frac{2kT\\ln 2}{Mc^2}}$$',
      extraTags: ['谱线加宽', '必背对比'],
    },
  },

  // =========================================================================
  // 第三章 激光器的工作原理 (laser-ch3)
  // =========================================================================
  {
    id: 'laser-kp-3-1',
    subject: 'laser',
    chapterId: 'laser-ch3',
    order: 1,
    title: '玻尔兹曼分布、粒子数反转与二能级不可反转原理',
    summary:
      '理解热平衡正常分布与非平衡粒子数反转分布的数学定义（含简并度修正），掌握为什么简单二能级原子系统在稳态光泵浦下绝对无法实现粒子数反转。',
    examTags: ['名解', '填空', '选择', '简答'],
    importance: 3,
    crashWeight: 95,
    isCrashHighYield: true,
    keyPoints: [
      '热平衡分布（玻尔兹曼分布）：n₂/n₁ = (g₂/g₁) exp[-(E₂-E₁)/(kT)]。因 E₂ > E₁，正常热平衡下恒有 n₂/g₂ < n₁/g₁（当 g₁=g₂ 时 n₂ < n₁），光通过时受激吸收占优而衰减。',
      '粒子数反转分布：外界泵浦破坏热平衡，使激光上能级简并度归一化粒子数密度大于下能级，即反转粒子数密度 Δn = n₂ - (g₂/g₁)n₁ > 0（g₁=g₂ 时即 n₂ > n₁），此时受激辐射占优势。',
      '二能级系统为何不能产生激光？：当用强光从 E₁ 向 E₂ 泵浦时，由于 B₁₂g₁ = B₂₁g₂，泵浦光在使 E₁→E₂ 吸收跃迁的同时，也以完全相同的受激概率诱发 E₂→E₁ 的受激辐射。在稳态下考虑自发辐射损耗，最多只能趋近 n₂/g₂ = n₁/g₁（即饱和透明度极限 Δn → 0），永远无法形成 Δn > 0 的稳态反转。',
      '注意：半导体的带间跃迁或准二能级系统利用导带/价带内极快弛豫或斯塔克能级分裂，本质上仍属于四能级或准三能级动力学，而非孤立纯二能级。',
    ],
    formulas: [
      {
        id: 'laser-f-3-1-1',
        name: '玻尔兹曼分布与反转粒子数密度定义',
        latex: '\\frac{n_2}{n_1} = \\frac{g_2}{g_1}\\exp\\!\\left(-\\frac{E_2 - E_1}{kT}\\right), \\qquad \\Delta n = n_2 - \\frac{g_2}{g_1} n_1 > 0',
        variablesNote:
          'n₁, n₂ 为下、上能级粒子数密度（m⁻³ 或 cm⁻³），g₁, g₂ 为对应能级简并度；实现光放大必须满足 Δn > 0。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '写出二能级稳态光泵浦速率方程',
            latex: '\\frac{dn_2}{dt} = W_p(n_1 - \\frac{g_1}{g_2}n_2) - A_{21}n_2 = 0',
            explanation: '记总粒子数 n₁ + n₂ = n，泵浦光同时激发受激吸收与受激辐射。',
          },
          {
            stepNumber: 2,
            title: '解出稳态反转粒子数密度 Δn',
            latex: '\\Delta n = n_2 - \\frac{g_2}{g_1}n_1 = -\\frac{g_2}{g_1}\\frac{A_{21}}{A_{21} + (1+g_2/g_1)W_p} n < 0',
            explanation: '无论泵浦几率 W_p 多大，Δn 恒为负值（仅当 W_p→∞ 时趋于 0），证明稳态二能级系统绝不可能产生粒子数反转。',
          },
        ],
      },
    ],
    pitfalls: [
      '简并度不为 1 时，反转判据是 n₂/g₂ > n₁/g₁（即 Δn = n₂ - (g₂/g₁)n₁ > 0），不要死记成 n₂ > n₁。',
      '填空题问“二能级系统在稳态光泵浦下____（填能/不能）实现粒子数反转”必填“不能”。',
    ],
    prerequisiteIds: ['laser-kp-2-3'],
    relatedKpIds: ['laser-kp-3-2', 'laser-kp-3-3'],
    linkedExerciseIds: ['laser-ex-3-1'],
    ankiCard: {
      front: '什么是粒子数反转分布？为什么简单二能级原子系统无法在稳态光泵浦下实现粒子数反转？',
      back: '【定义】在外界泵浦作用下使激光上、下能级满足 $\\Delta n = n_2 - \\frac{g_2}{g_1}n_1 > 0$ 的非热平衡状态。<br>【二能级原因】泵浦光在抽运 $E_1\\to E_2$ 的同时以等几率诱发 $E_2\\to E_1$ 受激辐射，外加自发辐射损耗，稳态极限最多使 $\\Delta n \\to 0$（饱和透明），不可能大于 0。',
      extraTags: ['粒子数反转', '二能级'],
    },
  },
  {
    id: 'laser-kp-3-2',
    subject: 'laser',
    chapterId: 'laser-ch3',
    order: 2,
    title: '三能级与四能级系统速率方程及阈值对比',
    summary:
      '掌握三能级与四能级系统能级结构、稳态速率方程简化特征，并能用规范学术语言完整阐释为什么四能级激光器阈值远低于三能级系统。',
    examTags: ['简答', '选择', '填空'],
    importance: 3,
    crashWeight: 97,
    isCrashHighYield: true,
    keyPoints: [
      '四能级系统（如 Nd:YAG、He-Ne、CO₂）：E₁ 基态 → E₄ 泵浦带 → 无辐射快弛豫 S₄₃ 至激光上能级 E₃（亚稳态长寿命）→ 受激辐射输出激光至下能级 E₂ → 极快无辐射弛豫 S₂₁ 回到基态 E₁。',
      '四能级关键优势：激光下能级 E₂ 远高于基态（E₂ - E₁ ≫ kT），常温热平衡几乎无粒子（n₂⁰ ≈ 0），且 S₂₁ 极快可瞬时抽空，故只需将少量粒子泵浦至 E₃ 即可实现 Δn ≈ n₃ > 0，阈值极低、易连续运转。',
      '三能级系统（如红宝石 Cr³⁺:Al₂O₃）：激光下能级就是基态 E₁！热平衡下几乎全部粒子处于 E₁，必须消耗巨大泵浦能量将超过半数基态粒子抽运到上能级 E₂ 才能达到 n₂ > n₁ 反转，故阈值极高、室温多为脉冲运转。',
      '速率方程差异：三能级反转粒子数方程中受激跃迁项多了因子 (1 + g₂/g₁)（上能级少 1、基态下能级多 1），且四能级阈值泵浦功率密度显著反比于发射截面 σ，而三能级阈值几乎不被 σ 降低（须克服一半总粒子数反转）。',
    ],
    formulas: [
      {
        id: 'laser-f-3-2-1',
        name: '四能级 vs 三能级稳态阈值反转速率关系',
        latex: '\\text{四能级: }\\Delta n \\approx n_3, \\quad P_{pt4} \\propto \\frac{\\Delta n_t}{\\tau_3}; \\qquad \\text{三能级: } n_2 - \\frac{g_2}{g_1}n_1 = \\Delta n_t \\implies n_2 > \\frac{n_{\\text{tot}}}{1+g_1/g_2}',
        variablesNote:
          'τ₃ 为四能级上能级寿命，n_tot 为总激活粒子数密度；三能级在非简并下至少需抽运总粒子数的 50% 以上才能开始净增益。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '四能级稳态小信号下能级排空近似',
            latex: 'S_{21} \\gg A_{32}, W_p \\implies n_2 \\approx 0 \\implies \\Delta n = n_3 - \\frac{g_3}{g_2}n_2 \\approx n_3',
            explanation: '下能级抽空速度极快且热激发可忽略，阈值仅要求 n₃ = Δn_t，远小于总粒子数 n_tot。',
          },
          {
            stepNumber: 2,
            title: '三能级下能级为基态引起的半数粒子抽运门槛',
            latex: 'n_1 + n_2 \\approx n_{\\text{tot}},\\quad n_2 - n_1 = \\Delta n_t \\implies n_2 = \\frac{n_{\\text{tot}} + \\Delta n_t}{2}',
            explanation: '以 g₁=g₂ 为例，必须把超过总激活粒子数 1/2 的粒子维持在亚稳态上能级 E₂，泵浦阈值功耗极大。',
          },
        ],
      },
    ],
    pitfalls: [
      '简答题回答“为什么四能级阈值远低于三能级”时，必须从①激光下能级位置与热平衡布居数（E₂-E₁≫kT vs 下能级即基态）、②下能级弛豫排空速度（S₂₁ 极快 vs 基态无法抽空）、③所需抽运比例（少量粒子即可反转 vs 必须抽运过半数基态粒子）三方面完整表述。',
    ],
    prerequisiteIds: ['laser-kp-3-1'],
    relatedKpIds: ['laser-kp-1-1', 'laser-kp-3-4', 'laser-kp-6-3'],
    linkedExerciseIds: ['laser-ex-3-2'],
    ankiCard: {
      front: '为什么四能级系统的激光振荡阈值远低于三能级系统？请用规范学术语言分点对比。',
      back: '1) **三能级**（如红宝石）：激光下能级即基态，热平衡下几乎全部粒子聚集基态且无法排空，必须抽运超过半数基态粒子至上能级才能反转，泵浦能耗极大、阈值极高。<br>2) **四能级**（如 Nd:YAG）：激光下能级位于基态之上且 $E_2-E_1\\gg kT$，热平衡布居几乎为零，且向基态无辐射弛豫极快（下能级抽空），只需抽运少量粒子即可反转，故阈值极低、易连续运转。',
      extraTags: ['必背简答', '高高频'],
    },
  },
  {
    id: 'laser-kp-3-3',
    subject: 'laser',
    chapterId: 'laser-ch3',
    order: 3,
    title: '受激发射截面 σ、增益系数 G 与增益饱和（烧孔效应）',
    summary:
      '掌握受激发射截面 σ 与增益系数 G = σΔn 的物理意义，并精准区分均匀加宽的“整体均匀饱和”与强非均匀加宽的“烧孔效应”。',
    examTags: ['名解', '简答', '选择', '计算'],
    importance: 3,
    crashWeight: 93,
    isCrashHighYield: true,
    keyPoints: [
      '受激发射截面 σ(ν)：度量处于上能级的单个原子对外来入射光子发生受激辐射有效俘获概率的物理量（单位 m² 或 cm²），满足 σ(ν) = (A₂₁λ²)/(8πn²) · g(ν)。',
      '增益系数 G(ν) = σ(ν)Δn：表示光波在激活介质中传播单位距离后的光强相对增长率 (1/I)(dI/dz)，由①反转粒子数密度 Δn 与②受激发射截面 σ 共同决定。',
      '增益饱和：当入射光强 I 增大到与饱和光强 I_s 相当或更大时，受激辐射剧烈消耗上能级反转粒子而泵浦来不及补充，导致 Δn 和增益系数 G 随 I 增大而减小的现象。',
      '均匀加宽饱和：整条增益曲线以相同比例均匀下降（出现饱和加宽）；在中心或任意单频光强 I 处，G(ν, I) = G⁰(ν) / [1 + I/I_s(ν)]。',
      '强非均匀加宽“烧孔效应”：强单色光 ν_s 仅与表观中心频率 ν′ ≈ ν_s 的那一部分粒子发生强烈共振，使其局部反转粒子数饱和消耗，导致小信号增益曲线在 ν_s 处凹陷形成一个“孔”（宽度约等于均匀加宽线宽；I 越大孔越深越宽）。',
    ],
    formulas: [
      {
        id: 'laser-f-3-3-1',
        name: '增益系数与均匀/非均匀饱和增益公式',
        latex: 'G(\\nu) = \\sigma(\\nu)\\Delta n, \\qquad G_H(\\nu, I) = \\frac{G_H^0(\\nu)}{1 + I/I_s(\\nu)}, \\qquad G_{IH}(\\nu_s, I) = \\frac{G_{IH}^0(\\nu_s)}{\\sqrt{1 + I/I_s}}',
        variablesNote:
          'G⁰ 为小信号增益系数，I_s 为饱和光强（使增益降至小信号一半或对应 1/√2 处的特征光强）；注意均匀加宽分母为 1+I/I_s，强非均匀加宽共振处因烧孔积分出现 √(1+I/I_s) 饱和更慢。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由小信号光强传输微元建立增益系数定义',
            latex: 'dI = (\\sigma_{21}n_2 - \\sigma_{12}n_1)I\\,dz = \\sigma(\\nu)\\Delta n\\,I\\,dz \\implies G = \\frac{1}{I}\\frac{dI}{dz} = \\sigma\\Delta n',
            explanation: '当光强很弱时 Δn ≈ Δn⁰ 与 I 无关，光强按指数规律放大 I(z) = I(0)e^{Gz}。',
          },
          {
            stepNumber: 2,
            title: '均匀加宽稳态速率方程引入饱和光强 I_s',
            latex: '\\Delta n(I) = \\frac{\\Delta n^0}{1 + W_{21}\\tau} = \\frac{\\Delta n^0}{1 + I / I_s(\\nu)}',
            explanation: '受激跃迁几率 W₂₁ ∝ σ(ν)I，定义 W₂₁τ = I/I_s(ν) 即得均匀加宽稳态增益饱和公式。',
          },
        ],
      },
    ],
    pitfalls: [
      '计算题陷阱：均匀加宽介质在谐振腔中心频率处 I = I_s 时，稳态增益 G = G₀ / (1 + 1) = G₀ / 2（下降为 1/2，不是 1/√2！1/√2 是强非均匀加宽情况）。',
      '在驻波腔中，强单色振荡光（由两反向行波合成）在强非均匀加宽介质上可烧出两个对称于中心频率的孔（偏离中心时），当模频率调至中心 ν₀ 两孔重合形成“兰姆凹陷”。',
    ],
    prerequisiteIds: ['laser-kp-2-4', 'laser-kp-3-1'],
    relatedKpIds: ['laser-kp-3-4', 'laser-kp-3-5', 'laser-kp-7-4'],
    linkedExerciseIds: ['laser-ex-3-3', 'laser-ex-3-4'],
    simulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '交互观察强非均匀加宽增益曲线“烧孔效应”',
      params: {
        broadening: 'inhomogeneous',
        lineWidthGHz: 2.0,
        cavityOpticalLengthMm: 400,
        pumpRatio: 3.0,
        saturationIntensityRatio: 4.0,
        holeBurnDetuningGHz: 0.45,
      },
    },
    ankiCard: {
      front: '什么是增益系数 $G$？均匀加宽的稳态增益饱和公式是什么？什么是强非均匀加宽的“烧孔效应”？',
      back: '1) $G = \\sigma\\Delta n$（由受激发射截面 $\\sigma$ 和反转粒子数 $\\Delta n$ 决定）。<br>2) 均匀加宽：$G = \\frac{G_0}{1+I/I_s}$，整条曲线等比例下降。<br>3) **烧孔效应**：强非均匀介质中强单色光 $\\nu_s$ 仅消耗表观中心频率 $\\nu\'\\approx\\nu_s$ 附近粒子的反转数，使小信号增益曲线在 $\\nu_s$ 处产生局部凹陷，光越强孔越深越宽。',
      extraTags: ['烧孔效应', '增益饱和'],
    },
  },
  {
    id: 'laser-kp-3-4',
    subject: 'laser',
    chapterId: 'laser-ch3',
    order: 4,
    title: '激光振荡阈值条件、光-光效率 η 与斜率效率 ηs',
    summary:
      '掌握谐振腔往返一周光强自再现导出的振荡阈值增益 Gt，严格区分光-光转换效率 η 与斜率效率 ηs 的定义及工程意义，并理解最佳输出耦合透射率 T_opt。',
    examTags: ['名解', '计算', '填空', '简答'],
    importance: 3,
    crashWeight: 91,
    isCrashHighYield: true,
    keyPoints: [
      '阈值条件（起振条件）：激光束在谐振腔内往返一周所获得的受激辐射增益刚好补偿腔内往返总损耗（包含输出镜透射耦合损耗与吸收、散射、衍射等内损耗），即 R₁ R₂ exp[2(G_t - α)L] = 1。',
      '阈值增益系数：G_t = α + [1/(2L)] ln(1/(R₁R₂))（若介质长度 l < L，则按 l 归一化）。',
      '光-光转换效率 η = P_out / P_in：激光输出功率与总输入泵浦光功率之比，评价总能量转化能力。',
      '斜率效率 η_s = dP_out / dP_in = P_out / (P_in - P_th)：泵浦功率超过阈值 P_th 后输出功率随输入功率线性增长的斜率。因 P_th > 0，在相同工作点处恒有 η_s > η。',
      '最佳输出耦合透射率 T_opt：输出镜透射率 T 过小则光功率憋在腔内耗散无法输出，T 过大则阈值急剧升高使腔内光子数锐减甚至停振，故泵浦一定时必存在使 P_out 最大的最佳 T_opt。',
    ],
    formulas: [
      {
        id: 'laser-f-3-4-1',
        name: '振荡阈值增益与效率公式',
        latex: 'G_t = \\alpha + \\frac{1}{2L}\\ln\\frac{1}{R_1 R_2}, \\qquad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}, \\qquad \\eta_s = \\frac{P_{\\text{out}}}{P_{\\text{in}} - P_{\\text{th}}}',
        variablesNote:
          'α 为单位长度平均内损耗系数，L 为激活介质长度（充满腔时即腔长），R₁, R₂ 为腔镜功率反射率；P_th 为阈值泵浦功率。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '写出谐振腔内光强往返一周的自再现阈值方程',
            latex: 'I_{\\text{out}} = I_0 \\cdot R_1 R_2 \\cdot \\exp\\![2(G_t - \\alpha)L] = I_0',
            explanation: '光束往返经过长度为 L 的激活介质两次，净增益指数为 2(G_t - α)L，并在两腔镜各反射一次。',
          },
          {
            stepNumber: 2,
            title: '两边取自然对数求解阈值增益 Gt',
            latex: '2(G_t - \\alpha)L = \\ln\\frac{1}{R_1 R_2} \\implies G_t = \\alpha + \\frac{1}{2L}\\ln\\frac{1}{R_1 R_2}',
            explanation: '当小信号增益 G₀ > G_t 时振荡才可建立；当 R₁ ≈ 1, R₂ = 1 - T 且损耗很小时，可近似为 G_t ≈ α + T/(2L)。',
          },
        ],
        examPitfall:
          '计算斜率效率 η_s 时分母必须减去阈值功率 P_th（即 P_in - P_th），切勿直接除以 P_in；恒有 η_s > η。',
      },
    ],
    pitfalls: [
      '阈值增益公式中是“2L”而非“L”，因为光线在驻波腔中往返一周穿过工作物质两次。',
      '课本对光-光效率与斜率效率区分较简略，考试名词解释与计算题极爱考二者定义与大小比较（η_s > η）。',
    ],
    prerequisiteIds: ['laser-kp-3-3'],
    relatedKpIds: ['laser-kp-3-2', 'laser-kp-4-3', 'laser-kp-7-1'],
    linkedExerciseIds: ['laser-ex-3-5'],
    ankiCard: {
      front: '写出激光振荡阈值条件公式，并区分光-光转换效率 $\\eta$ 与斜率效率 $\\eta_s$。',
      back: '阈值条件：$$G_t = \\alpha + \\frac{1}{2L}\\ln\\frac{1}{R_1 R_2}$$<br>光-光效率 $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}$；斜率效率 $\\eta_s = \\frac{P_{\\text{out}}}{P_{\\text{in}} - P_{\\text{th}}}$（阈值以上线性段斜率，因 $P_{\\text{th}}>0$ 故恒有 $\\eta_s > \\eta$）。',
      extraTags: ['阈值条件', '效率计算'],
    },
  },
  {
    id: 'laser-kp-3-5',
    subject: 'laser',
    chapterId: 'laser-ch3',
    order: 5,
    title: '模式竞争（均匀单纵模 vs 空间烧孔）与频率牵引效应',
    summary:
      '理解理想均匀加宽介质多纵模竞争归于单纵模振荡的物理过程、实际固体激光器因空间烧孔产生多模的原因，以及介质色散引发的频率牵引现象。',
    examTags: ['名解', '简答', '选择', '填空'],
    importance: 3,
    crashWeight: 89,
    isCrashHighYield: true,
    keyPoints: [
      '理想均匀加宽模式竞争：多个纵模同时超过阈值起振后共同消耗同一批反转粒子，增益曲线整体等比例下降；净增益最大的中心附近优势模率先把增益曲线压低到其自身损耗线上达到稳态，其余边缘纵模净增益跌至阈值以下而熄灭，最终仅剩单纵模稳态振荡。',
      '强非均匀加宽多模振荡：各纵模频差大于烧孔宽度时，分别消耗各自对应速度群（或频率群）的反转粒子，互不竞争而同时稳定多纵模振荡。',
      '空间烧孔与消除：在驻波腔中，某纵模波腹处反转粒子消耗剧烈而波节处仍富余，另一纵模的波腹恰可利用波节处富余增益而起振，使实际均匀加宽固体激光器仍呈多纵模；采用环形行波腔（加光单向器）或短增益介质紧靠腔镜可抑制空间烧孔。',
      '频率牵引效应：激活介质受激极化伴随反常/正常色散使折射率随频率微变，引入附加原子相移，导致实际激光振荡频率 ν 总是偏离无源空腔谐振频率 ν_c，向工作物质原子跃迁中心频率 ν₀ 方向牵引靠拢。',
    ],
    formulas: [
      {
        id: 'laser-f-3-5-1',
        name: '频率牵引近似公式',
        latex: '\\nu = \\frac{\\nu_c \\Delta\\nu_H + \\nu_0 \\Delta\\nu_c}{\\Delta\\nu_H + \\Delta\\nu_c} \\approx \\nu_c + (\\nu_0 - \\nu_c)\\frac{\\Delta\\nu_c}{\\Delta\\nu_H}',
        variablesNote:
          'ν_c 为无源空腔谐振频率，ν₀ 为介质原子跃迁中心频率，Δν_c 为无源腔本征线宽，Δν_H 为均匀加宽原子谱线宽。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '总往返相位条件包含空腔几何相移与原子色散相移',
            latex: '\\frac{4\\pi n_0 L \\nu}{c} + \\Delta\\phi_{\\text{atom}}(\\nu) = 2q\\pi',
            explanation: '稳态驻波要求往返总相移为 2π 的整数倍；介质极化实部 χ′(ν) 贡献附加原子相移。',
          },
          {
            stepNumber: 2,
            title: '代入阈值处洛伦兹色散线性近似求解 ν',
            latex: '\\frac{\\nu - \\nu_c}{\\Delta\\nu_c} = \\frac{\\nu_0 - \\nu}{\\Delta\\nu_H} \\implies \\nu = \\frac{\\nu_c \\Delta\\nu_H + \\nu_0 \\Delta\\nu_c}{\\Delta\\nu_H + \\Delta\\nu_c}',
            explanation: '由于通常 Δν_c ≪ Δν_H，振荡频率主要由空腔决定但略向 ν₀ 牵引，称为频率牵引效应。',
          },
        ],
      },
    ],
    pitfalls: [
      '选择题注意区分“理想均匀加宽（忽略空间烧孔）→ 仅剩单纵模”与“实际驻波腔固体激光器 → 因空间烧孔出现多纵模”。',
      '频率牵引的“牵引方向”始终是从无源腔频 ν_c 朝向原子中心频率 ν₀ 靠拢。',
    ],
    prerequisiteIds: ['laser-kp-3-3', 'laser-kp-3-4'],
    relatedKpIds: ['laser-kp-4-1', 'laser-kp-4-3', 'laser-kp-7-4'],
    linkedExerciseIds: ['laser-ex-3-6'],
    simulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '均匀加宽模竞争与单模增益钳制仿真',
      params: {
        broadening: 'homogeneous',
        lineWidthGHz: 1.5,
        cavityOpticalLengthMm: 300,
        pumpRatio: 3.0,
        saturationIntensityRatio: 2.0,
      },
    },
    ankiCard: {
      front: '简述理想均匀加宽激光器的模式竞争物理过程，并说明什么是“频率牵引效应”。',
      back: '1) **模竞争**：多纵模起振后共用反转粒子使增益曲线整体均匀下降，中心处净增益最高的优势模率先把增益压低至自身损耗线，其余模跌落阈值以下熄灭，最终仅单纵模稳定振荡。<br>2) **频率牵引**：由于激活介质极化与色散引入附加原子相移，激光实际振荡频率 $\\nu$ 偏离无源腔频 $\\nu_c$ 而向原子跃迁中心频率 $\\nu_0$ 靠拢的现象。',
      extraTags: ['模竞争', '频率牵引'],
    },
  },

  // =========================================================================
  // 第四章 光学谐振腔 (laser-ch4)
  // =========================================================================
  {
    id: 'laser-kp-4-1',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 1,
    title: '光学谐振腔的两大作用、驻波条件与纵模频率间隔',
    summary:
      '牢记教材原话表述的光学谐振腔两大核心作用，熟练计算自由空间腔及含折射率 n 晶体棒谐振腔的光学腔长 L′、纵模频率间隔 Δν_q 与可起振纵模数 N。',
    examTags: ['填空', '选择', '简答', '计算'],
    importance: 3,
    crashWeight: 94,
    isCrashHighYield: true,
    keyPoints: [
      '光学谐振腔两大作用：① 提供光学正反馈作用（使受激辐射在腔内多次往返通过激活介质，不断获得放大以建立并维持自激振荡）；② 控制腔内振荡光束的特性（限制纵模频率分布与横模空间分布，提高光子简并度，获得高单色性、高方向性相干光，并控制输出功率与损耗）。',
      '驻波条件（纵模相位谐振条件）：光波在腔内沿轴线往返一周产生相长干涉，光程满足 2L′ = qλ，对应第 q 阶纵模谐振频率 ν_q = q·c / (2L′)。',
      '纵模频率间隔：相邻两纵模频率之差 Δν_q = c / (2L′)。',
      '光学腔长 L′ 计算（极高频考点！）：若几何总腔长 L 内含一段长 l、折射率 n 的均匀晶体/玻璃棒，其余为空气（n₀=1），则 L′ = (L - l)·1 + n·l = L + (n - 1)l。',
      '可起振纵模数估算：N ≈ 有效振荡带宽 Δν_osc / Δν_q（或由下取整 + 1 估定）。',
    ],
    formulas: [
      {
        id: 'laser-f-4-1-1',
        name: '光学腔长与纵模频率间隔公式',
        latex: "L' = L + (n - 1)l, \\qquad \\nu_q = q\\frac{c}{2L'}, \\qquad \\Delta\\nu_q = \\frac{c}{2L'}",
        variablesNote:
          'L 为两腔镜几何总间距，l 与 n 分别为腔内固体介质棒的长度和折射率；若全空腔（l=0）则 L′ = L。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '计算包含介质棒的腔内光学路径长度',
            latex: "L' = (L - l)\\cdot 1 + l\\cdot n = L + (n - 1)l",
            explanation: '几何长度 l 由空气换为折射率 n 的介质棒，光程净增 (n-1)l。',
          },
          {
            stepNumber: 2,
            title: '由驻波往返相位为 2qπ 导出谐振频率与纵模间隔',
            latex: "\\frac{2\\pi\\nu_q}{c}\\cdot 2L' = 2q\\pi \\implies \\nu_q = q\\frac{c}{2L'}, \\qquad \\Delta\\nu_q = \\nu_{q+1} - \\nu_q = \\frac{c}{2L'}",
            explanation: '纵模频率间隔仅取决于光学腔长 L′（注意后续算腔内稳定性时等效几何空气腔长则是 L_eff = L - l + l/n，两者切忌混淆！）。',
          },
        ],
        examPitfall:
          '天大易错对比：算纵模间隔 Δν_q 和锁模重复频率时用【光学腔长 L′ = L + (n-1)l】；算 ABCD 矩阵稳腔判据时用【等效空气腔长 L_eff = L - l + l/n】！',
      },
    ],
    pitfalls: [
      '计算含 Nd:YAG 棒腔的 Δν_q 时忘记加上 (n-1)l 而直接用几何腔长 L，是 B 卷计算题 1 常见失分点！',
      '记住 Δν_q 与 L′ 成反比：腔越长，纵模越密；短腔法正是利用减小 L′ 拉大 Δν_q 从而实现单纵模选择。',
    ],
    prerequisiteIds: ['laser-kp-1-4'],
    relatedKpIds: ['laser-kp-4-4', 'laser-kp-7-2'],
    linkedExerciseIds: ['laser-ex-4-1'],
    ankiCard: {
      front: '光学谐振腔的两大核心作用是什么？写出含长 $l$、折射率 $n$ 介质棒的纵模频率间隔公式（注意区分 $L\'$ 与 $L_{\\text{eff}}$）。',
      back: '两大作用：① **提供光学正反馈**建立维持自激振荡；② **控制振荡光束特性**（纵模、横模、发散角与损耗）。<br>纵模间隔：$$\\Delta\\nu_q = \\frac{c}{2L\'}, \\quad L\' = L + (n-1)l$$（切记：算稳腔用 $L_{\\text{eff}} = L - l + l/n$，算纵模/锁模用 $L\' = L + (n-1)l$）。',
      extraTags: ['光学谐振腔', '必背公式'],
    },
  },
  {
    id: 'laser-kp-4-2',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 2,
    title: '横模（TEMmnq / TEMplq）与自再现模概念',
    summary:
      '理解开放式谐振腔内自再现模的形成物理过程，掌握矩形与圆对称横模指数（m,n 与 p,l）的物理含义及 TEM₀₀ 基横模优势。',
    examTags: ['名解', '填空', '选择'],
    importance: 2,
    crashWeight: 84,
    isCrashHighYield: true,
    keyPoints: [
      '自再现模（横模）定义：光束在开放式光学谐振腔内经过足够多次往返衍射传播后形成的稳态横向电磁场分布；其相对振幅和相位分布经腔内往返一次后能够“自再现”出发时的分布（仅整体振幅按同一比例衰减、相位产生统一滞后）。',
      '标记规范：直角坐标系矩形对称腔记作 TEM_mnq（m、n 分别为光斑 x、y 方向上的暗线/节线数）；旋转对称圆形腔记作 TEM_plq（p 为同心暗环数，l 为暗直径数，q 为纵模序数）。',
      '基横模 TEM₀₀：横截面无暗区（m=n=0 或 p=l=0），光强呈理想高斯分布，衍射损耗最小、发散角最小、空间相干性最佳。',
      '不同横模具有相同纵模序数 q 时谐振频率仍存在微小差别（取决于横模阶数与腔型古伊相移）。',
    ],
    formulas: [],
    pitfalls: [
      '名词解释“自再现模”必须点明：① 经多次往返衍射后达到稳态；② 相对振幅和相位分布往返一周可复原（仅整体有常因子衰减与相移）；③ 代表横模并决定光斑横向形态与发散特性。',
    ],
    prerequisiteIds: ['laser-kp-2-1', 'laser-kp-4-1'],
    relatedKpIds: ['laser-kp-4-5', 'laser-kp-5-1'],
    linkedExerciseIds: ['laser-ex-4-2'],
    ankiCard: {
      front: '名词解释：自再现模（横模），并说明 $\\text{TEM}_{mnq}$ 与 $\\text{TEM}_{plq}$ 各指数的含义。',
      back: '【定义】激光在开放式谐振腔内经多次往返衍射后形成的稳态横向场分布，往返一周后其相对振幅与相位分布能够“自再现”出发时的分布（仅整体幅值按常数衰减、相位同步滞后）。<br>【符号】$\\text{TEM}_{mnq}$：$m,n$ 为 $x,y$ 向节线（暗线）数；$\\text{TEM}_{plq}$：$p$ 为暗环数，$l$ 为暗直径数，$q$ 为纵模序数。$\\text{TEM}_{00}$ 质量最佳。',
      extraTags: ['名解', '横模'],
    },
  },
  {
    id: 'laser-kp-4-3',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 3,
    title: '腔损耗、光子平均寿命 τc、品质因数 Q 与线宽极限',
    summary:
      '掌握谐振腔四类损耗与单程损耗率 δ 的定义，熟练推导出光子寿命 τc、无源腔品质因数 Q、无源腔线宽 Δν_c 及肖洛-汤斯有源单模线宽极限。',
    examTags: ['名解', '填空', '计算'],
    importance: 2,
    crashWeight: 83,
    isCrashHighYield: true,
    keyPoints: [
      '腔损耗分类：① 与横模无关的选择性/非选择性损耗（腔镜部分透射输出损耗、工作物质吸收、散射）；② 与横模阶数密切相关的损耗（孔径边缘衍射损耗、非稳腔几何偏折损耗）。',
      '单程平均损耗率 δ：光在腔内单程传播（含一面腔镜反射）后的相对能量损失，小损耗时近似 δ ≈ αL + ½ln[1/(R₁R₂)] + δ_diff。',
      '光子平均寿命 τc：无源腔内光子数（或光能）衰减到初始值的 1/e 所经历的时间，τc = L′ / (c δ)。',
      '品质因数 Q：定义为 2π 倍的“腔内储存能量 / 每振荡周期损耗能量”，满足 Q = 2πν τc = (2π L′) / (λ δ)。Q 值越高说明腔损耗越小、储能和选频本领越强。',
      '线宽极限：无源腔本征线宽 Δν_c = 1 / (2π τc) = cδ / (2πL′)；有源腔因激活介质补充了净增益，单模线宽极限由极微弱自发辐射噪声决定，即肖洛-汤斯线宽 Δν_L ≪ Δν_c。',
    ],
    formulas: [
      {
        id: 'laser-f-4-3-1',
        name: '光子寿命 τc、品质因数 Q 与无源腔线宽 Δν_c',
        latex: '\\tau_c = \\frac{L\'}{c\\delta}, \\qquad Q = 2\\pi\\nu\\tau_c = \\frac{2\\pi L\'}{\\lambda\\delta}, \\qquad \\Delta\\nu_c = \\frac{1}{2\\pi\\tau_c} = \\frac{\\nu}{Q}',
        variablesNote:
          'δ 为单程平均损耗因子（δ ≪ 1 近似；精确表达式为 δ = -½ln(R₁R₂) + αL + δ_diff），L′ 为光学腔长。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由时间 t 内单程往返次数建立光能指数衰减律',
            latex: 'I(t) = I_0 (1-\\delta)^{ct/L\'} \\approx I_0 \\exp\\!\\left(-\\frac{c\\delta}{L\'}t\\right)',
            explanation: '光束单程耗时 L′/c，时间 t 内共经历 m = ct/L′ 次单程，每次损耗比例 δ。',
          },
          {
            stepNumber: 2,
            title: '令衰减至 1/e 求光子平均寿命 τc 与 Q 值',
            latex: '\\tau_c = \\frac{L\'}{c\\delta}, \\qquad Q = \\omega\\frac{W}{-dW/dt} = 2\\pi\\nu\\tau_c = \\frac{\\nu}{\\Delta\\nu_c}',
            explanation: '由能量指数衰减的傅里叶变换（阻尼振荡功率谱）直接得出无源腔本征线宽 Δν_c = 1/(2πτc)。',
          },
        ],
      },
    ],
    pitfalls: [
      '注意 δ 常定义为“单程（single-pass）”损耗因子，此时 τc = L′/(cδ)；若题目给出“往返（round-trip）”总损耗 δ_rt，则应写为 2L′/(c δ_rt)，读题务必核实单程还是往返！',
    ],
    prerequisiteIds: ['laser-kp-4-1'],
    relatedKpIds: ['laser-kp-3-4', 'laser-kp-7-1'],
    linkedExerciseIds: ['laser-ex-4-3'],
    ankiCard: {
      front: '名词解释：谐振腔品质因数 $Q$ 与光子平均寿命 $\\tau_c$，写出它们与单程损耗 $\\delta$ 及无源腔线宽 $\\Delta\\nu_c$ 的关系式。',
      back: '【定义】$Q = 2\\pi \\frac{\\text{腔内储能}}{\\text{每周期损耗能量}}$；$\\tau_c$ 为腔内光能衰减至初始值 $1/e$ 的时间。<br>【公式】$$\\tau_c = \\frac{L\'}{c\\delta}, \\quad Q = 2\\pi\\nu\\tau_c = \\frac{2\\pi L\'}{\\lambda\\delta}, \\quad \\Delta\\nu_c = \\frac{1}{2\\pi\\tau_c}$$',
      extraTags: ['Q值', '名解'],
    },
  },
  {
    id: 'laser-kp-4-4',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 4,
    title: '光线传输 ABCD 矩阵与复杂腔稳定性判定（10 分计算核心）',
    summary:
      '精通近轴光线 ABCD 传输矩阵符号规定、“从右往左依次左乘”铁律、det(M)=1 自检法则，以及含内部热透镜或固体激光介质棒往返总矩阵与稳腔范围求解。',
    examTags: ['计算'],
    importance: 3,
    crashWeight: 100,
    isCrashHighYield: true,
    keyPoints: [
      '近轴光线矢量 [x, θ]ᵀ 符号规定：光轴上方 x > 0；光线指向上方 θ > 0；球面反射镜【凹面向腔内 R > 0，凸面向腔内 R < 0】，平面镜 R = ∞（1/R = 0）；凸透镜 f > 0，凹透镜 f < 0。',
      '四大基本矩阵：自由空间长度 d → [[1, d], [0, 1]]；长 l 折射率 n 均匀介质棒（含两平面折射合并）→ [[1, l/n], [0, 1]]；曲率半径 R 球面反射镜 → [[1, 0], [-2/R, 1]]；焦距 f 薄透镜 → [[1, 0], [-1/f, 1]]。',
      '列矩阵式铁律：光线依次经过单元 1, 2, …, k 时，总传输矩阵必须按光线传播顺序【从右往左依次左乘】M_tot = M_k · … · M₂ · M₁（最先经过的单元放最右边）。',
      '双保险验算与普遍判稳：当起止参考面位于同种介质时，往返矩阵必满足 det(M) = AD - BC = 1；普遍稳定条件为 -1 < (A + D)/2 < 1（等于 ±1 为临界腔，|(A+D)/2| > 1 为非稳腔）。',
      '含介质棒等效腔长：介质棒矩阵 [[1, l/n], [0, 1]] 与两端自由空间相乘后，总几何长度 L 被替换为等效空气腔长 L_eff = L - l + l/n（或 L₁ + L₂ + l/n），可直接代入 g_i = 1 - L_eff / R_i。',
    ],
    formulas: [
      {
        id: 'laser-f-4-4-1',
        name: '基本光学单元 ABCD 矩阵与普遍稳腔条件',
        latex: 'M_{\\text{free}}(d)=\\begin{bmatrix}1&d\\\\0&1\\end{bmatrix},\\; M_{\\text{rod}}(l,n)=\\begin{bmatrix}1&l/n\\\\0&1\\end{bmatrix},\\; M_{\\text{mirror}}(R)=\\begin{bmatrix}1&0\\\\-2/R&1\\end{bmatrix},\\; M_{\\text{lens}}(f)=\\begin{bmatrix}1&0\\\\-1/f&1\\end{bmatrix}',
        variablesNote:
          '往返总矩阵 M = M_k … M_1，须校验 AD - BC = 1；普遍稳腔判据：-1 < (A + D)/2 < 1，等价于 |A + D| < 2。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '证明长度 l、折射率 n 均匀介质棒的等效空气矩阵',
            latex: 'M_{\\text{rod}} = \\begin{bmatrix}1&0\\\\0&n\\end{bmatrix}\\begin{bmatrix}1&l\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&0\\\\0&1/n\\end{bmatrix} = \\begin{bmatrix}1&l/n\\\\0&1\\end{bmatrix}',
            explanation: '空气(1)→介质(n)平面折射矩阵、介质内传输 l、介质(n)→空气(1)平面折射矩阵三者从右向左相乘，恰好合并为空气传输距离 l/n。',
          },
          {
            stepNumber: 2,
            title: '含薄透镜双镜腔往返总矩阵构造（从紧靠 M₁ 右侧出发）',
            latex: 'M_{\\text{rt}} = M_{R_1}\\, M_{d_1}\\, M_f\\, M_{d_2}\\, M_{R_2}\\, M_{d_2}\\, M_f\\, M_{d_1}',
            explanation: '光线自 M₁ 右侧向右依次经过 d₁ → 透镜 f → d₂ → M₂ 反射 → d₂ → 再次穿过透镜 f → d₁ → M₁ 反射回到参考面，注意透镜 f 在往返一周中被穿过两次，绝不能漏乘！',
          },
          {
            stepNumber: 3,
            title: '行列式自检与稳定性判定',
            latex: '\\det(M_{\\text{rt}}) = AD - BC = 1, \\qquad -1 < \\frac{A+D}{2} < 1',
            explanation: '在西尔维斯特矩阵高次幂定理下，|(A+D)/2| < 1 保证往返 m 次后光线位置 x_m 呈有界三角函数振荡而不发散。',
          },
        ],
        examPitfall:
          '考场三大雷区：① 把镜面或透镜的顺序从左往右写反；② 腔内薄透镜往返只乘了一次 M_f；③ 凸面镜忘了加负号（R < 0）或把球面镜焦距 f = R/2 当作 -1/R（球面反射镜左下角是 -2/R，薄透镜才是 -1/f）。',
      },
    ],
    pitfalls: [
      '球面反射镜矩阵左下角元素是 -2/R（对应焦距 R/2），薄透镜才是 -1/f！',
      '算完 ABCD 矩阵必须立即计算 AD - BC，若不等于 1 必定有算错或漏乘元件。',
    ],
    prerequisiteIds: ['laser-kp-4-1'],
    relatedKpIds: ['laser-kp-4-5', 'laser-kp-5-2', 'laser-kp-6-4'],
    linkedExerciseIds: ['laser-ex-4-4', 'laser-ex-4-5', 'laser-ex-4-7'],
    simulatorPreset: {
      simulatorId: 'resonator-stability',
      label: 'Exam A 计算题2：含 f=400 mm 内透镜的双凹腔稳定性验证',
      params: {
        R1Mm: 800,
        R2Mm: 600,
        cavityLengthMm: 700,
        wavelengthNm: 1064,
        internalLensFocalMm: 400,
        internalLensDistFromM1Mm: 300,
      },
    },
    ankiCard: {
      front: '列出自由空间、介质棒、球面反射镜、薄透镜的 ABCD 矩阵，并写出往返矩阵连乘顺序与普遍稳腔判据。',
      back: '基本矩阵：自由空间 $\\begin{bmatrix}1&d\\\\0&1\\end{bmatrix}$、介质棒 $\\begin{bmatrix}1&l/n\\\\0&1\\end{bmatrix}$、反射镜 $\\begin{bmatrix}1&0\\\\-2/R&1\\end{bmatrix}$、薄透镜 $\\begin{bmatrix}1&0\\\\-1/f&1\\end{bmatrix}$。<br>铁律：**从右往左依次左乘**，验算 $AD-BC=1$；普遍稳腔判据：$-1 < \\frac{A+D}{2} < 1$。',
      extraTags: ['10分计算必背', 'ABCD矩阵'],
    },
  },
  {
    id: 'laser-kp-4-5',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 5,
    title: '共轴球面腔 g₁g₂ 稳区图、非稳腔特点与横/纵模选择',
    summary:
      '熟练应用共轴双球面腔 g 参数稳区图快速分类稳定腔、临界腔与非稳腔，牢记高功率非稳腔四大特点，并掌握工程上选单基横模（TEM₀₀）与选单纵模的常用方法。',
    examTags: ['选择', '简答', '填空'],
    importance: 3,
    crashWeight: 96,
    isCrashHighYield: true,
    keyPoints: [
      '共轴双球面腔稳定条件：定义 g₁ = 1 - L_eff/R₁, g₂ = 1 - L_eff/R₂，稳定条件为 0 < g₁ g₂ < 1（对应 g₁-g₂ 平面第一、三象限的双曲线包围区域）。',
      '典型特殊腔：平行平面腔 (g₁=g₂=1, g₁g₂=1 临界)、对称共焦腔 (R₁=R₂=L, g₁=g₂=0, g₁g₂=0 典型临界稳腔)、半共焦腔 (g₁=1, g₂=1/2, g₁g₂=1/2 稳定)、共心腔 (R₁+R₂=L, g₁g₂=1 临界)、双凸/平凸腔 (g₁>1, g₂≥1 ⇒ g₁g₂>1 必非稳)。',
      '非稳腔四大优点：① 具有大的可控模体积（激活介质能量提取率高）；② 可实现可控的衍射耦合输出（全反镜边缘输出，避免透射镀膜镜高功率损伤）；③ 高阶模与基模衍射损耗差异极大，易于鉴别和控制横模；④ 易于实现单端准直平行光输出。（缺点：近场呈中空环状光斑、损耗大）。',
      '选基横模 TEM₀₀ 方法（利用高阶模横向尺寸大、衍射损耗远大于基模）：① 腔内插入小孔光阑法（最常用）；② 调节 g 参数靠近边界或减小菲涅耳数 N = a²/(λL)；③ 聚焦光阑法；④ 采用非稳腔结构。',
      '选纵模方法：短腔法（增大 Δν_q）、腔内插 F-P 标准具、色散棱镜/光栅腔、环形行波腔消除空间烧孔。',
    ],
    formulas: [
      {
        id: 'laser-f-4-5-1',
        name: '共轴双球面腔 g 参数稳定判据与菲涅耳数',
        latex: 'g_1 = 1 - \\frac{L_{\\text{eff}}}{R_1}, \\quad g_2 = 1 - \\frac{L_{\\text{eff}}}{R_2}, \\qquad 0 < g_1 g_2 < 1, \\qquad N = \\frac{a^2}{\\lambda L}',
        variablesNote:
          '平面镜 R = ∞ 时 g = 1；g₁g₂ = 0 或 1 处于稳区图边界为临界腔；g₁g₂ < 0 或 g₁g₂ > 1 处于第二、四象限及双曲线外侧为非稳腔。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由空腔往返 ABCD 矩阵推导 (A+D)/2',
            latex: '\\frac{A + D}{2} = 2\\left(1-\\frac{L}{R_1}\\right)\\left(1-\\frac{L}{R_2}\\right) - 1 = 2 g_1 g_2 - 1',
            explanation: '将 M_rt = M_R1 M_L M_R2 M_L 展开求迹的一半。',
          },
          {
            stepNumber: 2,
            title: '代入 -1 < (A+D)/2 < 1 化简',
            latex: '-1 < 2 g_1 g_2 - 1 < 1 \\implies 0 < g_1 g_2 < 1',
            explanation: '证明了双镜空腔下的 g₁g₂ 判据完全等价于普遍矩阵稳腔判据（严格边界 0 与 1 属临界腔）。',
          },
        ],
      },
    ],
    pitfalls: [
      '选择题常把“锁模（插调制器锁定纵模相位）”混入“横模选择方法”中让你选错误项！记住锁模控制的是纵模，选横模靠小孔光阑、菲涅耳数 N、g 参数或非稳腔。',
      '双凸腔（R₁ < 0, R₂ < 0）恒有 g₁ > 1, g₂ > 1，必然 g₁g₂ > 1，一定是非稳定腔。',
    ],
    prerequisiteIds: ['laser-kp-4-2', 'laser-kp-4-4'],
    relatedKpIds: ['laser-kp-5-1', 'laser-kp-6-4', 'laser-kp-7-3'],
    linkedExerciseIds: ['laser-ex-4-6', 'laser-ex-4-7'],
    simulatorPreset: {
      simulatorId: 'resonator-stability',
      label: 'Exam B 计算题2：含介质棒凹凸腔 (g₁=2.2, g₂=0.2) 稳区定位',
      params: {
        R1Mm: -1000,
        R2Mm: 1500,
        cavityLengthMm: 1240,
        wavelengthNm: 1064,
        rodLengthMm: 90,
        rodIndex: 1.8,
        internalLensFocalMm: null,
      },
    },
    ankiCard: {
      front: '共轴球面腔的 $g_1 g_2$ 稳定判据是什么？简述非稳腔的四大优点及常用单基横模 $\\text{TEM}_{00}$ 选取方法。',
      back: '稳定判据：$0 < g_1 g_2 < 1$（$g_i = 1 - L_{\\text{eff}}/R_i$）。<br>非稳腔四大优点：① 大的可控模体积；② 可控的衍射耦合输出（免透射镜损伤）；③ 易鉴别与控制横模；④ 易获单端准直平行输出（缺点：近场环状光斑）。<br>选 $\\text{TEM}_{00}$ 方法：腔内小孔光阑法、调 $g$ 参数/减小菲涅耳数 $N$、聚焦光阑法、非稳腔法。',
      extraTags: ['稳区图', '非稳腔', '选横模'],
    },
  },

  // =========================================================================
  // 第五章 高斯光束 (laser-ch5)
  // =========================================================================
  {
    id: 'laser-kp-5-1',
    subject: 'laser',
    chapterId: 'laser-ch5',
    order: 1,
    title: '基模高斯光束四大参数与传播变化规律',
    summary:
      '掌握基模高斯光束束腰半径 w₀、瑞利长度 z_R、等相面曲率半径 R(z) 和远场半发散角 θ₀ 的定义与公式，特别牢记 R(z) 在束腰处无穷大、在 z = ±z_R 处取极小值的核心变化规律。',
    examTags: ['名解', '填空', '选择', '计算'],
    importance: 3,
    crashWeight: 98,
    isCrashHighYield: true,
    keyPoints: [
      '光斑半径定义：横截面上场振幅降至轴线中心值的 1/e（即光强降至中心值 1/e²）处对应的径向半径 w(z)；圆孔透过该半径内包含 86.5% 的总功率（ISO 积分需 ≥ 1.6 倍束宽以覆盖 > 99% 能量）。',
      '四大核心参数：① 束腰半径 w₀（z=0 处最小光斑半径）；② 瑞利长度 z_R = π w₀² / λ（光斑半径扩为 √2 w₀、横截面积增大为束腰 2 倍处距束腰的距离，共焦参数 b = 2z_R 表征准直范围）；③ 等相面曲率半径 R(z) = z[1 + (z_R/z)²]；④ 远场半发散角 θ₀ = λ / (π w₀) = w₀ / z_R（全角为 2θ₀）。',
      'R(z) 变化规律（高频必考！）：① 在束腰 z = 0 处，R(0) = ∞，等相位面为平面波；② 在瑞利距离 z = ±z_R 处，|R(±z_R)| = 2z_R 达到极小值，波前弯曲程度最大；③ 在远场 z ≫ z_R 处，R(z) ≈ z，近似视为原点发出的球面波。',
      '空间规律总结：束腰 w₀ 越小，瑞利长度 z_R 越短而远场发散角 θ₀ 越大（衍射发散越剧烈），两者成反比制约。',
    ],
    formulas: [
      {
        id: 'laser-f-5-1-1',
        name: '基模高斯光束 w(z), R(z), z_R 与 θ₀ 公式组',
        latex: 'z_R = \\frac{\\pi w_0^2}{\\lambda}, \\quad w(z) = w_0\\sqrt{1 + \\left(\\frac{z}{z_R}\\right)^2}, \\quad R(z) = z\\left[1 + \\left(\\frac{z_R}{z}\\right)^2\\right], \\quad \\theta_0 = \\frac{\\lambda}{\\pi w_0}',
        variablesNote:
          'λ 为介质中波长（空气中近似为真空波长），θ₀ 为远场半发散角（弧度 rad，乘以 1000 化为 mrad；远场全角为 2θ₀）。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '从近轴亥姆霍兹方程基模复参数 q(z) = z + i z_R 出发',
            latex: '\\frac{1}{q(z)} = \\frac{1}{z + i z_R} = \\frac{z}{z^2 + z_R^2} - i\\frac{z_R}{z^2 + z_R^2} \\equiv \\frac{1}{R(z)} - i\\frac{\\lambda}{\\pi w^2(z)}',
            explanation: '将 1/q(z) 分离为实部与虚部，实部给出波前曲率 1/R(z)，虚部给出高斯振幅径向衰减宽度 w(z)。',
          },
          {
            stepNumber: 2,
            title: '化简实部与虚部并由均值不等式求 R(z) 极值',
            latex: 'w(z) = w_0\\sqrt{1+\\left(\\frac{z}{z_R}\\right)^2}, \\quad R(z) = z + \\frac{z_R^2}{z} \\ge 2\\sqrt{z\\cdot \\frac{z_R^2}{z}} = 2z_R',
            explanation: '当且仅当 z = z_R 时 R(z) 取得正极小值 2z_R（z = -z_R 时取 -2z_R），此时波前曲率半径最小、弯曲度最大；z→∞ 时 w(z)/z → w₀/z_R = λ/(πw₀) = θ₀。',
          },
        ],
        examPitfall:
          '三大高频陷阱：① 题目问“半发散角”还是“全发散角”（相差 2 倍）；② 记住 z = ±z_R 处 R(z) 是【极小值】2z_R，而不是极大值；③ 统一单位 mm 与 nm！',
      },
    ],
    pitfalls: [
      'z = 0 时 R → ∞（平面波）；z = ±z_R 时 |R| = 2z_R 为极小值（波前弯曲最剧烈）！',
      '光强 1/e² 定义的光斑半径与振幅 1/e 定义的半径数值完全相同。',
    ],
    prerequisiteIds: ['laser-kp-1-3', 'laser-kp-4-2'],
    relatedKpIds: ['laser-kp-5-2', 'laser-kp-5-3', 'laser-kp-5-4'],
    linkedExerciseIds: ['laser-ex-5-1', 'laser-ex-5-2'],
    simulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: 'Exam A 计算题1：1064 nm 基模 w₀=0.5 mm 传播至 z=2 m',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 2000,
        lensFocalMm: null,
      },
    },
    ankiCard: {
      front: '写出基模高斯光束的瑞利长度 $z_R$、光斑半径 $w(z)$、等相面曲率半径 $R(z)$ 和远场半发散角 $\\theta_0$ 公式，并说明 $R(z)$ 在 $z=0, \\pm z_R, \\infty$ 处的特征。',
      back: '$$z_R = \\frac{\\pi w_0^2}{\\lambda},\\; w(z) = w_0\\sqrt{1+(z/z_R)^2},\\; R(z) = z\\left[1+(z_R/z)^2\\right],\\; \\theta_0 = \\frac{\\lambda}{\\pi w_0}$$<br>特征：$z=0$ 处 $R=\\infty$（平面波）；$z=\\pm z_R$ 处 $|R|=2z_R$ 最小（弯曲最大）；$z\\gg z_R$ 处 $R\\approx z$（球面波）。',
      extraTags: ['高斯光束', '必背公式'],
    },
  },
  {
    id: 'laser-kp-5-2',
    subject: 'laser',
    chapterId: 'laser-ch5',
    order: 2,
    title: '复参数 q(z)、ABCD 定律与薄透镜聚焦/准直变换',
    summary:
      '理解高斯光束复参数 q(z) 通过任意近轴光学系统遵循 ABCD 双线性变换定律，掌握薄透镜成像后新束腰位置 s₀′ 与新束腰半径 w₀′ 的精确计算及聚焦条件。',
    examTags: ['计算', '选择'],
    importance: 3,
    crashWeight: 87,
    isCrashHighYield: true,
    keyPoints: [
      'ABCD 定律：高斯光束通过传输矩阵为 [[A, B], [C, D]] 的光学系统时，出射面复参数 q₂ 与入射面复参数 q₁ 满足 q₂ = (A q₁ + B) / (C q₁ + D)。',
      '薄透镜物像变换关系（设入射束腰距透镜为 s₀，出射束腰距透镜为 s₀′）：1/(s₀ + z_R²/(s₀ - f)) + 1/s₀′ = 1/f；放大率 α = w₀′ / w₀ = f / √[(s₀ - f)² + z_R²]。',
      '聚焦极限规律：当入射束腰恰在透镜前焦面 s₀ = f 时，出射束腰恰落在后焦面 s₀′ = f 处，且 w₀′ = λf / (π w₀) = f θ₀（此时只有 f < z_R 才起聚焦缩小作用；当 s₀ ≫ f 或用短焦透镜时总可实现紧聚焦）。',
      '单透镜准直条件：尽量压缩出射发散角 θ₀′（即增大出射束腰 w₀′），工程上令入射激光的透镜处位置满足小束腰在焦点附近且选取长焦距透镜 f > z_R（此时 w₀′ > w₀）。',
    ],
    formulas: [
      {
        id: 'laser-f-5-2-1',
        name: '高斯光束 ABCD 定律与薄透镜束腰变换公式',
        latex: "q_2 = \\frac{A q_1 + B}{C q_1 + D}, \\qquad w_0' = \\frac{f \\, w_0}{\\sqrt{(s_0 - f)^2 + z_R^2}}, \\qquad s_0' = f + \\frac{f^2 (s_0 - f)}{(s_0 - f)^2 + z_R^2}",
        variablesNote:
          's₀ 为入射束腰到薄透镜的距离，f 为透镜焦距，z_R = πw₀²/λ 为入射瑞利长度，s₀′ 为透镜到出射新束腰的距离。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '写出薄透镜前后传输的 ABCD 矩阵或直接用 1/q′ = 1/q - 1/f',
            latex: 'q_1 = s_0 + i z_R, \\qquad \\frac{1}{q_1\'} = \\frac{1}{q_1} - \\frac{1}{f} \\implies q_2 = -s_0\' + i z_R\'',
            explanation: '薄透镜仅改变波前曲率而不改变光斑尺寸，因此透镜紧后方满足 1/q₁′ = 1/q₁ - 1/f。',
          },
          {
            stepNumber: 2,
            title: '实虚部分离导出射新束腰 w₀′ 与束腰位置 s₀′',
            latex: "z_R' = \\frac{\\pi w_0'^2}{\\lambda} = \\frac{f^2 z_R}{(s_0 - f)^2 + z_R^2}, \\qquad s_0' - f = \\frac{f^2 (s_0 - f)}{(s_0 - f)^2 + z_R^2}",
            explanation: '由虚部得新瑞利长度 z_R′ 与缩放因子，由实部确定出射束腰相对后焦面的偏移量（注意高斯光束束腰并非严格位于几何光学像点，当 z_R→0 时才退化为几何物像公式 1/s₀ + 1/s₀′ = 1/f）。',
          },
        ],
        examPitfall:
          '切忌直接用几何光学公式 1/s₀ + 1/s₀′ = 1/f 求高斯光束腰斑位置！只有当 z_R 远小于 |s₀ - f| 时才趋近几何物像关系；当 s₀ = f 时 s₀′ = f 而不是几何成像的无穷远！',
      },
    ],
    pitfalls: [
      '与几何平行光不同，高斯光束腰斑位于透镜前焦面 s₀ = f 时，出射腰斑恰好在后焦面 s₀′ = f，并非平行准直（其远场发散角为 w₀/f）。',
    ],
    prerequisiteIds: ['laser-kp-4-4', 'laser-kp-5-1'],
    relatedKpIds: ['laser-kp-5-3', 'laser-kp-5-4'],
    linkedExerciseIds: ['laser-ex-5-3'],
    simulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: '焦距 f=100 mm 薄透镜聚焦 1064 nm 高斯光束',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 500,
        lensFocalMm: 100,
      },
    },
    ankiCard: {
      front: '写出高斯光束通过薄透镜的复参数变换定律及新束腰 $w_0\'$、束腰位置 $s_0\'$ 公式（特别注意 $s_0 = f$ 时的结果）。',
      back: '$$q_2 = \\frac{Aq_1+B}{Cq_1+D}, \\quad w_0\' = \\frac{fw_0}{\\sqrt{(s_0-f)^2+z_R^2}}, \\quad s_0\' = f + \\frac{f^2(s_0-f)}{(s_0-f)^2+z_R^2}$$<br>当 $s_0=f$ 时，$s_0\'=f$（位于后焦面），$w_0\' = \\frac{\\lambda f}{\\pi w_0}$。',
      extraTags: ['高斯变换', '薄透镜'],
    },
  },
  {
    id: 'laser-kp-5-3',
    subject: 'laser',
    chapterId: 'laser-ch5',
    order: 3,
    title: '高功率激光扩束准直：倒置伽利略 vs 开普勒望远系统',
    summary:
      '理解倒置望远系统按扩束比 M 对束腰、发散角与准直范围的变换倍率规律，并掌握高功率激光系统必选伽利略望远系统的核心物理依据。',
    examTags: ['简答', '选择', '填空'],
    importance: 3,
    crashWeight: 95,
    isCrashHighYield: true,
    keyPoints: [
      '扩束变换规律：当倒置望远系统的角放大/扩束倍率为 M = |f₂ / f₁| > 1 时，出射高斯光束束腰半径扩大 M 倍（w₀′ = M w₀），远场发散角压缩为原来的 1/M（θ₀′ = θ₀ / M），准直范围（瑞利长度 z_R′）增大为原来的 M² 倍！',
      '高功率激光系统必须选用【倒置伽利略望远系统】（一负凹透镜 + 一正凸透镜共焦组合），而严禁选用开普勒望远系统（两片正凸透镜共焦组合）。',
      '核心物理原因：① 开普勒望远系统两凸透镜之间存在一个真实的中间实焦点，高功率（尤其是调 Q/锁模高峰值功率）激光聚焦于此会产生极高功率密度，极易击穿空气产生电离等离子体火花，导致严重能量损耗、波前畸变甚至烧毁器件；② 伽利略系统内部不存在实焦点（仅存在虚焦点），彻底避免空气击穿；③ 伽利略系统总结构长度（f₂ - |f₁|）更短且负透镜与正透镜利于球差部分补偿。',
      '若低功率系统需进行“空间滤波”（在焦点放小孔滤除高频杂散光与高阶模），才需要使用带有中间实焦点的开普勒空间滤波器。',
    ],
    formulas: [
      {
        id: 'laser-f-5-3-1',
        name: '倒置望远镜扩束倍率变换关系',
        latex: 'M = \\left|\\frac{f_2}{f_1}\\right|, \\qquad w_0\' = M w_0, \\qquad \\theta_0\' = \\frac{\\theta_0}{M}, \\qquad z_R\' = M^2 z_R',
        variablesNote: 'f₁ 为入射端目镜焦距（伽利略中 f₁ < 0），f₂ 为出射端物镜焦距（f₂ > 0），共焦间距 d = f₁ + f₂。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '共焦无焦望远系统的总 ABCD 矩阵',
            latex: 'M_{\\text{tel}} = \\begin{bmatrix}1&0\\\\-1/f_2&1\\end{bmatrix}\\begin{bmatrix}1&f_1+f_2\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&0\\\\-1/f_1&1\\end{bmatrix} = \\begin{bmatrix}-f_2/f_1 & f_1+f_2\\\\0 & -f_1/f_2\\end{bmatrix}',
            explanation: '注意 C = 0，系统保持无焦平行变换特性（伽利略 f₁ < 0 时 A = |f₂/f₁| > 0 且间距 f₁+f₂ 更短）。',
          },
          {
            stepNumber: 2,
            title: '应用 q 参数变换验证束腰扩大与瑞利距离平方放大',
            latex: 'q_2 = \\frac{A q_1 + B}{D} = \\left(\\frac{f_2}{f_1}\\right)^2 q_1 + \\frac{f_2}{f_1}(f_1+f_2) \\implies z_R\' = M^2 z_R,\\; w_0\' = M w_0',
            explanation: '虚部直接放大 M² 倍，说明扩束 10 倍可使光束准直保持距离（瑞利长度）增大 100 倍！',
          },
        ],
      },
    ],
    pitfalls: [
      '填空题问“高功率激光扩束准直系统通常选用____望远系统”，规范回答“伽利略（或倒置伽利略）”。',
      '简答题务必同时写出结构差异（凸+凸有实焦点 vs 凹+凸无实焦点）与物理后果（实焦点功率密度极高导致空气电离击穿）。',
    ],
    prerequisiteIds: ['laser-kp-5-2'],
    relatedKpIds: ['laser-kp-6-4'],
    linkedExerciseIds: ['laser-ex-5-4'],
    ankiCard: {
      front: '高功率激光扩束准直为何必须选用倒置伽利略望远系统，而不选用开普勒望远系统？扩束比 $M$ 对瑞利长度的影响是多少？',
      back: '【核心原因】开普勒系统由两凸透镜组成，中间存在**真实焦点**，高功率激光聚集在此会导致空气电离击穿产生等离子体，造成能量损耗、畸变与器件损坏；伽利略系统（凹+凸）内部**无实焦点**，彻底避免空气击穿且结构更短。<br>【倍率】扩束比 $M$ 使束腰扩为 $M w_0$、发散角压为 $\\theta_0/M$、瑞利长度增为 $M^2 z_R$。',
      extraTags: ['必背简答', '扩束准直'],
    },
  },
  {
    id: 'laser-kp-5-4',
    subject: 'laser',
    chapterId: 'laser-ch5',
    order: 4,
    title: '激光光束质量评价（M² 因子）与光纤耦合条件',
    summary:
      '掌握光束极限衍射倍率因子 M²、光束参数乘积 BPP 等五大光束质量评价指标，以及激光高效耦合进光纤必须满足的两大几何光学条件与五大误差影响因素。',
    examTags: ['填空', '名解', '简答'],
    importance: 3,
    crashWeight: 88,
    isCrashHighYield: true,
    keyPoints: [
      '光束质量五大评价方法：① 聚焦光斑尺寸；② 远场发散角与 β 因子；③ 斯特列尔比 S（实际远场轴上光强与理想衍射极限光强之比）；④ 光束参数乘积 BPP = w₀ θ₀（无像差光学系统传输中 BPP 守恒）；⑤ 光束质量因子 M²。',
      'M² 因子（光束极限衍射倍率因子）：实际激光束的 BPP 与同波长理想基模高斯光束衍射极限（λ/π）之比，即 M² = (π w₀ θ₀) / λ ≥ 1。理想基模 M² = 1，越接近 1 光束质量越高。',
      '光纤耦合两大基本条件：① 光斑尺寸条件：聚焦到光纤端面的光斑直径必须小于光纤纤芯直径（d_spot < d_core，即 2w < 2a）；② 数值孔径条件：入射激光最大半发散角小于光纤最大接收半角（θ < arcsin(NA)）。',
      '影响光纤耦合效率的主要因素：① 光斑与纤芯尺寸失配；② 发散角与光纤 NA 失配；③ 光纤端面倾斜及端面污染/粗糙度；④ 机械对准误差（轴向离焦 Δs、横向偏移 Δr、角度倾斜 Δθ）；⑤ 耦合透镜球差及高阶横模成分。',
    ],
    formulas: [
      {
        id: 'laser-f-5-4-1',
        name: '光束质量因子 M² 与光纤耦合几何条件',
        latex: 'M^2 = \\frac{\\text{BPP}}{\\text{BPP}_0} = \\frac{w_0 \\theta_0}{\\lambda / \\pi} \\ge 1, \\qquad d_{\\text{spot}} < d_{\\text{core}}, \\quad \\sin\\theta_{\\text{in}} < \\text{NA}',
        variablesNote:
          'w₀, θ₀ 为实际激光束基于二阶矩定义的束腰半径与远场半发散角；NA = √(n₁² - n₂²) 为光纤数值孔径。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由理想基模衍射极限 BPP₀ 引出 M²',
            latex: '\\text{BPP}_0 = w_{00}\\theta_{00} = w_{00}\\frac{\\lambda}{\\pi w_{00}} = \\frac{\\lambda}{\\pi}',
            explanation: '理想基模高斯光束的束腰与发散角乘积仅取决于波长 λ，构成衍射极限下界。',
          },
          {
            stepNumber: 2,
            title: '以二阶矩束宽归一化定义 M²',
            latex: 'M^2 = \\frac{\\pi w_0 \\theta_0}{\\lambda} \\ge 1',
            explanation: '实际光束含有高阶模或波前畸变时 BPP 增大，M² > 1；通过无像差理想透镜变换时 M² 保持守恒不变。',
          },
        ],
      },
    ],
    pitfalls: [
      'A 卷填空 5：表征偏离理想基模程度的因子 M² 满足 M² ≥ 1（严格基模时 M² = 1，不能写 M² ≤ 1）。',
      '光纤耦合条件简答题必须同时答出“光斑直径 < 纤芯直径”与“入射角 < 最大接收角 (arcsin NA)”。',
    ],
    prerequisiteIds: ['laser-kp-5-1', 'laser-kp-5-2'],
    relatedKpIds: ['laser-kp-6-2'],
    linkedExerciseIds: ['laser-ex-5-5'],
    ankiCard: {
      front: '写出光束质量因子 $M^2$ 的定义公式（基模数值？），以及激光光纤耦合的两个基本条件与主要损耗因素。',
      back: '1) $M^2 = \\frac{\\pi w_0\\theta_0}{\\lambda} \\ge 1$，理想基模 $\\text{TEM}_{00}$ 满足 $M^2 = 1$。<br>2) 耦合两条件：聚焦光斑直径 $d_{\\text{spot}} < d_{\\text{core}}$；半发散角 $\\theta < \\arcsin(\\text{NA})$。<br>3) 影响因素：尺寸/NA 失配、端面倾斜与反射损耗、机械对准误差（轴向/横向/角度）、透镜像差（球差）。',
      extraTags: ['M2因子', '光纤耦合'],
    },
  },

  // =========================================================================
  // 第六章 典型激光器 (laser-ch6)
  // =========================================================================
  {
    id: 'laser-kp-6-1',
    subject: 'laser',
    chapterId: 'laser-ch6',
    order: 1,
    title: '气体激光器：He-Ne（632.8 nm）与 CO₂（10.6 μm）工作机制',
    summary:
      '准确掌握 He-Ne 激光器中 Ne 与 He 各自的分工（Ne 发射 632.8 nm，He 共振激发转移与冷却），以及 CO₂ 激光器（10.6 μm）中 N₂ 与 He 辅助气体的物理作用。',
    examTags: ['填空', '选择', '简答'],
    importance: 3,
    crashWeight: 92,
    isCrashHighYield: true,
    keyPoints: [
      'He-Ne 激光器（四能级原子气体）：最常用可见红光波长 632.8 nm（另有近红外 1.15 μm、中红外 3.39 μm 及绿/黄谱线）。因增益较低多采用平凹腔。',
      'He-Ne 气体分工（高频选择/简答！）：【Ne（氖）】是激活工作粒子，632.8 nm 受激跃迁发生在 Ne 原子的 3s₂ → 2p₄ 能级之间；【He（氦）】是辅助气体（本身不发射激光），通过高能电子激发到 2¹S₀ / 2³S₁ 亚稳态后，与基态 Ne 发生“共振激发能量转移”高效泵浦 Ne 上能级，同时辅助抽空下能级及导热冷却管壁。',
      'CO₂ 激光器（四能级分子振转气体）：利用同一电子态不同振动-转动能级间跃迁，主输出位于中远红外大气窗口 10.6 μm（及 9.6 μm），效率与功率极高。',
      'CO₂ 混合气体分工（CO₂ : N₂ : He）：CO₂ 为工作分子；N₂ 的 v=1 振动能级与 CO₂ 上能级 (00°1) 极近（ΔE≈18 cm⁻¹），通过共振转移高效选择性激励 CO₂；He 碰撞加速下能级 (10°0/01¹0) 弛豫抽空并利用高热导率带走热量冷却放电管。',
    ],
    formulas: [],
    pitfalls: [
      '千万不要把 He-Ne 中发光粒子写成 He！记住口诀：“氖（Ne）发光，氦（He）帮忙（共振能量转移 + 冷却）”。',
      'He-Ne 主波长 632.8 nm（红光），CO₂ 主波长 10.6 μm（远红外，注意单位是 μm 不是 nm！）。',
    ],
    prerequisiteIds: ['laser-kp-2-4', 'laser-kp-3-2'],
    relatedKpIds: ['laser-kp-6-2', 'laser-kp-6-3'],
    linkedExerciseIds: ['laser-ex-6-1'],
    ankiCard: {
      front: 'He-Ne 激光器（典型波长？）中 He 和 Ne 各起什么作用？$\\text{CO}_2$ 激光器（典型波长？）中 $\\text{N}_2$ 和 He 各起什么作用？',
      back: '1) **He-Ne（$632.8\\text{ nm}$）**：**Ne** 是激活粒子直接跃迁发射激光；**He** 是辅助气体，通过共振激发能量转移泵浦 Ne 并辅助冷却。<br>2) **$\\text{CO}_2$（$10.6\\,\\mu\\text{m}$）**：**$\\text{N}_2$** 通过共振能量转移选择性激励 $\\text{CO}_2(00^01)$ 上能级；**He** 加速下能级抽空并高热导冷却气体。',
      extraTags: ['气体激光器', '必背对比'],
    },
  },
  {
    id: 'laser-kp-6-2',
    subject: 'laser',
    chapterId: 'laser-ch6',
    order: 2,
    title: '半导体激光器（LD）能带反转条件、优缺点与温漂特性',
    summary:
      '理解重掺杂 P-N 结正向注入产生导带-价带反转的物理条件（E_Fc - E_Fv > E_g），掌握 LD 相比气体/固体激光器的优缺点及约 0.3 nm/°C 的波长温漂特性。',
    examTags: ['简答', '选择', '填空'],
    importance: 3,
    crashWeight: 86,
    isCrashHighYield: true,
    keyPoints: [
      '粒子数反转条件：对重掺杂简并 P-N 结施加正向偏压（V ≈ E_g / e），向有源区高密度注入电子和空穴，使导带电子准费米能级 E_Fc 与价带空穴准费米能级 E_Fv 之差超过禁带宽度 E_g，即 E_Fc - E_Fv > E_g（波恩哈德条件）。',
      '主要优点：① 体积微米/毫米级、重量轻、易于光电集成；② 电-光转换效率极高（可达 40%–70%）；③ 可通过注入电流直接实现 GHz 高速调制；④ 低压驱动、寿命长（广泛用作光通信光源和固体激光泵浦源）。',
      '主要缺点：① 边发射器件有源区极薄（衍射剧烈），输出光束发散角很大且快、慢轴严重不对称，光束质量差须整形准直；② 纵模谱线较宽、单色性相对较差；③ 对温度极度敏感（温度升高导致阈值电流指数上升、输出功率下降、峰值波长向长波红移约 0.3 nm/°C，必须精密温控）；④ 怕静电、怕电流冲击。',
    ],
    formulas: [
      {
        id: 'laser-f-6-2-1',
        name: '半导体激光器粒子数反转准费米能级条件',
        latex: 'E_{Fc} - E_{Fv} > E_g = h\\nu',
        variablesNote:
          'E_Fc 为导带电子准费米能级，E_Fv 为价带空穴准费米能级，E_g 为半导体材料禁带宽度。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '比较导带电子占据几率 f_c 与价带电子占据几率 f_v',
            latex: 'f_c(E_2) > f_v(E_1) \\iff \\frac{1}{1 + e^{(E_2 - E_{Fc})/(kT)}} > \\frac{1}{1 + e^{(E_1 - E_{Fv})/(kT)}}',
            explanation: '欲使导带向价带的受激发射超过价带向导带的受激吸收，必有 f_c(E₂) > f_v(E₁)。',
          },
          {
            stepNumber: 2,
            title: '化简指数项得出准费米能级差判据',
            latex: 'E_2 - E_{Fc} < E_1 - E_{Fv} \\implies E_{Fc} - E_{Fv} > E_2 - E_1 \\ge E_g',
            explanation: '正向注入必须强到使电子和空穴准费米能级分别深入导带和价带之内，总分裂大于禁带宽度 E_g。',
          },
        ],
      },
    ],
    pitfalls: [
      '808 nm LD 泵浦 Nd:YAG 时，Nd:YAG 808 nm 吸收峰宽度仅约 2 nm，而 LD 波长温漂约 0.3 nm/°C，若无 TEC 温控导致温度漂移 7°C 即完全偏离吸收峰使激光停振！这是设计题解释 TEC 作用的重要加分点。',
    ],
    prerequisiteIds: ['laser-kp-3-1'],
    relatedKpIds: ['laser-kp-5-4', 'laser-kp-6-3', 'laser-kp-6-4'],
    linkedExerciseIds: ['laser-ex-6-2'],
    ankiCard: {
      front: '半导体激光器（LD）实现粒子数反转的能带条件是什么？它相比气体/固体激光器有哪些主要优缺点？',
      back: '【反转条件】重掺杂 P-N 结正向注入使准费米能级之差大于禁带宽度：$E_{Fc}-E_{Fv}>E_g$。<br>【优点】体积小易集成、电光效率极高、可直接高速电流调制。<br>【缺点】边发射发散角大且快慢轴不对称、线宽较宽、温度敏感（阈值升高、波长红移约 $0.3\\text{ nm}/^\\circ\\text{C}$ 需精密温控）。',
      extraTags: ['半导体LD', '简答必背'],
    },
  },
  {
    id: 'laser-kp-6-3',
    subject: 'laser',
    chapterId: 'laser-ch6',
    order: 3,
    title: 'Nd:YAG 四能级固体激光器核心参数与泵浦/热管理',
    summary:
      '熟记 Nd:YAG 固体激光器的四能级归属、1064 nm 输出波长与 808 nm 主吸收峰，对比 LD 端面泵浦与侧面泵浦的优缺点，并理解晶体热效应及 TEC/水冷控制。',
    examTags: ['填空', '选择', '简答'],
    importance: 3,
    crashWeight: 93,
    isCrashHighYield: true,
    keyPoints: [
      'Nd:YAG（掺钕钇铝石榴石，Nd³⁺:Y₃Al₅O₁₂）：激活离子 Nd³⁺（⁴F₃/₂ → ⁴I₁₁/₂），典型【四能级】固体激光器，主输出中心波长 1064 nm（1.064 μm，近红外，另有 1319 nm、946 nm），强吸收泵浦带中心 808 nm（吸收带窄，约 2 nm）。',
      '常见泵浦方式：连续或中小功率多用 808 nm LD（或氪灯）；高功率脉冲大能量常用脉冲氙灯。',
      'LD 端面泵浦 vs 侧面泵浦：① 端面泵浦：泵浦光束与腔内基横模空间体积交叠好（模式匹配佳），光-光转换效率高、光束质量好、结构紧凑；但受晶体端面热负载与热裂限制，功率难以做得很大。② 侧面泵浦：可排列大量 LD 阵列获得极高泵浦功率，但光束质量较差、效率偏低、需大流量水冷。',
      '固体热管理：泵浦量子亏损产热与边缘冷却导致径向温度梯度，引起【热透镜效应】与热致双折射，严重时导致晶体炸裂或谐振腔失稳；因此必须对晶体与 LD 配置风冷/水冷或 TEC 半导体制冷精密温控。',
    ],
    formulas: [],
    pitfalls: [
      'Nd:YAG 基频输出是 1064 nm（近红外不可见光），532 nm（绿光）是经过 KTP/LBO 晶体二次谐波倍频后产生的！',
      '计算泵浦量子亏损热负载比例常用 1 - λ_p/λ_l = 1 - 808/1064 ≈ 24%。',
    ],
    prerequisiteIds: ['laser-kp-3-2', 'laser-kp-6-2'],
    relatedKpIds: ['laser-kp-4-4', 'laser-kp-6-4', 'laser-kp-7-4'],
    linkedExerciseIds: ['laser-ex-6-3'],
    ankiCard: {
      front: 'Nd:YAG 激光器的工作波长、主吸收泵浦波长及能级类型是什么？LD 端面泵浦与侧面泵浦有何优缺点对比？',
      back: '【参数】典型**四能级**固体激光器，基频输出 **$1064\\text{ nm}$**，主泵浦吸收峰 **$808\\text{ nm}$**。<br>【对比】**端泵**：泵光与基模模式匹配好、光束质量高、效率高，受热效应限制功率中等；**侧泵**：可阵列堆叠获得极高输出功率，但光束质量与效率较低。',
      extraTags: ['Nd:YAG', '固体激光器'],
    },
  },
  {
    id: 'laser-kp-6-4',
    subject: 'laser',
    chapterId: 'laser-ch6',
    order: 4,
    title: '10 分压轴设计题模板：LD 端泵 Nd:YAG 调 Q / 腔内倍频光路与镀膜',
    summary:
      '全面掌握期末 10 分压轴设计题的标准作答三步模板（三要素 → 规范光路图及双/三波长镀膜标注 → 工作机理与设计理由），覆盖声光调 Q 1064 nm 脉冲与 KTP 腔内倍频 532 nm 单基模绿光两大真题场景。',
    examTags: ['设计'],
    importance: 3,
    crashWeight: 99,
    isCrashHighYield: true,
    keyPoints: [
      '答题三步走模板：① 明确列出三大基本要素（808 nm LD 及耦合聚焦镜组 + Nd:YAG 晶体 + M₁-M₂ 光学谐振腔）及辅助温控/功能器件；② 绘制光路结构图并精确标注全部光学元件名称与腔镜镀膜参数；③ 分点规范阐述粒子数反转建立、功能模块物理机理及 808 nm 端泵/TEC/腔内方案的理由。',
      '1064 nm 声光调 Q 设计（Exam A 题3）镀膜规范：输入镜 M₁ 镀 808 nm HT（高透）/ 1064 nm HR（高反）；Nd:YAG 与 AO-Q 晶体两端面镀 1064 nm AR（增透）；输出耦合镜 M₂ 镀 1064 nm 部分透过膜（如 T=10%–20%）。',
      '532 nm 单基横模腔内倍频设计（Exam B 题3）镀膜规范：腔内加小孔光阑（选 TEM₀₀）和 KTP/LBO 倍频晶体（加 TEC 控温满足相位匹配）；M₁ 镀 808 nm HT / 1064 nm HR / 532 nm HR（反射回收反向绿光实现单端输出）；M₂ 镀 1064 nm HR（将基频光封闭腔内维持极高功率密度！）/ 532 nm HT（高透输出绿光）；晶体各端面镀 1064 nm & 532 nm 双波长 AR 膜。',
      '其余常考附加模块：选基横模加【小孔光阑】；高功率扩束准直在 M₂ 外侧加【倒置伽利略望远系统】。',
    ],
    formulas: [],
    pitfalls: [
      '10 分设计题最常扣分点：① 漏画 LD 后面的“耦合聚焦整形镜组”；② M₁ 或 M₂ 忘了标对 808 nm 和 1064 nm（及 532 nm）的 HT/HR/AR 镀膜条件；③ 腔内倍频把输出镜 M₂ 写成“1064 nm 部分透过”——错！腔内倍频时 M₂ 必须对 1064 nm 全反（HR）、仅对 532 nm 高透（HT），否则腔内基频光强起不来、倍频效率暴跌！',
    ],
    prerequisiteIds: ['laser-kp-1-4', 'laser-kp-6-3'],
    relatedKpIds: ['laser-kp-4-5', 'laser-kp-5-3', 'laser-kp-7-1', 'laser-kp-7-4'],
    linkedExerciseIds: ['laser-ex-6-4'],
    simulatorPreset: {
      simulatorId: 'resonator-stability',
      label: 'Nd:YAG 平凹稳定腔设计参考（R₁=∞, R₂=300 mm, L=150 mm）',
      params: {
        R1Mm: null,
        R2Mm: 300,
        cavityLengthMm: 150,
        wavelengthNm: 1064,
        rodLengthMm: 10,
        rodIndex: 1.82,
        internalLensFocalMm: null,
      },
    },
    ankiCard: {
      front: '在 808 nm LD 端面泵浦 KTP 腔内倍频 532 nm 绿光 Nd:YAG 激光器中，输入镜 $M_1$ 和输出镜 $M_2$ 应分别如何镀膜？为何用腔内倍频？',
      back: '$M_1$：808 nm HT（高透），1064 nm HR（高反），532 nm HR（回收反向绿光）；<br>$M_2$：1064 nm **HR（全反）**，532 nm **HT（高透）**；晶体端面镀 1064/532 nm 双波长 AR。<br>**腔内原因**：SHG 效率正比于基频光强平方，$M_2$ 对 1064 nm 全反可将基频光封闭腔内实现比腔外高数十上百倍的光强。',
      extraTags: ['10分设计题', '镀膜必背'],
    },
  },

  // =========================================================================
  // 第七章 典型激光技术 (laser-ch7)
  // =========================================================================
  {
    id: 'laser-kp-7-1',
    subject: 'laser',
    chapterId: 'laser-ch7',
    order: 1,
    title: '激光调 Q 原理三阶段与声光 / 电光 / 被动调 Q 机制',
    summary:
      '用规范学术语言完整阐释调 Q 技术的物理三阶段，掌握声光调 Q（布拉格衍射相位光栅）、电光调 Q（泡克耳斯效应与 1/4 波电压退压/升压）和被动调 Q（可饱和吸收体/SESAM）的调制机制及脉宽量级。',
    examTags: ['名解', '简答', '填空', '选择'],
    importance: 3,
    crashWeight: 97,
    isCrashHighYield: true,
    keyPoints: [
      '调 Q 原理三阶段（严禁大白话！）：① 低 Q 储能阶段：泵浦初期使谐振腔处于高损耗、低 Q 值（高阈值）关断状态，抑制振荡形成，令工作物质上能级大量积累反转粒子数；② Q 值突变阶段：当反转粒子数积累到饱和极值时，瞬间消除附加损耗使腔突变为高 Q 值（低损耗、低阈值）状态；③ 巨脉冲释放阶段：此时初始反转粒子数远高于新阈值，受激辐射雪崩式迅速建立，将储能于微秒至纳秒（μs–ns）极短时间内以高峰值功率单一巨脉冲形式释放。',
      '声光调 Q（AO-Q）：向声光晶体施加射频信号激发超声行波，使介质折射率周期性变化形成相位光栅；储能期开启超声使光束以布拉格角发生布拉格衍射偏折出腔（高损耗低 Q）；到达峰值时瞬间撤除超声，光栅消失腔转高 Q 输出巨脉冲（开关能力适中，常用于连续 LD 泵浦激光器）。',
      '电光调 Q（EO-Q）：利用晶体线性泡克耳斯效应（KDP/KD*P/BBO 晶体+偏振器 P）。在退压调 Q 中，储能期施加 1/4 波电压使线偏振光往返两次积累 π 相位差变为正交偏振被偏振器阻挡关断；瞬间撤除电压变为零电压开通输出（开关速度最快、关断能力强，适于高增益脉冲固体激光器，缺点需高压）。',
      '被动调 Q：利用可饱和吸收体（如 Cr⁴⁺:YAG、SESAM）吸收系数随光强非线性饱和漂白的自开关效应实现自动调 Q。',
    ],
    formulas: [
      {
        id: 'laser-f-7-1-1',
        name: '电光调制的纵向与横向半波电压',
        latex: 'V_{\\pi,\\text{long}} = \\frac{\\lambda}{2 n_o^3 \\gamma_{63}}, \\qquad V_{\\pi,\\text{trans}} = \\frac{\\lambda d}{2 n_o^3 \\gamma_{63} l}',
        variablesNote:
          'n_o 为晶体寻常光折射率，γ₆₃ 为线性电光系数，d 为晶体电极间距（厚度），l 为晶体通光长度；往返式电光调 Q 仅需加 1/4 波电压 V_π/2。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由外加电场引起的感应双折射相位延迟',
            latex: '\\Delta\\varphi = \\frac{2\\pi}{\\lambda} n_o^3 \\gamma_{63} E l = \\pi\\frac{V}{V_\\pi}',
            explanation: '纵向调制中 E = V/l 与长度抵消，横向调制 E = V/d 可通过增大长径比 l/d 降低半波电压。',
          },
          {
            stepNumber: 2,
            title: '往返双通偏振旋转实现 Q 开关关断',
            latex: 'V = V_{\\lambda/4} = \\frac{V_\\pi}{2} \\implies 2\\Delta\\varphi = \\pi',
            explanation: '线偏振光往返通过晶体两次共产生 π 相位差，偏振方向旋转 90° 被腔内起偏器全反射损耗掉。',
          },
        ],
      },
    ],
    pitfalls: [
      '脉冲时间尺度对比：自由振荡脉冲包络为毫秒（ms），声光/电光调 Q 典型脉宽为微秒（μs）至纳秒（ns，以 ns 最典型），不要把调 Q 脉宽选成皮秒/飞秒！',
      '声光调 Q 利用的是【行波】超声场下的【布拉格衍射】（行波撤除快，适于调 Q；驻波撤除慢，适于主动锁模）。',
    ],
    prerequisiteIds: ['laser-kp-4-3'],
    relatedKpIds: ['laser-kp-6-4', 'laser-kp-7-2'],
    linkedExerciseIds: ['laser-ex-7-1'],
    ankiCard: {
      front: '用规范学术语言阐述激光调 $Q$ 技术的基本原理，并说明声光调 $Q$（AO-Q）是如何调制腔损耗的。',
      back: '【调 $Q$ 原理】① **低 $Q$ 储能**：泵浦初期引入高损耗提高阈值抑制振荡，使上能级积累大量反转粒子数；② **$Q$ 值突变**：储能至饱和后瞬间撤除损耗使 $Q$ 值骤增、阈值骤降；③ **巨脉冲释放**：受激辐射雪崩式建立，于微秒/纳秒内释放高峰值功率单一巨脉冲。<br>【声光机制】射频激发超声行波形成相位光栅，腔内光束发生布拉格衍射偏出腔外形成高损耗；撤除射频后光栅消失，转为高 $Q$ 开通输出。',
      extraTags: ['调Q原理', '声光调Q'],
    },
  },
  {
    id: 'laser-kp-7-2',
    subject: 'laser',
    chapterId: 'laser-ch7',
    order: 2,
    title: '锁模技术原理、脉冲序列参数与教材 P239 飞秒勘误',
    summary:
      '理解为何在调 Q 之后仍需发展锁模技术，牢记“锁模锁的是纵模”，熟练计算脉冲间隔 Δt、重复频率 f_rep、脉冲宽度 τ_p 及峰值功率增强倍数，并纠正教材 P239 飞秒数量级勘误。',
    examTags: ['填空', '选择', '简答', '计算'],
    importance: 3,
    crashWeight: 98,
    isCrashHighYield: true,
    keyPoints: [
      '引入原因：调 Q 脉宽受开关速度和光子往返周期限制，极限在纳秒（ns）量级；为了突破纳秒极限产生皮秒（ps）乃至飞秒（fs）级超短脉冲及超高峰值功率，必须发展锁模技术。',
      '【高频核心考点】锁模锁的是【纵模】（绝不是横模！）：自由运转多纵模各模初相位随机，总光强无规则起伏；锁模使增益线宽内等间隔 Δν_q 的所有振荡纵模之间建立恒定的相位差（φ_{k+1}-φ_k = α 常数），各纵模相干叠加在时域产生周期性超短脉冲序列。',
      '【教材 P239 勘误警示】第 7 章第 2 节第 1 行飞秒量级印错！正确值为 1 飞秒（1 fs）= 10⁻¹⁵ s（原书误印成 10⁻¹³ s）！时间尺度口诀：ms (10⁻³) → μs (10⁻⁶) → ns (10⁻⁹) → ps (10⁻¹²) → fs (10⁻¹⁵) → as (10⁻¹⁸)。',
      '三大特征公式（设共有 N = 2M+1 个等幅纵模锁模，光学腔长 L′，振荡带宽 Δν_osc = N Δν_q）：① 脉冲间隔 Δt = 2L′ / c（等于光在腔内往返一周时间）；② 脉冲重复频率 f_rep = 1/Δt = c/(2L′) = Δν_q（与光学腔长成反比！）；③ 最短脉宽 τ_p ≈ 1 / Δν_osc；④ 脉冲峰值功率为自由运转平均功率的 N 倍。',
    ],
    formulas: [
      {
        id: 'laser-f-7-2-1',
        name: '理想锁模输出脉冲序列核心公式',
        latex: '\\Delta t = \\frac{2L\'}{c}, \\qquad f_{\\text{rep}} = \\frac{1}{\\Delta t} = \\frac{c}{2L\'} = \\Delta\\nu_q, \\qquad \\tau_p \\approx \\frac{1}{\\Delta\\nu_{\\text{osc}}} = \\frac{\\Delta t}{N}, \\qquad P_{\\text{peak}} \\approx N \\bar{P}',
        variablesNote:
          'L′ = L + (n-1)l 为光学腔长，Δν_osc 为有效参与锁模的振荡总带宽，N 为锁模纵模总数。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '2N+1 个等幅锁定纵模电场相干求和',
            latex: 'E(t) = \\sum_{k=-N}^{N} E_0 \\exp\\!\\left[i(\\omega_0 + k\\Delta\\omega)t + ik\\alpha\\right] = E_0 e^{i\\omega_0 t}\\frac{\\sin[(2N+1)\\frac{\\Delta\\omega t + \\alpha}{2}]}{\\sin(\\frac{\\Delta\\omega t + \\alpha}{2})}',
            explanation: '利用等比数列求和公式把 (2N+1) 个等相位差正弦波相加得到类多缝干涉因子。',
          },
          {
            stepNumber: 2,
            title: '由分母为零的相长干涉主极大得出脉宽与周期',
            latex: '\\Delta\\omega \\cdot \\Delta t = 2\\pi \\implies \\Delta t = \\frac{2\\pi}{2\\pi\\Delta\\nu_q} = \\frac{2L\'}{c}; \\qquad \\tau_p \\approx \\frac{\\Delta t}{2N+1} = \\frac{1}{\\Delta\\nu_{\\text{osc}}}',
            explanation: '相邻主脉冲对应分母连续两次过零，间隔严格等于往返周期 2L′/c；同时主瓣半宽与参与锁模的纵模总数 N 成反比（即带宽越宽脉宽越窄），峰值光强正比于 (2N+1)² 而平均光强正比于 (2N+1)，故峰值功率提高 N 倍。',
          },
        ],
        examPitfall:
          '三处必考坑：① 锁模锁“纵模”不锁“横模”；② 1 fs = 10⁻¹⁵ s（不要被书 P239 错印的 10⁻¹³ 带偏）；③ 脉冲重复频率 f_rep = c/(2L′) 与光学腔长 L′ 成反比，不是成正比！',
      },
    ],
    pitfalls: [
      '【书 P239 勘误】1 fs = 10⁻¹⁵ s（绝不是 10⁻¹³ s）。',
      '锁模重复频率 f_rep 与光学腔长成【反比】，且计算必须用光学腔长 L′ = L + (n-1)l。',
    ],
    prerequisiteIds: ['laser-kp-4-1', 'laser-kp-7-1'],
    relatedKpIds: ['laser-kp-7-3'],
    linkedExerciseIds: ['laser-ex-7-2', 'laser-ex-7-3'],
    ankiCard: {
      front: '锁模技术锁定的是哪类模式？写出脉冲间隔 $\\Delta t$、重复频率 $f_{\\text{rep}}$ 与脉宽 $\\tau_p$ 公式，并修正教材 P239 关于 $1\\text{ fs}$ 的勘误。',
      back: '锁模锁定的是**纵模**（非横模）的相位关系。<br>$$\\Delta t = \\frac{2L\'}{c}, \\quad f_{\\text{rep}} = \\frac{c}{2L\'}, \\quad \\tau_p \\approx \\frac{1}{\\Delta\\nu_{\\text{osc}}}$$（重复频率与光学腔长成反比）。<br>【勘误】$1\\text{ fs} = 10^{-15}\\text{ s}$（教材 P239 误印为 $10^{-13}\\text{ s}$）。',
      extraTags: ['锁模', '教材勘误'],
    },
  },
  {
    id: 'laser-kp-7-3',
    subject: 'laser',
    chapterId: 'laser-ch7',
    order: 3,
    title: '主动锁模、被动锁模与克尔透镜自锁模（KLM）机制',
    summary:
      '了解主动锁模调制频率匹配与位置要求、被动锁模可饱和吸收体快弛豫条件、克尔透镜自锁模（KLM）的自聚焦光阑等效机制，以及布儒斯特角切割消除腔内标准具效应。',
    examTags: ['选择', '简答'],
    importance: 2,
    crashWeight: 68,
    isCrashHighYield: false,
    keyPoints: [
      '主动锁模：在腔内尽量靠近全反镜处放置周期性振幅或相位调制器，调制频率（振幅调制损耗频率 f_m = c/(2L′)，或驻波驱动电频率 f_drive = c/(4L′)）需精确匹配纵模间隔。',
      '被动锁模：腔内放置上能级弛豫时间极短、且先于增益介质饱和的快可饱和吸收体（如 SESAM），强脉冲峰值透射高、脉冲前后沿弱光被强吸收而使脉冲不断压缩。',
      '克尔透镜自锁模（KLM）：利用增益介质（如钛宝石 Ti:Sapphire）折射率非线性克尔效应 n = n₀ + n₂I，脉冲中心强光束产生强烈自聚焦、光斑收缩顺利通过腔内光阑（或匹配泵浦区），而脉冲前后沿弱光光斑较大被光阑截断损耗，形成超快等效可饱和吸收体（无机械/弛豫上限，可产生数 fs 脉冲），但需外部瞬间扰动触发启动。',
      '标准具效应消除：锁模要求极宽的连续振荡带宽，腔内除两腔镜外各固体光学元件表面不能垂直光轴，通常切成【布儒斯特角】以消除表面反射构成的寄生 F-P 标准具滤波效应。',
    ],
    formulas: [],
    pitfalls: [
      '主动锁模调制器应尽量靠近端面反射镜（否则多组脉冲在腔内不同时刻通过产生竞争），且晶体端面应斜切布儒斯特角以防产生寄生标准具窄化带宽。',
    ],
    prerequisiteIds: ['laser-kp-7-2'],
    relatedKpIds: ['laser-kp-7-1'],
    linkedExerciseIds: ['laser-ex-7-4'],
    ankiCard: {
      front: '对比主动锁模、被动锁模与克尔透镜自锁模（KLM）的基本机制，并说明为什么锁模腔内光学元件端面常切为布儒斯特角？',
      back: '1) **主动**：近腔镜处加外调制器，调制频率匹配 $\\Delta\\nu_q$；<br>2) **被动**：短寿命快可饱和吸收体吸收弱前后沿、放行强脉冲中心；<br>3) **KLM**：克尔自聚焦（$n=n_0+n_2I$）配合光阑构成瞬时等效快吸收体。<br>【布儒斯特角】消除端面垂直反射形成的寄生标准具效应对宽带纵模的滤波窄化，同时减反射损耗。',
      extraTags: ['锁模方式', 'KLM'],
    },
  },
  {
    id: 'laser-kp-7-4',
    subject: 'laser',
    chapterId: 'laser-ch7',
    order: 4,
    title: '激光稳频（兰姆凹陷/塞曼效应）与腔内非线性倍频 SHG',
    summary:
      '理解激光稳频的物理实质（稳 n、L）、兰姆凹陷稳频与塞曼效应稳频的误差信号来源，以及二阶非线性倍频（SHG）的相位匹配与腔内倍频高效转换原理。',
    examTags: ['选择', '简答', '设计'],
    importance: 2,
    crashWeight: 82,
    isCrashHighYield: true,
    keyPoints: [
      '稳频实质：区分频率稳定度 S（一定时间内相对平均频率漂移 Δν/ν̄）与复现性 R（不同时间地点下绝对频率偏差）；通过鉴频器产生误差信号驱动压电陶瓷（PZT）负反馈调节光学腔长 nL 保持恒定。',
      '兰姆凹陷稳频：在非均匀加宽单纵模气体激光器中心频率 ν₀ 处，相向行波共振同一群零轴向速度原子形成单孔叠加，输出功率出现局部极小（兰姆凹陷），以凹陷谷底为参考频率锁频。',
      '塞曼稳频：外加磁场使原子谱线分裂为左右旋圆偏振双峰，交点 ν₀ 为零误差基准，灵敏度较兰姆凹陷高约一个数量级。',
      '非线性倍频（SHG）与相位匹配：利用 KTP（磷酸钛氧钾）或 LBO 等非线性晶体中二阶极化率将 1064 nm 基频光转换为 532 nm 二次谐波，必须满足波矢相位匹配条件 Δk = k₂ω - 2kω = 0（即 n(2ω) = n(ω)，借助晶体角度或温度调节双折射实现）。',
      '为何采用腔内倍频：二次谐波转换效率 η_SHG ∝ I_ω（倍频功率正比于基频光强平方），连续激光器腔外基频光强较低，而将输出镜镀成 1064 nm 全反（HR）可使腔内循环基频光强提高数十至上百倍，极大提高 532 nm 绿光转换效率。',
    ],
    formulas: [
      {
        id: 'laser-f-7-4-1',
        name: '二次谐波相位匹配条件与小信号倍频效率比例',
        latex: '\\Delta k = k_{2\\omega} - 2k_\\omega = 0 \\iff n(2\\omega) = n(\\omega), \\qquad \\eta_{\\text{SHG}} = \\frac{P_{2\\omega}}{P_\\omega} \\propto l_{\\text{eff}}^2\\, I_\\omega\\, \\text{sinc}^2\\!\\left(\\frac{\\Delta k \\, l}{2}\\right)',
        variablesNote: 'I_ω 为基频光功率密度，l 为非线性晶体作用长度，Δk 为相位失配量。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由二阶非线性极化波矢导出相干长度制约',
            latex: 'P^{(2)}(2\\omega) = \\varepsilon_0 d_{\\text{eff}} E_\\omega^2 \\exp[i(2k_\\omega z - 2\\omega t)]',
            explanation: '基频波在晶体内激励起相速度为 ω/k_ω 的非线性极化波，而自由倍频光相速度为 2ω/k_{2ω}。',
          },
          {
            stepNumber: 2,
            title: '消除拍频能量倒流要求 n(2ω) = n(ω)',
            latex: '\\Delta k = 0 \\implies \\text{sinc}^2(0) = 1 \\implies P_{2\\omega} \\propto P_\\omega^2',
            explanation: '只有在相位匹配下各处产生的倍频光才相干相长持续增强，且转换效率直接随基频光强 I_ω 线性增长（倍频功率随基频功率平方增长）。',
          },
        ],
      },
    ],
    pitfalls: [
      '相位匹配的核心数学关系是 n(2ω) = n(ω)（对应基频光与倍频光在晶体内相速度相等、Δk = 0）。',
    ],
    prerequisiteIds: ['laser-kp-3-5', 'laser-kp-6-3'],
    relatedKpIds: ['laser-kp-6-4'],
    linkedExerciseIds: ['laser-ex-7-5', 'laser-ex-6-4'],
    ankiCard: {
      front: '什么是兰姆凹陷？激光倍频（SHG）的相位匹配条件是什么，为什么连续 532 nm 绿光激光器常采用腔内倍频？',
      back: '1) **兰姆凹陷**：非均匀加宽单纵模激光器在中心频率 $\\nu_0$ 处因相向行波共用同一群 $v_x=0$ 原子产生双孔重合，使输出功率出现极小凹陷。<br>2) **SHG 相位匹配**：$\\Delta k = k_{2\\omega}-2k_\\omega=0$ 即 $n(2\\omega)=n(\\omega)$。<br>3) **腔内倍频**：SHG 效率正比于基频光强 $I_\\omega$，腔内 $1064\\text{ nm}$ 全反使基频光强提高数十至百倍，大幅提升效率。',
      extraTags: ['稳频', '腔内倍频'],
    },
  },

  // =========================================================================
  // 第八章 典型激光应用 (laser-ch8)
  // =========================================================================
  {
    id: 'laser-kp-8-1',
    subject: 'laser',
    chapterId: 'laser-ch8',
    order: 1,
    title: '激光全息三维成像两步物理原理（干涉记录 + 衍射再现）',
    summary:
      '用规范物理学术语完整掌握激光全息照相与普通照相的本质区别，以及“第一步干涉记录振幅与相位、第二步衍射再现三维虚/实像”的两阶段完整流程。',
    examTags: ['简答', '选择', '名解'],
    importance: 3,
    crashWeight: 95,
    isCrashHighYield: true,
    keyPoints: [
      '与普通照相的本质区别：普通照相仅记录光强（即振幅平方）信息而丢失相位；激光全息利用激光极高的时间与空间相干性，同时记录并再现物光波的全部振幅与相位信息，从而重现三维立体景深与视差。',
      '第一步：全息图记录——基于【光的干涉】原理：将相干激光分束为一束照明物体漫反射形成携有物体振幅与相位信息的物光束，与另一束直接射向全息干板的参考光束在干板上相干叠加形成微细干涉条纹；条纹的【明暗对比度（反差）】记录物光的振幅信息，条纹的【空间位置与疏密间隔】记录物光的相位信息，经显影定影制成全息图（实质是一块复杂衍射光栅）。',
      '第二步：全息图再现——基于【光的衍射】原理：用与拍摄时完全相同的原参考光（相干光）照射全息图发生衍射，产生 0 级直透光和 ±1 级衍射光；其中 +1 级衍射波精确重现原物光波前，人眼逆光观察可看到具有真实立体视差的原始虚像，-1 级衍射光形成共轭实像。',
    ],
    formulas: [],
    pitfalls: [
      '选择题和简答题绝不能把“干涉”和“衍射”顺序写反！必须牢记：【记录靠干涉，再现靠衍射】；且说清“条纹反差→振幅，条纹位置/疏密→相位”。',
    ],
    prerequisiteIds: ['laser-kp-1-2', 'laser-kp-1-3'],
    relatedKpIds: ['laser-kp-8-2'],
    linkedExerciseIds: ['laser-ex-8-1'],
    ankiCard: {
      front: '简述激光全息三维成像技术中“记录”与“再现”两个阶段的基本物理原理（需说明振幅与相位是如何记录的）。',
      back: '1) **全息记录（光的干涉）**：高相干激光分为物光与参考光在干板上干涉；**条纹明暗反差**记录物光振幅，**条纹位置与疏密间隔**记录物光相位，显影为复杂光栅。<br>2) **全息再现（光的衍射）**：用原参考光照射全息图发生衍射，产生 0 级透射光及 $\\pm 1$ 级衍射光，其中 $+1$ 级重现原物光波前形成三维虚像，$-1$ 级形成共轭实像。',
      extraTags: ['全息成像', '必背简答'],
    },
  },
  {
    id: 'laser-kp-8-2',
    subject: 'laser',
    chapterId: 'laser-ch8',
    order: 2,
    title: '激光通信基本原理（三环节流程与外差探测）及四大优势',
    summary:
      '规范表述激光通信系统的发射调制、信道传输、接收解调三大环节流程，理解外差相干探测相比直接探测的优势，并牢记激光通信的四大核心特点。',
    examTags: ['简答', '选择'],
    importance: 3,
    crashWeight: 90,
    isCrashHighYield: true,
    keyPoints: [
      '三环节基本原理：① 发射端机（激光光源 + 光调制器 + 光学发射天线）：通过内调制或外调制（如调幅 AM/PCM 编码或调频 FM）将待传电信号加载到高频激光载波上并准直发射；② 传输信道：包含大气/太空自由空间直接传输（受云雾湍流影响，适于星间/短距通信）与低损耗光纤波导传输；③ 接收端机（光学接收天线 + 光学滤波 + 光探测器 + 解调放大）：调幅方式可用直接强度探测，调频或微弱信号采用本地激光混频的【外差相干探测】还原信息。',
      '外差相干探测优势：接收端引入频率稳定的本振激光器与信号光在探测器表面混频产生中频拍频信号，从而获得极高的转换增益、极窄的电学中频带通滤波能力，显著提高接收灵敏度和抗背景杂散光干扰能力。',
      '四大主要优势：① 载波频率极高（10¹⁴ Hz 量级，比微波高万倍）、可用频带宽、通信容量巨大；② 激光发散角极小、能量高度集中，收发光学天线口径小、体积轻、功耗低；③ 光束方向性极强难以截获窃听，保密性高；④ 工作于光波段，对常规射频/微波电磁环境具有极强的抗电磁干扰能力。',
    ],
    formulas: [],
    pitfalls: [
      'B 卷选择 10 考点：外差相干探测并不能把接收天线口径降为零，也不能省去发射端调制器，其核心优势是【显著提高接收灵敏度与抗背景光干扰能力】。',
    ],
    prerequisiteIds: ['laser-kp-1-2'],
    relatedKpIds: ['laser-kp-5-4', 'laser-kp-8-1'],
    linkedExerciseIds: ['laser-ex-8-2'],
    ankiCard: {
      front: '简述激光通信系统的三环节工作流程、外差相干探测的主要优势，以及激光通信的四大优势。',
      back: '【三环节】① 发射端：电信号调制加载至激光载波并准直发射；② 传输信道：自由空间大气/星间或光纤波导传输；③ 接收端：光学天线接收经直接或**外差相干探测**（本振混频显著提高灵敏度与抗背景光干扰）解调。<br>【四大优势】① 载频高通信容量巨大；② 能量集中天线口径小功耗低；③ 定向强保密性高；④ 抗射频电磁干扰能力强。',
      extraTags: ['激光通信', '必背简答'],
    },
  },
  {
    id: 'laser-kp-8-3',
    subject: 'laser',
    chapterId: 'laser-ch8',
    order: 3,
    title: '激光测距、多普勒测速雷达与萨格奈克（Sagnac）激光陀螺',
    summary:
      '掌握脉冲飞行时间测距 R = cT/2 及其时钟定量误差，了解激光多普勒双倍频移测速原理，以及基于 Sagnac 效应的环形激光陀螺（存在低速模式锁定）与无锁区光纤陀螺。',
    examTags: ['选择', '填空', '计算'],
    importance: 2,
    crashWeight: 60,
    isCrashHighYield: false,
    keyPoints: [
      '激光测距分类：脉冲飞行时间测距（远距、高能量窄脉冲）、相位测距（中近距、测调制波往返相移实现毫米级精度）、干涉测距（纳米级精密测长）。',
      '脉冲测距公式：测得激光脉冲往返目标时间 T，目标距离 R = cT / 2；若采用频率为 f₀ 的时钟脉冲计数 N₀，则单时钟周期引起的距离分辨极限（量化误差）为 ΔR = c / (2f₀)。',
      '激光多普勒测速：由于光束射向运动目标（速度 v）并反射回雷达接收天线经历了两次相对运动频移，测得总多普勒频移为双倍频移 Δν_D = 2v / λ（极高光频使测速分辨率可达亚毫米/秒级）。',
      '萨格奈克（Sagnac）激光陀螺：闭合环形腔绕垂直平面轴旋转时，顺、逆时针传输两束光产生相对光程差 ΔL ∝ Ω（角速度），通过拍频干涉测量转动角速度；环形氦氖激光陀螺在低转速下存在“模式锁定”（锁区）盲区，而采用光纤卷绕的【光纤陀螺】无源干涉不存在模式锁定现象。',
    ],
    formulas: [
      {
        id: 'laser-f-8-3-1',
        name: '脉冲激光测距与多普勒雷达测速公式',
        latex: 'R = \\frac{c T}{2}, \\qquad \\Delta R = \\frac{c}{2 f_0}, \\qquad \\Delta\\nu_D = \\frac{2 v_\\parallel}{\\lambda}',
        variablesNote:
          'T 为脉冲往返渡越时间，f₀ 为数字计时器时钟频率，v_∥ 为目标沿雷达视线方向径向速度分量。',
        derivationSteps: [
          {
            stepNumber: 1,
            title: '由脉冲往返光程 2R 导出距离与时钟量化步长',
            latex: '2R = c T \\implies R = \\frac{cT}{2}, \\qquad T = \\frac{N_0 \\pm 1}{f_0} \\implies \\delta R = \\frac{c}{2f_0}',
            explanation: '往返路程是目标单程距离的两倍；数字计数因异步触发总存在 ±1 个时钟周期的不确定度。',
          },
        ],
      },
    ],
    pitfalls: [
      '脉冲测距 R = cT/2 切勿忘记除以 2！多普勒反射测速 Δν_D = 2v/λ 同样有因子 2（入射+反射两次多普勒频移）。',
    ],
    prerequisiteIds: ['laser-kp-1-2', 'laser-kp-7-1'],
    relatedKpIds: ['laser-kp-8-4'],
    linkedExerciseIds: ['laser-ex-8-3'],
    ankiCard: {
      front: '写出脉冲激光测距距离与单时钟分辨误差公式、多普勒反射测速频移公式，并指出环形激光陀螺与光纤陀螺在低速下的区别。',
      back: '1) 脉冲测距：$R = \\frac{cT}{2}$，时钟频率 $f_0$ 的分辨极限 $\\Delta R = \\frac{c}{2f_0}$。<br>2) 多普勒反射测速：$\\Delta\\nu_D = \\frac{2v_\\parallel}{\\lambda}$。<br>3) Sagnac 陀螺：环形气体激光陀螺低转速下存在**模式锁定（锁区）**现象；光纤陀螺不存在模式锁定，灵敏度更高。',
      extraTags: ['激光测距', '激光陀螺'],
    },
  },
  {
    id: 'laser-kp-8-4',
    subject: 'laser',
    chapterId: 'laser-ch8',
    order: 4,
    title: '激光制造加工、安全等级与生物医学选择性光热应用',
    summary:
      '了解激光减材/增材/表面处理工业应用、1.4–2.1 μm 人眼安全波段与四级安全分类，以及皮肤/眼科医学中利用黑色素、血红蛋白、水三大靶色基的选择性光热作用原理。',
    examTags: ['选择', '填空'],
    importance: 1,
    crashWeight: 48,
    isCrashHighYield: false,
    keyPoints: [
      '工业激光制造：减材制造（打标、切割、打孔）、增材制造（焊接、熔敷、金属 3D 打印 SLM）、表面处理（激光清洗、毛化、冲击强化）。',
      '激光医学选择性光热作用：生物组织中主要靶色基为①黑色素、②血红蛋白、③水；不同靶色基对不同波长吸收率截然不同，因此可选取特定激光波长精确破坏病灶（如祛斑、封闭毛细血管、视网膜凝固、眼科 OCT 断层扫描）而不损伤周边正常组织。',
      '激光安全与人眼保护：可见光与近红外波段（400–1400 nm）可穿透角膜晶状体聚焦于视网膜导致不可逆损伤；中远红外（如 10.6 μm）与深紫外主要损伤角膜或晶状体；1.4–2.1 μm（如 1550 nm）因水体强烈吸收到达视网膜能量大幅衰减而被称为“人眼安全波段”。按危害程度分为 Class 1 / 2 / 3R / 3B / 4 级。',
    ],
    formulas: [],
    pitfalls: [
      '近红外 1064 nm 激光人眼看不见却能直接穿透聚焦烧伤视网膜，实验中必须佩戴对应波段防护镜，不可仅凭“看不见光”判断无害！',
    ],
    prerequisiteIds: ['laser-kp-1-1'],
    relatedKpIds: ['laser-kp-8-3'],
    linkedExerciseIds: ['laser-ex-8-4'],
    ankiCard: {
      front: '激光医学美容利用了生物组织的哪三大靶色基？为什么 1.4–2.1 μm 被称为“人眼安全波段”？',
      back: '1) 三大靶色基：**黑色素**、**血红蛋白**、**水**，利用不同波长的选择性吸收实现靶向光热治疗。<br>2) $1.4\\sim 2.1\\,\\mu\\text{m}$ 波段激光会被眼球角膜与晶状体中的水体强烈吸收，到达视网膜时强度大幅衰减，大幅降低视网膜损伤风险。',
      extraTags: ['激光医学', '激光安全'],
    },
  },
];
