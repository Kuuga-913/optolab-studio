import type { ChapterMeta } from '../../types/curriculum';

export const thinFilmChapters: ChapterMeta[] = [
  {
    id: 'tf-ch1',
    subject: 'thinfilm',
    code: 'Ch.1',
    title: '第一章 光学薄膜的理论基础',
    subtitle: '麦克斯韦方程组 · 菲涅耳公式与有效导纳 · 特征矩阵法 · λ/4 与 λ/2 法则',
    examFocusNote:
      '高频计算与简答核心：图纸薄膜符号、布儒斯特角与全反射条件、斜入射有效导纳 η_s/η_p、特征矩阵连乘及 λ/4 倒数变换与 λ/2 虚设层退化。',
  },
  {
    id: 'tf-ch2',
    subject: 'thinfilm',
    code: 'Ch.2',
    title: '第二章 光学薄膜的设计理论',
    subtitle: '矢量作图法 · 有效界面法 · 对称膜系等效层 · 导纳图解技术',
    examFocusNote:
      '四大图解与解析设计工具：矢量法三假设与 2δ 逆时针旋转、缓冲层 vs 虚设层辨析、(pqp)^s 等效折射率 E 与导纳圆弧顺时针追迹。',
  },
  {
    id: 'tf-ch3',
    subject: 'thinfilm',
    code: 'Ch.3',
    title: '第三章 光学薄膜系统的设计',
    subtitle: '减反射膜 · 分束镜 · 高反射膜 · 干涉截止滤光膜 · F-P 带通滤光膜',
    examFocusNote:
      '核心计算压轴章：单/双层完全减反条件、平板单双面镀膜总透射率、消偏振/偏振分束条件、金属反射膜缺陷改进、G|(HL)^p H|A 反射率与 2Δg 带宽及次级反射带。',
  },
  {
    id: 'tf-ch4',
    subject: 'thinfilm',
    code: 'Ch.4',
    title: '第四章 薄膜制备技术',
    subtitle: '真空获取与测量 · 电阻热蒸发 · 电子束蒸发 · 溅射沉积 · 膜厚监控',
    examFocusNote:
      '真空分区与平均自由程、旋片泵有害空间与复合真空计切换、点源/平面源厚度分布、蒸发源选材三原则、e 型枪优势、靶材毒化/磁控原理及石英晶控法优缺点。',
  },
  {
    id: 'tf-ch5',
    subject: 'thinfilm',
    code: 'Ch.5',
    title: '第五章 薄膜形成与光学常数测量',
    subtitle: '成核生长六阶段 · 微观结构与膜厚表征 · 分光光度计 · 包络法 (Swanepoel)',
    examFocusNote:
      '成核与岛状融合阶段、XRD/SEM/AFM/EDS 与膜厚仪分工、椭圆偏振法与 Swanepoel 包络法由透射率极值包络反演 (n, k, d)。',
  },
];
