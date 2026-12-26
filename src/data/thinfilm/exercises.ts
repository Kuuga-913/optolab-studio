import type { PracticeExercise } from '../../types/curriculum';

export const thinFilmExercises: PracticeExercise[] = [
  // =========================================================================
  // Chapter 1 Exercises
  // =========================================================================
  {
    id: 'tf-ex-1-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'single-choice',
    title: '光学图纸薄膜符号与内/外反射膜辨析（第一次作业）',
    question:
      '依据《薄膜光学与技术》光学制图规范及第一次作业要求，关于“内反射膜”与“外反射膜”的区别，下列说法正确的是（ ）。',
    options: [
      '外反射膜光从空气入射并反射回空气，符号斜线标注在光学表面面向基底的一侧；内反射膜光从介质内侧射向镀膜面并反射回介质内侧，符号斜线标注在面向空气的外侧',
      '外反射膜与内反射膜使用完全相同的直角三角形符号，仅靠文字区分',
      '内反射膜只能采用金属材料制作，外反射膜只能采用介质材料制作',
      '增透膜的图纸符号与高反膜完全一致，无需标注反射朝向',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确：外反射膜光在空气侧反射，斜线在基底侧；内反射膜光在基底内侧反射，斜线在空气侧。',
    explanation:
      '光学图纸中反射斜线（阴影线）画在“光不进入的背面”一侧，借此直观指明反射光位于哪一侧介质：外反射膜光从空气侧射入并反射，故阴影斜线位于基片内侧；内反射膜光在棱镜或透镜内部射向镀膜面并反射回玻璃内，故阴影斜线标在空气外侧。增透膜则一般以表面虚线或点划线区分。',
    isHighYield: false,
    linkedKpIds: ['tf-kp-1-1'],
    linkedFormulaIds: ['tf-f-1-1-1'],
  },
  {
    id: 'tf-ex-1-2',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'calculation',
    title: '空气-玻璃单界面正入射透射率计算（课件 1.3 例题）',
    question:
      '一束自然光从空气（$n_0 = 1.0$）垂直照射到折射率为 $n_1 = 1.5$ 的无吸收玻璃分界面上，求该单界面的功率透射率 $T$（以百分数 $\\%$ 表示）。',
    expectedNumeric: {
      value: 96,
      unit: '%',
      tolerancePercent: 1,
    },
    answerText: '$T = 96\\%$（$R = 4\\%$）',
    explanation:
      '正入射时 $s$ 波与 $p$ 波有效导纳均等于介质折射率：$\\eta_0 = 1.0,\\ \\eta_1 = 1.5$。单界面反射率 $R = \\left(\\frac{n_0 - n_1}{n_0 + n_1}\\right)^2 = \\left(\\frac{1.0 - 1.5}{1.0 + 1.5}\\right)^2 = (-0.2)^2 = 0.04 = 4\\%$。由无吸收能量守恒 $R + T = 1$，得 $T = 1 - 0.04 = 0.96 = 96\\%$。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-1-2', 'tf-kp-1-3'],
    linkedFormulaIds: ['tf-f-1-3-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：裸玻璃单界面正入射透射/反射率',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.5,
        angleDeg: 0,
        wavelengthMinNm: 400,
        wavelengthMaxNm: 700,
        probeWavelengthNm: 550,
        polarization: 'avg',
        layers: [],
      },
    },
  },
  {
    id: 'tf-ex-1-3',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'calculation',
    title: '空气-K9玻璃界面布儒斯特角计算',
    question:
      '光波从空气（$n_1 = 1.0$）斜入射到 K9 玻璃（$n_2 = 1.52$）表面，求反射光中 $p$ 偏振分量完全消失（$R_p = 0$）时的布儒斯特角 $\\theta_B$（单位：度，保留两位小数）。',
    expectedNumeric: {
      value: 56.66,
      unit: '°',
      tolerancePercent: 1,
    },
    answerText: '$56.66^\\circ$',
    explanation:
      '在布儒斯特角处 $\\eta_{1p} = \\eta_{2p}$，即 $\\theta_B + \\theta_2 = 90^\\circ$，满足 $\\tan\\theta_B = \\frac{n_2}{n_1} = \\frac{1.52}{1.0} = 1.52$。取反正切得 $\\theta_B = \\arctan(1.52) \\approx 56.6593^\\circ \\approx 56.66^\\circ$。若光反过来从 K9 玻璃内部射向空气，则布儒斯特角为 $\\arctan(1/1.52) \\approx 33.34^\\circ$，而全反射临界角为 $\\arcsin(1/1.52) \\approx 41.14^\\circ$。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-1-3', 'tf-kp-1-4'],
    linkedFormulaIds: ['tf-f-1-3-1', 'tf-f-1-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：56.66° 布儒斯特角下 Rp = 0',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 56.66,
        wavelengthMinNm: 400,
        wavelengthMaxNm: 700,
        probeWavelengthNm: 550,
        polarization: 'p',
        layers: [],
      },
    },
  },
  {
    id: 'tf-ex-1-4',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'calculation',
    title: '特征矩阵法计算单层 MgF2 薄膜透射率（课件 1.4 课堂练习）',
    question:
      'K9 玻璃基底（$n_g = 1.52$）上镀制单层 $\\text{MgF}_2$ 薄膜（$n_1 = 1.38$），物理厚度 $d = 100\\text{ nm}$。在空气中（$n_0 = 1.0$）以 $\\theta_0 = 0^\\circ$ 正入射，膜系无吸收，用特征矩阵法计算中心波长 $\\lambda_0 = 600\\text{ nm}$ 处的透射率 $T$（以 $\\%$ 表示，保留两位小数）。',
    expectedNumeric: {
      value: 98.69,
      unit: '%',
      tolerancePercent: 0.5,
    },
    answerText: '$98.69\\%$（$R \\approx 1.31\\%$）',
    explanation:
      '第一步求位相厚度：$\\delta_1 = \\frac{2\\pi}{\\lambda_0}n_1 d = \\frac{2\\pi \\times 1.38 \\times 100}{600} = 0.46\\pi \\approx 1.44513\\text{ rad}$（$82.8^\\circ$），得 $\\cos\\delta_1 \\approx 0.12533,\\ \\sin\\delta_1 \\approx 0.99211$。第二步算特征矩阵乘积：$\\begin{bmatrix}B\\\\C\\end{bmatrix} = \\begin{bmatrix}0.12533 & i(0.99211/1.38)\\\\i(1.38\\times 0.99211) & 0.12533\\end{bmatrix}\\begin{bmatrix}1\\\\1.52\\end{bmatrix} = \\begin{bmatrix}0.12533 + 1.09277i\\\\0.19051 + 1.36912i\\end{bmatrix}$。第三步代公式：$T = \\frac{4n_0 n_g}{|n_0 B + C|^2} = \\frac{4\\times 1.52}{|0.31584 + 2.46188i|^2} = \\frac{6.08}{6.16063} \\approx 0.986914 = 98.69\\%$（$R = 1 - T \\approx 1.31\\%$）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-1-5'],
    linkedFormulaIds: ['tf-f-1-5-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：K9 基底单层 MgF2 (100nm) @ 600nm',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 780,
        probeWavelengthNm: 600,
        polarization: 'avg',
        layers: [{ name: 'MgF2', n: 1.38, k: 0, physicalThicknessNm: 100 }],
      },
    },
  },
  {
    id: 'tf-ex-1-5',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'calculation',
    title: '高折射率 TiO2 薄膜透过率极大值反推折射率（第一次作业计算题）',
    question:
      '在玻璃基底（$n_g = 1.52$）上镀制 $\\text{TiO}_2$ 单层膜（其折射率范围已知为 $1.9 \\sim 2.5$），测得在 $\\lambda_0 = 550\\text{ nm}$ 处光谱透射率出现**极大值**。若已知薄膜物理厚度为 $d = 460\\text{ nm}$，求 $550\\text{ nm}$ 处 $\\text{TiO}_2$ 薄膜的折射率 $n$（保留两位小数）。',
    expectedNumeric: {
      value: 2.39,
      unit: '',
      tolerancePercent: 1,
    },
    answerText: '$n \\approx 2.39$（对应干涉级次 $m = 4$ 的 $\\lambda/2$ 虚设层）',
    explanation:
      '关键判据：因为 $n_{\\text{TiO}_2} > n_g > n_0$，若光学厚度为 $(2m+1)\\lambda_0/4$，则组合导纳 $Y = n^2/n_g > n_g$，产生的是反射率极大（透射率**极小**）！因此，透射率**极大值**必然对应半波长（虚设层）条件：$n d = m \\frac{\\lambda_0}{2}$（此时 $Y=n_g$，反射率回到裸玻璃最小值）。代入数值：$n = \\frac{m\\lambda_0}{2d} = \\frac{m \\times 550}{2 \\times 460} \\approx 0.59783 m$。结合范围 $1.9 \\le n \\le 2.5$ 逐一检验整数级次：$m=3 \\implies 1.79$（偏小）；$m=4 \\implies 2.3913$（符合！）；$m=5 \\implies 2.99$（偏大）。故 $n \\approx 2.39$。',
    isHighYield: true,
    pitfallTag: '高折射率薄膜透射极大对应 λ/2 而非 λ/4',
    linkedKpIds: ['tf-kp-1-6'],
    linkedFormulaIds: ['tf-f-1-6-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：460nm TiO2 (n=2.3913) 在 550nm 处呈现透射极大',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 400,
        wavelengthMaxNm: 750,
        probeWavelengthNm: 550,
        polarization: 'avg',
        layers: [{ name: 'TiO2 (460nm)', n: 2.3913, k: 0, physicalThicknessNm: 460 }],
      },
    },
  },
  {
    id: 'tf-ex-1-6',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    type: 'derivation-check',
    title: '特征矩阵在 λ/4 与 λ/2 处退化及折射率倒数不变性检验',
    question:
      '关于无吸收薄膜特征矩阵的特殊厚度性质及系统折射率不变性，下列推导结论**完全正确**的是（ ）。',
    options: [
      '当 $\\delta=(2m+1)\\pi/2$（$\\lambda/4$ 层）时主对角元为零且 $Y=\\eta_1^2/\\eta_s$；若将整个膜系所有折射率均取倒数，$R$ 和 $T$ 不变但反射相移发生 $\\pi$ 改变',
      '当 $\\delta=m\\pi$（$\\lambda/2$ 虚设层）时组合导纳 $Y=\\eta_s$，且反射光在全波段均不受该层影响',
      '`G|HLH|A` 三层 $\\lambda/4$ 膜系的组合导纳为 $Y = n_L^2 n_H^2 / n_g$',
      '若膜系所有折射率同乘常数 $2$，则透射率不变而反射率增大为原来的 $4$ 倍',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '逐项核验：A 正确，$\\lambda/4$ 层使 $\\cos\\delta=0,\\ \\sin\\delta=\\pm 1$，于是 $Y=\\eta_1^2/\\eta_s$；所有折射率取倒数使有效导纳取倒数，相当于 $r \\to -r$，故 $R=|r|^2$ 与 $T$ 不变，仅反射波多出 $\\pi$ 相位跃变。B 错误，虚设层仅在设计中心波长 $\\lambda_0$ 处使 $M_{\\lambda/2}=\\pm I$（对相邻波段仍有明显色散贡献）。C 错误，`G|HLH|A` 按空气侧 $1\\to 3$ 为 H, L, H，由奇数层公式得 $Y = n_H^4 / (n_L^2 n_g)$。D 错误，折射率加倍不变性保证 $R, T$ 与反射相位全部严格不变。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-1-5', 'tf-kp-1-6'],
    linkedFormulaIds: ['tf-f-1-5-1', 'tf-f-1-6-1'],
  },

  // =========================================================================
  // Chapter 2 Exercises
  // =========================================================================
  {
    id: 'tf-ex-2-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'single-choice',
    title: '矢量作图法的前提条件与旋转规则（第二次作业问答题）',
    question:
      '利用矢量作图法分析减反射膜时，下列说法完全符合课程规定与前提假设的是（ ）。',
    options: [
      '前提是膜层无吸收且忽略膜层内的多次反射；作图时 $r_k>0$ 指向原点、$r_k<0$ 离开原点，相邻矢量夹角 $2\\delta_j$ 按逆时针旋转（不另加半波跃变 $\\pi$）',
      '前提是各层光学厚度必须为 $\\lambda_0/4$；作图时按导纳图一样顺时针旋转',
      '界面上的半波跃变 $\\pi$ 必须额外叠加到相邻矢量的夹角 $2\\delta_j$ 上，才能体现光疏到光密的相移',
      '矢量作图法适用于任意高反射介质周期膜系的精确求解',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '第二次作业第 2 题明确考查矢量作图法的两大前提（无吸收 + 仅单次反射）与两条作图规定（$r_k$ 正指向原点、负离开原点；夹角 $2\\delta_j$ 逆时针旋转）。由于 $r_k = (n_{k-1}-n_k)/(n_{k-1}+n_k)$ 的正负号已内含界面 $\\pi$ 相移，不可再人为多加 $\\pi$；另外导纳图才是顺时针旋转，矢量图是逆时针。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-2-1', 'tf-kp-2-5'],
    linkedFormulaIds: ['tf-f-2-1-1'],
  },
  {
    id: 'tf-ex-2-2',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'calculation',
    title: '矢量法计算三层减反膜中心波长反射率（课件 2.1 例题）',
    question:
      '空气中（$n_0=1.0$）玻璃基片（$n_4=1.52$）上依次镀制三层膜（从空气侧到基片侧分别为 $n_1=1.38,\\ n_2=1.90,\\ n_3=1.65$），对应中心波长 $\\lambda_0=520\\text{ nm}$ 的光学厚度分别为 $\\lambda_0/4,\\ \\lambda_0/2,\\ \\lambda_0/4$。按课件矢量作图法（取界面的 $r_1\\approx -0.16,\\ r_2\\approx -0.16,\\ r_3\\approx +0.07,\\ r_4\\approx +0.04$）求 $\\lambda=520\\text{ nm}$ 处的近似反射率 $R$（以 $\\%$ 表示）。',
    expectedNumeric: {
      value: 0.09,
      unit: '%',
      tolerancePercent: 10,
    },
    answerText: '$R \\approx 0.09\\%$（合矢量 $|r| \\approx 0.03$）',
    explanation:
      '在中心波长 $\\lambda = 520\\text{ nm}$ 处，各层往返位相滞后为 $2\\delta_1 = \\pi,\\ 2\\delta_2 = 2\\pi,\\ 2\\delta_3 = \\pi$。按矢量叠加式 $r \\approx r_1 + r_2 e^{-i\\pi} + r_3 e^{-i(\\pi+2\\pi)} + r_4 e^{-i(\\pi+2\\pi+\\pi)} = r_1 - r_2 - r_3 + r_4$。代入课件数值：$r \\approx -0.16 - (-0.16) - 0.07 + 0.04 = -0.03$，故反射率 $R \\approx |r|^2 = (-0.03)^2 = 0.0009 = 0.09\\%$。（精确特征矩阵计算为 $0.094\\%$，两者高度吻合）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-2-1'],
    linkedFormulaIds: ['tf-f-2-1-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：课件 2.1 三层减反膜 @ 520nm',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 720,
        probeWavelengthNm: 520,
        polarization: 'avg',
        layers: [
          { name: 'n1=1.38 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 520 / (4 * 1.38) },
          { name: 'n2=1.90 (λ0/2)', n: 1.9, k: 0, physicalThicknessNm: 520 / (2 * 1.9) },
          { name: 'n3=1.65 (λ0/4)', n: 1.65, k: 0, physicalThicknessNm: 520 / (4 * 1.65) },
        ],
      },
    },
  },
  {
    id: 'tf-ex-2-3',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'pitfall-trap',
    title: '有效界面法中的“缓冲层”与“虚设层”对比陷阱（第二次作业）',
    question:
      '在光学薄膜设计中，同学们经常将“虚设层（Absentee Layer）”与有效界面法中的“缓冲层（Buffer Layer）”混为一谈。关于二者的本质区别，下列描述**正确**的是（ ）。',
    options: [
      '虚设层要求光学厚度为 $\\lambda_0/2$ 整数倍（厚度固定），仅折射率可作设计变量；缓冲层则是其任一侧反射率为 $0$，因而该层厚度与折射率都可任意改变而不影响中心波长总反射率',
      '缓冲层必须满足光学厚度等于 $\\lambda_0/2$，虚设层光学厚度必须等于 $\\lambda_0/4$',
      '虚设层只存在于高反膜中，缓冲层只存在于单层增透膜中',
      '二者在任何波长下都不会影响膜系的透射率光谱',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '课件 2.2 第 20 页明确对比了两种“不影响中心波长透射率”的膜层：1. 虚设层：条件是光学厚度 $nd = m\\lambda_0/2$（厚度受死约束，不可任意变），提供折射率及偏离 $\\lambda_0$ 时的色散/宽带调节自由度。2. 缓冲层：条件是其任意一侧等效界面的反射率 $R_1=0$ 或 $R_2=0$，代入 Smith 公式 $T = \\frac{(1-R_1)(1-R_2)}{(1-\\sqrt{R_1R_2})^2 + 4\\sqrt{R_1R_2}\\sin^2\\theta}$ 后可见与厚度 $\\delta$ 有关的 $\\sin^2\\theta$ 项系数直接归零，因此其厚度与折射率皆可任意选择而不影响总反射/透射率。',
    isHighYield: true,
    pitfallTag: '混淆缓冲层（一侧 R=0）与虚设层（nd=λ/2）',
    linkedKpIds: ['tf-kp-2-2'],
    linkedFormulaIds: ['tf-f-2-2-1'],
  },
  {
    id: 'tf-ex-2-4',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'derivation-check',
    title: '对称膜系 (pqp)^s 等效折射率 E 与通带/截止带判据',
    question:
      '将对称三层膜系 $(pqp)$ 重复堆叠 $s$ 个周期组成 $(pqp)^s$，关于其等效折射率 $E$、等效位相厚度 $\\Gamma_{\\text{total}}$ 以及通带/截止带判断，下列说法正确的是（ ）。',
    options: [
      '增加周期数 $s$ 时等效折射率 $E$ 保持不变，总等效位相厚度变为 $s\\Gamma$；当 $|M_{11}| \\le 1$ 时为通带（$E$ 为实数），当 $|M_{11}| > 1$ 时为截止带（$E$ 为纯虚数）',
      '增加周期数 $s$ 会使等效折射率成比例增大为 $sE$，而等效位相厚度 $\\Gamma$ 保持不变',
      '只要膜系各层无吸收，其等效折射率 $E$ 在所有波段都必然是正实数',
      '在截止带内 $|M_{11}| < 1$，光波无衰减地穿过整个周期膜系',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '由特征矩阵幂方性质可知，对称单层形式矩阵 $M(\\Gamma, E)$ 自乘 $s$ 次后结果为 $M(s\\Gamma, E)$，即**周期数只线性放大等效位相厚度 $s\\Gamma$，完全不改变等效折射率 $E$**。当 $|M_{11}| \\le 1$ 时，$\\Gamma = \\arccos(M_{11})$ 为实数，$E=\\sqrt{M_{21}/M_{12}}$ 为实数（通带）；当 $|M_{11}| > 1$ 时，$\\Gamma$ 成为复数，$E$ 变为纯虚数（高反截止带，在带内呈现强衰减和高反射）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-2-3'],
    linkedFormulaIds: ['tf-f-2-3-1'],
  },
  {
    id: 'tf-ex-2-5',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'calculation',
    title: '导纳图解法计算四层减反射膜反射率（第二次作业计算第 3 题）',
    question:
      '空气中（$n_0=1.0$）玻璃基底（$n_s=1.52$）上镀制四层减反膜：`S | SiO2(λ0/4) Al2O3(λ0/4) ZrO2(λ0/2) MgF2(λ0/4) | A`，各层折射率分别为 $n_{\\text{SiO}_2}=1.46,\\ n_{\\text{Al}_2\\text{O}_3}=1.62,\\ n_{\\text{ZrO}_2}=1.98,\\ n_{\\text{MgF}_2}=1.38$。用导纳图解法求中心波长 $\\lambda_0$ 处的反射率 $R$（以 $\\%$ 表示，保留四位小数）。',
    expectedNumeric: {
      value: 0.00764,
      unit: '%',
      tolerancePercent: 5,
    },
    answerText: '$R \\approx 0.0076\\%$（组合导纳 $Y \\approx 1.01763$）',
    explanation:
      '在导纳图上从基底导纳 $Y_0 = n_s = 1.52$ 出发，按膜层镀膜顺序顺时针追迹：1. 经过 $\\text{SiO}_2(\\lambda_0/4)$：沿实轴半圆到达 $Y_1 = \\frac{1.46^2}{1.52} \\approx 1.402368$；2. 经过 $\\text{Al}_2\\text{O}_3(\\lambda_0/4)$：到达 $Y_2 = \\frac{1.62^2}{1.4023684} \\approx 1.871405$；3. 经过 $\\text{ZrO}_2(\\lambda_0/2)$：绕行整圆周回到原点（虚设层），$Y_3 = Y_2 \\approx 1.871405$；4. 经过 $\\text{MgF}_2(\\lambda_0/4)$：到达 $Y_4 = \\frac{1.38^2}{1.871405} \\approx 1.017631$。代入反射率公式：$R = \\left(\\frac{1.0 - 1.017631}{1.0 + 1.017631}\\right)^2 \\approx 0.00007636 = 0.00764\\%$（几乎实现零反射！）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-2-4', 'tf-kp-3-3'],
    linkedFormulaIds: ['tf-f-2-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：HW2 计算3 四层宽带减反膜（注意层序为 MgF2→ZrO2→Al2O3→SiO2）',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 780,
        probeWavelengthNm: 550,
        polarization: 'avg',
        layers: [
          { name: 'MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
          { name: 'ZrO2 (λ0/2)', n: 1.98, k: 0, physicalThicknessNm: 550 / (2 * 1.98) },
          { name: 'Al2O3 (λ0/4)', n: 1.62, k: 0, physicalThicknessNm: 550 / (4 * 1.62) },
          { name: 'SiO2 (λ0/4)', n: 1.46, k: 0, physicalThicknessNm: 550 / (4 * 1.46) },
        ],
      },
    },
  },
  {
    id: 'tf-ex-2-6',
    subject: 'thinfilm',
    chapterId: 'tf-ch2',
    type: 'pitfall-trap',
    title: '导纳图追迹方向与实轴交点常见误区（课件 2.4 易错点）',
    question:
      '运用导纳图解技术分析膜系 `G|HL|A`（基底 $n_g=1.52,\\ n_H=2.3,\\ n_L=1.46$，均为 $\\lambda_0/4$ 厚）时，下列说法**错误**的是（ ）。',
    options: [
      '与实轴的交点（$\\alpha$ 和 $n^2/\\alpha$）一定就是任意膜厚薄膜的最终组合导纳',
      '导纳轨迹从基底导纳 $1.52$ 出发，随光学厚度增加在复导纳平面上沿顺时针方向绕圆弧追迹',
      '先经过 $H(\\lambda_0/4)$ 后导纳到达 $2.3^2/1.52 \\approx 3.48$，再经过 $L(\\lambda_0/4)$ 到达 $1.46^2/3.48 \\approx 0.61$',
      '最终组合导纳为 $0.61$，其空气界面反射率 $((1-0.61)/(1+0.61))^2 \\approx 5.8\\%$ 高于裸基底 $4.26\\%$，故该结构起增反作用而非减反',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 错误（即本题要识别的陷阱）：只有“沿圆弧顺时针追迹至对应厚度停下的圆弧终点”才是组合导纳！',
    explanation:
      '课件 2.4 第 12 页特别加红提示：“注：与实轴交点并不一定是组合导纳，圆弧终点才是！”例如当膜层光学厚度为 $\\lambda_0/2$ 时，虽然 $n^2/\\alpha$ 也是该圆与实轴的交点，但轨迹走完半圆后会继续沿下半圆回到起点 $\\alpha$（即虚设层终点是 $\\alpha$ 而非 $n^2/\\alpha$）；若膜厚是非 $\\lambda/4$ 倍数，终点甚至不在实轴上而在复平面内。',
    isHighYield: true,
    pitfallTag: '误将导纳圆实轴交点直接当作终点组合导纳',
    linkedKpIds: ['tf-kp-2-4', 'tf-kp-2-5'],
    linkedFormulaIds: ['tf-f-2-4-1'],
  },

  // =========================================================================
  // Chapter 3 Exercises
  // =========================================================================
  {
    id: 'tf-ex-3-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'calculation',
    title: '单层 MgF2 薄膜在 λ0/4 处的反射率计算（第二次作业计算第 1 题）',
    question:
      '光从空气（$n_0 = 1.0$）垂直入射到玻璃基底（$n_s = 1.52$）表面，镀单层 $\\text{MgF}_2$ 膜（$n_1 = 1.38$）后，求当膜层光学厚度 $nd = \\lambda_0/4$ 时，中心波长 $\\lambda_0$ 处的反射率 $R$（以 $\\%$ 表示，保留两位小数）。',
    expectedNumeric: {
      value: 1.26,
      unit: '%',
      tolerancePercent: 2,
    },
    answerText: '$nd = \\lambda_0/4$ 时 $R \\approx 1.26\\%$（$nd = \\lambda_0/2$ 时 $R \\approx 4.26\\%$）',
    explanation:
      '（1）当 $nd = \\lambda_0/4$ 时，应用 $\\lambda/4$ 法则得组合导纳 $Y = \\frac{n_1^2}{n_s} = \\frac{1.38^2}{1.52} \\approx 1.252895$，反射率 $R = \\left(\\frac{1.0 - 1.252895}{1.0 + 1.252895}\\right)^2 \\approx 0.012601 = 1.26\\%$。（2）拓展对比：若 $nd = \\lambda_0/2$（虚设层），$Y = n_s = 1.52$，反射率回到裸玻璃值 $R = \\left(\\frac{1 - 1.52}{1 + 1.52}\\right)^2 \\approx 4.26\\%$。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-1'],
    linkedFormulaIds: ['tf-f-3-1-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：HW2 计算1 单层 MgF2 (λ0/4 @ 550nm)',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 760,
        probeWavelengthNm: 550,
        polarization: 'avg',
        layers: [{ name: 'MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) }],
      },
    },
  },
  {
    id: 'tf-ex-3-2',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'derivation-check',
    title: '双层 λ/4–λ/4 减反膜完全消反条件推导（第 1、2 次作业必考）',
    question:
      '空气（$n_0$）中在玻璃基底（$n_s$）上镀制双层 $\\lambda_0/4$–$\\lambda_0/4$ 减反射膜，靠近空气的外层折射率为 $n_1$，靠近基底的内层折射率为 $n_2$。要使波长 $\\lambda_0$ 处实现完全零反射（$R=0$），$n_1$ 与 $n_2$ 必须满足的精确关系式是（ ）。',
    options: [
      '$\\frac{n_2}{n_1} = \\sqrt{\\frac{n_s}{n_0}}$',
      '$\\frac{n_1}{n_2} = \\sqrt{\\frac{n_s}{n_0}}$',
      '$n_1 \\cdot n_2 = \\sqrt{n_0 n_s}$',
      '$n_1 + n_2 = n_0 + n_s$',
    ],
    correctOptionIndex: 0,
    answerText: '$n_2 / n_1 = \\sqrt{n_s / n_0}$（外低内高）',
    explanation:
      '从基底侧往空气侧依次应用两次 $\\lambda/4$ 导纳变换：先过靠基底的第 2 层得 $Y_2 = n_2^2/n_s$，再过靠空气的第 1 层得总组合导纳 $Y = n_1^2/Y_2 = \\frac{n_1^2 n_s}{n_2^2}$。令零反射条件 $Y = n_0$，移项即得 $\\left(\\frac{n_2}{n_1}\\right)^2 = \\frac{n_s}{n_0} \\implies \\frac{n_2}{n_1} = \\sqrt{\\frac{n_s}{n_0}}$。记住“外低内高”，对 $n_s > n_0$ 必有 $n_2 > n_1$。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-2'],
    linkedFormulaIds: ['tf-f-3-2-1'],
  },
  {
    id: 'tf-ex-3-3',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'calculation',
    title: 'S|M 2H L|A 三层减反膜及平板双面镀膜总透射率计算（第二次作业计算第 2 题）',
    question:
      '对于无吸收膜系 `S | M 2H L | A`，设计波长 $\\lambda_0 = 530\\text{ nm}$，各折射率为 $n_M=1.62,\\ n_H=2.0,\\ n_L=1.38,\\ n_s=1.52,\\ n_0=1.0$。若在平板玻璃**两面**均镀制该膜系（忽略基板吸收，前后表面间非相干叠加），求 $\\lambda_0$ 处该平板玻璃的双面总透射率 $T_{\\text{2-side}}$（以 $\\%$ 表示，保留两位小数）。',
    expectedNumeric: {
      value: 99.52,
      unit: '%',
      tolerancePercent: 0.5,
    },
    answerText: '$99.52\\%$（单面 $R_1 = 0.240\\%$，$T_1 = 99.76\\%$，单面镀膜板 $T_{\\text{1-side}} = 95.52\\%$）',
    explanation:
      '1. 单面特征计算：膜系 `S|M 2H L|A` 从基底出发依次经 $M(\\lambda_0/4)$ 得 $Y_M = 1.62^2/1.52 = 1.726579$；经 $2H(\\lambda_0/2$ 虚设层$)$ 导纳不变仍为 $1.726579$；经 $L(\\lambda_0/4)$ 得 $Y = 1.38^2/1.726579 = 1.102990$。2. 单面反射/透射率：$R_1 = \\left(\\frac{1 - 1.102990}{1 + 1.102990}\\right)^2 = 0.0023984 \\approx 0.240\\%$，$T_1 = 1 - R_1 = 0.9976016$。3. 平板双面镀膜（非相干多反射求和）：$T_{\\text{2-side}} = \\frac{T_1^2}{1 - R_1^2} = \\frac{1 - R_1}{1 + R_1} = \\frac{0.9976016}{1.0023984} = 0.995215 = 99.52\\%$。（若仅一面镀膜，背面裸玻璃 $R_2=0.04258,\\ T_2=0.95742$，则 $T_{\\text{1-side}} = \\frac{T_1 T_2}{1-R_1 R_2} = 95.52\\%$）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-1', 'tf-kp-3-2'],
    linkedFormulaIds: ['tf-f-3-1-1', 'tf-f-3-2-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：HW2 计算2 S|M 2H L|A (530nm)',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 760,
        probeWavelengthNm: 530,
        polarization: 'avg',
        layers: [
          { name: 'L (1.38, λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 530 / (4 * 1.38) },
          { name: '2H (2.00, λ0/2)', n: 2.0, k: 0, physicalThicknessNm: 530 / (2 * 2.0) },
          { name: 'M (1.62, λ0/4)', n: 1.62, k: 0, physicalThicknessNm: 530 / (4 * 1.62) },
        ],
      },
    },
  },
  {
    id: 'tf-ex-3-4',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'pitfall-trap',
    title: '减反膜层序反转陷阱与 V 型 / W 型结构功能区分',
    question:
      '某同学在仿真软件输入膜系 `S | M 2H L | A` 时，误将膜层数组按 `[M, 2H, L]`（从入射空气侧排到基底侧）输入，导致中心波长反射率飙升至 $12.5\\%$ 而非 $0.24\\%$。下列关于层序与膜层分工的纠正说明正确的是（ ）。',
    options: [
      '仿真引擎按“入射介质→基底”顺序排列膜层，故 `S | M 2H L | A` 必须输入 `[L, 2H, M]`；且其中 `L` 为中心消反外层，`2H` 为用于展宽波段的虚设层',
      '`S | M 2H L | A` 中 `M` 靠近空气，`L` 靠近基底，所以必须输入 `[M, 2H, L]`',
      'W 型减反膜（$\\lambda/4$–$\\lambda/2$）能比 V 型膜在中心波长获得更低的理论反射率',
      'Willey 公式表明提高最外层折射率 $L$ 可显著降低超宽带平均反射率',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '膜系字符串记法 `S | M 2H L | A` 习惯把基底 `S` 写在最左边、空气 `A` 写在最右边（镀膜工艺顺序），而转移矩阵是从空气 `A` ($j=1$) 乘向基底 `S` ($j=K$)，因此按入射侧起算的输入数组是 `[L, 2H, M]`！实测对比：`[L, 2H, M]` 给出 $R=0.24\\%$，颠倒为 `[M, 2H, L]` 则给出 $R=12.51\\%$，相差五十倍以上。',
    isHighYield: true,
    pitfallTag: 'S|...|A 膜系字符串与入射顺序 [j=1..K] 写反',
    linkedKpIds: ['tf-kp-3-2', 'tf-kp-3-3'],
    linkedFormulaIds: ['tf-f-3-2-1', 'tf-f-3-3-1'],
  },
  {
    id: 'tf-ex-3-5',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'calculation',
    title: 'MacNeille 棱镜偏振分束镜（PBS）布儒斯特角计算',
    question:
      '设计胶合于 K9 玻璃棱镜（$n_0 = 1.52$）斜面的交替多层膜偏振分束镜（PBS），选用高折射率材料 $\\text{TiO}_2$（$n_H = 2.35$）和低折射率材料 $\\text{MgF}_2$（$n_L = 1.38$）。求使所有界面满足层间布儒斯特条件（$R_p = 0$）时棱镜内的最佳入射角 $\\theta_0$（单位：度，保留两位小数）。',
    expectedNumeric: {
      value: 51.52,
      unit: '°',
      tolerancePercent: 1,
    },
    answerText: '$51.52^\\circ$',
    explanation:
      '令高、低折射率膜层对 $p$ 偏振光有效导纳相等 $\\eta_{Hp} = \\eta_{Lp}$，联立折射定律得 MacNeille 公式：$\\sin\\theta_0 = \\frac{n_H n_L}{n_0\\sqrt{n_H^2 + n_L^2}} = \\frac{2.35 \\times 1.38}{1.52 \\times \\sqrt{2.35^2 + 1.38^2}} = \\frac{3.243}{1.52 \\times 2.72523} \\approx 0.782889$。求反正弦得 $\\theta_0 = \\arcsin(0.782889) \\approx 51.524^\\circ \\approx 51.52^\\circ$。（若要令 $\\theta_0 = 45^\\circ$，需选用更高折射率的重火石棱镜 $n_0 \\approx 1.683$）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-4'],
    linkedFormulaIds: ['tf-f-3-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：51.52° 入射下 K9 棱镜 PBS (Rp=0, Rs 高反)',
      params: {
        incidentIndex: 1.52,
        substrateIndex: 1.52,
        angleDeg: 51.52,
        wavelengthMinNm: 450,
        wavelengthMaxNm: 700,
        probeWavelengthNm: 550,
        polarization: 'avg',
        layers: [
          { name: 'TiO2 (H)', n: 2.35, k: 0, physicalThicknessNm: 68 },
          { name: 'MgF2 (L)', n: 1.38, k: 0, physicalThicknessNm: 145 },
          { name: 'TiO2 (H)', n: 2.35, k: 0, physicalThicknessNm: 68 },
          { name: 'MgF2 (L)', n: 1.38, k: 0, physicalThicknessNm: 145 },
          { name: 'TiO2 (H)', n: 2.35, k: 0, physicalThicknessNm: 68 },
        ],
      },
    },
  },
  {
    id: 'tf-ex-3-6',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'single-choice',
    title: '金属反射膜缺陷诊断与紫外/银镜/增反改善工艺',
    question:
      '关于金属反射膜的性能局限与工程改善措施，下列方案设计**完全正确**的是（ ）。',
    options: [
      '深紫外铝镜使用 $\\text{MgF}_2$ 或 $\\text{LiF}$ 作保护膜并在高真空高速沉积；银镜采用“基底|$\\text{Al}_2\\text{O}_3$|Ag|$\\text{Al}_2\\text{O}_3$|$\\text{SiO}$”兼顾粘附与防潮；铝镜表面加镀“外高内低”的 $\\lambda_0/4$ 介质膜对提升反射率',
      '深紫外铝镜应优先镀 $\\text{SiO}$ 保护膜以防止铝层氧化',
      '为防止银层脱落，应直接在玻璃上镀 $\\text{SiO}$ 作粘附层，最外层镀 $\\text{Al}_2\\text{O}_3$ 作防潮层',
      '金属表面加镀 $\\lambda_0/4$ 介质增反膜时，必须使低折射率层靠空气、高折射率层贴近金属',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '逐项排查：紫外铝镜不能用 $\\text{SiO}$（$\\text{SiO}$ 在深紫外有强烈吸收），必须用 $\\text{MgF}_2$ 或 $\\text{LiF}$，且需低气压、高蒸发速率（$>40\\text{ nm/s}$）防氧化。银镜保护中 $\\text{Al}_2\\text{O}_3$ 粘附极好但不防潮，$\\text{SiO}$ 防潮但粘附差，因此正确的三明治夹心保护结构是 `玻璃 | Al2O3 | Ag | Al2O3 | SiO`。金属表面镀一对 $\\lambda_0/4$ 介质膜后的导纳为 $Y = (n_1/n_2)^2(n-ik)$（1 靠空气，2 靠金属），只有外高内低（$n_1>n_2$）使倍率 $>1$ 才能提高反射率。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-5'],
    linkedFormulaIds: ['tf-f-3-5-1'],
  },
  {
    id: 'tf-ex-3-7',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'calculation',
    title: '多层介质高反膜 G|(HL)^3 H|A 反射率计算（第三次作业核心题型）',
    question:
      '空气中（$n_0=1.0$）K9 玻璃基底（$n_s=1.52$）上镀制周期介质高反膜 `G | (HL)^3 H | A`，已知 $n_H = 2.35,\\ n_L = 1.38$，设计中心波长 $\\lambda_0 = 600\\text{ nm}$，膜系无吸收且正入射。求 $\\lambda_0$ 处的峰值反射率 $R$（以 $\\%$ 表示，保留两位小数）。',
    expectedNumeric: {
      value: 95.59,
      unit: '%',
      tolerancePercent: 0.5,
    },
    answerText: '$R = 95.59\\%$（$Y \\approx 88.598$，$T \\approx 4.41\\%$）',
    explanation:
      '`(HL)^3 H` 共 $2p+1 = 7$ 层 $\\lambda_0/4$ 膜（$p=3$）。由 $\\lambda/4$ 法则得组合导纳：$Y = \\frac{n_H^{2p+2}}{n_s n_L^{2p}} = \\frac{2.35^8}{1.52 \\times 1.38^6} = \\frac{929.8749}{1.52 \\times 6.90434} \\approx 88.59818$。代入空气入射反射率公式：$R = \\left(\\frac{1.0 - 88.59818}{1.0 + 88.59818}\\right)^2 = \\left(\\frac{-87.59818}{89.59818}\\right)^2 \\approx 0.9558545 = 95.59\\%$，透射率 $T = 1 - R \\approx 4.41\\%$。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-6'],
    linkedFormulaIds: ['tf-f-3-6-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：G|(HL)^3 H|A 高反膜 (nH=2.35, nL=1.38, λ0=600nm)',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 380,
        wavelengthMaxNm: 900,
        probeWavelengthNm: 600,
        polarization: 'avg',
        layers: [
          { name: 'H (2.35)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
          { name: 'L (1.38)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
          { name: 'H (2.35)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
          { name: 'L (1.38)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
          { name: 'H (2.35)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
          { name: 'L (1.38)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
          { name: 'H (2.35)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
        ],
      },
    },
  },
  {
    id: 'tf-ex-3-8',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'calculation',
    title: 'G|(HL)^4 H|A 在 g=3 次级反射带的波长宽度计算（课件 3.3 原题）',
    question:
      '已知周期高反膜系 `G / (HL)^4 H / A`，其中 $n_H = 2.35,\\ n_L = 1.38,\\ n_g = 1.52,\\ n_0 = 1.0,\\ \\theta_0 = 0^\\circ,\\ \\lambda_0 = 1200\\text{ nm}$（无吸收）。求在 $g = 3$ 次级反射带处的**反射波长宽度** $\\Delta\\lambda_{g=3}$（单位：$\\text{nm}$，保留两位小数）。',
    expectedNumeric: {
      value: 44.8,
      unit: 'nm',
      tolerancePercent: 1,
    },
    answerText: '约 $44.80\\text{ nm}$（近似式 $2\\lambda_0\\Delta g/9 \\approx 44.66\\text{ nm}$；波数宽度 $2\\Delta g \\approx 0.3350$）',
    explanation:
      '1. 先求半波数带宽：$\\Delta g = \\frac{2}{\\pi}\\arcsin\\left(\\frac{n_H - n_L}{n_H + n_L}\\right) = \\frac{2}{\\pi}\\arcsin\\left(\\frac{2.35 - 1.38}{2.35 + 1.38}\\right) = \\frac{2}{\\pi}\\arcsin(0.260054) \\approx 0.1674805$，波数总宽 $2\\Delta g \\approx 0.33496$（与周期数 $p=4$ 无关！）。2. $g=3$ 处次级反射带位于 $g \\in [3-\\Delta g,\\ 3+\\Delta g]$，对应精确波长范围为 $\\left[\\frac{1200}{3.16748},\\ \\frac{1200}{2.83252}\\right] = [378.85\\text{ nm},\\ 423.65\\text{ nm}]$。3. 相减得精确波长宽度 $\\Delta\\lambda_{g=3} = \\frac{2\\lambda_0\\Delta g}{9 - \\Delta g^2} \\approx 44.80\\text{ nm}$（若用近似公式 $\\frac{2\\lambda_0\\Delta g}{9}$ 得 $44.66\\text{ nm}$）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-3-6'],
    linkedFormulaIds: ['tf-f-3-6-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：G|(HL)^4 H|A (λ0=1200nm) 主带与 400nm(g=3) 次级反射带',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 340,
        wavelengthMaxNm: 1500,
        probeWavelengthNm: 400,
        polarization: 'avg',
        layers: [
          { name: 'H', n: 2.35, k: 0, physicalThicknessNm: 1200 / (4 * 2.35) },
          { name: 'L', n: 1.38, k: 0, physicalThicknessNm: 1200 / (4 * 1.38) },
          { name: 'H', n: 2.35, k: 0, physicalThicknessNm: 1200 / (4 * 2.35) },
          { name: 'L', n: 1.38, k: 0, physicalThicknessNm: 1200 / (4 * 1.38) },
          { name: 'H', n: 2.35, k: 0, physicalThicknessNm: 1200 / (4 * 2.35) },
          { name: 'L', n: 1.38, k: 0, physicalThicknessNm: 1200 / (4 * 1.38) },
          { name: 'H', n: 2.35, k: 0, physicalThicknessNm: 1200 / (4 * 2.35) },
          { name: 'L', n: 1.38, k: 0, physicalThicknessNm: 1200 / (4 * 1.38) },
          { name: 'H', n: 2.35, k: 0, physicalThicknessNm: 1200 / (4 * 2.35) },
        ],
      },
    },
  },
  {
    id: 'tf-ex-3-9',
    subject: 'thinfilm',
    chapterId: 'tf-ch3',
    type: 'pitfall-trap',
    title: '高反膜带宽勘误、截止滤光片波纹压缩与 F-P 滤光片辨析',
    question:
      '关于高反膜带宽公式、干涉截止滤光膜及法布里-珀罗（F-P）带通滤光片，下列叙述**正确**的是（ ）。',
    options: [
      '介质高反膜半波数宽度为 $\\Delta g = \\frac{2}{\\pi}\\arcsin\\frac{n_H-n_L}{n_H+n_L}$（分母是加号）；截止滤光片通带波纹上包络可通过令对称等效折射率 $E$ 匹配基底或加镀匹配层压缩',
      '增加高反膜周期数 $p$ 既能大幅提升峰值反射率，也能显著展宽主高反带的相对波数宽度 $2\\Delta g$',
      '依据某课件印刷公式，$\\Delta g = \\frac{2}{\\pi}\\arcsin\\frac{n_H-n_L}{n_H-n_L}$，故所有高反膜带宽均为 $1$',
      '提高 F-P 带通滤光片两反射镜的反射率 $R$ 并降低干涉级次 $m$，可使通带半峰宽 $2\\Delta\\lambda$ 变得更窄',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '识别三大考场陷阱：1. 课件 3.3 第 38 页有排版勘误把分母印成 $n_H-n_L$，实际推导严格为 $\\frac{n_H-n_L}{n_H+n_L}$；2. $2\\Delta g$ 只由 $n_H/n_L$ 决定，增加周期数 $p$ 只能提高 $R$ 与边缘陡度，绝不展宽带宽；3. F-P 半峰宽 $2\\Delta\\lambda$ 随 $R$ 增大而变窄，同时也随干涉级次 $m$ **增大**（而不是降低）而变窄！',
    isHighYield: true,
    pitfallTag: '高反膜带宽分母勘误 + 周期数不改带宽 + F-P 级次方向',
    linkedKpIds: ['tf-kp-3-6', 'tf-kp-3-7'],
    linkedFormulaIds: ['tf-f-3-6-1', 'tf-f-3-7-1'],
  },

  // =========================================================================
  // Chapter 4 Exercises
  // =========================================================================
  {
    id: 'tf-ex-4-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch4',
    type: 'single-choice',
    title: '真空分区、真空泵级联与复合真空计切换判据',
    question:
      '在真空镀膜设备运行与真空测量中，下列说法**完全准确**的是（ ）。',
    options: [
      '热蒸发通常工作在 $10^{-1}\\sim 10^{-6}\\text{ Pa}$ 高真空区；分子泵必须用机械泵作前级预抽防叶片损伤；复合真空计在约 $10^{-3}\\text{ Pa}$ 时由皮拉尼计切换为电离计',
      '$1\\text{ Torr} = 100\\text{ Pa}$，$1\\text{ mbar} = 133.3\\text{ Pa}$；旋片机械泵可单独直抽至 $10^{-5}\\text{ Pa}$',
      '冷阴极电离真空计自由电子极多，不需要磁场即可灵敏测量高真空',
      '复合真空计在低真空区使用电离计，高真空区切换为皮拉尼热真空计',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '逐项核对第 4 章核心真空数值：$1\\text{ Torr} = 133.3\\text{ Pa}$，$1\\text{ mbar} = 100\\text{ Pa}$（B 把两者数值对调了）；且旋片机械泵受有害空间 $V_c$ 和返油限制，极限仅约 $1.5\\times 10^{-2}\\text{ Pa}$。冷阴极电离计靠冷发射产生少量初始电子，必须施加**强磁场**使电子作螺旋长程运动增大碰撞电离概率（C 错）。复合真空计先在低真空（$10^5 \\sim 5\\times 10^{-2}\\text{ Pa}$）用皮拉尼计，抽到约 $10^{-3}\\text{ Pa}$ 自动切换为高真空电离计（D 颠倒了先后顺序）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-4-1', 'tf-kp-4-2'],
    linkedFormulaIds: ['tf-f-4-1-1', 'tf-f-4-2-1'],
  },
  {
    id: 'tf-ex-4-2',
    subject: 'thinfilm',
    chapterId: 'tf-ch4',
    type: 'calculation',
    title: '电阻热蒸发小平面源在偏心角 45° 处的膜厚分布比计算',
    question:
      '采用**小平面蒸发源**向正对且平行的平面基片蒸镀薄膜，蒸发源到基片平面的垂直距离为 $h$。求在基片上偏离正上方中心距离为 $\\delta = h$ 处的薄膜厚度 $t$ 与正上方中心厚度 $t_0$ 之比 $t/t_0$（以 $\\%$ 表示）。',
    expectedNumeric: {
      value: 25,
      unit: '%',
      tolerancePercent: 1,
    },
    answerText: '$25\\%$（$t/t_0 = 0.25$；若为点源则为 $35.36\\%$）',
    explanation:
      '由课件 4.1 第 36 页小平面蒸发源平面基片膜厚分布公式：$\\frac{t}{t_0} = \\frac{1}{\\left[1 + (\\delta/h)^2\\right]^2}$。当 $\\delta = h$ 时，$\\delta/h = 1$，代入得 $\\frac{t}{t_0} = \\frac{1}{(1 + 1^2)^2} = \\frac{1}{4} = 0.25 = 25\\%$。对比：若为各向同性的点蒸发源，公式指数为 $-3/2$，在 $\\delta = h$ 处为 $2^{-3/2} \\approx 35.36\\%$。小平面源定向性更强，因此平片边缘衰减更快。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-4-3'],
    linkedFormulaIds: ['tf-f-4-3-1'],
  },
  {
    id: 'tf-ex-4-3',
    subject: 'thinfilm',
    chapterId: 'tf-ch4',
    type: 'single-choice',
    title: '电阻蒸发源选材原则与电子束蒸发 e 型枪工艺规范',
    question:
      '关于电阻热蒸发源选材与电子束蒸发（$e$ 型枪）工艺操作，下列判断**正确**的是（ ）。',
    options: [
      '电阻蒸发源应满足高熔点低饱和蒸气压（$<10^{-6}\\text{ Torr}$）、不与膜料反应、合适浸润性（如 $\\text{Ag}$ 用舟/坩埚不用 $\\text{W}$ 丝）；电子束蒸发只能用颗粒料而严禁使用粉末料',
      '电阻蒸发源只要工作温度低于其本身熔点即可，无需考虑饱和蒸气压污染',
      '电子束蒸发具有聚焦加热优势，因此装填粉末状氧化物材料蒸发速率更高更稳',
      '$e$ 型电子束枪会把大量二次电子直接加速轰击阴极灯丝以节省加热功率',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      '1. 电阻蒸发源选材三原则：温度应低于源金属饱和蒸气压达 $10^{-6}\\text{ Torr}$ 的平衡温度（避免源杂质混入膜层）；不发生化学反应（如 $\\text{CeO}_2$ 不用 Mo/Ta 而选 W，$\\text{B}_2\\text{O}_3$ 选 Pt）；匹配浸润性（Ag 润湿钨丝差必须用舟或坩埚）。2. 电子束 $e$ 型枪通过磁场偏转并吸收二次电子、磁场扫描防“挖坑”、隐蔽阴极防污染、大极距防电弧；但**只能装颗粒料不能用粉末**（粉末受高能电子束轰击会带电爆喷并引发电弧）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-4-3', 'tf-kp-4-4'],
    linkedFormulaIds: ['tf-f-4-3-1', 'tf-f-4-4-1'],
  },
  {
    id: 'tf-ex-4-4',
    subject: 'thinfilm',
    chapterId: 'tf-ch4',
    type: 'pitfall-trap',
    title: '溅射机制（动量传递）、RF 速率瓶颈与反应溅射毒化辨析',
    question:
      '在直流、射频（RF）、反应与磁控溅射技术中，下列概念与故障机理判断**错误**的是（ ）。',
    options: [
      '溅射属于纯热力学能量蒸发相变过程，与入射离子和靶原子的动量级联碰撞无关',
      '直流溅射绝缘靶材会引起靶面正电荷积累并熄灭放电，改用射频溅射虽可解决但因半周期需吸引电子而速率较慢',
      '反应溅射时通入的活性气体可能在靶材表面生成高结合能化合物层，引发“靶材毒化”导致沉积速率下降',
      '磁控溅射通过在靶面附近构建 $\\mathbf{E}\\perp \\mathbf{B}$ 正交电磁场将电子束缚在靶面附近螺旋运动，显著提高 $\\text{Ar}$ 电离率与沉积速率',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 错误（本题陷阱）：溅射是动量传递过程，而非热能量相变过程。',
    explanation:
      '课件 4.1 第 66 页重点强调：“溅射是一个动量传递过程，而不是能量传递（热蒸发）过程。”高速 $\\text{Ar}^+$ 离子轰击靶面引发弹性碰撞与级联碰撞，当传到表面原子的动量/动能超过表面结合能时原子逸出。其余三项关于电荷积累、RF 瓶颈、反应溅射靶材毒化及磁控 $\\mathbf{E}\\perp\\mathbf{B}$ 约束均完全正确。',
    isHighYield: true,
    pitfallTag: '混淆溅射（动量传递）与热蒸发（热能量相变）物理机制',
    linkedKpIds: ['tf-kp-4-4'],
    linkedFormulaIds: ['tf-f-4-4-1'],
  },
  {
    id: 'tf-ex-4-5',
    subject: 'thinfilm',
    chapterId: 'tf-ch4',
    type: 'pitfall-trap',
    title: '石英晶控法（QCM）优缺点辨析（课件 4.1 第 92 页课堂原题）',
    question:
      '在薄膜在线厚度监控中，下面哪一项**不是**石英晶控法（QCM）的优点？（ ）',
    options: [
      '随着沉积薄膜厚度不断增加，石英晶控法的测量灵敏度保持恒定不变',
      '装置结构简单，真空腔室无需开设光学通光口',
      '输出电学频率信号易于判读，可实时记录并控制沉积速率',
      '对于光学厚度小于 $\\lambda/8$ 的超薄膜层仍具有很高的控制精度',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 不是其优点（实际上随沉积厚度增加，QCM 灵敏度逐渐降低）。',
    explanation:
      '根据晶振频移公式 $\\Delta f = -\\frac{f^2 \\rho_M}{N \\rho_Q}\\Delta d_M$，随着薄膜不断沉积在晶振片上，谐振频率 $f$ 逐渐下降，而灵敏度 $|\\Delta f / \\Delta d_M| \\propto f^2$ 会随累计膜厚增加而单调下降（且测量的是质量而非光学厚度，无法反映折射率漂移）。B、C、D 均是 QCM 相比光电极值法的三大突出优点。',
    isHighYield: true,
    pitfallTag: '误以为石英晶控法灵敏度随沉积增厚保持不变',
    linkedKpIds: ['tf-kp-4-5'],
    linkedFormulaIds: ['tf-f-4-5-1'],
  },

  // =========================================================================
  // Chapter 5 Exercises
  // =========================================================================
  {
    id: 'tf-ex-5-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch5',
    type: 'single-choice',
    title: '薄膜成核与生长六阶段演化顺序',
    question:
      '气相原子/分子抵达基片表面形成固态薄膜的六个基本演化阶段，按时间先后排列正确的是（ ）。',
    options: [
      '物理吸附 → 表面扩散 → 化学键结合 → 成核 → 微结构形成（岛状融合）→ 薄膜体内变化',
      '化学键结合 → 物理吸附 → 成核 → 表面扩散 → 薄膜体内变化 → 微结构形成',
      '成核 → 物理吸附 → 表面扩散 → 微结构形成 → 化学键结合 → 薄膜体内变化',
      '表面扩散 → 物理吸附 → 成核 → 化学键结合 → 体内晶粒长大 → 岛状融合',
    ],
    correctOptionIndex: 0,
    answerText: '物理吸附 → 表面扩散 → 化学键结合 → 成核 → 微结构形成 → 体内变化。',
    explanation:
      '气相粒子碰撞基片后先通过范德华力发生物理吸附，继而在表面二维扩散迁移相遇、成键并聚集成晶核；小晶核长成孤立岛屿（如 $15\\text{ nm}$ Ag 岛膜）再桥接融合成无定形、多晶或单晶微结构；最后在体内发生体扩散与晶粒长大。',
    isHighYield: false,
    linkedKpIds: ['tf-kp-5-1'],
    linkedFormulaIds: ['tf-f-5-1-1'],
  },
  {
    id: 'tf-ex-5-2',
    subject: 'thinfilm',
    chapterId: 'tf-ch5',
    type: 'single-choice',
    title: '薄膜微观结构、成分与膜厚表征仪器匹配',
    question:
      '某实验需要对制得的光学薄膜进行“① 晶体物相分析、② 纳米级表面粗糙度扫描、③ 化学元素组分定量、④ 无损超薄膜厚与折射率测量”，最合理的仪器组合依次是（ ）。',
    options: [
      'XRD · AFM · EDS · 椭圆偏振仪',
      'EDS · XRD · 台阶仪 · AFM',
      'SEM · 光学显微镜 · XRD · 石英晶振',
      'AFM · TEM · 台阶仪 · 分光光度计',
    ],
    correctOptionIndex: 0,
    answerText: 'XRD（晶相）· AFM（纳米表面三维形貌/粗糙度）· EDS（元素组分）· 椭圆偏振仪（无损测厚与 $n$）。',
    explanation:
      '第五章重点分辨各类测试仪器分工：XRD 利用布拉格衍射表征晶体物相与晶向；AFM 通过针尖原子力扫描亚纳米表面三维起伏与粗糙度；EDS（通常集成在 SEM 上）测特征 X 射线以确定元素百分比；椭圆偏振仪非接触无损反演极薄膜厚与复折射率。',
    isHighYield: false,
    linkedKpIds: ['tf-kp-5-2'],
    linkedFormulaIds: ['tf-f-5-2-1'],
  },
  {
    id: 'tf-ex-5-3',
    subject: 'thinfilm',
    chapterId: 'tf-ch5',
    type: 'derivation-check',
    title: '包络法（Swanepoel 法）反演薄膜光学常数的核心步骤',
    question:
      '利用 Swanepoel 包络法从分光光度计测得的垂直透过率光谱 $T(\\lambda)$ 反演均匀薄膜的光学常数 $(n, k, d)$ 时，下列逻辑链条**正确**的是（ ）。',
    options: [
      '由干涉极大/极小值构造上下平滑包络线 $T_M(\\lambda), T_m(\\lambda)$ → 在弱吸收区联立 $T_M, T_m$ 与基底折射率 $s$ 消去吸收因子直接解析求出 $n(\\lambda)$ → 利用相邻极值求厚度 $d$ 并级次整数化修正 → 反推出内部吸收系数 $\\alpha$ 与消光系数 $k(\\lambda)$',
      '必须先用台阶仪测出精确膜厚 $d$，才能借助包络线 $T_M, T_m$ 计算出薄膜折射率 $n(\\lambda)$',
      '包络法要求直接测量斜入射 $s/p$ 偏振反射相位差 $\\Delta$ 与振幅比 $\\Psi$ 再迭代拟合',
      '包络法最适合用于几十纳米厚的高吸收金属铝膜，无需出现干涉条纹',
    ],
    correctOptionIndex: 0,
    answerText: '选项 A 正确。',
    explanation:
      'Swanepoel 包络法的精妙之处在于：在透明/弱吸收区，$\\frac{1}{T_m} - \\frac{1}{T_M}$ 消除了未知厚度与微弱吸收项，仅靠两条包络线数值和已知透明基底折射率 $s$ 即可直接解析算出 $n(\\lambda)$；随后才由相邻极大极小算 $d$ 并用整数级次反修提高精度，进而求得 $k(\\lambda)$。选项 C 描述的是椭圆偏振法；几十纳米金属膜无振荡干涉条纹，无法构造包络线。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-5-4'],
    linkedFormulaIds: ['tf-f-5-4-1'],
  },
  {
    id: 'tf-ex-5-4',
    subject: 'thinfilm',
    chapterId: 'tf-ch5',
    type: 'calculation',
    title: '由透射干涉光谱相邻极大值波长反推薄膜物理厚度',
    question:
      '用双光束分光光度计测得某透明介质薄膜的垂直透过率谱呈现明显干涉条纹，读取相邻两个透射极大值对应的波长分别为 $\\lambda_1 = 700\\text{ nm}$ 与 $\\lambda_2 = 600\\text{ nm}$。已知该波段内薄膜平均折射率 $n \\approx 2.1$（忽略色散），估算薄膜物理厚度 $d$（单位：$\\text{nm}$）。',
    expectedNumeric: {
      value: 1000,
      unit: 'nm',
      tolerancePercent: 1,
    },
    answerText: '$1000\\text{ nm}$（$1.0\\ \\mu\\text{m}$）',
    explanation:
      '对均匀透明薄膜正入射透射谱中的相邻两个干涉极大值，光学厚度满足 $2nd = m\\lambda_1$ 与 $2nd = (m+1)\\lambda_2$。两式联立消去干涉级次 $m$ 得：$d = \\frac{\\lambda_1 \\lambda_2}{2n(\\lambda_1 - \\lambda_2)} = \\frac{700 \\times 600}{2 \\times 2.1 \\times (700 - 600)} = \\frac{420000}{420} = 1000\\text{ nm}$。（对应干涉级次 $m = \\frac{2\\times 2.1\\times 1000}{700} = 6$，$m+1 = 7$）。',
    isHighYield: true,
    linkedKpIds: ['tf-kp-5-3', 'tf-kp-5-4'],
    linkedFormulaIds: ['tf-f-5-3-1', 'tf-f-5-4-1'],
    linkedSimulatorPreset: {
      simulatorId: 'thin-film-spectrum',
      label: '仿真验证：d=1000nm, n=2.1 薄膜在 600nm 与 700nm 处出现相邻透射极大',
      params: {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 0,
        wavelengthMinNm: 500,
        wavelengthMaxNm: 800,
        probeWavelengthNm: 600,
        polarization: 'avg',
        layers: [{ name: 'Dielectric Film (1000nm)', n: 2.1, k: 0, physicalThicknessNm: 1000 }],
      },
    },
  },
];
