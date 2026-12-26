import type { PracticeExercise } from '../../types/curriculum';

export const laserExercises: PracticeExercise[] = [
  // =========================================================================
  // 第一章 概论 (laser-ch1)
  // =========================================================================
  {
    id: 'laser-ex-1-1',
    subject: 'laser',
    chapterId: 'laser-ch1',
    type: 'single-choice',
    title: '世界首台激光器与能级类型归属',
    question:
      '1960 年美国物理学家梅曼研制出世界上第一台激光器，其工作物质、输出波长与能级类型分别是（　　）',
    options: [
      'A. He-Ne 气体，632.8 nm，四能级系统',
      'B. Nd:YAG 晶体，1064 nm，四能级系统',
      'C. 红宝石晶体，694.3 nm，三能级系统',
      'D. 红宝石晶体，694.3 nm，四能级系统',
    ],
    correctOptionIndex: 2,
    answerText: 'C. 红宝石晶体，694.3 nm，三能级系统',
    explanation:
      '1960 年梅曼研制的脉冲红宝石激光器（$\\text{Cr}^{3+}:\\text{Al}_2\\text{O}_3$）中心波长为 $694.3\\text{ nm}$，是本课程中唯一典型的三能级系统；He-Ne、Nd:YAG、$\\text{CO}_2$ 均为四能级系统。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-1-1'],
  },
  {
    id: 'laser-ex-1-2',
    subject: 'laser',
    chapterId: 'laser-ch1',
    type: 'single-choice',
    title: '激光四大特性的量子统计根源',
    question:
      '激光具有高单色性、高相干性、高方向性和高亮度四大特性。从微观量子统计角度看，这四大特性归根结底均源于激光极高的（　　）',
    options: [
      'A. 量子效率',
      'B. 光子简并度',
      'C. 自发辐射几率',
      'D. 泵浦阈值功率',
    ],
    correctOptionIndex: 1,
    answerText: 'B. 光子简并度',
    explanation:
      '同一光波模式（相格/相干体积）内的平均光子数称为光子简并度 $D$。激光的 $D$ 可高达 $10^{10}\\sim 10^{16}$（热光源约 $10^{-3}$），大量光子高度集中在同一相干模式内，直接决定了激光的四大特性。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-1-2', 'laser-kp-2-2'],
    linkedFormulaIds: ['laser-f-1-2-1'],
  },
  {
    id: 'laser-ex-1-3',
    subject: 'laser',
    chapterId: 'laser-ch1',
    type: 'calculation',
    title: 'Nd:YAG 激光器相干长度计算（Exam A 计算题 1）',
    question:
      '某连续 Nd:YAG 激光器输出中心波长 $\\lambda = 1064\\text{ nm}$，实测其光谱线宽 $\\Delta\\lambda = 0.02\\text{ nm}$。试计算该激光器的时间相干长度 $L_c$（单位：mm，保留两位小数）。',
    expectedNumeric: {
      value: 56.6,
      unit: 'mm',
      tolerancePercent: 1,
    },
    answerText: '$56.60\\text{ mm}$',
    explanation:
      '由 $\\Delta\\nu = \\frac{c}{\\lambda^2}\\Delta\\lambda$ 及 $L_c = \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda}$，统一换算为米：$$L_c = \\frac{(1064\\times 10^{-9}\\text{ m})^2}{0.02\\times 10^{-9}\\text{ m}} = 0.0566048\\text{ m} \\approx 56.60\\text{ mm}$$（若取 $c = 3.0\\times 10^8\\text{ m/s}$，对应频宽 $\\Delta\\nu \\approx 5.30\\text{ GHz}$）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-1-3'],
    linkedFormulaIds: ['laser-f-1-3-1'],
    linkedSimulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: '打开 1064 nm 基模参数验证',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 2000,
        lensFocalMm: null,
      },
    },
  },
  {
    id: 'laser-ex-1-4',
    subject: 'laser',
    chapterId: 'laser-ch1',
    type: 'derivation-check',
    title: '激光器三要素与物理功能匹配检验',
    question:
      '下列关于产生激光必须具备的“三大基本要素”及其各自核心作用的描述，完全准确的是（　　）',
    options: [
      'A. 增益介质提供光学正反馈；泵浦源实现粒子数反转；谐振腔产生受激辐射跃迁',
      'B. 增益介质提供受激辐射能级与光放大；泵浦源破坏热平衡实现粒子数反转；谐振腔提供光学正反馈并控制模式与方向特性',
      'C. 电源系统提供高压；冷却系统降低晶体温度；谐振腔反射镜提供泵浦能量',
      'D. 增益介质只能是固体晶体；泵浦源只能是半导体 LD；谐振腔必须用两面平面镜',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. 增益介质提供受激辐射能级与光放大；泵浦源破坏热平衡实现粒子数反转；谐振腔提供光学正反馈并控制模式与方向特性',
    explanation:
      '激光器三大基本要素是：增益工作物质（激活介质）、外界激励源（泵浦源）、光学谐振腔。电源与温控冷却属于辅助工程系统，不能替代三大基本物理要素。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-1-4'],
  },

  // =========================================================================
  // 第二章 激光的物理学基础 (laser-ch2)
  // =========================================================================
  {
    id: 'laser-ex-2-1',
    subject: 'laser',
    chapterId: 'laser-ch2',
    type: 'derivation-check',
    title: '光的模式等价关系与单色模式密度校验',
    question:
      '从波动理论与量子统计推导体积 $V$ 内频率间隔 $d\\nu$ 的光波模式数时，以下关键步骤与结论正确的是（　　）',
    options: [
      'A. 光波模式等价于相格体积 $h^3$，计及两个独立偏振态后 $g(\\nu)d\\nu = \\frac{8\\pi\\nu^2}{c^3}V\\,d\\nu$',
      'B. 因为光子服从泡利不相容原理，每个模式最多容纳 1 个光子',
      'C. 模式密度与偏振态无关，故公式系数应为 $4\\pi$ 而非 $8\\pi$',
      'D. 处于不同模式的光子之间只要频率接近就彼此完全相干',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 光波模式等价于相格体积 $h^3$，计及两个独立偏振态后 $g(\\nu)d\\nu = \\frac{8\\pi\\nu^2}{c^3}V\\,d\\nu$',
    explanation:
      '光子是整数自旋玻色子，不服从泡利不相容原理，同一模式光子数无上限；同模式光子相干、不同模式不相干；两独立线偏振使状态数翻倍为 $\\frac{8\\pi\\nu^2}{c^3}V\\,d\\nu$。',
    isHighYield: false,
    linkedKpIds: ['laser-kp-2-1'],
    linkedFormulaIds: ['laser-f-2-1-1'],
  },
  {
    id: 'laser-ex-2-2',
    subject: 'laser',
    chapterId: 'laser-ch2',
    type: 'single-choice',
    title: '光子简并度 D 与单色亮度及黑体辐射的关系',
    question:
      '关于光子简并度 $D$ 的物理意义，下列说法错误的是（　　）',
    options: [
      'A. 微观上定义为同一模式（同一相格或相干体积）内的平均光子数',
      'B. $D = \\frac{c^2}{h\\nu^3}B_\\nu$，直接正比于光源的单色定向亮度 $B_\\nu$',
      'C. 当光子简并度 $D \\gg 1$ 时，受激辐射跃迁几率远大于自发辐射跃迁几率',
      'D. 温度 $6000\\text{ K}$ 的黑体热光源在可见光波段的光子简并度约为 $10^{10}$',
    ],
    correctOptionIndex: 3,
    answerText: 'D. 温度 $6000\\text{ K}$ 的黑体热光源在可见光波段的光子简并度约为 $10^{10}$',
    explanation:
      '$T=6000\\text{ K}$ 热光源在可见光波段 $h\\nu \\gg kT$，由玻色-爱因斯坦分布 $D = (e^{h\\nu/kT}-1)^{-1} \\approx 10^{-3} \\ll 1$（自发辐射占主导）；只有激光的 $D$ 才高达 $10^{10}\\sim 10^{16}$。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-2-2'],
    linkedFormulaIds: ['laser-f-2-2-1'],
  },
  {
    id: 'laser-ex-2-3',
    subject: 'laser',
    chapterId: 'laser-ch2',
    type: 'derivation-check',
    title: '爱因斯坦 A₂₁/B₂₁/B₁₂ 系数关系推导检查',
    question:
      '利用黑体辐射热平衡条件与普朗克公式推导爱因斯坦系数关系时，得出 $\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}$ 与 $g_1 B_{12} = g_2 B_{21}$。该结论揭示的关键物理事实是（　　）',
    options: [
      'A. 当 $g_1 = g_2$ 时受激辐射系数与受激吸收系数相等 ($B_{21}=B_{12}$)，且光频 $\\nu$ 越高自发辐射相对越强（短波激光极难获得高增益）',
      'B. $A_{21}$ 与温度 $T$ 成正比，$B_{21}$ 随辐射能量密度 $\\rho_\\nu$ 增大而减小',
      'C. 受激辐射几率 $W_{21}$ 仅由原子性质决定，与外来光子无关',
      'D. 只要 $g_1 = g_2$，热平衡态下受激辐射就一定强于受激吸收',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 当 $g_1 = g_2$ 时受激辐射系数与受激吸收系数相等 ($B_{21}=B_{12}$)，且光频 $\\nu$ 越高自发辐射相对越强（短波激光极难获得高增益）',
    explanation:
      '$A_{21}, B_{21}, B_{12}$ 仅由原子本身性质决定，与温度和光场无关；由于 $\\frac{A_{21}}{B_{21}}\\propto \\nu^3$，X 射线等极高频波段自发辐射极快、极难维持粒子数反转；热平衡下因 $n_1 > n_2$ 仍是受激吸收占优。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-2-3'],
    linkedFormulaIds: ['laser-f-2-3-1'],
  },
  {
    id: 'laser-ex-2-4',
    subject: 'laser',
    chapterId: 'laser-ch2',
    type: 'single-choice',
    title: '光谱线均匀加宽与非均匀加宽机制及线型辨析（Exam A 选择 2）',
    question:
      '关于激光工作物质的谱线加宽机制及其线型函数，下列说法正确的是（　　）',
    options: [
      'A. 低压气体中的多普勒加宽属于均匀加宽，线型函数为高斯型',
      'B. 自然加宽、碰撞加宽与晶体晶格热振动加宽均属于均匀加宽，线型函数为洛伦兹型',
      'C. 室温下 Nd:YAG 晶体的晶格热振动加宽属于非均匀加宽，线型函数为高斯型',
      'D. 均匀加宽介质中不同发光粒子对整体谱线内同一频率的贡献各不相同',
    ],
    correctOptionIndex: 1,
    answerText: 'B. 自然加宽、碰撞加宽与晶体晶格热振动加宽均属于均匀加宽，线型函数为洛伦兹型',
    explanation:
      '自然加宽、碰撞加宽和晶格热振动（热声子）加宽对介质中所有发光粒子的影响等效、粒子不可区分，均属均匀加宽（洛伦兹线型）；气体多普勒加宽（与 $\\sqrt{T/M}$ 成正比）和晶格缺陷加宽才属非均匀加宽（高斯线型）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-2-4'],
    linkedFormulaIds: ['laser-f-2-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '打开仿真对比非均匀高斯线型与均匀洛伦兹线型',
      params: {
        broadening: 'inhomogeneous',
        lineWidthGHz: 1.5,
        cavityOpticalLengthMm: 300,
        pumpRatio: 2.5,
        saturationIntensityRatio: 2.0,
        holeBurnDetuningGHz: 0.35,
      },
    },
  },
  {
    id: 'laser-ex-2-5',
    subject: 'laser',
    chapterId: 'laser-ch2',
    type: 'pitfall-trap',
    title: '【教材勘误避坑】自发辐射能级跃迁方向与光子简并度判断（Exam A 选择 3）',
    question:
      '教材 P22 图 2.4-1 存在一处印刷勘误。结合物理原理判断，下列关于二能级系统 $E_2 > E_1$ 与光场相互作用的说法中，存在物理错误的是（　　）',
    options: [
      'A. 自发辐射是高能级 $E_2$ 上的粒子自发向下跃迁至低能级 $E_1$（$E_2\\to E_1$，书 P22 原图箭头误画成向上）并辐射光子',
      'B. 受激辐射产生的光子与外来入射光子具有相同的频率、相位、偏振态和传播方向',
      'C. 受激吸收使低能级 $E_1$ 粒子吸收光子跃迁至高能级 $E_2$，使入射光衰减',
      'D. 当每个模式内的平均光子数（光子简并度）远小于 1 时，受激辐射将远强于自发辐射',
    ],
    correctOptionIndex: 3,
    answerText: 'D. 当每个模式内的平均光子数（光子简并度）远小于 1 时，受激辐射将远强于自发辐射',
    explanation:
      '【高频易错＋勘误】由 $W_{21}/A_{21} = D$ 可知，只有当 $D \\gg 1$ 时受激辐射才远强于自发辐射；$D \\ll 1$ 时自发辐射占主导。同时牢记教材 P22 图 2.4-1 自发辐射箭头方向勘误：物理上必为 $E_2 \\to E_1$ 向下跃迁。',
    isHighYield: true,
    pitfallTag: '教材P22勘误：$E_2→E_1$',
    linkedKpIds: ['laser-kp-2-3'],
    linkedFormulaIds: ['laser-f-2-3-1'],
  },

  // =========================================================================
  // 第三章 激光器的工作原理 (laser-ch3)
  // =========================================================================
  {
    id: 'laser-ex-3-1',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'pitfall-trap',
    title: '【易错辨析】二能级原子系统稳态光泵浦与粒子数反转',
    question:
      '对于简单的孤立二能级原子系统（$E_2 > E_1$），施加极强的单色稳态光泵浦使 $W_p \\gg A_{21}$ 时，系统的稳态布居状态将是（　　）',
    options: [
      'A. 形成稳定的 $n_2/g_2 > n_1/g_1$ 粒子数反转并产生强激光',
      'B. 最多趋近饱和透明极限 $n_2/g_2 = n_1/g_1$（即 $\\Delta n \\le 0$），永远无法实现稳态粒子数反转',
      'C. 所有粒子全部抽空至 $E_2$，$n_1 = 0$',
      'D. 只有降低温度才能直接由二能级产生连续激光',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. 最多趋近饱和透明极限 $n_2/g_2 = n_1/g_1$（即 $\\Delta n \\le 0$），永远无法实现稳态粒子数反转',
    explanation:
      '由于 $g_1 B_{12} = g_2 B_{21}$，泵浦光向上抽运的同时以同等受激概率诱发向下受激辐射，加上自发辐射损耗，稳态反转粒子数密度 $\\Delta n = n_2 - (g_2/g_1)n_1$ 恒为负且极限为 0，绝不可能大于 0。',
    isHighYield: true,
    pitfallTag: '二能级不可反转',
    linkedKpIds: ['laser-kp-3-1'],
    linkedFormulaIds: ['laser-f-3-1-1'],
  },
  {
    id: 'laser-ex-3-2',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'single-choice',
    title: '四能级系统阈值远低于三能级系统的核心物理机制',
    question:
      '工程上连续固体与气体激光器（如 Nd:YAG、He-Ne）普遍采用四能级结构而非三能级结构，四能级系统振荡阈值远低于三能级系统的根本原因是（　　）',
    options: [
      'A. 四能级激光下能级位于基态之上且向基态无辐射弛豫极快（始终处于抽空状态），热平衡布居数几乎为零，只需抽运少量粒子即可反转',
      'B. 四能级激光上能级寿命无限长，完全不发生自发辐射',
      'C. 四能级介质中不存在任何光学腔损耗',
      'D. 三能级系统的受激发射截面比四能级大几个数量级',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 四能级激光下能级位于基态之上且向基态无辐射弛豫极快（始终处于抽空状态），热平衡布居数几乎为零，只需抽运少量粒子即可反转',
    explanation:
      '三能级激光下能级即基态，必须将半数以上的基态粒子抽运到上能级才能实现反转，能耗极高；四能级下能级高于基态 $E_2-E_1\\gg kT$ 且 $S_{21}$ 极快，下能级几乎为空，阈值极低。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-3-2'],
    linkedFormulaIds: ['laser-f-3-2-1'],
  },
  {
    id: 'laser-ex-3-3',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'single-choice',
    title: '均匀加宽稳态增益饱和公式计算（Exam B 选择 3）',
    question:
      '某均匀加宽激光工作物质的饱和光强为 $I_s$、小信号增益系数为 $G_0$，当介质内通过的稳态共振单色光强 $I = I_s$ 时，其稳态增益系数 $G$ 将下降为（　　）',
    options: ['A. $G_0$', 'B. $0.5\\,G_0$', 'C. $\\frac{1}{\\sqrt{2}}G_0$', 'D. $0.25\\,G_0$'],
    correctOptionIndex: 1,
    answerText: 'B. $0.5\\,G_0$',
    explanation:
      '均匀加宽稳态增益饱和满足 $G(I) = \\frac{G_0}{1 + I/I_s}$，代入 $I = I_s$ 得 $G = \\frac{G_0}{1+1} = 0.5\\,G_0$。注意不要与强非均匀加宽的 $\\frac{G_0}{\\sqrt{1+I/I_s}}$ 混淆！',
    isHighYield: true,
    linkedKpIds: ['laser-kp-3-3'],
    linkedFormulaIds: ['laser-f-3-3-1'],
  },
  {
    id: 'laser-ex-3-4',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'single-choice',
    title: '强非均匀加宽介质增益曲线“烧孔效应”（Exam A 选择 5）',
    question:
      '在强非均匀加宽激活介质中，当一束频率为 $\\nu_s$ 的强单色光通过介质时，小信号增益曲线仅在频率 $\\nu_s$ 附近出现局部凹陷，这种现象称为（　　）',
    options: ['A. 模式竞争', 'B. 频率牵引', 'C. 增益曲线“烧孔”效应', 'D. 弛豫振荡'],
    correctOptionIndex: 2,
    answerText: 'C. 增益曲线“烧孔”效应',
    explanation:
      '非均匀加宽介质中不同粒子具有不同表观中心频率，强单色光 $\\nu_s$ 仅与 $\\nu\' \\approx \\nu_s$ 的特定粒子产生强烈共振消耗反转粒子，导致增益曲线在 $\\nu_s$ 处凹陷“烧孔”；饱和光越强，孔越深且越宽。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-3-3'],
    linkedSimulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '打开仿真观察“烧孔效应”随饱和光强变化',
      params: {
        broadening: 'inhomogeneous',
        lineWidthGHz: 2.0,
        cavityOpticalLengthMm: 400,
        pumpRatio: 3.0,
        saturationIntensityRatio: 4.0,
        holeBurnDetuningGHz: 0.45,
      },
    },
  },
  {
    id: 'laser-ex-3-5',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'calculation',
    title: '光-光转换效率与斜率效率计算（Exam B 计算题 1）',
    question:
      '某连续 Nd:YAG 固体激光器的阈值泵浦功率为 $P_{\\text{th}} = 4\\text{ W}$。当输入泵浦光功率为 $P_{\\text{in}} = 20\\text{ W}$ 时，测得稳定输出激光功率为 $P_{\\text{out}} = 6\\text{ W}$。试计算该激光器的斜率效率 $\\eta_s$（单位：%，保留一位小数）。',
    expectedNumeric: {
      value: 37.5,
      unit: '%',
      tolerancePercent: 1,
    },
    answerText: '$37.5\\%$',
    explanation:
      '注意区分两类效率：光-光转换效率 $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{6}{20} = 30.0\\%$；斜率效率分母必须减去阈值功率 $P_{\\text{th}}$：$$\\eta_s = \\frac{P_{\\text{out}}}{P_{\\text{in}} - P_{\\text{th}}} = \\frac{6}{20 - 4} = \\frac{6}{16} = 37.5\\%$$恒有 $\\eta_s > \\eta$。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-3-4'],
    linkedFormulaIds: ['laser-f-3-4-1'],
  },
  {
    id: 'laser-ex-3-6',
    subject: 'laser',
    chapterId: 'laser-ch3',
    type: 'single-choice',
    title: '理想均匀加宽介质多纵模模式竞争与频率牵引（Exam B 选择 4）',
    question:
      '在理想均匀加宽介质（忽略空间烧孔效应）的激光谐振腔内，当强泵浦使多个纵模初始同时达到起振阈值时，最终稳态振荡的结果以及激活介质色散导致的频率变化分别是（　　）',
    options: [
      'A. 所有起振纵模均等稳定共存；实际振荡频率远离原子中心频率 $\\nu_0$',
      'B. 远离中心频率的边缘纵模胜出；振荡频率保持在空腔频率 $\\nu_c$ 不变',
      'C. 通过模式竞争仅最靠近 $\\nu_0$（净增益最大）的单一纵模稳定振荡；实际频率 $\\nu$ 从 $\\nu_c$ 向 $\\nu_0$ 牵引靠拢',
      'D. 全部纵模互相抵消完全熄灭',
    ],
    correctOptionIndex: 2,
    answerText:
      'C. 通过模式竞争仅最靠近 $\\nu_0$（净增益最大）的单一纵模稳定振荡；实际频率 $\\nu$ 从 $\\nu_c$ 向 $\\nu_0$ 牵引靠拢',
    explanation:
      '理想均匀加宽中各纵模共用全部反转粒子，增益曲线整体下降使边缘模跌落阈值以下熄灭，仅中心附近优势模胜出；同时激活介质极化色散使实际频率 $\\nu$ 由无源腔频 $\\nu_c$ 向原子跃迁中心频率 $\\nu_0$ 牵引。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-3-5'],
    linkedFormulaIds: ['laser-f-3-5-1'],
    linkedSimulatorPreset: {
      simulatorId: 'laser-gain-mode',
      label: '仿真观察均匀加宽单纵模增益钳制竞争',
      params: {
        broadening: 'homogeneous',
        lineWidthGHz: 1.5,
        cavityOpticalLengthMm: 300,
        pumpRatio: 3.0,
        saturationIntensityRatio: 2.0,
      },
    },
  },

  // =========================================================================
  // 第四章 光学谐振腔 (laser-ch4)
  // =========================================================================
  {
    id: 'laser-ex-4-1',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'calculation',
    title: '含晶体棒谐振腔光学腔长与纵模频率间隔计算（Exam B 计算题 1）',
    question:
      '某 Nd:YAG 固体激光器谐振腔几何总腔长 $L = 300\\text{ mm}$，腔内置入一根长 $l = 50\\text{ mm}$、折射率 $n = 1.82$ 的 Nd:YAG 晶体棒（其余空间为空气 $n_0 = 1$）。取光速 $c = 3.0\\times 10^8\\text{ m/s}$，求该谐振腔的相邻纵模频率间隔 $\\Delta\\nu_q$（单位：MHz，保留两位小数）。',
    expectedNumeric: {
      value: 439.88,
      unit: 'MHz',
      tolerancePercent: 1,
    },
    answerText: '$439.88\\text{ MHz}$',
    explanation:
      '先求光学腔长：$$L\' = L + (n - 1)l = 300 + (1.82 - 1)\\times 50 = 341\\text{ mm} = 0.341\\text{ m}$$再代入纵模间隔公式：$$\\Delta\\nu_q = \\frac{c}{2L\'} = \\frac{3.0\\times 10^8}{2\\times 0.341} \\approx 439.88\\text{ MHz}$$切忌直接代入几何腔长 $L=300\\text{ mm}$！',
    isHighYield: true,
    linkedKpIds: ['laser-kp-4-1'],
    linkedFormulaIds: ['laser-f-4-1-1'],
  },
  {
    id: 'laser-ex-4-2',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'single-choice',
    title: '自再现模（横模）与模式指数含义',
    question:
      '在圆对称光学谐振腔中观测到激光横模标记为 $\\text{TEM}_{12q}$，其中数字 1、2 和字母 $q$ 依次表示（　　）',
    options: [
      'A. $x$ 方向暗线数、$y$ 方向暗线数、横模损耗阶数',
      'B. 同心暗环数、暗直径数、纵模序数',
      'C. 暗直径数、同心暗环数、光学腔长',
      'D. 纵模序数、发散角编号、偏振阶数',
    ],
    correctOptionIndex: 1,
    answerText: 'B. 同心暗环数、暗直径数、纵模序数',
    explanation:
      '矩形对称腔记作 $\\text{TEM}_{mnq}$（$m,n$ 为 $x,y$ 向暗线数）；旋转圆对称腔记作 $\\text{TEM}_{plq}$（$p$ 为径向同心暗环数，$l$ 为角向暗直径数，$q$ 为纵模序数）。',
    isHighYield: false,
    linkedKpIds: ['laser-kp-4-2'],
  },
  {
    id: 'laser-ex-4-3',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'derivation-check',
    title: '腔损耗、光子平均寿命 τc 与品质因数 Q 的关系检验',
    question:
      '关于无源光学谐振腔单程损耗 $\\delta$、光子平均寿命 $\\tau_c$、品质因数 $Q$ 与本征线宽 $\\Delta\\nu_c$，以下关系推导正确的是（　　）',
    options: [
      'A. $\\tau_c = \\frac{L\'}{c\\delta}$，$Q = 2\\pi\\nu\\tau_c$，腔损耗越小则 $\\tau_c$ 越长、$Q$ 值越高、本征线宽 $\\Delta\\nu_c = \\frac{1}{2\\pi\\tau_c}$ 越窄',
      'B. $\\tau_c = \\frac{c\\delta}{L\'}$，损耗越大光子寿命越长',
      'C. $Q$ 值越大说明谐振腔单程衍射与透射损耗越大',
      'D. 有源激光器的最终振荡线宽极限比无源腔本征线宽 $\\Delta\\nu_c$ 更宽',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. $\\tau_c = \\frac{L\'}{c\\delta}$，$Q = 2\\pi\\nu\\tau_c$，腔损耗越小则 $\\tau_c$ 越长、$Q$ 值越高、本征线宽 $\\Delta\\nu_c = \\frac{1}{2\\pi\\tau_c}$ 越窄',
    explanation:
      '由光强衰减 $I(t) = I_0 e^{-c\\delta t / L\'}$ 直接得 $\\tau_c = L\'/(c\\delta)$，进而 $Q = 2\\pi\\nu\\tau_c = \\nu / \\Delta\\nu_c$；有源腔内由于受激辐射放大净补偿了损耗，单模肖洛-汤斯线宽远窄于 $\\Delta\\nu_c$。',
    isHighYield: false,
    linkedKpIds: ['laser-kp-4-3'],
    linkedFormulaIds: ['laser-f-4-3-1'],
  },
  {
    id: 'laser-ex-4-4',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'pitfall-trap',
    title: '【ABCD 矩阵易错点】连乘顺序、球面镜元素与热透镜往返次数（Exam B 选择 5）',
    question:
      '在紧靠球面镜 $M_1$（凹面 $R_1$）右侧定义参考面，光线向右依次经自由空间 $d_1$、薄透镜 $f$、自由空间 $d_2$ 到 $M_2$（凹面 $R_2$）反射返回 $M_1$。关于往返总矩阵 $M_{\\text{rt}}$ 的列式与性质，下列存在错误的是（　　）',
    options: [
      'A. 按光线经过顺序从右向左左乘：$M_{\\text{rt}} = M_{R_1} M_{d_1} M_f M_{d_2} M_{R_2} M_{d_2} M_f M_{d_1}$',
      'B. 往返矩阵必须满足行列式自检条件 $\\det(M_{\\text{rt}}) = AD - BC = 1$',
      'C. 球面反射镜矩阵左下角元素为 $-2/R$，薄透镜矩阵左下角元素为 $-1/f$',
      'D. 普遍稳腔判据要求 $-1 < A + D < 1$（或 $0 < \\frac{A+D}{2} < 1$）',
    ],
    correctOptionIndex: 3,
    answerText: 'D. 普遍稳腔判据要求 $-1 < A + D < 1$（或 $0 < \\frac{A+D}{2} < 1$）',
    explanation:
      '【高频易错】普遍稳定性条件是 $-1 < \\frac{A+D}{2} < 1$，等价于 $-2 < A+D < 2$（即 $|A+D| < 2$），而不是 $-1 < A+D < 1$ 或仅要求 $(A+D)/2 > 0$！注意共轴球面腔中 $S_{\\text{stab}} = (A+D)/2$ 完全可以是负值（如对称共焦腔 $S_{\\text{stab}} = -1$ 边界或含透镜稳定腔 $-0.583$）。',
    isHighYield: true,
    pitfallTag: '稳腔判据 |A+D|<2',
    linkedKpIds: ['laser-kp-4-4'],
    linkedFormulaIds: ['laser-f-4-4-1'],
  },
  {
    id: 'laser-ex-4-5',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'calculation',
    title: '含薄透镜共轴双凹腔往返 ABCD 稳定性参数计算（Exam A 计算题 2）',
    question:
      '某共轴双凹腔由 $R_1 = 800\\text{ mm}$ 和 $R_2 = 600\\text{ mm}$ 的凹面镜组成，总腔长 $L = 700\\text{ mm}$。在距 $M_1$ 为 $d_1 = 300\\text{ mm}$（距 $M_2$ 为 $d_2 = 400\\text{ mm}$）处插入焦距 $f = 400\\text{ mm}$ 的会聚薄透镜。试计算往返总矩阵稳定性参数 $S_{\\text{stab}} = \\frac{A+D}{2}$（保留四位小数）。',
    expectedNumeric: {
      value: -0.5833,
      unit: '',
      tolerancePercent: 2,
    },
    answerText: '$-\\frac{7}{12} \\approx -0.5833$（处于 $(-1, 1)$ 内，稳定腔）',
    explanation:
      '向右单程矩阵 $M_\\rightarrow = M_{d2}M_f M_{d1} = \\begin{bmatrix}0 & 400\\\\ -1/400 & 1/4\\end{bmatrix}$，向左返回 $M_\\leftarrow = \\begin{bmatrix}1/4 & 400\\\\ -1/400 & 0\\end{bmatrix}$；乘以 $M_{R_2}=\\begin{bmatrix}1&0\\\\-1/300&1\\end{bmatrix}$ 与 $M_{R_1}=\\begin{bmatrix}1&0\\\\-1/400&1\\end{bmatrix}$ 得：$$M_{\\text{rt}} = \\begin{bmatrix}-1 & -1000/3\\\\ 0.0025 & -1/6\\end{bmatrix}$$校验 $\\det M = (-1)(-1/6) - (-1000/3)(0.0025) = 1/6 + 5/6 = 1$！于是 $\\frac{A+D}{2} = \\frac{-1 - 1/6}{2} = -\\frac{7}{12} \\approx -0.5833 \\in (-1, 1)$，稳定！（注意撤去透镜后 $g_1 g_2 = -1/48 < 0$ 反而不稳）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-4-4'],
    linkedFormulaIds: ['laser-f-4-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'resonator-stability',
      label: '打开谐振腔仿真验证 Exam A 计算题2（f=400 mm）',
      params: {
        R1Mm: 800,
        R2Mm: 600,
        cavityLengthMm: 700,
        wavelengthNm: 1064,
        internalLensFocalMm: 400,
        internalLensDistFromM1Mm: 300,
      },
    },
  },
  {
    id: 'laser-ex-4-6',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'single-choice',
    title: '共轴球面腔型判稳与横模选择辨析（Exam A 选择 6 / Exam B 选择 6）',
    question:
      '下列共轴球面谐振腔型中一定属于非稳定腔的是（　　）',
    options: [
      'A. 半共焦腔（$R_1 = \\infty, R_2 = 2L$）',
      'B. 对称共焦腔（$R_1 = R_2 = L$）',
      'C. 双凸球面腔（$R_1 < 0, R_2 < 0$）',
      'D. 满足 $R_2 > L$ 的平凹腔（$R_1 = \\infty$）',
    ],
    correctOptionIndex: 2,
    answerText: 'C. 双凸球面腔（$R_1 < 0, R_2 < 0$）',
    explanation:
      '双凸腔 $R_1 < 0, R_2 < 0 \\implies g_1 = 1 - L/R_1 > 1, g_2 = 1 - L/R_2 > 1 \\implies g_1 g_2 > 1$，必定处于非稳区。半共焦腔 $g_1 g_2 = 1/2$、平凹腔 $0 < g_1 g_2 < 1$ 为稳定腔，对称共焦腔 $g_1 = g_2 = 0$ 为最典型的临界稳定腔。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-4-5'],
    linkedFormulaIds: ['laser-f-4-5-1'],
    linkedSimulatorPreset: {
      simulatorId: 'resonator-stability',
      label: '在 g₁-g₂ 稳区图上验证双凸非稳腔 (g₁>1, g₂>1)',
      params: {
        R1Mm: -500,
        R2Mm: -500,
        cavityLengthMm: 300,
        wavelengthNm: 1064,
        internalLensFocalMm: null,
      },
    },
  },
  {
    id: 'laser-ex-4-7',
    subject: 'laser',
    chapterId: 'laser-ch4',
    type: 'calculation',
    title: '含均匀介质棒凹凸稳定腔 g₁g₂ 计算（Exam B 计算题 2）',
    question:
      '某凹凸共轴球面固体激光谐振腔由凸面镜 $M_1$（$|R_1| = 1000\\text{ mm}$）和凹面镜 $M_2$（$R_2 = 1500\\text{ mm}$）构成，腔内同轴放置长 $l = 90\\text{ mm}$、折射率 $n = 1.8$ 的激光玻璃棒。当总几何腔长取 $L = 1240\\text{ mm}$ 时，求稳定参数乘积 $g_1 g_2$（保留两位小数）。',
    expectedNumeric: {
      value: 0.44,
      unit: '',
      tolerancePercent: 1,
    },
    answerText: '$0.44$（处于第一象限稳定区）',
    explanation:
      '凸面向腔内取负 $R_1 = -1000\\text{ mm}$，凹面向腔内取正 $R_2 = 1500\\text{ mm}$。等效空气腔长为：$$L_{\\text{eff}} = L - l + \\frac{l}{n} = 1240 - 90 + \\frac{90}{1.8} = 1200\\text{ mm}$$计算 $g$ 参数：$$g_1 = 1 - \\frac{1200}{-1000} = 2.2, \\quad g_2 = 1 - \\frac{1200}{1500} = 0.2 \\implies g_1 g_2 = 2.2 \\times 0.2 = 0.44 \\in (0, 1)$$落在 $g_1>0, g_2>0$ 第一象限稳定区！（由 $0 < (1 + L_{\\text{eff}}/1000)(1 - L_{\\text{eff}}/1500) < 1$ 解得 $L_{\\text{eff}} \\in (500, 1500)\\text{ mm}$，故稳定总几何腔长范围为 $L = L_{\\text{eff}} + 40 \\in (540, 1540)\\text{ mm}$）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-4-4', 'laser-kp-4-5'],
    linkedFormulaIds: ['laser-f-4-4-1', 'laser-f-4-5-1'],
    linkedSimulatorPreset: {
      simulatorId: 'resonator-stability',
      label: '仿真验证 Exam B 计算题2（含棒凹凸腔 L=1240 mm）',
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
  },

  // =========================================================================
  // 第五章 高斯光束 (laser-ch5)
  // =========================================================================
  {
    id: 'laser-ex-5-1',
    subject: 'laser',
    chapterId: 'laser-ch5',
    type: 'pitfall-trap',
    title: '【极高频坑】基模高斯光束在 z = ±z_R 处的等相面曲率极值（Exam A 选择 7）',
    question:
      '已知基模高斯光束束腰半径为 $w_0$，瑞利长度为 $z_R$，则在距束腰 $z = z_R$ 处，光束的光斑半径 $w(z_R)$ 与等相面曲率半径 $R(z_R)$ 分别为（　　）',
    options: [
      'A. $2w_0$ 与 $2z_R$（极大值）',
      'B. $\\sqrt{2}w_0$ 与 $2z_R$（极小值）',
      'C. $\\sqrt{2}w_0$ 与 $z_R$（极小值）',
      'D. $2w_0$ 与 $\\infty$（平面波）',
    ],
    correctOptionIndex: 1,
    answerText: 'B. $\\sqrt{2}w_0$ 与 $2z_R$（极小值）',
    explanation:
      '代入 $z = z_R$ 得 $w(z_R) = w_0\\sqrt{1+1} = \\sqrt{2}w_0$（光斑面积为束腰 2 倍）；由 $R(z) = z + z_R^2/z \\ge 2z_R$ 可知在 $z = \\pm z_R$ 处 $|R|$ 取得**极小值** $2z_R$（波前弯曲程度最大，切勿误选成极大值！束腰 $z=0$ 处才是平面波 $R=\\infty$）。',
    isHighYield: true,
    pitfallTag: 'z=±zR 曲率半径极小值',
    linkedKpIds: ['laser-kp-5-1'],
    linkedFormulaIds: ['laser-f-5-1-1'],
  },
  {
    id: 'laser-ex-5-2',
    subject: 'laser',
    chapterId: 'laser-ch5',
    type: 'calculation',
    title: '1064 nm 基模高斯光束在 z = 2 m 处光斑半径计算（Exam A 计算题 1）',
    question:
      '某连续 Nd:YAG 激光器工作在 $\\text{TEM}_{00}$ 基横模，中心波长 $\\lambda = 1064\\text{ nm}$，束腰半径 $w_0 = 0.5\\text{ mm}$。试求距离束腰 $z = 2\\text{ m}$ ($2000\\text{ mm}$) 处的光斑半径 $w(z)$（单位：mm，保留三位小数）。',
    expectedNumeric: {
      value: 1.444,
      unit: 'mm',
      tolerancePercent: 1,
    },
    answerText: '$1.444\\text{ mm}$',
    explanation:
      '先计算瑞利长度与远场半发散角：$$z_R = \\frac{\\pi w_0^2}{\\lambda} = \\frac{\\pi (0.5\\times 10^{-3})^2}{1064\\times 10^{-9}} \\approx 0.738156\\text{ m} = 738.16\\text{ mm}$$（半发散角 $\\theta_0 = \\frac{\\lambda}{\\pi w_0} \\approx 0.6774\\text{ mrad}$）。再计算 $z = 2\\text{ m}$ 处光斑半径：$$w(2\\text{ m}) = 0.5\\sqrt{1 + \\left(\\frac{2}{0.738156}\\right)^2} \\approx 1.444\\text{ mm}$$（对应等相面曲率半径 $R(2\\text{ m}) \\approx 2.272\\text{ m}$）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-5-1'],
    linkedFormulaIds: ['laser-f-5-1-1'],
    linkedSimulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: '仿真验证 w₀=0.5 mm 在 z=2000 mm 处光斑半径',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 2000,
        lensFocalMm: null,
      },
    },
  },
  {
    id: 'laser-ex-5-3',
    subject: 'laser',
    chapterId: 'laser-ch5',
    type: 'calculation',
    title: '薄透镜前焦面入射高斯光束聚焦后新束腰半径计算',
    question:
      '将波长 $\\lambda = 1064\\text{ nm}$、束腰半径 $w_0 = 0.5\\text{ mm}$ 的基模高斯光束，使其束腰恰好置于焦距 $f = 100\\text{ mm}$ 的薄透镜前焦面（$s_0 = f = 100\\text{ mm}$）处入射，求经过薄透镜变换后的出射新束腰半径 $w_0\'$（单位：μm，保留两位小数）。',
    expectedNumeric: {
      value: 67.74,
      unit: 'μm',
      tolerancePercent: 1,
    },
    answerText: '$67.74\\,\\mu\\text{m}$（出射束腰位于后焦面 $s_0\' = 100\\text{ mm}$ 处）',
    explanation:
      '当 $s_0 = f$ 时，由薄透镜高斯变换公式得 $s_0\' = f = 100\\text{ mm}$，且新束腰半径简化为：$$w_0\' = \\frac{f\\, w_0}{z_R} = \\frac{\\lambda f}{\\pi w_0} = \\frac{1064\\times 10^{-9} \\times 0.1}{\\pi \\times 0.5\\times 10^{-3}} \\approx 6.7736\\times 10^{-5}\\text{ m} = 67.74\\,\\mu\\text{m}$$可见只要满足 $f < z_R$（本题 $100\\text{ mm} < 738.16\\text{ mm}$），透镜对腰斑起到紧聚焦作用。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-5-2'],
    linkedFormulaIds: ['laser-f-5-2-1'],
    linkedSimulatorPreset: {
      simulatorId: 'gaussian-beam',
      label: '打开仿真查看 s₀=f=100 mm 薄透镜聚焦效果',
      params: {
        w0Mm: 0.5,
        wavelengthNm: 1064,
        s0Mm: 100,
        lensFocalMm: 100,
      },
    },
  },
  {
    id: 'laser-ex-5-4',
    subject: 'laser',
    chapterId: 'laser-ch5',
    type: 'pitfall-trap',
    title: '【核心必背简答】高功率扩束为何严禁使用开普勒望远系统',
    question:
      '对高功率脉冲激光束进行 5 倍扩束准直时，工程上必须选用倒置伽利略望远系统而非开普勒望远系统，下列原因与扩束后果表述完全正确的是（　　）',
    options: [
      'A. 开普勒系统两凸透镜间存在中间实焦点，高功率焦点处极易引起空气电离击穿产生等离子体；5 倍伽利略扩束后瑞利长度增大为原来的 25 倍',
      'B. 开普勒系统只能缩小光斑不能扩束；5 倍伽利略扩束后发散角增大 5 倍',
      'C. 伽利略系统内部存在实焦点便于空间滤波；开普勒系统无实焦点',
      'D. 伽利略系统两片均为凹透镜，所以结构比开普勒系统更长',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 开普勒系统两凸透镜间存在中间实焦点，高功率焦点处极易引起空气电离击穿产生等离子体；5 倍伽利略扩束后瑞利长度增大为原来的 25 倍',
    explanation:
      '开普勒由两正透镜组成、中间有实焦点，高功率激光会电离击穿空气导致能量损耗与波前畸变甚至烧毁镜片；倒置伽利略由凹+凸透镜组成、内部无实焦点，且 $M=5$ 时 $w_0\'=5w_0, \\theta_0\'=\\theta_0/5, z_R\'=M^2 z_R = 25 z_R$。',
    isHighYield: true,
    pitfallTag: '伽利略无实焦点防击穿',
    linkedKpIds: ['laser-kp-5-3'],
    linkedFormulaIds: ['laser-f-5-3-1'],
  },
  {
    id: 'laser-ex-5-5',
    subject: 'laser',
    chapterId: 'laser-ch5',
    type: 'single-choice',
    title: '光束质量因子 M² 与激光光纤耦合基本条件',
    question:
      '关于光束质量因子 $M^2$ 与激光光纤耦合效率，下列说法错误的是（　　）',
    options: [
      'A. 理想基模高斯光束满足 $M^2 = 1$，实际激光束满足 $M^2 \\ge 1$',
      'B. 无像差理想光学系统传输时光束参数乘积 BPP 与 $M^2$ 均保持守恒',
      'C. 光纤耦合需同时满足聚焦光斑直径小于纤芯直径，且入射半发散角小于 $\\arcsin(\\text{NA})$',
      'D. 光纤端面适当倾斜或存在微米级横向偏心可提高耦合效率',
    ],
    correctOptionIndex: 3,
    answerText: 'D. 光纤端面适当倾斜或存在微米级横向偏心可提高耦合效率',
    explanation:
      '光纤端面倾斜会减小有效接收数值孔径，机械横向偏心、轴向离焦、角度失准以及透镜球差均会显著降低激光光纤耦合效率（注：斜切端面 8° 仅用于抑制端面菲涅耳反射回光，耦合时需相应匹配倾斜接收角）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-5-4'],
    linkedFormulaIds: ['laser-f-5-4-1'],
  },

  // =========================================================================
  // 第六章 典型激光器 (laser-ch6)
  // =========================================================================
  {
    id: 'laser-ex-6-1',
    subject: 'laser',
    chapterId: 'laser-ch6',
    type: 'single-choice',
    title: 'He-Ne 与 CO₂ 气体激光器粒子分工与典型波长（Exam A 选择 8）',
    question:
      '在氦氖（He-Ne）激光器（632.8 nm）和二氧化碳（$\\text{CO}_2$）激光器（10.6 μm）中，以下关于各气体组分作用的叙述正确的是（　　）',
    options: [
      'A. He-Ne 中 He 是直接发光粒子，Ne 起辅助冷却作用',
      'B. He-Ne 中 Ne 是激活发光粒子，He 通过共振激发能量转移泵浦 Ne 并辅助冷却；$\\text{CO}_2$ 中 $\\text{N}_2$ 起共振转移激励作用，He 助抽空下能级与导热冷却',
      'C. He-Ne 与 $\\text{CO}_2$ 的工作波长分别为 $694.3\\text{ nm}$ 和 $1.064\\,\\mu\\text{m}$',
      'D. $\\text{CO}_2$ 激光器属于三能级固体分子激光器',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. He-Ne 中 Ne 是激活发光粒子，He 通过共振激发能量转移泵浦 Ne 并辅助冷却；$\\text{CO}_2$ 中 $\\text{N}_2$ 起共振转移激励作用，He 助抽空下能级与导热冷却',
    explanation:
      'He-Ne（四能级，632.8 nm）由 Ne 原子跃迁辐射，He 共振激发转移帮忙；$\\text{CO}_2$（四能级，10.6 μm）由 $\\text{CO}_2$ 振转跃迁辐射，$\\text{N}_2$ 共振转移激发 $(00^01)$ 上能级，He 抽空下能级并散热冷却。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-6-1'],
  },
  {
    id: 'laser-ex-6-2',
    subject: 'laser',
    chapterId: 'laser-ch6',
    type: 'derivation-check',
    title: '半导体激光器（LD）能带反转条件与温度特性',
    question:
      '依据费米-狄拉克占据几率推导半导体 P-N 结粒子数反转条件并结合工程特性，下列结论完全正确的是（　　）',
    options: [
      'A. 需满足电子与空穴准费米能级之差大于禁带宽度 $E_{Fc} - E_{Fv} > E_g$；边发射 LD 发散角大且波长随温度升高约按 $0.3\\text{ nm}/^\\circ\\text{C}$ 红移',
      'B. 只要在非简并半导体加反向偏压即可实现 $E_{Fc} - E_{Fv} > E_g$',
      'C. LD 温度升高时阈值电流减小、输出波长向短波蓝移',
      'D. LD 电光转换效率通常低于灯泵固体激光器，且无法实现电流直接调制',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 需满足电子与空穴准费米能级之差大于禁带宽度 $E_{Fc} - E_{Fv} > E_g$；边发射 LD 发散角大且波长随温度升高约按 $0.3\\text{ nm}/^\\circ\\text{C}$ 红移',
    explanation:
      '重掺杂简并 P-N 结正向注入使 $E_{Fc}-E_{Fv} > E_g$；LD 优点是体积小、电光效率极高、可直接高速电流调制；缺点是边发射快慢轴发散角大、谱线宽、对温度敏感（温升令阈值上升、波长红移约 $0.3\\text{ nm}/^\\circ\\text{C}$）。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-6-2'],
    linkedFormulaIds: ['laser-f-6-2-1'],
  },
  {
    id: 'laser-ex-6-3',
    subject: 'laser',
    chapterId: 'laser-ch6',
    type: 'single-choice',
    title: 'Nd:YAG 固体激光器核心参数与端泵/侧泵对比（Exam B 选择 8）',
    question:
      '下列关于 Nd:YAG 固体激光器的说法中，正确的是（　　）',
    options: [
      'A. 属于三能级系统，在室温下仅能脉冲运转',
      'B. 属于四能级系统，常用 $808\\text{ nm}$ 半导体激光器（LD）泵浦，基频主输出波长为 $1064\\text{ nm}$',
      'C. LD 侧面泵浦的光束质量与模式匹配度远高于端面泵浦',
      'D. 输出基频光位于可见绿光波段，不需倍频即可肉眼观测',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. 属于四能级系统，常用 $808\\text{ nm}$ 半导体激光器（LD）泵浦，基频主输出波长为 $1064\\text{ nm}$',
    explanation:
      'Nd:YAG 为典型四能级固体激光器，主吸收峰 $808\\text{ nm}$、基频输出 $1064\\text{ nm}$（近红外不可见，经 KTP 倍频才输出 $532\\text{ nm}$ 绿光）；端面泵浦光束质量好、效率高，侧面泵浦易于堆叠高功率。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-6-3'],
  },
  {
    id: 'laser-ex-6-4',
    subject: 'laser',
    chapterId: 'laser-ch6',
    type: 'pitfall-trap',
    title: '【10 分设计题避坑】532 nm 腔内倍频 Nd:YAG 激光器镜面镀膜规范',
    question:
      '在设计“808 nm LD 端面泵浦 KTP 腔内倍频 532 nm 单基横模绿光 Nd:YAG 激光器”时，输入镜 $M_1$ 和输出镜 $M_2$ 的镀膜参数必须设为（　　）',
    options: [
      'A. $M_1$ 镀 808 nm HT / 1064 nm HR / 532 nm HR；$M_2$ 镀 1064 nm 部分透过 ($T=15\\%$) / 532 nm HR',
      'B. $M_1$ 镀 808 nm HT / 1064 nm HR / 532 nm HR；$M_2$ 镀 1064 nm HR（全反）/ 532 nm HT（高透）',
      'C. $M_1$ 镀 808 nm HR / 1064 nm HT；$M_2$ 镀 808 nm HT / 532 nm HR',
      'D. 腔内所有晶体端面均镀 1064 nm HR 反射膜',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. $M_1$ 镀 808 nm HT / 1064 nm HR / 532 nm HR；$M_2$ 镀 1064 nm HR（全反）/ 532 nm HT（高透）',
    explanation:
      '【10 分设计题第一易错点】腔内倍频之所以效率远高于腔外倍频，正是因为 $M_2$ 对 $1064\\text{ nm}$ 基频光镀 **HR 全反膜**（将基频光封闭在腔内建立高功率密度驻波场）而只对 $532\\text{ nm}$ 倍频光镀 **HT 高透膜**输出！同时 $M_1$ 镀 $532\\text{ nm}$ HR 以反射回收反向传播的绿光实现单端输出，晶体各端面均镀双波长 AR 增透膜。',
    isHighYield: true,
    pitfallTag: '腔内倍频 M₂ 对 1064 nm 须全反',
    linkedKpIds: ['laser-kp-6-4', 'laser-kp-7-4'],
    linkedSimulatorPreset: {
      simulatorId: 'resonator-stability',
      label: '查看 Nd:YAG 平凹稳定腔光斑分布',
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
  },

  // =========================================================================
  // 第七章 典型激光技术 (laser-ch7)
  // =========================================================================
  {
    id: 'laser-ex-7-1',
    subject: 'laser',
    chapterId: 'laser-ch7',
    type: 'single-choice',
    title: '调 Q 技术三阶段物理过程与声光/电光调 Q 机制',
    question:
      '关于激光调 $Q$ 原理与声光（AO-Q）、电光（EO-Q）调 $Q$ 开关的叙述，错误的是（　　）',
    options: [
      'A. 调 $Q$ 储能期使腔处于低 $Q$ 值（高损耗、高阈值）抑制振荡，释放期瞬时切至高 $Q$ 值输出微秒至纳秒级巨脉冲',
      'B. 声光调 $Q$ 施加射频信号产生超声行波相位光栅，利用布拉格衍射将腔内光偏出造成高损耗；撤除射频后腔转高 $Q$',
      'C. 退压式电光调 $Q$ 储能期在晶体上施加 $\\lambda/4$ 波电压，线偏振光往返两次积累 $\\pi$ 相位差而被偏振器阻挡关断',
      'D. 调 $Q$ 技术通过锁定不同纵模之间的固定相位差直接产生飞秒（$10^{-15}\\text{ s}$）级光脉冲',
    ],
    correctOptionIndex: 3,
    answerText:
      'D. 调 $Q$ 技术通过锁定不同纵模之间的固定相位差直接产生飞秒（$10^{-15}\\text{ s}$）级光脉冲',
    explanation:
      '调 $Q$ 调制的是谐振腔品质因数（损耗），脉宽极限在 $\\mu\\text{s}\\sim\\text{ns}$ 量级；锁定各纵模固定相位关系产生 ps/fs 超短脉冲的是**锁模技术**，切勿混淆！',
    isHighYield: true,
    linkedKpIds: ['laser-kp-7-1'],
    linkedFormulaIds: ['laser-f-7-1-1'],
  },
  {
    id: 'laser-ex-7-2',
    subject: 'laser',
    chapterId: 'laser-ch7',
    type: 'pitfall-trap',
    title: '【教材勘误避坑】锁模对象与 1 飞秒 (fs) 数量级换算（Exam A 选择 9 / Exam B 选择 9）',
    question:
      '教材 P239 曾将飞秒量级误印。下列关于激光锁模技术与时间单位换算的表述，完全正确的是（　　）',
    options: [
      'A. 锁模锁定的是谐振腔内各【横模】之间的相位关系，且 $1\\text{ fs} = 10^{-13}\\text{ s}$',
      'B. 锁模锁定的是谐振腔内各【纵模】之间的相位关系，脉冲重复频率 $f_{\\text{rep}} = \\frac{c}{2L\'}$，且 $1\\text{ fs} = 10^{-15}\\text{ s}$',
      'C. 锁模脉冲序列的重复频率与光学腔长 $L\'$ 成正比，脉宽与振荡带宽 $\\Delta\\nu_{\\text{osc}}$ 成正比',
      'D. 锁模锁定的是纵模，但 $1\\text{ fs} = 10^{-12}\\text{ s}$',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. 锁模锁定的是谐振腔内各【纵模】之间的相位关系，脉冲重复频率 $f_{\\text{rep}} = \\frac{c}{2L\'}$，且 $1\\text{ fs} = 10^{-15}\\text{ s}$',
    explanation:
      '【双料必考避坑】① 锁模锁的是等间隔的**纵模**相位（不是横模）；② 重复频率 $f_{\\text{rep}} = c/(2L\')$ 与光学腔长成反比，脉宽 $\\tau_p \\approx 1/\\Delta\\nu_{\\text{osc}}$ 与振荡带宽成反比；③ $1\\text{ fs} = 10^{-15}\\text{ s}$（牢记纠正教材 P239 误印的 $10^{-13}\\text{ s}$）。',
    isHighYield: true,
    pitfallTag: '教材P239勘误：1fs=10⁻¹⁵s',
    linkedKpIds: ['laser-kp-7-2'],
    linkedFormulaIds: ['laser-f-7-2-1'],
  },
  {
    id: 'laser-ex-7-3',
    subject: 'laser',
    chapterId: 'laser-ch7',
    type: 'calculation',
    title: '主动锁模激光器最短脉冲宽度计算（Exam B 计算题 1）',
    question:
      '某主动锁模 Nd:YAG 固体激光器有效振荡增益带宽为 $\\Delta\\nu_{\\text{osc}} = 120\\text{ GHz}$，谐振腔光学腔长 $L\' = 341\\text{ mm}$。试计算理想锁模状态下输出超短脉冲序列的单脉冲最短宽度 $\\tau_p$（单位：ps，保留两位小数）。',
    expectedNumeric: {
      value: 8.33,
      unit: 'ps',
      tolerancePercent: 1,
    },
    answerText: '$8.33\\text{ ps}$',
    explanation:
      '由理想锁模特征关系：$$\\tau_p \\approx \\frac{1}{\\Delta\\nu_{\\text{osc}}} = \\frac{1}{120\\times 10^9\\text{ Hz}} \\approx 8.33\\times 10^{-12}\\text{ s} = 8.33\\text{ ps}$$同时脉冲间隔 $\\Delta t = \\frac{2L\'}{c} \\approx 2.273\\text{ ns}$，重复频率 $f_{\\text{rep}} = \\Delta\\nu_q \\approx 439.88\\text{ MHz}$，同时起振纵模数 $N = \\Delta\\nu_{\\text{osc}}/\\Delta\\nu_q \\approx 273$ 个。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-7-2'],
    linkedFormulaIds: ['laser-f-7-2-1'],
  },
  {
    id: 'laser-ex-7-4',
    subject: 'laser',
    chapterId: 'laser-ch7',
    type: 'single-choice',
    title: '克尔透镜自锁模（KLM）机理与寄生标准具消除',
    question:
      '在钛宝石飞秒自锁模（克尔透镜锁模，KLM）激光器中，以下关于锁模启动与腔内元件设计的说法正确的是（　　）',
    options: [
      'A. 克尔透镜效应（$n = n_0 + n_2 I$）使脉冲中心高光强部分产生自聚焦，配合光阑等效为超快可饱和吸收体；晶体端面切成布儒斯特角以消除寄生标准具效应',
      'B. 克尔自锁模不需要外界瞬间扰动即可在任意低功率连续状态下自发启动',
      'C. 为增强标准具纵模滤波，锁模晶体两端面应严格平行且垂直于光轴',
      'D. 主动锁模调制器应放置在谐振腔正中央以最大化带宽压缩',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 克尔透镜效应（$n = n_0 + n_2 I$）使脉冲中心高光强部分产生自聚焦，配合光阑等效为超快可饱和吸收体；晶体端面切成布儒斯特角以消除寄生标准具效应',
    explanation:
      '克尔透镜自聚焦配合硬光阑或软光阑使强脉冲中心低损耗通过而压窄脉宽，由于连续噪声不足以启动常需轻敲腔镜或加 SESAM 触发；腔内光学元件切布儒斯特角可消除垂直表面反射构成的寄生标准具对宽带纵模的窄化限制。',
    isHighYield: false,
    linkedKpIds: ['laser-kp-7-3'],
  },
  {
    id: 'laser-ex-7-5',
    subject: 'laser',
    chapterId: 'laser-ch7',
    type: 'derivation-check',
    title: '兰姆凹陷稳频与腔内倍频相位匹配检验',
    question:
      '关于激光稳频技术与非线性倍频（SHG）技术，下列物理判据表述正确的是（　　）',
    options: [
      'A. 兰姆凹陷稳频利用非均匀加宽介质中心频率 $\\nu_0$ 处输出功率的极大尖峰作为参考',
      'B. 二次谐波相位匹配条件 $\\Delta k = k_{2\\omega}-2k_\\omega = 0$ 等价于 $n(2\\omega) = n(\\omega)$，且因倍频效率正比于基频光强 $I_\\omega$，腔内倍频效率远高于腔外倍频',
      'C. 频率稳定度反映不同时间地点绝对频率的重复一致性（复现性）',
      'D. 倍频晶体越厚，即使相位严重失配 ($\\Delta k \\ne 0$) 转换效率也会持续单调增大',
    ],
    correctOptionIndex: 1,
    answerText:
      'B. 二次谐波相位匹配条件 $\\Delta k = k_{2\\omega}-2k_\\omega = 0$ 等价于 $n(2\\omega) = n(\\omega)$，且因倍频效率正比于基频光强 $I_\\omega$，腔内倍频效率远高于腔外倍频',
    explanation:
      '兰姆凹陷在 $\\nu_0$ 处是功率极小“凹陷”（反兰姆凹陷才是饱和吸收尖峰）；相位失配 $\\Delta k \\ne 0$ 时 $\\text{sinc}^2(\\Delta k l/2)$ 周期性振荡导致能量回流；唯有 $\\Delta k = 0$（即 $n(2\\omega)=n(\\omega)$）才能实现持续相长倍频。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-7-4'],
    linkedFormulaIds: ['laser-f-7-4-1'],
  },

  // =========================================================================
  // 第八章 典型激光应用 (laser-ch8)
  // =========================================================================
  {
    id: 'laser-ex-8-1',
    subject: 'laser',
    chapterId: 'laser-ch8',
    type: 'single-choice',
    title: '激光全息三维成像两阶段物理原理（Exam A 选择 10）',
    question:
      '在激光全息三维成像技术中，全息图的“记录”过程与“再现”过程所依据的物理光学原理依次是（　　）',
    options: [
      'A. 光的折射与光的反射',
      'B. 光的干涉与光的衍射',
      'C. 光的衍射与光的干涉',
      'D. 光的偏振与光的散射',
    ],
    correctOptionIndex: 1,
    answerText: 'B. 光的干涉与光的衍射',
    explanation:
      '第一步【干涉记录】：物光与参考光在干板上干涉形成条纹，明暗反差记录振幅、条纹位置疏密记录相位；第二步【衍射再现】：用原参考光照射全息图产生衍射，其中 $+1$ 级衍射光重现原物体三维波前。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-8-1'],
  },
  {
    id: 'laser-ex-8-2',
    subject: 'laser',
    chapterId: 'laser-ch8',
    type: 'single-choice',
    title: '激光通信外差相干探测优势（Exam B 选择 10）',
    question:
      '在激光通信接收端机中，采用本地激光混频的“外差相干探测”方式相较于直接强度探测，其核心优势在于（　　）',
    options: [
      'A. 可省去发射端的电-光调制器',
      'B. 使接收光学天线口径降为零',
      'C. 显著提高接收灵敏度和抗背景光干扰能力',
      'D. 将光载波直接转换为低频声波进行大气远距离传输',
    ],
    correctOptionIndex: 2,
    answerText: 'C. 显著提高接收灵敏度和抗背景光干扰能力',
    explanation:
      '外差探测通过本振光与信号光在光敏面混频产生固定中频拍频，借助高功率本振增益及极窄带中频电滤波器滤除宽谱背景杂散光，可接近量子散粒噪声极限，大幅提升接收灵敏度与抗干扰能力。',
    isHighYield: true,
    linkedKpIds: ['laser-kp-8-2'],
  },
  {
    id: 'laser-ex-8-3',
    subject: 'laser',
    chapterId: 'laser-ch8',
    type: 'calculation',
    title: '脉冲激光测距仪目标距离计算',
    question:
      '某军用脉冲激光测距机向远方目标发射窄脉冲激光，测得脉冲从发射到接收回波的往返渡越时间为 $T = 12\\,\\mu\\text{s}$。取真空/空气光速 $c = 3.0\\times 10^8\\text{ m/s}$，求目标距离 $R$（单位：m，保留整数）。',
    expectedNumeric: {
      value: 1800,
      unit: 'm',
      tolerancePercent: 1,
    },
    answerText: '$1800\\text{ m}$',
    explanation:
      '脉冲激光测距测量的是光脉冲往返 $2R$ 的渡越时间 $T$，因此：$$R = \\frac{c T}{2} = \\frac{3.0\\times 10^8\\text{ m/s} \\times 12\\times 10^{-6}\\text{ s}}{2} = 1800\\text{ m}$$千万不要漏除以 2！',
    isHighYield: false,
    linkedKpIds: ['laser-kp-8-3'],
    linkedFormulaIds: ['laser-f-8-3-1'],
  },
  {
    id: 'laser-ex-8-4',
    subject: 'laser',
    chapterId: 'laser-ch8',
    type: 'single-choice',
    title: '激光医学靶色基选择性光热作用与人眼安全波段',
    question:
      '关于激光在生物医学与安全防护中的波段特性，下列说法正确的是（　　）',
    options: [
      'A. 皮肤激光美容利用了黑色素、血红蛋白和水三大靶色基对不同波长激光的选择性吸收；$1.4\\sim 2.1\\,\\mu\\text{m}$ 被称为人眼安全波段',
      'B. $1064\\text{ nm}$ 近红外激光肉眼看不见，因此直射人眼不会损伤视网膜',
      'C. $\\text{CO}_2$ 激光 ($10.6\\,\\mu\\text{m}$) 可无损穿透角膜和晶状体直达视网膜',
      'D. Class 4 级激光属于绝对安全级别，无需佩戴任何激光防护眼镜',
    ],
    correctOptionIndex: 0,
    answerText:
      'A. 皮肤激光美容利用了黑色素、血红蛋白和水三大靶色基对不同波长激光的选择性吸收；$1.4\\sim 2.1\\,\\mu\\text{m}$ 被称为人眼安全波段',
    explanation:
      '$400\\sim 1400\\text{ nm}$ 光可穿过眼球屈光系统聚焦烧伤视网膜（故 $1064\\text{ nm}$ 极危险）；而 $1.4\\sim 2.1\\,\\mu\\text{m}$ 光主要被角膜与晶状体中的水体吸收，难以抵达视网膜，相对允许曝光量显著提高；Class 4 为最高危险级别。',
    isHighYield: false,
    linkedKpIds: ['laser-kp-8-4'],
  },
];
