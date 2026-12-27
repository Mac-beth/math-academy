/* 本文件由 content-src/build-content.mjs 自动生成，请勿直接编辑。 */
window.MATH_DATA = {
  "meta": {
    "title": "拾级 · 数学自修",
    "shortTitle": "拾级",
    "englishName": "STEPWISE MATHEMATICS",
    "tagline": "从数数，到证明。",
    "description": "一条为自学者铺设的数学专业本科核心路线：从最基础的数与运算出发，经微积分、严格分析、抽象代数与专业核心课程，一直走到现代数学的门口。",
    "version": "1.0.0",
    "updated": "2026-12-28",
    "audience": "适合高中生、大学生、转行者，以及任何想从零开始系统重学数学的自学者。",
    "disclaimer": "本站是一条对标数学专业本科核心课程的自学路线，不授予学位。真正的数学能力来自持续的演算、证明与讨论，请配合教材、大量习题和同行交流使用。",
    "hoursLabel": "建议学时（含习题与教材阅读）",
    "generatedAt": "2026-12-27T17:03:59.962Z",
    "courseCount": 34,
    "lessonCount": 67,
    "stageCount": 5,
    "totalHours": 1392,
    "completeLessonCount": 67,
    "missingLessonCount": 0
  },
  "stages": [
    {
      "id": "foundations",
      "index": 1,
      "numeral": "I",
      "title": "起步",
      "subtitle": "从数数到微积分前奏",
      "kicker": "Foundations",
      "symbol": "1+1",
      "color": "#1f5b4a",
      "description": "从最基础的计数与运算出发，补齐代数、函数、几何、三角、概率统计与微积分前奏，建立“为什么可以这样做”的数学直觉。",
      "goal": "能熟练处理初等代数与函数问题，理解几何与三角的内在联系，并具备进入微积分所需的极限直觉与运算能力。"
    },
    {
      "id": "calculus",
      "index": 2,
      "numeral": "II",
      "title": "变化",
      "subtitle": "微积分与微分方程",
      "kicker": "Change & Motion",
      "symbol": "dy/dx",
      "color": "#2d5f8a",
      "description": "以极限和微分为核心，建立变化率、累积、级数与多元展开的完整图景；再通过常微分方程把微积分用于描述真实世界的演化。",
      "goal": "能够熟练计算和解释导数、积分与级数，处理多元微积分的基本问题，并为常微分方程建模与求解打下坚实基础。"
    },
    {
      "id": "rigor",
      "index": 3,
      "numeral": "III",
      "title": "严格",
      "subtitle": "分析、代数与离散结构",
      "kicker": "Rigor & Structure",
      "symbol": "ε–δ",
      "color": "#8a5a2b",
      "description": "从“会算”走向“会证明”。这一阶段建立实数完备性、极限的严格定义、线性空间与群环域的结构，并训练组合计数与数论推理。",
      "goal": "能够读写基本证明，理解分析的公理化基础与代数结构的抽象方法，并具备进入专业核心课程的严格性。"
    },
    {
      "id": "core",
      "index": 4,
      "numeral": "IV",
      "title": "深化",
      "subtitle": "数学专业核心课程",
      "kicker": "The Core",
      "symbol": "∫",
      "color": "#8a3f4d",
      "description": "进入数学专业的核心：复分析、测度与积分、概率论、数理统计、拓扑、偏微分方程、微分几何与 Galois 理论，形成现代数学的基本词汇与证明能力。",
      "goal": "掌握本科数学核心分支的主要定义、定理与典型方法，能够读懂相应方向的中级教材，并选择进一步深耕的方向。"
    },
    {
      "id": "horizon",
      "index": 5,
      "numeral": "V",
      "title": "远望",
      "subtitle": "高年级核心与方向选修",
      "kicker": "Horizons",
      "symbol": "π₁",
      "color": "#493d72",
      "description": "走向更高阶的课程与研究方向：泛函分析、代数拓扑、数值分析、最优化、随机过程与数学建模，并用表示论、代数数论、Riemann 几何、范畴论和数学史打开现代数学的地图。",
      "goal": "具备阅读高年级教材与论文的基础语言，理解现代数学若干主线的动机与联系，能够规划自己的后续方向。"
    }
  ],
  "courses": [
    {
      "id": "arithmetic",
      "stageId": "foundations",
      "code": "F01",
      "title": "数与运算",
      "subtitle": "把算术重新理解一遍",
      "description": "从位值与运算律出发，重新理解分数、小数、百分数和比例。重点不是背规则，而是知道每一步为什么合法、何时该估算、结果是否合理。",
      "level": "零基础",
      "estimatedHours": 16,
      "prerequisites": [],
      "tags": [
        "数系",
        "运算律",
        "估算",
        "量纲"
      ],
      "outcomes": [
        "解释十进制位值制与四则运算的算理，并能进行准确、合理的估算。",
        "熟练进行分数、小数、百分数、比例之间的转换与计算，处理量纲与单位换算。",
        "用运算律和逆运算检验结果，识别常见计算错误与舍入问题。"
      ],
      "lessonIds": [
        "arithmetic-1",
        "arithmetic-2"
      ]
    },
    {
      "id": "algebra-foundations",
      "stageId": "foundations",
      "code": "F02",
      "title": "代数初步",
      "subtitle": "用字母表达一般性",
      "description": "用字母表示数，从代数式、方程与不等式走到坐标系和二次方程，形成“用符号描述关系”的能力。",
      "level": "零基础",
      "estimatedHours": 20,
      "prerequisites": [
        "arithmetic"
      ],
      "tags": [
        "代数式",
        "方程",
        "不等式",
        "解析几何"
      ],
      "outcomes": [
        "熟练化简代数式、因式分解，并解一元一次、二次方程与一元一次不等式，能用图像解一元二次不等式。",
        "在直角坐标系中理解直线与抛物线，连接代数表达式与几何图像。",
        "把文字情境翻译为方程或不等式，并检验解的合理性。"
      ],
      "lessonIds": [
        "algebra-1",
        "algebra-2"
      ]
    },
    {
      "id": "functions-models",
      "stageId": "foundations",
      "code": "F03",
      "title": "函数与模型",
      "subtitle": "变化规律的语法",
      "description": "函数是描述变化的语言。本课从定义域、图像与变换出发，理解二次函数、指数与对数，并用它们建立简单模型。",
      "level": "零基础",
      "estimatedHours": 16,
      "prerequisites": [
        "algebra-foundations"
      ],
      "tags": [
        "函数",
        "图像变换",
        "指数",
        "对数"
      ],
      "outcomes": [
        "判断函数关系，求定义域、值域，并能由基本图像做出平移、伸缩与反射。",
        "掌握二次函数、指数函数与对数函数的性质及其互逆关系。",
        "用指数与对数模型刻画增长、衰减与规模，理解参数的实际意义。"
      ],
      "lessonIds": [
        "functions-1",
        "functions-2"
      ]
    },
    {
      "id": "geometry-trigonometry",
      "stageId": "foundations",
      "code": "F04",
      "title": "几何与三角",
      "subtitle": "形状、角与周期",
      "description": "从欧氏几何的公理化推理出发，理解全等、相似与圆；再从直角三角形过渡到单位圆与三角函数，为解析几何和微积分做好准备。",
      "level": "零基础",
      "estimatedHours": 20,
      "prerequisites": [
        "algebra-foundations"
      ],
      "tags": [
        "欧氏几何",
        "相似",
        "圆",
        "三角函数"
      ],
      "outcomes": [
        "用公理、定理和反例进行几何推理，证明全等、相似与圆的基本结论。",
        "掌握直角三角形比、单位圆定义与基本三角恒等式，能解三角形。",
        "把几何关系与代数计算相互转化，并用三角描述周期现象。"
      ],
      "lessonIds": [
        "geometry-1",
        "trigonometry-1"
      ]
    },
    {
      "id": "counting-probability",
      "stageId": "foundations",
      "code": "F05",
      "title": "计数、概率与统计",
      "subtitle": "从确定到不确定",
      "description": "学习有结构的计数、二项式定理与数学归纳法，并建立概率直觉和描述统计素养，为组合数学、概率论与数理统计奠基。",
      "level": "零基础",
      "estimatedHours": 16,
      "prerequisites": [
        "arithmetic",
        "algebra-foundations"
      ],
      "tags": [
        "计数",
        "二项式",
        "概率",
        "统计"
      ],
      "outcomes": [
        "使用加法、乘法原理和排列组合解决计数问题，并用归纳法证明基本命题。",
        "区分古典概率、频率与主观概率，运用条件概率与贝叶斯公式更新判断。",
        "读懂常见统计图表，计算集中趋势与离散程度，识别数据呈现中的误导。"
      ],
      "lessonIds": [
        "counting-1",
        "probability-statistics-1"
      ]
    },
    {
      "id": "precalculus",
      "stageId": "foundations",
      "code": "F06",
      "title": "微积分前奏",
      "subtitle": "向无穷逼近",
      "description": "把初等数学收束到微积分的门口：用数列与极限的直觉理解“无限逼近”，通过三角恒等式、参数方程和极坐标拓展对函数的认识。",
      "level": "零基础",
      "estimatedHours": 20,
      "prerequisites": [
        "functions-models",
        "geometry-trigonometry"
      ],
      "tags": [
        "数列",
        "极限直觉",
        "三角恒等",
        "极坐标"
      ],
      "outcomes": [
        "理解数列极限的直觉与基本运算法则，为 ε–N 语言建立感性基础。",
        "熟练运用三角恒等式，掌握参数方程与极坐标的基本转换。",
        "从图像、数值与代数三个角度判断极限和连续，并提出可检验的猜想。"
      ],
      "lessonIds": [
        "precalculus-1",
        "precalculus-2"
      ]
    },
    {
      "id": "single-variable-calculus",
      "stageId": "calculus",
      "code": "C01",
      "title": "单变量微积分 I",
      "subtitle": "从极限到导数",
      "description": "从极限与连续出发，建立导数的定义、几何意义与计算法则，并用导数研究函数形态与最优化问题。",
      "level": "入门",
      "estimatedHours": 56,
      "prerequisites": [
        "functions-models",
        "precalculus",
        "geometry-trigonometry"
      ],
      "tags": [
        "极限",
        "导数",
        "变化率",
        "优化"
      ],
      "outcomes": [
        "用极限定义理解连续与导数，并计算基本初等函数的导数。",
        "熟练运用链式、乘积、商与隐函数求导解决变化率问题。",
        "利用单调性、极值、凹凸与渐近线分析函数，并解决实际优化问题。"
      ],
      "lessonIds": [
        "calculus1-1",
        "calculus1-2",
        "calculus1-3"
      ]
    },
    {
      "id": "integral-calculus",
      "stageId": "calculus",
      "code": "C02",
      "title": "单变量微积分 II",
      "subtitle": "从累积到积分",
      "description": "从面积与累积出发引入定积分，揭示微分与积分的互逆关系，掌握积分技巧、数值近似和积分应用。",
      "level": "入门",
      "estimatedHours": 48,
      "prerequisites": [
        "single-variable-calculus"
      ],
      "tags": [
        "定积分",
        "微积分基本定理",
        "积分技巧",
        "应用"
      ],
      "outcomes": [
        "理解定积分作为黎曼和的极限，并能用微积分基本定理计算积分。",
        "熟练使用换元、分部积分与部分分式，并知道何时用数值方法近似。",
        "用积分求面积、体积、弧长、功与平均值，处理简单的反常积分。"
      ],
      "lessonIds": [
        "calculus2-1",
        "calculus2-2"
      ]
    },
    {
      "id": "infinite-series",
      "stageId": "calculus",
      "code": "C03",
      "title": "无穷级数",
      "subtitle": "用无穷逼近有限",
      "description": "研究无限求和的严格意义：什么时候可以加下去、什么时候不能交换运算次序，并掌握幂级数与 Taylor 展开。",
      "level": "入门",
      "estimatedHours": 32,
      "prerequisites": [
        "single-variable-calculus",
        "integral-calculus"
      ],
      "tags": [
        "级数收敛",
        "幂级数",
        "Taylor 展开",
        "误差估计"
      ],
      "outcomes": [
        "判断正项级数、交错级数与函数项级数的收敛性。",
        "求幂级数收敛半径，并把常见函数展开为 Taylor/Maclaurin 级数。",
        "理解逐项求导、积分与一致收敛的必要性，估计截断误差。"
      ],
      "lessonIds": [
        "series-1",
        "series-2"
      ]
    },
    {
      "id": "multivariable-calculus",
      "stageId": "calculus",
      "code": "C04",
      "title": "多元微积分",
      "subtitle": "高维空间中的变化",
      "description": "把微积分推广到高维：偏导数与梯度、重积分与变量替换，以及连接线积分、面积分与体积分的三大积分定理。",
      "level": "入门",
      "estimatedHours": 48,
      "prerequisites": [
        "integral-calculus",
        "single-variable-calculus"
      ],
      "tags": [
        "偏导数",
        "重积分",
        "Jacobian",
        "三大定理"
      ],
      "outcomes": [
        "计算偏导、方向导数与梯度，求多元函数的极值与条件极值。",
        "用 Jacobian 处理重积分的变量替换，并解释其几何意义。",
        "理解并运用 Green、Gauss 与 Stokes 定理，形成统一的高维微积分图景。"
      ],
      "lessonIds": [
        "multivar-1",
        "multivar-2"
      ]
    },
    {
      "id": "differential-equations",
      "stageId": "calculus",
      "code": "C05",
      "title": "常微分方程",
      "subtitle": "描述运动与演化",
      "description": "从人口、冷却与振动等实际情境出发，学习一阶与二阶线性常微分方程、线性方程组与稳定性分析。讲义会在需要处提供矩阵、特征值、迹–行列式与复数指数的预备速览，不要求先修线性代数。",
      "level": "入门",
      "estimatedHours": 40,
      "prerequisites": [
        "integral-calculus",
        "infinite-series"
      ],
      "tags": [
        "ODE",
        "线性系统",
        "振动",
        "稳定性"
      ],
      "outcomes": [
        "用分离变量、积分因子与常数变易法求解基本一阶和二阶线性方程。",
        "分析二阶线性系统的相平面、特征值与稳定性。",
        "将物理、生物或经济问题抽象为微分方程，并解释解的行为。"
      ],
      "lessonIds": [
        "ode-1",
        "ode-2"
      ]
    },
    {
      "id": "proofs-logic",
      "stageId": "rigor",
      "code": "R01",
      "title": "证明、逻辑与集合",
      "subtitle": "数学的语言",
      "description": "数学从精确的语言开始。学习命题逻辑、量词、常见证明方法、集合、关系、函数与基数，建立阅读和书写证明的能力。",
      "level": "核心",
      "estimatedHours": 24,
      "prerequisites": [
        "precalculus",
        "counting-probability"
      ],
      "tags": [
        "命题逻辑",
        "量词",
        "证明方法",
        "基数"
      ],
      "outcomes": [
        "准确使用逻辑联结词与量词，识别常见逻辑错误。",
        "熟练运用直接证明、反证法、逆否命题、归纳法与构造法。",
        "理解集合、关系、等价类、函数的单射满射与可数/不可数基数。"
      ],
      "lessonIds": [
        "proofs-1",
        "proofs-2"
      ]
    },
    {
      "id": "linear-algebra",
      "stageId": "rigor",
      "code": "R02",
      "title": "线性代数",
      "subtitle": "空间与线性性的代数",
      "description": "系统学习有限维线性空间、线性映射、矩阵、特征值与标准形，建立几何直观与代数计算之间的双向通道。",
      "level": "核心",
      "estimatedHours": 80,
      "prerequisites": [
        "algebra-foundations",
        "proofs-logic"
      ],
      "tags": [
        "向量空间",
        "矩阵",
        "特征值",
        "谱定理"
      ],
      "outcomes": [
        "理解向量空间、基、维数与线性映射，熟练进行矩阵运算与高斯消元。",
        "计算行列式、特征值与特征向量，判断可对角化并理解其几何意义。",
        "掌握内积空间、正交投影、谱定理与 Jordan 标准形的基本结构。"
      ],
      "lessonIds": [
        "linear-algebra-1",
        "linear-algebra-2",
        "linear-algebra-3"
      ]
    },
    {
      "id": "real-analysis-1",
      "stageId": "rigor",
      "code": "R03",
      "title": "数学分析 I：实数与连续",
      "subtitle": "把极限说清楚",
      "description": "用严格语言重建极限与连续：从实数完备性出发，研究数列、开集闭集、紧致性与一致连续。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "single-variable-calculus",
        "proofs-logic"
      ],
      "tags": [
        "实数完备性",
        "数列极限",
        "连续性",
        "紧致性"
      ],
      "outcomes": [
        "理解确界原理、单调收敛、Bolzano–Weierstrass 与 Cauchy 判别法。",
        "用 ε–δ 语言证明函数极限与连续性，并判断一致连续性。",
        "解释紧集、开闭集与连续函数性质（最值、介值、一致连续）之间的联系。"
      ],
      "lessonIds": [
        "real-analysis1-1",
        "real-analysis1-2"
      ]
    },
    {
      "id": "real-analysis-2",
      "stageId": "rigor",
      "code": "R04",
      "title": "数学分析 II：微分与积分",
      "subtitle": "严格化微积分",
      "description": "严格处理导数、Riemann 积分、函数列与函数项级数，理解逐项极限与运算交换所需的条件。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "real-analysis-1",
        "integral-calculus"
      ],
      "tags": [
        "微分中值定理",
        "Riemann 积分",
        "一致收敛",
        "Taylor 定理"
      ],
      "outcomes": [
        "证明中值定理、Taylor 定理并进行误差估计与导数应用。",
        "建立 Riemann 可积性的判别，证明微积分基本定理的基本形式。",
        "区分逐点收敛与一致收敛，判断连续、导数与积分在极限下的保持性质。"
      ],
      "lessonIds": [
        "real-analysis2-1",
        "real-analysis2-2"
      ]
    },
    {
      "id": "abstract-algebra-1",
      "stageId": "rigor",
      "code": "R05",
      "title": "抽象代数 I：群、环与域",
      "subtitle": "研究运算本身",
      "description": "研究运算本身的结构：从群、子群、同态与商群出发，进入群作用和 Sylow 定理，再转向环、理想、多项式与域。",
      "level": "核心",
      "estimatedHours": 72,
      "prerequisites": [
        "proofs-logic",
        "linear-algebra"
      ],
      "tags": [
        "群论",
        "同态",
        "群作用",
        "环与域"
      ],
      "outcomes": [
        "识别群、子群与正规子群，运用同态基本定理和 Lagrange 定理。",
        "分析群作用与轨道–稳定子，掌握 Sylow 定理的基本应用。",
        "理解环、理想、商环与多项式环，区分整环、UFD、PID 与域的关系。"
      ],
      "lessonIds": [
        "abstract-algebra1-1",
        "abstract-algebra1-2",
        "abstract-algebra1-3"
      ]
    },
    {
      "id": "number-theory",
      "stageId": "rigor",
      "code": "R06",
      "title": "初等数论",
      "subtitle": "整数的隐秘秩序",
      "description": "从整除与同余出发，研究整数的结构：最大公因数、素数、同余方程、原根、二次剩余与经典数论函数。",
      "level": "核心",
      "estimatedHours": 32,
      "prerequisites": [
        "proofs-logic",
        "arithmetic"
      ],
      "tags": [
        "整除",
        "同余",
        "原根",
        "二次剩余"
      ],
      "outcomes": [
        "熟练使用辗转相除法、同余与模逆元求解一次同余问题。",
        "运用 Fermat、Euler、Wilson 定理，并理解原根与二次剩余的基本理论。",
        "计算并解释 Euler φ 函数、除数函数与 Möbius 反演等基本工具。"
      ],
      "lessonIds": [
        "number-theory-1",
        "number-theory-2"
      ]
    },
    {
      "id": "discrete-mathematics",
      "stageId": "rigor",
      "code": "R07",
      "title": "离散数学与组合",
      "subtitle": "有限世界的方法",
      "description": "面向有限结构的方法论：组合计数、递推与生成函数、图论、偏序与格，为概率、算法与代数拓扑提供基础。",
      "level": "核心",
      "estimatedHours": 32,
      "prerequisites": [
        "proofs-logic",
        "counting-probability"
      ],
      "tags": [
        "组合计数",
        "生成函数",
        "图论",
        "偏序"
      ],
      "outcomes": [
        "用递推、生成函数、容斥原理与双计数解决组合问题。",
        "掌握图的连通性、树、欧拉/哈密顿路径与基本匹配、着色概念。",
        "理解偏序、格、布尔代数与拟阵等结构的基本语言。"
      ],
      "lessonIds": [
        "discrete-1",
        "discrete-2"
      ]
    },
    {
      "id": "complex-analysis",
      "stageId": "core",
      "code": "K01",
      "title": "复变函数",
      "subtitle": "解析的力量",
      "description": "复数的几何与代数结合带来惊人的结构：解析函数、Cauchy 积分理论、级数展开、留数定理与共形映射。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "real-analysis-2"
      ],
      "tags": [
        "解析函数",
        "复积分",
        "留数",
        "共形映射"
      ],
      "outcomes": [
        "判断复变函数的可微与解析性，使用 Cauchy–Riemann 方程和 Cauchy 积分公式。",
        "计算复积分，并用留数定理求实积分、判断零点与极点。",
        "理解 Taylor/Laurent 展开、最大模原理与共形映射，初步认识 Riemann 面。"
      ],
      "lessonIds": [
        "complex-analysis-1",
        "complex-analysis-2"
      ]
    },
    {
      "id": "topology",
      "stageId": "core",
      "code": "K02",
      "title": "点集拓扑",
      "subtitle": "连续与形状的抽象",
      "description": "把“距离”与“形状”抽象为开集与连续映射，研究紧致性、连通性、分离公理和商空间，为几何、分析与代数拓扑奠基。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "real-analysis-1",
        "proofs-logic"
      ],
      "tags": [
        "拓扑空间",
        "紧致性",
        "连通性",
        "商空间"
      ],
      "outcomes": [
        "理解拓扑空间、基、子空间、连续映射与同胚，比较不同拓扑。",
        "判断紧致性与连通性，运用 Heine–Borel、Tychonoff 等定理。",
        "熟悉 Hausdorff、正则、正规等分离公理，构造和理解商空间。"
      ],
      "lessonIds": [
        "topology-1",
        "topology-2"
      ]
    },
    {
      "id": "measure-theory",
      "stageId": "core",
      "code": "K03",
      "title": "实分析：测度与积分",
      "subtitle": "重塑积分",
      "description": "为了让积分更一般、极限更可控，引入 σ-代数、测度、可测函数与 Lebesgue 积分，并建立重要收敛定理与 L^p 空间。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "real-analysis-2",
        "topology"
      ],
      "tags": [
        "σ-代数",
        "Lebesgue 积分",
        "收敛定理",
        "L^p 空间"
      ],
      "outcomes": [
        "理解 σ-代数、测度、外测度与 Carathéodory 扩张，构造 Lebesgue 测度。",
        "掌握可测函数、单调/控制收敛定理与 Fatou 引理，知道它们为何重要。",
        "理解 L^p 空间、完备性、Hölder/Minkowski 不等式与几乎处处相等。"
      ],
      "lessonIds": [
        "measure-1",
        "measure-2"
      ]
    },
    {
      "id": "probability-theory",
      "stageId": "core",
      "code": "K04",
      "title": "概率论",
      "subtitle": "不确定性的数学",
      "description": "以测度论为地基，系统构造概率空间、随机变量、分布与期望，证明大数定律和中心极限定理，并引入条件期望与鞅。",
      "level": "核心",
      "estimatedHours": 56,
      "prerequisites": [
        "measure-theory",
        "real-analysis-2"
      ],
      "tags": [
        "概率空间",
        "随机变量",
        "极限定理",
        "条件期望"
      ],
      "outcomes": [
        "在概率空间上描述随机变量、分布函数与独立性，识别常见分布族。",
        "计算期望、方差、矩母函数，并运用独立性与积分理论。",
        "理解几乎处处收敛、依概率收敛与分布收敛，掌握 LLN、CLT 与条件期望。"
      ],
      "lessonIds": [
        "probability-1",
        "probability-2"
      ]
    },
    {
      "id": "mathematical-statistics",
      "stageId": "core",
      "code": "K05",
      "title": "数理统计",
      "subtitle": "从数据反推规律",
      "description": "从样本到总体：抽样分布、点估计与区间估计、最大似然、假设检验、回归与贝叶斯推断，强调方法的适用条件。",
      "level": "核心",
      "estimatedHours": 48,
      "prerequisites": [
        "probability-theory",
        "linear-algebra"
      ],
      "tags": [
        "抽样分布",
        "估计",
        "假设检验",
        "回归"
      ],
      "outcomes": [
        "推导常用抽样分布，构造矩估计、最大似然估计与无偏估计。",
        "理解置信区间、假设检验、p 值与第一/第二类错误，并进行功效分析。",
        "掌握线性回归的最小二乘、诊断与贝叶斯推断的基本框架。"
      ],
      "lessonIds": [
        "statistics-1",
        "statistics-2"
      ]
    },
    {
      "id": "pde",
      "stageId": "core",
      "code": "K06",
      "title": "偏微分方程",
      "subtitle": "描述场与传播",
      "description": "从弦振动、热传导与静电场出发，学习一阶与二阶线性偏微分方程的分类、特征线、分离变量、Fourier 方法与弱解概念。",
      "level": "核心",
      "estimatedHours": 48,
      "prerequisites": [
        "differential-equations",
        "multivariable-calculus",
        "measure-theory"
      ],
      "tags": [
        "分类",
        "特征线",
        "分离变量",
        "弱解"
      ],
      "outcomes": [
        "判断二阶线性 PDE 的类型，并用特征线求解一阶方程与波动方程。",
        "用分离变量和 Fourier 级数求解典型边值问题，讨论收敛性。",
        "理解分布、Sobolev 空间与弱解的基本动机，初步认识变分方法。"
      ],
      "lessonIds": [
        "pde-1",
        "pde-2"
      ]
    },
    {
      "id": "differential-geometry",
      "stageId": "core",
      "code": "K07",
      "title": "微分几何",
      "subtitle": "弯曲空间的语言",
      "description": "用微积分研究曲线和曲面，再从局部坐标走向微分流形、切空间、向量场、联络与曲率，理解 Gauss–Bonnet 定理。",
      "level": "核心",
      "estimatedHours": 48,
      "prerequisites": [
        "multivariable-calculus",
        "linear-algebra",
        "real-analysis-2"
      ],
      "tags": [
        "曲线与曲面",
        "曲率",
        "流形",
        "联络"
      ],
      "outcomes": [
        "计算曲线曲率、挠率及曲面第一、第二基本形式与 Gauss 曲率。",
        "理解光滑流形、切映射、向量场与微分形式的几何含义。",
        "掌握协变导数、测地线与曲率张量的基本概念，并能表述 Gauss–Bonnet。"
      ],
      "lessonIds": [
        "differential-geometry-1",
        "differential-geometry-2"
      ]
    },
    {
      "id": "galois-theory",
      "stageId": "core",
      "code": "K08",
      "title": "域论与 Galois 理论",
      "subtitle": "方程为何可解",
      "description": "研究域扩张与多项式方程的对称性：通过 Galois 对应把域扩张翻译成群论，从而判定方程是否可用根式求解。",
      "level": "核心",
      "estimatedHours": 48,
      "prerequisites": [
        "abstract-algebra-1"
      ],
      "tags": [
        "域扩张",
        "Galois 对应",
        "可解群",
        "有限域"
      ],
      "outcomes": [
        "理解代数扩张、可分性、正规性与分裂域、代数闭包。",
        "证明并运用 Galois 基本定理，建立中间域与子群的对应。",
        "用群的可解性判断根式可解性，并了解有限域与 Frobenius 自同构。"
      ],
      "lessonIds": [
        "galois-1",
        "galois-2"
      ]
    },
    {
      "id": "functional-analysis",
      "stageId": "horizon",
      "code": "H01",
      "title": "泛函分析",
      "subtitle": "无限维的线性代数",
      "description": "把线性代数推广到无限维空间：考察 Banach 空间、Hilbert 空间、有界线性算子、对偶、谱理论与紧算子。",
      "level": "高年级",
      "estimatedHours": 64,
      "prerequisites": [
        "measure-theory",
        "linear-algebra",
        "topology"
      ],
      "tags": [
        "Banach 空间",
        "Hilbert 空间",
        "谱理论",
        "算子"
      ],
      "outcomes": [
        "理解赋范空间、完备性、有限维等价性与常见函数空间。",
        "掌握 Hahn–Banach、开映射与闭图像定理，理解对偶空间与弱拓扑。",
        "理解自伴算子、谱定理、紧算子与 Fredholm 理论的基本框架。"
      ],
      "lessonIds": [
        "functional-analysis-1",
        "functional-analysis-2"
      ]
    },
    {
      "id": "algebraic-topology",
      "stageId": "horizon",
      "code": "H02",
      "title": "代数拓扑",
      "subtitle": "用代数听形状的声音",
      "description": "用代数工具刻画拓扑空间：基本群、覆盖空间、同调与上同调，让形状的分类变成可计算的对象。",
      "level": "高年级",
      "estimatedHours": 56,
      "prerequisites": [
        "topology",
        "abstract-algebra-1"
      ],
      "tags": [
        "基本群",
        "覆盖空间",
        "同调",
        "上同调"
      ],
      "outcomes": [
        "计算常见空间的基本群，理解同伦、形变收缩与覆盖空间分类。",
        "掌握奇异同调、同伦不变性、Mayer–Vietoris 序列与 Euler 示性数。",
        "理解上同调、杯积与 de Rham 上同调的基本思想及其几何意义。"
      ],
      "lessonIds": [
        "algebraic-topology-1",
        "algebraic-topology-2"
      ]
    },
    {
      "id": "numerical-analysis",
      "stageId": "horizon",
      "code": "H03",
      "title": "数值分析",
      "subtitle": "让数学在机器上可靠",
      "description": "研究数学算法在有限精度计算中的表现：误差、稳定性、收敛速度，以及线性系统、插值、积分与微分方程的数值方法。",
      "level": "高年级",
      "estimatedHours": 32,
      "prerequisites": [
        "integral-calculus",
        "linear-algebra"
      ],
      "tags": [
        "浮点误差",
        "插值",
        "数值积分",
        "迭代法"
      ],
      "outcomes": [
        "分析浮点误差、条件数与算法的稳定性和收敛阶。",
        "实现并分析求根、插值、最小二乘、数值积分与线性方程组的迭代方法。",
        "理解刚性 ODE、有限差分与谱方法的基本思想，能用数值实验验证误差。"
      ],
      "lessonIds": [
        "numerical-analysis-1"
      ]
    },
    {
      "id": "optimization",
      "stageId": "horizon",
      "code": "H04",
      "title": "最优化",
      "subtitle": "在约束中寻找最优",
      "description": "在约束中寻找最优：凸集与凸函数、无约束与约束优化、KKT 条件、对偶理论，以及梯度法与近端算法。",
      "level": "高年级",
      "estimatedHours": 28,
      "prerequisites": [
        "multivariable-calculus",
        "linear-algebra"
      ],
      "tags": [
        "凸优化",
        "KKT",
        "对偶",
        "梯度法"
      ],
      "outcomes": [
        "识别凸性，判断局部最优与全局最优，运用分离与支撑超平面。",
        "推导并解释 KKT 条件、Lagrange 对偶与强对偶的条件。",
        "掌握梯度下降、牛顿法、近端梯度与 ADMM 等基本算法及其收敛直觉。"
      ],
      "lessonIds": [
        "optimization-1"
      ]
    },
    {
      "id": "stochastic-processes",
      "stageId": "horizon",
      "code": "H05",
      "title": "随机过程",
      "subtitle": "随机性随时间的结构",
      "description": "研究随机性随时间的演化：马尔可夫链、Poisson 过程、鞅、Brown 运动与随机积分，为金融、物理与工程中的随机建模奠基。",
      "level": "高年级",
      "estimatedHours": 48,
      "prerequisites": [
        "probability-theory",
        "measure-theory"
      ],
      "tags": [
        "马尔可夫链",
        "Poisson 过程",
        "鞅",
        "Brown 运动"
      ],
      "outcomes": [
        "建立马尔可夫链的转移矩阵、平稳分布与极限定理，区分常返与非常返。",
        "理解 Poisson 过程、停时、鞅与可选停时定理。",
        "认识 Brown 运动、Ito 积分与随机微分方程的基本形式与适用条件。"
      ],
      "lessonIds": [
        "stochastic-processes-1",
        "stochastic-processes-2"
      ]
    },
    {
      "id": "mathematical-modeling",
      "stageId": "horizon",
      "code": "H06",
      "title": "数学建模",
      "subtitle": "把现实翻译成数学",
      "description": "从现实问题出发，选择与建立数学结构、求解、检验并修正模型。通过人口、传染病、交通、金融等综合案例训练建模全流程。",
      "level": "高年级",
      "estimatedHours": 20,
      "prerequisites": [
        "differential-equations",
        "multivariable-calculus",
        "probability-theory"
      ],
      "tags": [
        "建模流程",
        "量纲分析",
        "案例",
        "模型检验"
      ],
      "outcomes": [
        "把自然语言问题抽象为变量、假设、方程或概率模型。",
        "进行量纲分析、参数估计与敏感性分析，判断模型的适用边界。",
        "清晰呈现假设、推导、结果与局限，完成可复现的建模报告。"
      ],
      "lessonIds": [
        "modeling-1"
      ]
    },
    {
      "id": "modern-topics",
      "stageId": "horizon",
      "code": "H07",
      "title": "现代数学方向地图",
      "subtitle": "从核心走向研究",
      "description": "绘制现代数学的研究地图：表示论、代数数论与 Riemann 几何三条主线，再以范畴、层与同调的语言串联它们。",
      "level": "高年级",
      "estimatedHours": 28,
      "prerequisites": [
        "galois-theory",
        "topology",
        "differential-geometry",
        "complex-analysis"
      ],
      "tags": [
        "表示论",
        "代数数论",
        "Riemann 几何",
        "范畴论"
      ],
      "outcomes": [
        "理解群表示、特征标与 Lie 群/代数表示的基本动机。",
        "了解代数数域、整数环、理想分解、赋值与 zeta 函数的角色。",
        "理解范畴、函子、自然变换、层与上同调的统一视角，知道如何继续深入。"
      ],
      "lessonIds": [
        "modern-topics-1",
        "modern-topics-2"
      ]
    },
    {
      "id": "history-of-mathematics",
      "stageId": "horizon",
      "code": "H08",
      "title": "数学史与基础",
      "subtitle": "观念如何生长",
      "description": "从古希腊的公理化理想到 19 世纪的严格化，再到 Gödel 不完全性定理与现代数学的多元化，理解数学观念为何如此演变。",
      "level": "高年级",
      "estimatedHours": 16,
      "prerequisites": [],
      "tags": [
        "数学史",
        "公理化",
        "基础危机",
        "Gödel"
      ],
      "outcomes": [
        "梳理从欧几里得到 20 世纪数学的主要转折与人物、问题。",
        "理解分析算术化、非欧几何、集合论悖论与 Gödel 定理的思想脉络。",
        "反思数学的严格性、可计算性与基础问题，形成自己的数学观。"
      ],
      "lessonIds": [
        "history-1"
      ]
    }
  ],
  "lessons": [
    {
      "id": "arithmetic-1",
      "courseId": "arithmetic",
      "order": 1,
      "title": "数、位值与四则运算",
      "summary": "从十进制位值制出发，解释加减乘除竖式为什么有效，梳理运算顺序与运算律，并学会用估算和逆运算检查结果、识别常见计算错误。",
      "estimatedMinutes": 45,
      "objectives": [
        "能用自己的话解释十进制位值制，并说明竖式加减乘除每一步的依据。",
        "能按正确顺序计算含括号、乘方和负数的四则混合运算。",
        "能利用估算与逆运算判断计算结果是否合理，并指出常见计算错误。"
      ],
      "content": "## 为什么要重新学算术\n\n很多人以为算术只是小学里背下来的竖式。可当你在超市心算折扣、核对账单上多收的几十元，或者想知道 $47\\times 23$ 大约是多少时，真正起作用的并不是记忆，而是对“数怎样表示、运算为什么合法”的理解。这一课把四则运算拆开重装：先看十进制怎样用位置表示数，再看加减乘除的算法为什么成立，最后学习怎样估算和检查结果。\n\n## 位值制：每个数字都有位置\n\n我们写 $325$ 时，三个数字并不是并列的符号，而是分别占据百位、十位和个位：\n\n$$325=3\\times 100+2\\times 10+5\\times 1=3\\times 10^2+2\\times 10^1+5\\times 10^0.$$\n\n这就是**十进制位值制**（place value）：从右往左，每一位的单位依次是 $1,10,100,\\dots$，每一位只能填 $0$ 到 $9$ 中的一个数字。同一个数字 $5$，写在个位表示 $5$，写在十位就表示 $50$。把数看成“各位单位之和”，竖式里的每一步就都有了解释。\n\n位值制也可以换成别的进制。在七进制中只用数字 $0$ 到 $6$，$(325)_7$ 表示\n\n$$3\\times 7^2+2\\times 7+5=147+14+5=166.$$\n\n“满十进一”并不是天经地义的口诀，它只是“十个一等于一个十”这一位值事实的简写；在七进制里，就变成“满七进一”。\n\n## 加减乘除为什么这样算\n\n**加法与减法：对齐相同的单位。** 计算 $325+487$ 时，把个位与个位、十位与十位对齐，因为只有同一单位的量才能直接相加，就像 $3$ 米加 $2$ 米可以，$3$ 米加 $2$ 厘米要先换算。个位上 $5+7=12$，也就是 $1$ 个十和 $2$ 个一，于是写 $2$ 并向十位进 $1$。整个竖式不过是在反复做“把十个一换成一个十”的**进位**，以及反过来的**退位**。减法 $800-467$ 中，个位不够减，就向十位借 $1$；十位是 $0$，再向百位借，把 $1$ 个百换成 $10$ 个十，再把其中一个十换成 $10$ 个一。每一步的合法性都来自位值。\n\n**乘法：把多位数拆成几个部分。** 计算 $47\\times 23$，把 $23$ 写成 $20+3$，由分配律\n\n$$47\\times 23=47\\times(20+3)=47\\times 20+47\\times 3=940+141=1081.$$\n\n竖式中的两行 $141$ 和 $940$ 正是这两个部分积。乘数末尾的 $0$ 在竖式中常常省略不写，但它所代表的数位必须留给下一行，否则就会把 $47\\times 20$ 误当成 $47\\times 2$。\n\n**除法：平均分与带余除法。** $427\\div 6$ 可以理解为把 $427$ 平均分成 $6$ 份。$6$ 个 $70$ 是 $420$，还剩 $7$，再给每份 $1$，共每份 $71$，余 $1$。所以\n\n$$427=6\\times 71+1,\\qquad 0\\le 1<6.$$\n\n一般地，对整数 $a$ 和正整数 $b$，存在唯一的整数 $q,r$ 使 $a=bq+r$ 且 $0\\le r<b$。$q$ 叫商，$r$ 叫余数，长除法就是在逐位确定 $q$ 的每一位。注意除数不能是 $0$：若 $a=bq$ 且 $b=0$，则对 $a\\ne 0$ 无解，对 $a=0$ 则任何 $q$ 都成立，商不唯一。\n\n## 负数与数轴\n\n数轴上规定一个原点 $0$ 和一个正方向（通常向右）。$a+b$ 表示从 $a$ 出发，按 $b$ 的符号决定方向、按 $|b|$ 决定距离移动；减去 $b$ 就是加上 $-b$。因此 $7-(-2)=7+2=9$，而 $(-3)+5$ 是从 $-3$ 向右走 $5$ 格，停在 $2$。\n\n乘法的符号法则也并非任意规定。若要求分配律继续成立，由 $1+(-1)=0$ 两边同乘 $-1$：\n\n$$0=(-1)\\times 0=(-1)\\times(1+(-1))=(-1)\\times 1+(-1)\\times(-1)=-1+(-1)\\times(-1),$$\n\n所以 $(-1)\\times(-1)=1$。负负得正，是让运算律保持成立所必需的结论。\n\n## 运算顺序与运算律\n\n一个式子里有多种运算时，约定按以下顺序：先算括号里的，再算乘方，再算乘除（从左到右），最后算加减（从左到右）。例如\n\n$$2+3\\times 4^2=2+3\\times 16=2+48=50,$$\n\n而不是 $(2+3)\\times 16=80$。写成 $(2+3)\\times 4^2$ 时，括号改变了作用对象。又因为乘除同级，$6\\div 2\\times 3$ 按从左到右算得 $9$，而不是 $6\\div(2\\times 3)=1$；如果本意是后者，就必须加括号。\n\n同样，$-3^2$ 表示“$3^2$ 的相反数”，等于 $-9$；$(-3)^2$ 才表示“$-3$ 的平方”，等于 $9$。负号是否被括号包住，结果完全不同。\n\n运算律是简化计算的工具：\n\n- 交换律：$a+b=b+a$，$ab=ba$；\n- 结合律：$(a+b)+c=a+(b+c)$，$(ab)c=a(bc)$；\n- 分配律：$a(b+c)=ab+ac$。\n\n例如 $25\\times 17\\times 4=(25\\times 4)\\times 17=1700$，$99\\times 37=(100-1)\\times 37=3700-37=3663$。分配律把“难算的乘法”变成“好算的加减”，也是最常用的估算工具。\n\n## 例题\n\n**例 1** 计算 $427\\div 6$ 的商与余数，并验算。\n\n先估：$6\\times 70=420$，$427$ 比 $420$ 多 $7$，所以商在 $70$ 附近，再补 $1$，余 $1$。因此商 $71$、余数 $1$。验算用“商×除数+余数”：$6\\times 71+1=426+1=427$，并且 $0\\le 1<6$，所以结果正确。这个“乘回去再加余数”的检验，是检查除法最可靠的办法。\n\n**例 2** 计算 $5+3\\times(8-2)^2\\div 6$。\n\n先算括号：$8-2=6$；再算乘方：$6^2=36$；然后乘除从左到右：\n\n$$5+3\\times 36\\div 6=5+108\\div 6=5+18=23.$$\n\n如果先算 $5+3$，原式就变成 $(5+3)\\times 36\\div 6=8\\times 36\\div 6=48$，而不是 $23$——错误在于忽略了乘法优先于加法。反过来，$3\\times 36\\div 6$ 先算 $36\\div 6$ 或先算 $3\\times 36$ 结果相同，是因为除以 $6$ 等于乘 $\\frac16$，可以借助乘法结合律重新分组；但这只说明乘除同级时可按规则结合，不能据此随意改变运算顺序。\n\n**例 3** 把 $(325)_7$ 化为十进制数，再把 $166$ 化为七进制数。\n\n前一半：$3\\times 49+2\\times 7+5=166$。后一半用“除以新底数取余数”：$166\\div 7=23$ 余 $5$；$23\\div 7=3$ 余 $2$；$3\\div 7=0$ 余 $3$。把余数 $5,2,3$ 倒序排列，得到 $3,2,5$，所以 $166=(325)_7$。这与十进制中把数不断除以 $10$、倒序读取余数的做法完全一致。\n\n## 估算与验算\n\n估算不是“随便猜”，而是把数换成容易计算、又接近原数的数，用来判断精确结果是否离谱。例如估算 $49\\times 21$：把 $49$ 看作 $50$、把 $21$ 看作 $20$，得 $1000$。精确计算为\n\n$$49\\times 21=(50-1)(20+1)=1000+50-20-1=1029.$$\n\n估算值 $1000$ 与精确值相差不到 $3\\%$，足以判断“结果在千元左右”。但要注意，这个估算不能告诉你精确值比 $1000$ 大还是小，因为两个因数的调整方向相反，影响会相互抵消。若想得到可靠的上界或下界，可以让两个因数同时调大或同时调小：由 $49<50$、$21<30$ 得乘积小于 $1500$，由 $49>40$、$21>20$ 得乘积大于 $800$。\n\n验算则要得到精确的确认，常用三种办法：一是逆运算，如用加法检验减法、用“商×除数+余数”检验除法；二是末位数字检查，如 $47\\times 23$ 的末位应由 $7\\times 3=21$ 决定，结果 $1081$ 末位为 $1$，通过；三是重新估算数量级。三者结合，基本可以拦住绝大多数笔误。\n\n## 常见误区与小结\n\n- **竖式乘法漏掉占位**：$47\\times 23$ 的两个部分积是 $141$ 和 $940$，把 $940$ 写成 $94$ 会得到错误结果。\n- **连续退位出错**：$800-467=333$，可以先验算 $333+467=800$，而不是凭感觉借位。\n- **混淆 $-3^2$ 与 $(-3)^2$**：前者是 $-9$，后者是 $9$。\n- **把余数留在除数以上**：余数必须满足 $0\\le r<b$，写作 $26=4\\times 5+6$ 并没有完成带余除法。\n- **把估算当成精确答案**：估算用于判断合理性，不能替代精确计算。\n\n算术的真正内容是“单位”与“位置”：加法要对齐单位，乘法要分配单位，除法要逐位确定商。下一课会把这种“相对于某个基准”的思想带到分数、小数、百分数与比例中，它们都是描述部分与整体关系的不同语言。",
      "checks": [
        {
          "type": "single",
          "question": "在十进制数 $325$ 中，数字 $3$ 表示 $300$，根本原因是什么？",
          "options": [
            "$3$ 是三个数字中最大的",
            "它所在的数位是百位，表示 $3$ 个 $100$",
            "这只是巧合，换个位置仍然表示 $300$",
            "因为 $325$ 是三位数"
          ],
          "answer": 1,
          "explanation": "位值制中每个数字表示的量由它所在的位置决定：$325=3\\times 100+2\\times 10+5\\times 1$。若把 $3$ 写在十位，它表示 $30$；写在个位则表示 $3$。位数多少本身并不决定某个数字的大小。",
          "id": "arithmetic-1--check-1"
        },
        {
          "type": "input",
          "question": "计算 $47\\times 23$，直接输入乘积。",
          "accepted": [
            "1081",
            "1,081"
          ],
          "placeholder": "输入乘积",
          "explanation": "由分配律 $47\\times 23=47\\times 20+47\\times 3=940+141=1081$。也可以用末位数字粗验：$7\\times 3=21$，末位应为 $1$，结果相符。",
          "id": "arithmetic-1--check-2"
        },
        {
          "type": "single",
          "question": "计算 $2+3\\times 4^2$ 的值。",
          "options": [
            "$14$",
            "$50$",
            "$80$",
            "$146$"
          ],
          "answer": 1,
          "explanation": "先算乘方 $4^2=16$，再算乘法 $3\\times 16=48$，最后做加法得 $50$。$80$ 错在先算了加法；$14$ 漏掉了平方；$146$ 错把 $3\\times 4$ 一起平方。",
          "id": "arithmetic-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于带余除法 $a=bq+r$（其中 $b>0$，$0\\le r<b$），以下哪些说法正确？",
          "options": [
            "满足条件的商 $q$ 和余数 $r$ 由 $a,b$ 唯一确定",
            "余数必须小于除数 $b$",
            "可以取 $b=0$，只要约定此时余数 $r=0$",
            "$26$ 除以 $4$ 可以写成 $26=4\\times 5+6$，所以余数是 $6$"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "带余除法的商和余数存在且唯一，前提是除数 $b>0$，且余数必须满足 $0\\le r<b$。除数不能为 $0$。$26=4\\times 5+6$ 中的 $6$ 还可以再分出一个 $4$，正确写法是 $26=4\\times 6+2$，余数为 $2$。",
          "id": "arithmetic-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用分配律计算 $99\\times 47$，并说明这样算为什么比直接列竖式省力。",
          "hint": "把 $99$ 看成 $100$ 与 $1$ 的差，再用 $a(b-c)=ab-ac$。",
          "solution": "把 $99$ 写成 $100-1$，由分配律得 $99\\times 47=(100-1)\\times 47=100\\times 47-1\\times 47=4700-47=4653$。直接乘 $99$ 需要处理多个部分积，而这里只需把 $47$ 的 $100$ 倍减去 $47$ 本身，再配合口算即可完成。末位检查：$9\\times 7=63$，结果末位应为 $3$，$4653$ 末位为 $3$，相符。",
          "id": "arithmetic-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "计算 $5+3\\times(8-2)^2\\div 6$，并在每一步说明所依据的运算顺序。",
          "hint": "按“括号、乘方、乘除从左到右、加减从左到右”依次推进。",
          "solution": "先算括号：$8-2=6$，原式变为 $5+3\\times 6^2\\div 6$。再算乘方：$6^2=36$，得 $5+3\\times 36\\div 6$。接着处理乘除，同级从左到右：先算 $3\\times 36=108$，再算 $108\\div 6=18$。最后做加法：$5+18=23$。检验：若误先算 $5+3$，会得到 $8\\times 36\\div 6=48$，与正确结果不同，说明顺序不可随意改动。",
          "id": "arithmetic-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）把七进制数 $(325)_7$ 化为十进制数；（2）把十进制数 $166$ 化为七进制数，并用两种方式验算。",
          "hint": "第（1）问按位值展开；第（2）问不断除以 $7$ 并记录余数，最后倒序排列。",
          "solution": "（1）按位值展开：$(325)_7=3\\times 7^2+2\\times 7+5\\times 1=3\\times 49+14+5=166$。（2）对 $166$ 反复除以 $7$：$166\\div 7=23$ 余 $5$；$23\\div 7=3$ 余 $2$；$3\\div 7=0$ 余 $3$。把余数 $5,2,3$ 倒序排列得 $3,2,5$，故 $166=(325)_7$。验算一：重新展开 $3\\times 49+2\\times 7+5=166$；验算二：检查各步 $7\\times 23+5=166$，$7\\times 3+2=23$，全部成立。",
          "id": "arithmetic-1--exercise-3"
        }
      ],
      "takeaways": [
        "十进制用位置表示单位，进位与退位本质上是“十个一换一个十”的单位换算。",
        "竖式乘法的每一行是分配律展开后的部分积，数位对齐不能出错。",
        "带余除法满足 $a=bq+r$ 且 $0\\le r<b$；除数不能为 $0$。",
        "运算顺序为：括号、乘方、乘除（从左到右）、加减（从左到右）；负号的作用对象由括号决定。",
        "估算用来判断数量级，逆运算与末位检查用来确认精确结果。"
      ],
      "furtherReading": [
        {
          "title": "Basic Mathematics",
          "author": "Serge Lang",
          "note": "从整数、运算律一路讲到代数的基础英文教材，相关章节可以对照位值、分数与运算律的讲法。"
        },
        {
          "title": "Mathematics for the Nonmathematician",
          "author": "Morris Kline",
          "note": "以历史与应用视角重讲算术和代数，适合成年自学者建立整体图景，相关章节讨论数系与运算。"
        }
      ]
    },
    {
      "id": "arithmetic-2",
      "courseId": "arithmetic",
      "order": 2,
      "title": "分数、小数、百分数、比例与量纲",
      "summary": "把分数、小数、百分数与比例当作同一件事的不同写法，理解通分、约分与百分比变化的算理，并用量纲与单位换算检查实际问题中的计算。",
      "estimatedMinutes": 50,
      "objectives": [
        "能解释分数四则运算的算理，并进行通分、约分与混合计算。",
        "能在分数、小数、百分数之间转换，并用乘法因子处理百分比变化。",
        "能判断正比例与反比例关系，并用比例式解决实际问题。",
        "能通过单位换算与量纲检查计算过程和结果的合理性。"
      ],
      "content": "## 从“半个”到分数\n\n把一张饼平均分给 $4$ 个人，每人得到多少？整数不够用了。把 $1$ 平均分成 $4$ 份、取其中 $3$ 份，记作 $\\frac34$。一般地，$\\frac ab$（$a$ 为整数，$b$ 为正整数）表示把单位 $1$ 平均分成 $b$ 份后取 $a$ 份；同时，它也等于除法 $a\\div b$。分数线既是“平均分”的记号，也是除号，所以 $3\\div 4=\\frac34$。若分母为负，先把负号移到分子，例如 $\\frac{3}{-4}=-\\frac34$。\n\n分母不能是 $0$，因为“把 $1$ 平均分成 $0$ 份”没有意义，对应的除法 $a\\div 0$ 也没有定义。分子可以是 $0$：$\\frac07=0$，表示取 $0$ 份。\n\n## 分数为什么这样算\n\n**通分：只有单位相同，才能相加。** $\\frac23$ 与 $\\frac14$ 的“单位”分别是 $\\frac13$ 与 $\\frac14$，不能直接数个数。把两个分数都改写成分母相同的分数：\n\n$$\\frac23=\\frac{2\\times 4}{3\\times 4}=\\frac{8}{12},\\qquad \\frac14=\\frac{1\\times 3}{4\\times 3}=\\frac{3}{12}.$$\n\n分子分母同乘一个非零数，相当于把每一份切得更细，但总量不变，所以分数值不变。于是 $\\frac23+\\frac14=\\frac{8}{12}+\\frac{3}{12}=\\frac{11}{12}$。把分子分母分别相加得到 $\\frac{3}{7}$ 是错的：若 $\\frac12+\\frac12=\\frac24=\\frac12$，岂不是两个半张饼合起来还是半张？\n\n**乘法：先乘分子、再乘分母。** $\\frac23\\times\\frac45$ 表示“$\\frac23$ 的 $\\frac45$”。把单位正方形横着平均分成 $3$ 份、取 $2$ 份，再竖着平均分成 $5$ 份、取 $4$ 份，整个正方形被分成 $3\\times 5=15$ 个小格，取到的部分占 $2\\times 4=8$ 格，所以\n\n$$\\frac23\\times\\frac45=\\frac{2\\times 4}{3\\times 5}=\\frac{8}{15}.$$\n\n**除法：除以一个分数，等于乘它的倒数。** $6\\div\\frac23$ 问的是“$6$ 里面有多少个 $\\frac23$”。因为 $6$ 等于 $9$ 个 $\\frac23$，答案是 $9$；而 $6\\times\\frac32=9$，两者一致。一般地，\n\n$$\\frac ab\\div\\frac cd=\\frac ab\\times\\frac dc\\qquad(c\\ne 0).$$\n\n原因在于 $\\frac cd\\times\\frac dc=1$：除以 $\\frac cd$ 就是乘以一个“与它相乘得 $1$”的数，这样等式两边同乘 $\\frac dc$ 即可验证。\n\n## 小数、百分数：同一数量的不同写法\n\n小数的每一位也是位值：$0.375$ 表示 $3$ 个 $\\frac{1}{10}$、$7$ 个 $\\frac{1}{100}$、$5$ 个 $\\frac{1}{1000}$，即 $\\frac{375}{1000}=\\frac38$。分数化成小数，就是用分母去除分子：$\\frac38=3\\div 8=0.375$，$\\frac13=0.333\\ldots$。有些分数化出有限小数，有些化出无限循环小数。\n\n需要精确结果时，保留分数通常比保留小数更可靠；需要近似值时，按指定数位四舍五入：看保留位数的后一位，小于 $5$ 就舍去，大于或等于 $5$ 就向前进 $1$。例如 $\\frac13\\approx0.333$（保留三位小数），$\\frac23\\approx0.667$。近似会带来误差，连续运算时中间步骤应尽量多保留一位，最后再按需要舍入；也不要用提前舍入的数去判断两个量是否精确相等。\n\n**百分数**（percent）只是分母为 $100$ 的分数：$x\\%=\\frac{x}{100}$。于是 $25\\%=0.25$，$0.6=60\\%$，$1=100\\%$，$120\\%=1.2$。生活中的折扣也这样理解：打八折是按原价的 $80\\%$ 付款，打八五折是按 $85\\%$ 付款。\n\n当数量按百分比变化时，用**乘法因子**最清楚：增长 $20\\%$ 就是乘以 $1.2$，减少 $20\\%$ 就是乘以 $0.8$。从 $80$ 涨到 $100$，变化量是 $20$，相对于原来的 $80$ 是 $\\frac{20}{80}=25\\%$，所以上涨了 $25\\%$；反过来从 $100$ 降到 $80$，变化量 $20$ 相对于 $100$ 是 $20\\%$，所以下降了 $20\\%$。涨跌幅并不对称，因为“相对于谁”的分母变了。\n\n## 比例：两个比的相等关系\n\n比为 $3:4$ 表示“$3$ 份对 $4$ 份”，可以写成分数 $\\frac34$。若两个比相等，如 $\\frac34=\\frac{x}{12}$，则称它们构成**比例**。两边同乘分母 $4$ 与 $12$ 的最小公倍数 $12$，或直接交叉相乘：\n\n$$\\frac ab=\\frac cd\\quad\\Longleftrightarrow\\quad ad=bc\\qquad(b,d\\ne 0).$$\n\n这就是“内项之积等于外项之积”。例如 $\\frac34=\\frac{x}{12}$ 给出 $4x=36$，$x=9$。\n\n两种常见关系要分清：\n\n- **正比例**：两个量的比值固定，$y=kx$（$k>0$）。如单价固定时，总价与数量成正比。\n- **反比例**：两个量的乘积固定，$xy=k$（$k>0$）。如总工作量固定时，人数越多，所需天数越少。\n\n例：$3\\text{ kg}$ 苹果售价 $24$ 元，先求单价 $24\\div 3=8$ 元/千克，再乘 $5$，得 $5\\text{ kg}$ 售价 $40$ 元。反过来，若 $6$ 个人用 $4$ 天修完一段路，总工作量是 $6\\times 4=24$ 人·天；$8$ 个人做需要 $24\\div 8=3$ 天。\n\n## 量纲与单位换算\n\n物理量由数值与单位共同组成：单位是被测量所采用的标准量，数值表示被测量包含多少个这样的单位，因此“物理量 $=$ 数值 $\\times$ 单位”。只有同类的量才能相加：$5\\text{ m}+3\\text{ m}=8\\text{ m}$，但 $5\\text{ m}+3\\text{ cm}$ 必须先统一单位。换算时把换算关系写成分数为 $1$ 的因子，让单位相约：\n\n$$72\\text{ km/h}=72\\times\\frac{1000\\text{ m}}{1\\text{ km}}\\times\\frac{1\\text{ h}}{3600\\text{ s}}=72\\times\\frac{1000}{3600}\\text{ m/s}=20\\text{ m/s}.$$\n\n面积、体积的单位换算要特别小心：$1\\text{ m}=100\\text{ cm}$，但 $1\\text{ m}^2=10000\\text{ cm}^2$，$1\\text{ m}^3=1000000\\text{ cm}^3$，因为长度单位要乘两次、三次。\n\n## 例题\n\n**例 1** 计算 $\\frac23+\\frac34-\\frac16$。\n\n分母 $3,4,6$ 的最小公倍数是 $12$。通分后：\n\n$$\\frac{8}{12}+\\frac{9}{12}-\\frac{2}{12}=\\frac{8+9-2}{12}=\\frac{15}{12}=\\frac54.$$\n\n最后一步约分，分子分母同除以公因数 $3$。结果 $\\frac54$ 大于 $1$ 是合理的：$\\frac23+\\frac34$ 已经超过 $1$，再减去一个较小的 $\\frac16$，仍略大于 $1$。\n\n**例 2** 一件商品原价 $200$ 元，先涨价 $20\\%$，再打八折。最终价格是多少？相当于原价的百分之几？\n\n涨价后价格为 $200\\times 1.2=240$ 元；打八折是在 $240$ 元的基础上乘 $0.8$，得 $240\\times 0.8=192$ 元。因此最终价格是原价的 $\\frac{192}{200}=96\\%$，比原价低 $4\\%$。也可以直接用因子计算：$1.2\\times 0.8=0.96$。\n\n**例 3** 地图的比例尺是 $1:100000$。图上量得两地相距 $2.5\\text{ cm}$，实际距离是多少？\n\n图上 $1\\text{ cm}$ 代表实际 $100000\\text{ cm}$，而 $100000\\text{ cm}=1000\\text{ m}=1\\text{ km}$，所以图上 $2.5\\text{ cm}$ 代表实际 $2.5\\text{ km}$。这里先把比例尺看成“图上距离 : 实际距离”，再把长度统一换算，就不容易把乘除方向弄反。\n\n## 常见误区\n\n- **分母为 $0$**：$\\frac a0$ 与 $a\\div 0$ 都没有定义。\n- **分数相加时分子分母分别相加**：$\\frac23+\\frac14\\ne\\frac37$，必须先通分。\n- **除以分数时把被除数也翻转**：只需把除数取倒数，$\\frac ab\\div\\frac cd=\\frac ab\\times\\frac dc$。\n- **百分比找错基准**：增长与减少的百分比都以变化前的量为基数；连续两次变化时，第二次的基数是变化后的量。\n- **单位换算只换数值不换单位**：$72\\text{ km/h}=20\\text{ m/s}$；另外 $1\\text{ m}^2\\ne100\\text{ cm}^2$。\n- **把“百分点”与“百分比”混用**：从 $20\\%$ 升到 $25\\%$ 是上升 $5$ 个百分点，相对于原来的 $20\\%$ 则是上升 $25\\%$。\n\n分数、小数、百分数、比例与单位，都是“相对于某个基准”的语言。下一课我们会用字母代替具体的数，把这些运算关系写成一般的代数式，并开始解方程与不等式。",
      "checks": [
        {
          "type": "single",
          "question": "计算 $\\frac23+\\frac16$ 的值。",
          "options": [
            "$\\frac12$",
            "$\\frac56$",
            "$\\frac13$",
            "$\\frac19$"
          ],
          "answer": 1,
          "explanation": "先通分：$\\frac23=\\frac46$，所以 $\\frac23+\\frac16=\\frac46+\\frac16=\\frac56$。$\\frac13$ 来自把分子与分母分别相加的错误做法（$\\frac{2+1}{3+6}=\\frac39$）；$\\frac19$ 来自误把加法当成乘法（$\\frac23\\times\\frac16=\\frac{2}{18}$）；$\\frac12$ 是错误地做了减法得到的结果。",
          "id": "arithmetic-2--check-1"
        },
        {
          "type": "input",
          "question": "一辆汽车的速度是 $72\\text{ km/h}$，相当于多少 $\\text{m/s}$？可以只填数值，也可以带单位。",
          "accepted": [
            "20",
            "20m/s",
            "20 m/s",
            "20米/秒",
            "20 米/秒",
            "20m／s"
          ],
          "placeholder": "输入数值或带单位的答案",
          "explanation": "$72\\text{ km/h}=72\\times\\frac{1000\\text{ m}}{1\\text{ km}}\\times\\frac{1\\text{ h}}{3600\\text{ s}}=72\\times\\frac{1000}{3600}\\text{ m/s}=20\\text{ m/s}$。",
          "id": "arithmetic-2--check-2"
        },
        {
          "type": "multiple",
          "question": "关于百分数，以下哪些说法正确？",
          "options": [
            "打八折就是按原价的 $80\\%$ 付款",
            "一件商品先涨价 $20\\%$，再降价 $20\\%$，价格会回到原价",
            "从 $80$ 涨到 $100$ 是上涨了 $25\\%$",
            "百分数 $25\\%$ 与小数 $0.25$ 相等"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "$x\\%=\\frac{x}{100}$，所以 $25\\%=0.25$；打八折按原价的 $80\\%$ 付款。从 $80$ 到 $100$ 增加了 $20$，相对于原来的 $80$ 是 $\\frac{20}{80}=25\\%$。先涨 $20\\%$ 再降 $20\\%$，价格乘以 $1.2\\times 0.8=0.96$，是原价的 $96\\%$，并没有回到原价。",
          "id": "arithmetic-2--check-3"
        },
        {
          "type": "single",
          "question": "$3\\text{ kg}$ 苹果售价 $24$ 元。按同样单价，$5\\text{ kg}$ 苹果售价多少元？",
          "options": [
            "$40$ 元",
            "$45$ 元",
            "$32$ 元",
            "$72$ 元"
          ],
          "answer": 0,
          "explanation": "先求单价：$24\\div 3=8$ 元/千克；再乘数量：$8\\times 5=40$ 元。也可以列比例 $\\frac{3}{24}=\\frac{5}{x}$，交叉相乘得 $3x=120$，$x=40$。",
          "id": "arithmetic-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "计算 $\\frac56-\\frac38+\\frac14$，结果写成最简分数。",
          "hint": "分母 $6,8,4$ 的最小公倍数是 $24$，先全部通分再计算。",
          "solution": "最小公倍数为 $24$。$\\frac56=\\frac{20}{24}$，$\\frac38=\\frac{9}{24}$，$\\frac14=\\frac{6}{24}$。于是原式 $=\\frac{20}{24}-\\frac{9}{24}+\\frac{6}{24}=\\frac{20-9+6}{24}=\\frac{17}{24}$。$17$ 与 $24$ 没有公因数，已是最简。估算检验：$\\frac56$ 约为 $0.83$，$\\frac38$ 约为 $0.375$，$\\frac14=0.25$，结果约为 $0.71$，与 $\\frac{17}{24}$ 约 $0.708$ 相符。",
          "id": "arithmetic-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "一件商品原价 $200$ 元，先涨价 $20\\%$，再打八折。（1）最终价格是多少？（2）最终价格是原价的百分之几？比原价高还是低？（3）把原价换成任意正数 $P$，结论是否相同？",
          "hint": "每次变化都用一个乘法因子：涨价 $20\\%$ 乘 $1.2$，打八折乘 $0.8$。",
          "solution": "（1）涨价后为 $200\\times 1.2=240$ 元；打八折是在 $240$ 元基础上乘 $0.8$，得 $240\\times 0.8=192$ 元。（2）$\\frac{192}{200}=0.96=96\\%$，所以最终价格是原价的 $96\\%$，比原价低 $4\\%$。（3）换成任意正数 $P$，最终价格为 $P\\times 1.2\\times 0.8=0.96P$，是原价的 $96\\%$，仍比原价低 $4\\%$，结论与具体原价无关。关键在于两次变化的基数不同：第二次的 $20\\%$ 是相对于涨价后的价格计算的。",
          "id": "arithmetic-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "一项工程，$6$ 个人用 $4$ 天可以完成。假设每个人每天的工作效率相同。（1）$8$ 个人需要多少天？（2）若要求 $2$ 天完成，需要多少人？（3）如果人数变成原来的 $2$ 倍，所需天数变成原来的几分之几？请用“人·天”说明理由。",
          "hint": "总工作量固定，用“人数 × 天数”表示，这是一个带量纲的乘积。",
          "solution": "总工作量 $=6\\times 4=24$ 人·天，这个乘积在人数与天数变化时保持不变。（1）$8$ 个人需要 $24\\div 8=3$ 天。（2）$2$ 天完成需要 $24\\div 2=12$ 人。（3）人数乘以 $2$ 后，为保持乘积 $24$ 不变，天数必须乘以 $\\frac12$，即变成原来的二分之一。一般地，总工作量一定时，人数与天数成反比例 $xy=24$。检验：$8\\times 3=24$，$12\\times 2=24$，与原始数据 $6\\times 4=24$ 一致。",
          "id": "arithmetic-2--exercise-3"
        }
      ],
      "takeaways": [
        "$\\frac ab=a\\div b$，分母不能为 $0$；分数与小数、百分数只是同一数量的不同写法。",
        "分数加减要先通分，乘除分别按“分子乘分子、分母乘分母”和“乘除数倒数”进行。",
        "百分比变化用乘法因子表达：增长 $20\\%$ 乘 $1.2$，减少 $20\\%$ 乘 $0.8$；连续变化时基数会改变。",
        "正比例是比值固定 $y=kx$，反比例是乘积固定 $xy=k$。",
        "单位换算是乘一个等于 $1$ 的换算因子；面积、体积单位换算时指数也要作用到单位上。"
      ],
      "furtherReading": [
        {
          "title": "Basic Mathematics",
          "author": "Serge Lang",
          "note": "系统复习分数、小数、百分数与比例的基础教材，相关章节把算术规则与代数运算连接起来。"
        },
        {
          "title": "Mathematics for the Nonmathematician",
          "author": "Morris Kline",
          "note": "从应用与历史角度讲解数系、比例与度量，适合成年自学者配合本课阅读。"
        },
        {
          "title": "The Art of Problem Solving, Volume 1: The Basics",
          "author": "Sandor Lehoczky, Richard Rusczyk",
          "note": "面向竞赛与进阶练习的入门书，相关章节有大量比例、百分数与单位换算的习题。"
        }
      ]
    },
    {
      "id": "algebra-1",
      "courseId": "algebra-foundations",
      "order": 1,
      "title": "字母、代数式、方程与不等式",
      "summary": "从用字母表示数出发，练习合并同类项、去括号与因式分解，借助等式的天平模型解一元一次方程与不等式，并学会把文字情境翻译成式子。",
      "estimatedMinutes": 50,
      "objectives": [
        "能解释字母、代数式、系数与同类项的含义，并进行化简与求值。",
        "能依据运算律去括号、因式分解，并说明每一步的合法性。",
        "能解一元一次方程与一元一次不等式，并在数轴上解释不等式的解集。",
        "能把简单的文字情境翻译为方程或不等式，并检验解的实际意义。"
      ],
      "content": "## 为什么用字母\n\n算术处理的是具体的数，代数处理的是“一类数”。如果苹果每千克 $8$ 元，买 $n$ 千克的总价就是 $8n$ 元——一个式子概括了所有可能的购买量。字母并不是神秘的“未知东西”，它只是给一个可能变化的数或暂时未知的数起了名字。习惯上 $x,y,z$ 常表示未知数或变化的量，$a,b,c$ 常表示已知常数，但这只是约定，不是规则。\n\n由数、字母和运算符号组成的式子叫**代数式**，例如 $3x+2y-5$。单独的一个数或字母也算代数式。书写时省略乘号：$3x$ 就是 $3\\times x$，$ab$ 就是 $a\\times b$。把一个具体数值代入代数式，算出的结果叫代数式的值。\n\n## 代数式的化简\n\n在 $3x+2y-5$ 中，被加号、减号分开的三部分 $3x$、$2y$、$-5$ 叫**项**；数字因数 $3$、$2$ 叫相应项的系数，$-5$ 是常数项。所含字母相同、并且相同字母的指数也相同的项叫**同类项**。\n\n合并同类项的依据是分配律：\n\n$$3x+2x=(3+2)x=5x.$$\n\n这就像“$3$ 个苹果加 $2$ 个苹果是 $5$ 个苹果”。但 $3x+2y$ 不能合并，因为 $x$ 与 $y$ 是不同类的量；$3x+2x^2$ 也不能合并，因为 $x$ 与 $x^2$ 的“单位”不同。\n\n去括号同样来自分配律。$2(x+3)=2x+6$。若括号前是负号，相当于乘以 $-1$，括号内每一项都要变号：\n\n$$-(2x-3)=(-1)\\cdot 2x+(-1)\\cdot(-3)=-2x+3,\\qquad a-(b+c)=a-b-c.$$\n\n两个二项式相乘，可以把第一个括号看成一个整体，连续使用分配律：\n\n$$(a+b)(c+d)=a(c+d)+b(c+d)=ac+ad+bc+bd.$$\n\n例如 $(x+2)(x-3)=x^2-3x+2x-6=x^2-x-6$。\n\n## 因式分解：把和变回积\n\n展开是把乘积写成和，**因式分解**则反过来，把和写成乘积。它常用的方法有：\n\n- **提公因式**：$3x^2+6x=3x(x+2)$，因为每一项都含因子 $3x$；\n- **平方差公式**：$x^2-9=x^2-3^2=(x-3)(x+3)$；\n- **完全平方公式**：$x^2+6x+9=(x+3)^2$。\n\n这些都不是新规则，而是展开公式倒过来用。比如 $(x-3)(x+3)=x^2+3x-3x-9=x^2-9$，靠的是中间两项相互抵消。因式分解的价值在于：乘积形式能立刻告诉我们“什么时候等于 $0$”——若干个数的乘积为 $0$，当且仅当其中至少一个为 $0$。下一课解二次方程时，我们会反复用到这一点。\n\n## 方程：等式的天平\n\n含未知数的等式叫**方程**，使方程成立的未知数的值叫方程的**解**。解方程的依据是等式的性质：\n\n1. 等式两边同时加上或减去同一个数（或代数式），等式仍成立；\n2. 等式两边同时乘或除以同一个**非零**数，等式仍成立。\n\n把某项从一边移到另一边并改变符号，本质上是两边同时减去（或加上）这一项，所以“移项变号”只是性质 1 的简写。每一步变换都可逆，因此最后得到的 $x=6$ 与原方程等价，而不是“碰巧算到”。\n\n**例 1** 解方程 $3x-7=11$。\n\n两边同时加 $7$：$3x=18$；两边同时除以 $3$：$x=6$。检验：把 $x=6$ 代回原式，左边 $=3\\times 6-7=11=$ 右边，所以 $x=6$ 是解。\n\n**例 2** 解方程 $\\frac{x-1}{2}-\\frac{x+2}{3}=1$。\n\n先去分母。分母 $2$ 与 $3$ 的最小公倍数是 $6$，两边同乘 $6$。注意右边的 $1$ 也必须乘 $6$：\n\n$$3(x-1)-2(x+2)=6.$$\n\n去括号得 $3x-3-2x-4=6$，合并得 $x-7=6$，所以 $x=13$。检验：左边 $=\\frac{13-1}{2}-\\frac{13+2}{3}=6-5=1=$ 右边。去分母时若忘了乘不含分母的项，或漏掉括号，是这类题最常见的错误。\n\n## 不等式：方向何时翻转\n\n表示大小关系的式子叫**不等式**。解不等式的步骤与解方程几乎一样：两边同加同减同一个数，或同乘同除同一个正数，不等号方向不变。但有一个关键例外：\n\n> **不等式性质** 不等式两边同乘或同除同一个负数，不等号方向要反过来。\n\n理由可以用数轴说明：$2<3$，两边同乘 $-1$ 得到 $-2$ 与 $-3$，而在数轴上 $-2$ 在 $-3$ 的右边，所以 $-2>-3$。乘以负数相当于把数轴关于原点翻转，左右次序随之颠倒。\n\n**例 3** 解不等式 $3-2x>7$。\n\n两边减 $3$：$-2x>4$。两边除以 $-2$，不等号反向：$x<-2$。解集是 $\\{x\\mid x<-2\\}$。检验几个点：$x=-3$ 时 $3-2(-3)=9>7$，成立；$x=0$ 时 $3>7$，不成立；$x=-2$ 时左边等于 $7$，不满足严格大于，所以 $-2$ 不在解集中。\n\n**例 4** 某打车服务每次收固定服务费 $10$ 元，另按每千米 $2$ 元计费。若一次出行的预算是不超过 $50$ 元，最多可以行驶多少千米？\n\n设行驶 $x$ 千米，费用为 $10+2x$ 元。要求 $10+2x\\le 50$，即 $2x\\le 40$，所以 $x\\le 20$。最多行驶 $20$ 千米。这里“不超过”对应 $\\le$，“正好花完 $50$ 元”也允许，所以用非严格不等号。\n\n解现实问题时，设未知数、列式、求解、检验四步缺一不可：要回头检查解是否符合实际意义（例如里程不能为负），并在原情境中解释它。\n\n## 常见误区\n\n- **把 $3x$ 当成 $3+x$，或把 $x^2$ 当成 $2x$**：$3x=3\\cdot x$，$x^2=x\\cdot x$。\n- **去括号时只变第一项的符号**：$-(x-3)=-x+3$，两项都变号。\n- **去分母时漏乘不含分母的项**：例 2 中的常数 $1$ 也要乘 $6$。\n- **解不等式时除以负数不变号**：这是最易失分的一步。\n- **随意约去含未知数的因子**：由 $x^2=3x$ 得 $x=3$ 会丢解；正确做法是移项分解为 $x(x-3)=0$，得 $x=0$ 或 $x=3$。\n- **不检验**：把解代回原式，既能发现计算错误，也能排除“增根”。\n\n字母与符号让我们能写出一般的规律，运算律保证变形合法，等式与不等式的性质则让我们能一步步把未知量“孤立”出来。下一课我们会把这些工具放到坐标系里，用几何图像理解一次方程与二次方程。",
      "checks": [
        {
          "type": "single",
          "question": "去掉括号后，$-(2x-3)$ 等于下列哪一项？",
          "options": [
            "$-2x-3$",
            "$-2x+3$",
            "$2x-3$",
            "$2x+3$"
          ],
          "answer": 1,
          "explanation": "括号前的负号相当于乘以 $-1$，由分配律，括号内每一项都要变号：$-(2x-3)=(-1)\\cdot 2x+(-1)\\cdot(-3)=-2x+3$。只变第一项而写成 $-2x-3$ 是常见错误。",
          "id": "algebra-1--check-1"
        },
        {
          "type": "input",
          "question": "解方程 $3x-7=11$，输入 $x$ 的值。",
          "accepted": [
            "6",
            "x=6",
            "x = 6"
          ],
          "placeholder": "输入 x 的值",
          "explanation": "两边同时加 $7$ 得 $3x=18$，再两边同时除以 $3$ 得 $x=6$。代入检验：$3\\times 6-7=11$，成立。",
          "id": "algebra-1--check-2"
        },
        {
          "type": "multiple",
          "question": "若 $a>b$，以下哪些结论一定成立？",
          "options": [
            "$a+3>b+3$",
            "$a-3>b-3$",
            "$-2a>-2b$",
            "$\\frac{a}{2}>\\frac{b}{2}$"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "不等式两边同加、同减同一个数，方向不变，所以前两项成立；两边同除以正数 $2$，方向也不变，第四项成立。第三项两边同乘 $-2$，不等号应当反向，正确结论是 $-2a<-2b$，所以第三项错误。",
          "id": "algebra-1--check-3"
        },
        {
          "type": "single",
          "question": "不等式 $3-2x>7$ 的解集是下列哪一个？",
          "options": [
            "$x<-2$",
            "$x>-2$",
            "$x<2$",
            "$x>2$"
          ],
          "answer": 0,
          "explanation": "两边减 $3$ 得 $-2x>4$；两边同除以 $-2$，不等号反向，得 $x<-2$。代点检验：$x=-3$ 时左边为 $9>7$，成立；$x=0$ 时左边为 $3$，不成立。",
          "id": "algebra-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "化简 $2(3x-1)-3(x-4)$，并求当 $x=2$ 时代数式的值。",
          "hint": "先用分配律去括号，注意第二项括号前是 $-3$；合并同类项后再代入求值。",
          "solution": "去括号：$2(3x-1)=6x-2$，$-3(x-4)=-3x+12$。所以原式 $=6x-2-3x+12=3x+10$。当 $x=2$ 时，值为 $3\\times 2+10=16$。用原式复核：$2(3\\times 2-1)-3(2-4)=2\\times 5-3\\times(-2)=10+6=16$，一致。",
          "id": "algebra-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "解方程 $\\frac{x-1}{2}-\\frac{x+2}{3}=1$，并代入检验。",
          "hint": "两边同乘分母的最小公倍数 $6$，注意右边的 $1$ 也要乘 $6$，且分子是整体要加括号。",
          "solution": "两边同乘 $6$：$3(x-1)-2(x+2)=6$。去括号：$3x-3-2x-4=6$。合并：$x-7=6$，所以 $x=13$。检验：把 $x=13$ 代入左边，$\\frac{13-1}{2}-\\frac{13+2}{3}=6-5=1$，等于右边，因此 $x=13$ 是原方程的解。",
          "id": "algebra-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "某手机有两种套餐：A 套餐月租 $30$ 元，另按每分钟 $0.2$ 元计费；B 套餐无月租，按每分钟 $0.5$ 元计费。设每月通话 $x$ 分钟。（1）分别写出两种套餐的费用；（2）通话多少分钟时，A 套餐比 B 套餐便宜？（3）每月通话 $100$ 分钟时，选哪种套餐更划算？",
          "hint": "先列不等式 $30+0.2x<0.5x$，再移项、合并、除以正数；最后分别计算 $x=100$ 时的费用。",
          "solution": "（1）A 套餐费用为 $30+0.2x$ 元，B 套餐费用为 $0.5x$ 元。（2）要求 A 比 B 便宜，即 $30+0.2x<0.5x$。移项得 $30<0.3x$，两边除以正数 $0.3$（不等号不变），得 $x>100$。所以每月通话超过 $100$ 分钟时，A 套餐更便宜。（3）$x=100$ 时，A 套餐 $30+20=50$ 元，B 套餐 $50$ 元，两者相同；通话 $120$ 分钟时，A 为 $54$ 元，B 为 $60$ 元，A 更便宜，与第（2）问的结论一致。",
          "id": "algebra-1--exercise-3"
        }
      ],
      "takeaways": [
        "字母可以表示一类数或未知量；$3x$ 表示 $3\\times x$，代入数值后代数式就得到具体的值。",
        "合并同类项、去括号与因式分解都来自分配律；因式分解是展开的逆过程。",
        "解方程相当于保持天平平衡：两边同加减、同乘除同一个非零数；去分母时每一项都要乘。",
        "不等式两边同乘或同除负数时，不等号方向必须反转。",
        "解完要代回检验，并结合实际意义取舍；不要随意约去可能为零的未知数。"
      ],
      "furtherReading": [
        {
          "title": "Algebra",
          "author": "I. M. Gelfand, Alexander Shen",
          "note": "以清晰、重理解的方式讲解代数式、方程与不等式，适合作为从算术走向代数的第一本英文教材。"
        },
        {
          "title": "Basic Mathematics",
          "author": "Serge Lang",
          "note": "作者用紧凑的方式复习算术与代数基础，相关章节可配合本课巩固符号运算与方程变形。"
        },
        {
          "title": "Introduction to Algebra",
          "author": "Richard Rusczyk",
          "note": "面向初学者的系统代数教材，习题丰富，适合在学完本课后继续练习解方程与应用题。"
        }
      ]
    },
    {
      "id": "algebra-2",
      "courseId": "algebra-foundations",
      "order": 2,
      "title": "坐标系、直线与二次方程",
      "summary": "用平面直角坐标系连接代数与几何：从点的坐标出发理解直线的斜率与方程，用交点解释方程组，再推导求根公式并研究抛物线与实根个数。",
      "estimatedMinutes": 55,
      "objectives": [
        "能在直角坐标系中描点、判断象限，并写出过两点的直线方程。",
        "能求两条直线的交点，并说明方程组解的情况与直线位置的关系。",
        "能用因式分解与求根公式解一元二次方程，并用判别式判断实根个数。",
        "能把抛物线的顶点、开口方向与二次方程的根联系起来解决实际问题。"
      ],
      "content": "## 从方程到图像\n\n一个方程往往含两个未知量，例如 $y=2x+1$。对每一个 $x$，都能算出一个 $y$；把每一对 $(x,y)$ 看作平面上的一个点，所有满足关系的点就组成一条曲线。这样，“数之间的关系”变成了“看得见的形状”。这一课先建立平面直角坐标系，再用它理解直线、方程组与二次方程。\n\n## 平面直角坐标系\n\n取两条互相垂直的数轴：水平的 $x$ 轴（向右为正）与竖直的 $y$ 轴（向上为正），交点是原点 $O(0,0)$。平面上一点到 $y$ 轴、$x$ 轴的有向距离分别给出它的横坐标与纵坐标，记作 $P(x,y)$。例如 $(3,-2)$ 表示从原点向右 $3$、向下 $2$。两条坐标轴把平面分成四个象限，从右上角开始逆时针依次为第一、第二、第三、第四象限；坐标轴上的点不属于任何象限。\n\n有序数对中的顺序不能交换：$(3,-2)$ 与 $(-2,3)$ 是两个不同的点。方程 $y=2x+1$ 的解集是所有满足它的点，例如 $(0,1)$、$(1,3)$、$(2,5)$；把它们画出来，恰好落在一条直线上。\n\n## 直线：斜率与截距\n\n形如 $y=mx+b$ 的关系，其图像是一条直线。$b$ 是**$y$ 截距**，即直线与 $y$ 轴交点的纵坐标（令 $x=0$ 即得）；$m$ 是**斜率**，表示 $x$ 每增加 $1$ 时 $y$ 的变化量。经过两点 $(x_1,y_1)$、$(x_2,y_2)$（$x_1\\ne x_2$）的直线斜率为\n\n$$m=\\frac{y_2-y_1}{x_2-x_1}.$$\n\n这个公式就是“$y$ 的变化量除以 $x$ 的变化量”。求经过 $(1,3)$ 与 $(4,9)$ 的直线：$m=\\frac{9-3}{4-1}=2$。任取线上一点 $(1,3)$，由斜率的含义，$y-3=2(x-1)$，整理得 $y=2x+1$。这就是**点斜式**。\n\n$m>0$ 时直线从左下到右上，$m<0$ 时从左上到右下；$|m|$ 越大直线越陡。水平直线 $y=2$ 的斜率为 $0$，但竖直直线 $x=3$ 的斜率**不存在**，因为它的 $x$ 变化量为 $0$，而 $0$ 不能作除数。\n\n两条相交直线对应一个二元一次方程组，交点坐标就是方程组的解。例如\n\n$$\\begin{cases} y=2x+1,\\\\ y=-x+7.\\end{cases}$$\n\n令 $2x+1=-x+7$，得 $3x=6$，$x=2$，进而 $y=5$。所以交点是 $(2,5)$。两条直线也可能平行（无交点，方程组无解），或者重合（无穷多个交点，方程组有无穷多解）。求两条直线的交点，本质上是找同时满足两个关系的点。\n\n## 二次方程：从因式分解到求根公式\n\n形如 $ax^2+bx+c=0$（$a\\ne 0$）的方程叫**一元二次方程**。最简单的解法是因式分解，它依赖“乘积为 $0$ 则至少一个因子为 $0$”。\n\n**例 1** 解 $x^2-5x+6=0$。因为 $x^2-5x+6=(x-2)(x-3)$，所以 $(x-2)(x-3)=0$，得 $x=2$ 或 $x=3$。\n\n并不是每个二次式都能一眼分解。对一般的 $ax^2+bx+c=0$，用**配方法**可以推出求根公式。两边除以 $a$：\n\n$$x^2+\\frac ba x+\\frac ca=0.$$\n\n把前两项配成完全平方，需要加上并减去 $\\left(\\frac{b}{2a}\\right)^2$，整理得\n\n$$\\left(x+\\frac{b}{2a}\\right)^2=\\frac{b^2-4ac}{4a^2}.$$\n\n于是 $x+\\frac{b}{2a}=\\pm\\frac{\\sqrt{b^2-4ac}}{2a}$（这里要求根号内非负），即\n\n$$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}.$$\n\n根号内的量 $\\Delta=b^2-4ac$ 叫**判别式**，它决定实根的个数：\n\n- $\\Delta>0$：有两个不相等的实根；\n- $\\Delta=0$：有两个相等的实根（一个重根），图像与 $x$ 轴相切；\n- $\\Delta<0$：在实数范围内没有解，图像与 $x$ 轴不相交。\n\n**例 2** 解 $2x^2+3x-2=0$。这里 $a=2,b=3,c=-2$，$\\Delta=3^2-4\\cdot 2\\cdot(-2)=9+16=25$。所以\n\n$$x=\\frac{-3\\pm\\sqrt{25}}{2\\cdot 2}=\\frac{-3\\pm 5}{4},$$\n\n得 $x=\\frac12$ 或 $x=-2$。检验：$x=\\frac12$ 时 $2\\cdot\\frac14+\\frac32-2=\\frac12+\\frac32-2=0$；$x=-2$ 时 $8-6-2=0$。\n\n还有一个有用的规律：若 $x_1,x_2$ 是 $ax^2+bx+c=0$ 的两根，则\n\n$$x_1+x_2=-\\frac ba,\\qquad x_1x_2=\\frac ca.$$\n\n对上面的例子，$x_1+x_2=\\frac12-2=-\\frac32=-\\frac ba$，$x_1x_2=\\frac12\\cdot(-2)=-1=\\frac ca$，正好吻合。这两个关系可以由因式分解 $a(x-x_1)(x-x_2)=ax^2+bx+c$ 比较系数得到。\n\n## 抛物线：二次方程的图像\n\n二次函数 $y=ax^2+bx+c$（$a\\ne 0$）的图像是一条**抛物线**。$a>0$ 时开口向上，$a<0$ 时开口向下。它与 $x$ 轴的交点横坐标正是方程 $ax^2+bx+c=0$ 的实根，所以判别式也告诉我们抛物线与 $x$ 轴相交、相切还是不相交。\n\n抛物线有对称轴 $x=-\\frac{b}{2a}$，顶点就在这条对称轴上。例如 $y=x^2-5x+6$，它的根是 $2$ 与 $3$，与 $x$ 轴交于 $(2,0)$、$(3,0)$；顶点横坐标 $x=\\frac52$，纵坐标为 $\\left(\\frac52\\right)^2-5\\cdot\\frac52+6=-\\frac14$，所以顶点是 $\\left(\\frac52,-\\frac14\\right)$。配方检验：$y=(x-\\frac52)^2-\\frac14$，与前面一致。\n\n**例 3** 一块矩形花园的面积是 $24\\text{ m}^2$，长比宽多 $2\\text{ m}$，求它的宽与长。\n\n设宽为 $w$ 米，则长为 $w+2$ 米，面积条件是 $w(w+2)=24$，即 $w^2+2w-24=0$。因式分解得 $(w+6)(w-4)=0$，所以 $w=4$ 或 $w=-6$。宽度不能为负，舍去 $w=-6$，得宽 $4\\text{ m}$、长 $6\\text{ m}$。检验：$4\\times 6=24$，且 $6-4=2$，符合题意。\n\n## 用图像解一元二次不等式\n\n二次函数 $y=ax^2+bx+c$ 的图像与 $x$ 轴的交点，对应方程 $ax^2+bx+c=0$ 的实根；图像在 $x$ 轴上方或下方的区间，就给出相应二次不等式的解集。\n\n例如解 $x^2-5x+6>0$。先因式分解得 $(x-2)(x-3)>0$，所以抛物线 $y=x^2-5x+6$ 与 $x$ 轴交于 $x=2$ 和 $x=3$，开口向上。图像在 $x$ 轴上方对应 $x<2$ 或 $x>3$，因此解集为 $(-\\infty,2)\\cup(3,+\\infty)$。若解 $x^2-5x+6<0$，则取图像在 $x$ 轴下方的部分，解集为 $(2,3)$。\n\n若 $\\Delta<0$ 且 $a>0$，抛物线整个在 $x$ 轴上方，所以 $ax^2+bx+c>0$ 的解集是 $\\mathbb R$，而 $ax^2+bx+c<0$ 无实数解；若 $a<0$，两者互换。关键始终是先看开口方向，再看与 $x$ 轴的交点。解集通常写成区间，边界点是否取到由不等号是否带等号决定。\n\n## 常见误区\n\n- **把点的坐标顺序写反**：$(x,y)$ 先横后纵。\n- **认为竖直直线的斜率为 $0$**：水平直线斜率为 $0$，竖直直线斜率不存在。\n- **用两点求斜率时次序不一致**：分子与分母必须用同样的两点顺序。\n- **解 $x^2=9$ 只写 $x=3$**：漏掉了 $x=-3$；平方等于 $9$ 的数有两个。\n- **忘记求根公式中的 $\\pm$**，或把 $b^2-4ac$ 的符号算错，尤其是 $c<0$ 时。\n- **说“无解”时忘记限定范围**：$\\Delta<0$ 时方程在实数范围内没有实根；将来学了复数，还会有两个共轭复根。\n- **列方程后不检验实际意义**：几何长度、人数等常需舍去负根或分数根。\n\n坐标系把方程的解变成了点与曲线，把“求方程组的解”变成了“求两条直线的交点”。下一课我们会正式引入函数的概念，系统研究图像、定义域与图像变换。",
      "checks": [
        {
          "type": "single",
          "question": "点 $(3,-2)$ 位于平面直角坐标系的哪个象限？",
          "options": [
            "第一象限",
            "第二象限",
            "第三象限",
            "第四象限"
          ],
          "answer": 3,
          "explanation": "横坐标 $3>0$、纵坐标 $-2<0$，点在右下方的第四象限。第一象限两点坐标均为正，第二象限横负纵正，第三象限均为负。",
          "id": "algebra-2--check-1"
        },
        {
          "type": "input",
          "question": "直线 $y=2x+1$ 与直线 $y=-x+7$ 的交点坐标是什么？输入形如 $(x,y)$ 的坐标。",
          "accepted": [
            "(2,5)",
            "(2, 5)",
            "（2，5）",
            "2,5",
            "2，5",
            "x=2,y=5",
            "x=2，y=5"
          ],
          "placeholder": "输入交点坐标",
          "explanation": "令两式的 $y$ 相等：$2x+1=-x+7$，得 $3x=6$，$x=2$；代回得 $y=2\\times 2+1=5$。交点为 $(2,5)$，它同时满足两个方程（$5=-2+7$ 也成立）。",
          "id": "algebra-2--check-2"
        },
        {
          "type": "single",
          "question": "方程 $x^2-5x+6=0$ 的解是下列哪一组？",
          "options": [
            "$x=2$ 或 $x=3$",
            "$x=-2$ 或 $x=-3$",
            "$x=1$ 或 $x=6$",
            "没有实数解"
          ],
          "answer": 0,
          "explanation": "因式分解：$x^2-5x+6=(x-2)(x-3)$。乘积为 $0$ 意味着 $x-2=0$ 或 $x-3=0$，即 $x=2$ 或 $x=3$。代回检验：$4-10+6=0$，$9-15+6=0$。",
          "id": "algebra-2--check-3"
        },
        {
          "type": "multiple",
          "question": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）及其判别式 $\\Delta=b^2-4ac$，以下哪些说法正确？",
          "options": [
            "$\\Delta>0$ 时方程有两个不相等的实根",
            "$\\Delta=0$ 时方程有两个相等的实根",
            "$\\Delta<0$ 时方程在实数范围内没有解",
            "$\\Delta$ 一定大于 $0$"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "判别式的符号决定实根个数：正数对应两个不同实根，零对应重根，负数对应无实根（因为求根公式中要对负数开平方）。$\\Delta$ 可正可负也可为零，例如 $x^2+1=0$ 的判别式为 $-4$，所以第四项错误。",
          "id": "algebra-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求经过点 $(2,1)$ 和 $(5,10)$ 的直线方程，写成 $y=mx+b$ 的形式，并验证两点都在直线上。",
          "hint": "先用两点求斜率，再用点斜式写出方程；最后把两个点的坐标分别代入。",
          "solution": "斜率 $m=\\frac{10-1}{5-2}=\\frac93=3$。取点 $(2,1)$，由点斜式 $y-1=3(x-2)$，整理得 $y=3x-5$。验证：$x=2$ 时 $y=6-5=1$；$x=5$ 时 $y=15-5=10$，两点都在直线上。",
          "id": "algebra-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用求根公式解方程 $2x^2+3x-2=0$，再用两根之和与两根之积检验结果。",
          "hint": "$a=2$，$b=3$，$c=-2$，先算 $\\Delta=b^2-4ac$，注意 $c$ 为负使 $4ac$ 为负。",
          "solution": "$\\Delta=3^2-4\\cdot 2\\cdot(-2)=9+16=25>0$，所以有两个不同实根。$x=\\frac{-3\\pm\\sqrt{25}}{2\\times 2}=\\frac{-3\\pm 5}{4}$，得 $x_1=\\frac{2}{4}=\\frac12$，$x_2=\\frac{-8}{4}=-2$。检验：$x_1+x_2=\\frac12-2=-\\frac32=-\\frac{b}{a}$；$x_1x_2=\\frac12\\times(-2)=-1=\\frac{c}{a}$，两根之和与积均符合韦达关系。",
          "id": "algebra-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "一块矩形花园的面积为 $24\\text{ m}^2$，长比宽多 $2\\text{ m}$。设宽为 $w$ 米，列出方程并求解，说明为什么舍去一个根，并检验答案。",
          "hint": "长是 $w+2$，面积是 $w(w+2)$；解出两个根后，想一想哪一个能作为实际的宽度。",
          "solution": "由面积得 $w(w+2)=24$，展开为 $w^2+2w-24=0$。因式分解：$(w+6)(w-4)=0$，所以 $w=-6$ 或 $w=4$。宽度是长度，必须为正，故舍去 $w=-6$，取 $w=4$。于是宽为 $4\\text{ m}$，长为 $4+2=6\\text{ m}$。检验：面积 $4\\times 6=24\\text{ m}^2$，长与宽之差 $6-4=2\\text{ m}$，均符合题意。",
          "id": "algebra-2--exercise-3"
        }
      ],
      "takeaways": [
        "平面直角坐标系用有序数对 $(x,y)$ 表示点，方程的解集对应平面上的点集。",
        "直线 $y=mx+b$ 的斜率 $m$ 是 $y$ 随 $x$ 的变化率，$b$ 是 $y$ 截距；竖直直线斜率不存在。",
        "两条直线的交点对应二元一次方程组的解；平行则无解，重合则有无穷多解。",
        "求根公式 $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ 来自配方法，判别式 $\\Delta=b^2-4ac$ 决定实根个数。",
        "抛物线与 $x$ 轴的交点横坐标就是二次方程的实根；实际问题中要按意义舍去不合理的根。"
      ],
      "furtherReading": [
        {
          "title": "The Method of Coordinates",
          "author": "I. M. Gelfand, E. G. Glagoleva, A. A. Kirillov",
          "note": "以坐标方法为主线的小册子，用清晰的几何直观讲解点、直线与方程，适合配合本课深入理解解析几何。"
        },
        {
          "title": "Algebra",
          "author": "I. M. Gelfand, Alexander Shen",
          "note": "相关章节讨论二次方程、韦达关系与因式分解，讲解注重“为什么”，可作为本课的代数补充。"
        },
        {
          "title": "Precalculus: Mathematics for Calculus",
          "author": "James Stewart, Lothar Redlin, Saleem Watson",
          "note": "标准入门教材，相关章节有坐标、直线、二次函数与方程的大量例题和习题。"
        }
      ]
    },
    {
      "id": "functions-1",
      "courseId": "functions-models",
      "order": 1,
      "title": "函数、图像与变换",
      "summary": "从输入与唯一输出的对应出发理解函数，练习求定义域与值域、用竖直线检验图像，并掌握平移、伸缩与反射对基本图像的影响。",
      "estimatedMinutes": 50,
      "objectives": [
        "能判断一个对应关系是否为函数，并解释“唯一输出”的含义。",
        "能求由解析式给出的函数的定义域与值域，并用图像描述其变化。",
        "能说明 $y=f(x-h)+k$、$y=af(x)$、$y=-f(x)$、$y=f(-x)$ 等变换对图像的影响。",
        "能利用关键点（如顶点）跟踪复合变换，并写出变换后的函数。"
      ],
      "content": "## 从“输入—输出”说起\n\n按下一个按钮，自动售货机掉出一瓶饮料；输入行驶里程，计价器给出车费。这种“给定一个输入，按规则得到唯一输出”的关系，就是函数的核心。数学把这件事说得更精确：\n\n> **定义（函数）** 设 $A,B$ 是两个非空数集。如果对 $A$ 中每一个 $x$，按照某种对应法则 $f$，在 $B$ 中都有**唯一确定**的 $y$ 与之对应，就说 $f$ 是从 $A$ 到 $B$ 的函数，记作 $y=f(x)$。$x$ 叫自变量，$y$ 叫因变量；$A$ 是定义域，所有实际取到的 $f(x)$ 组成的集合是值域。\n\n“唯一”是关键词。一个 $x$ 不能同时对应两个 $y$，但不同的 $x$ 可以对应同一个 $y$：$f(x)=x^2$ 中 $f(2)=f(-2)=4$，仍然是函数。记号 $f(x)$ 表示“函数 $f$ 在 $x$ 处的值”，是一个整体，**不是** $f$ 乘以 $x$。\n\n判断一个关系是不是函数，可以看它的图像是否满足**竖直线检验**：任意一条竖直直线与图像至多有一个交点。例如圆 $x^2+y^2=1$ 在 $x=0$ 时对应 $y=1$ 与 $y=-1$ 两个值，所以它不表示 $y$ 关于 $x$ 的函数。\n\n## 定义域与值域\n\n对一个用解析式给出的函数，**定义域**常约定为使式子有意义的所有实数组成的集合。需要留心两类限制：\n\n- 分母不能为 $0$；\n- 偶次根号内的量必须非负。\n\n例如 $f(x)=\\frac{1}{x-2}$ 的定义域是 $x\\ne 2$；$g(x)=\\sqrt{x-1}$ 的定义域是 $x\\ge 1$，值域是 $[0,+\\infty)$；$h(x)=\\frac{\\sqrt{x+2}}{x-1}$ 同时要求 $x+2\\ge 0$ 与 $x\\ne 1$，定义域是 $[-2,1)\\cup(1,+\\infty)$。\n\n**值域**是定义域中所有 $x$ 对应的输出组成的集合。求值域往往比求定义域难，但只要画出图像或观察函数的变化趋势，就能得到可靠结论。例如 $f(x)=x^2$ 的值域是 $[0,+\\infty)$，因为平方不可能为负，且每个非负数都能取到；$f(x)=\\frac1x$ 的值域是 $y\\ne 0$。\n\n函数可以用解析式、表格或图像表示。分段函数也是函数，例如 $f(x)=|x|$ 可以写成\n\n$$f(x)=\\begin{cases} x, & x\\ge 0,\\\\ -x, & x<0.\\end{cases}$$\n\n它在 $x=0$ 处取到 $0$，并对每个实数给出唯一值。\n\n## 图像与变换\n\n函数 $y=f(x)$ 的图像是点集 $\\{(x,f(x))\\mid x\\in\\text{定义域}\\}$。记住几张基本图像很有用：$y=x$ 是直线，$y=x^2$ 是开口向上的抛物线，$y=|x|$ 是 V 形折线，$y=\\sqrt x$ 从原点向右上方弯，$y=\\frac1x$ 是位于第一、三象限的双曲线。\n\n从 $y=f(x)$ 的图像出发，可以“改造”出许多新函数的图像。设 $h>0$，$k>0$：\n\n| 新函数 | 对图像的操作 | 直观理由 |\n| --- | --- | --- |\n| $y=f(x-h)$ | 向右平移 $h$ | 旧图像上 $(a,f(a))$ 变为 $(a+h,f(a))$ |\n| $y=f(x+h)$ | 向左平移 $h$ | 输入需要减去 $h$ 才能取到原来的值 |\n| $y=f(x)+k$ | 向上平移 $k$ | 每个纵坐标都加 $k$ |\n| $y=f(x)-k$ | 向下平移 $k$ | 每个纵坐标都减 $k$ |\n| $y=-f(x)$ | 关于 $x$ 轴反射 | 纵坐标变号 |\n| $y=f(-x)$ | 关于 $y$ 轴反射 | 横坐标变号 |\n| $y=af(x)$（$a>0$） | 纵向伸缩，$a>1$ 拉长，$0<a<1$ 压缩 | 每个纵坐标乘 $a$ |\n| $y=f(bx)$（$b>0$） | 横向伸缩，$b>1$ 压缩，$0<b<1$ 拉长 | 横坐标乘 $\\frac1b$ |\n\n横向变换的方向与直觉相反：$y=f(x-2)$ 是向右移，因为要让输入减去 $2$ 之后才回到原来 $f$ 的自变量。把所有操作叠加时，可以先做平移再做伸缩，但顺序不同结果可能不同，必须一步步跟踪关键点（如顶点）的移动。例如从 $y=x^2$ 到 $y=-2(x+1)^2+3$：先向左移 $1$ 得 $(x+1)^2$，再纵向拉长 $2$ 倍得 $2(x+1)^2$，然后关于 $x$ 轴反射得 $-2(x+1)^2$，最后向上移 $3$。新顶点由 $(0,0)$ 移到 $(-1,3)$，开口向下，最大值是 $3$，值域为 $(-\\infty,3]$。\n\n图像还可能具有对称性：若对定义域内每个 $x$ 都有 $f(-x)=f(x)$，图像关于 $y$ 轴对称，称为**偶函数**（如 $x^2$、$|x|$）；若 $f(-x)=-f(x)$，图像关于原点对称，称为**奇函数**（如 $x^3$、$\\frac1x$）。\n\n## 例题\n\n**例 1** 求 $h(x)=\\frac{\\sqrt{x+2}}{x-1}$ 的定义域。\n\n根号要求 $x+2\\ge 0$，即 $x\\ge -2$；分母要求 $x-1\\ne 0$，即 $x\\ne 1$。两个条件同时成立，定义域是 $[-2,1)\\cup(1,+\\infty)$。这里用方括号表示包含端点，圆括号表示不包含；$x=1$ 处函数无定义，须从区间中挖掉。\n\n**例 2** 已知 $f(x)=x^2-2x$，求 $f(3)$、$f(a+1)$ 与 $f(a+1)-f(a)$。\n\n$f(3)=9-6=3$。把 $a+1$ 当作整体代入：\n\n$$f(a+1)=(a+1)^2-2(a+1)=a^2+2a+1-2a-2=a^2-1.$$\n\n而 $f(a)=a^2-2a$，所以\n\n$$f(a+1)-f(a)=(a^2-1)-(a^2-2a)=2a-1.$$\n\n这个差表示“输入从 $a$ 增加到 $a+1$ 时，函数值改变了多少”。例如 $a=1$ 时，$f(2)-f(1)=0-(-1)=1$，而 $2\\cdot 1-1=1$，吻合。\n\n**例 3** 说明 $y=-2(x+1)^2+3$ 的图像可由 $y=x^2$ 经过哪些变换得到，并写出顶点、开口方向与值域。\n\n按上面的顺序：向左平移 $1$，纵向拉长 $2$ 倍，关于 $x$ 轴反射，向上平移 $3$。顶点从 $(0,0)$ 变为 $(-1,3)$；二次项系数为负，开口向下；因此 $y\\le 3$，值域为 $(-\\infty,3]$。\n\n## 常见误区\n\n- **把 $f(x)$ 当作 $f$ 乘 $x$**：$f$ 是函数名，$f(x)$ 是它在 $x$ 处的值；$f(3)$ 一般不等于 $3f$。\n- **混淆“唯一输出”与“唯一输入”**：函数允许多对一（多个 $x$ 对应同一 $y$），不允许一对多（一个 $x$ 对应多个 $y$）。\n- **求定义域时漏掉条件**：根号与分母的限制要同时满足，并取交集。\n- **平移方向弄反**：$f(x-2)$ 向右移，$f(x+2)$ 向左移。\n- **伸缩与平移顺序混乱**：如 $2(x+1)^2$ 与 $2x^2+1$ 不同；一步步跟踪顶点即可避免。\n- **把值域与定义域混淆**：定义域是输入的集合，值域是输出的集合。\n\n函数把“变化规律”写成了可计算、可画图的规则。下一课我们研究两类最重要的函数——指数函数与对数函数，它们分别刻画“按比例增长”和“把增长反过来读”。",
      "checks": [
        {
          "type": "single",
          "question": "下列关系中，哪一个不表示 $y$ 是 $x$ 的函数？",
          "options": [
            "$y=x^2$",
            "$y=x+1$",
            "$x^2+y^2=1$",
            "$y=|x|$"
          ],
          "answer": 2,
          "explanation": "函数要求每个 $x$ 只对应一个 $y$。在 $x^2+y^2=1$ 中，取 $x=0$ 时 $y=1$ 或 $y=-1$，一个输入对应两个输出，因此不表示 $y$ 关于 $x$ 的函数。其余三式对每个 $x$ 都只给出一个 $y$。",
          "id": "functions-1--check-1"
        },
        {
          "type": "input",
          "question": "已知 $f(x)=2x+3$，求 $f(a+1)$，用含 $a$ 的式子表示。",
          "accepted": [
            "2a+5",
            "2a + 5",
            "2a＋5",
            "2a +5"
          ],
          "placeholder": "输入含 a 的表达式",
          "explanation": "把 $a+1$ 作为整体代入：$f(a+1)=2(a+1)+3=2a+2+3=2a+5$。注意 $f(a+1)$ 不是 $f(a)+1$。",
          "id": "functions-1--check-2"
        },
        {
          "type": "single",
          "question": "将 $y=x^2$ 的图像向右平移 $2$ 个单位，再向上平移 $3$ 个单位，所得函数的解析式是？",
          "options": [
            "$y=(x-2)^2+3$",
            "$y=(x+2)^2+3$",
            "$y=(x-2)^2-3$",
            "$y=(x+3)^2-2$"
          ],
          "answer": 0,
          "explanation": "向右平移 $2$ 把 $x$ 换成 $x-2$，得 $y=(x-2)^2$；再向上平移 $3$ 就是在整个式子外加 $3$，得 $y=(x-2)^2+3$。顶点从 $(0,0)$ 移到 $(2,3)$。向左移才是 $x+2$。",
          "id": "functions-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于函数及其定义域，以下哪些说法正确？",
          "options": [
            "$f(x)=\\frac{1}{x-1}$ 的定义域是 $x\\ne 1$",
            "$g(x)=\\sqrt{x-2}$ 的定义域是 $x\\ge 2$",
            "按照定义，函数对定义域中的每一个输入都给出唯一确定的输出",
            "$f(x)$ 表示 $f$ 与 $x$ 的乘积"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "分母不能为零，所以 $x\\ne 1$；偶次根号内必须非负，所以 $x\\ge 2$；唯一确定的输出是函数的定义要求。$f(x)$ 是函数值的记号，不是乘法，第四项错误。",
          "id": "functions-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求函数 $h(x)=\\frac{\\sqrt{x+3}}{x-2}$ 的定义域，并用区间表示。",
          "hint": "根号内 $x+3$ 要非负，分母 $x-2$ 不能为零，两个条件同时成立。",
          "solution": "根号有意义要求 $x+3\\ge 0$，即 $x\\ge -3$；分母有意义要求 $x-2\\ne 0$，即 $x\\ne 2$。两者取公共部分，定义域为 $[-3,2)\\cup(2,+\\infty)$。检验：$x=-3$ 时分子为 $0$、分母为 $-5$，函数值为 $0$，允许；$x=2$ 时分母为零，必须排除。",
          "id": "functions-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "说明 $y=-2(x+1)^2+3$ 的图像可由 $y=x^2$ 经过哪些变换得到，并写出顶点坐标、开口方向与值域。",
          "hint": "按“左移、纵向伸缩、关于 $x$ 轴反射、上移”的顺序跟踪顶点 $(0,0)$ 的变化。",
          "solution": "从 $y=x^2$ 出发：（1）向左平移 $1$ 个单位，得 $y=(x+1)^2$；（2）纵向拉长到原来的 $2$ 倍，得 $y=2(x+1)^2$；（3）关于 $x$ 轴反射，得 $y=-2(x+1)^2$；（4）向上平移 $3$ 个单位，得 $y=-2(x+1)^2+3$。顶点相应地从 $(0,0)$ 移到 $(-1,0)$，再变为 $(-1,0)$，最后到 $(-1,3)$，所以顶点是 $(-1,3)$。二次项系数为负，开口向下；函数的最大值为 $3$，值域是 $(-\\infty,3]$。",
          "id": "functions-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "已知 $f(x)=x^2-2x$。（1）求 $f(a+1)$ 并化简；（2）求 $f(a+1)-f(a)$；（3）用 $a=1$ 检验第（2）问的结果，并说明这个差表示什么。",
          "hint": "把 $a+1$ 作为整体代入并展开；作差时注意 $f(a)=a^2-2a$。",
          "solution": "（1）$f(a+1)=(a+1)^2-2(a+1)=a^2+2a+1-2a-2=a^2-1$。（2）$f(a)=a^2-2a$，所以 $f(a+1)-f(a)=(a^2-1)-(a^2-2a)=2a-1$。（3）$a=1$ 时，$f(2)=4-4=0$，$f(1)=1-2=-1$，差为 $0-(-1)=1$；而 $2\\times 1-1=1$，吻合。这个差表示输入从 $a$ 增加到 $a+1$ 时函数值的变化量；当 $a$ 增大时，这个变化量也随之增大。",
          "id": "functions-1--exercise-3"
        }
      ],
      "takeaways": [
        "函数是“每个输入对应唯一输出”的规则；$f(x)$ 是函数值，不是乘法。",
        "求定义域要同时考虑分母不为零、偶次根号内非负等条件，并取交集。",
        "图像是点集 $\\{(x,f(x))\\}$，竖直线检验可以判断一个关系是否为函数。",
        "平移：$f(x-h)$ 向右、$f(x)+k$ 向上；伸缩与反射分别作用在横、纵坐标上，横向变化方向与直觉相反。",
        "复合变换要跟踪关键点；偶函数图像关于 $y$ 轴对称，奇函数图像关于原点对称。"
      ],
      "furtherReading": [
        {
          "title": "Functions and Graphs",
          "author": "I. M. Gelfand, E. G. Glagoleva, E. E. Shnol",
          "note": "篇幅精炼的经典小册子，专门讲函数、图像与变换，适合作为本课的配套读物。"
        },
        {
          "title": "Precalculus: Mathematics for Calculus",
          "author": "James Stewart, Lothar Redlin, Saleem Watson",
          "note": "标准微积分预备教材，相关章节系统讨论函数、定义域、图像变换与分段函数，例题丰富。"
        },
        {
          "title": "Algebra",
          "author": "I. M. Gelfand, Alexander Shen",
          "note": "从代数角度解释函数与图像的关系，相关章节有助于巩固代入、化简与对称性的理解。"
        }
      ]
    },
    {
      "id": "functions-2",
      "courseId": "functions-models",
      "order": 2,
      "title": "指数、对数与增长模型",
      "summary": "从重复相乘出发理解指数函数及其图像，把对数定义为指数的逆运算，掌握对数运算法则，并用指数与对数模型刻画复利、翻倍时间与半衰期。",
      "estimatedMinutes": 55,
      "objectives": [
        "能解释指数律与指数函数的性质，并说明底数为何要求大于 $0$ 且不等于 $1$。",
        "能把对数定义为指数的逆运算，运用对数法则与换底公式进行化简和计算。",
        "能建立指数增长与衰减模型，求出翻倍时间、半衰期等关键量。",
        "能识别并纠正对数运算与百分比增长中的常见错误。"
      ],
      "content": "## 从重复相乘说起\n\n细胞每分裂一次，数量就变为原来的两倍：$1,2,4,8,16,\\dots$。存款按年利率增长，利息也会在下一期继续生息。这类“每一步都乘以同一个因子”的变化，用加法描述不了，却可以用乘方简洁地写成 $2^x$。这一课研究两种互为“反操作”的函数：指数函数回答“按固定比例增长，$t$ 步后是多少”，对数函数回答“要达到某个值，需要多少步”。\n\n## 指数函数\n\n对正整数 $n$，$a^n$ 表示 $n$ 个 $a$ 相乘。为了让指数律在所有整数上成立，我们约定\n\n$$a^0=1,\\qquad a^{-n}=\\frac{1}{a^n}\\quad(a\\ne 0).$$\n\n例如 $a^0=1$ 并非硬性规定：若希望 $a^{m+0}=a^m\\cdot a^0$ 继续等于 $a^m$，就必须有 $a^0=1$。分数指数由根式定义：$a^{1/n}=\\sqrt[n]{a}$（$a>0$）。于是 $a^m$ 可以推广到任意实数指数，并保持三条指数律：\n\n$$a^m a^n=a^{m+n},\\qquad (a^m)^n=a^{mn},\\qquad (ab)^n=a^n b^n.$$\n\n形如 $y=a^x$（$a>0$，$a\\ne 1$）的函数叫**指数函数**。要求 $a>0$，是因为负数或零的任意实数次幂没有一致的定义；要求 $a\\ne 1$，是因为 $1^x$ 恒为 $1$，没有增长的含义，而且它不是一一对应，无法定义反函数（对数）。\n\n指数函数的图像都经过 $(0,1)$，因为 $a^0=1$；定义域是全体实数，值域是 $(0,+\\infty)$，图像永远在 $x$ 轴上方并以 $x$ 轴为水平渐近线。当 $a>1$ 时函数单调递增，增长越来越快；当 $0<a<1$ 时单调递减，衰减越来越慢。无论 $x$ 取何值都有 $a^x>0$；并且当 $a>1$ 时 $x\\to-\\infty$、当 $0<a<1$ 时 $x\\to+\\infty$，都有 $a^x\\to0$，所以 $x$ 轴是水平渐近线。\n\n## 对数：把指数反过来读\n\n若 $a^y=x$，我们就说“以 $a$ 为底 $x$ 的对数是 $y$”，记作\n\n$$\\log_a x=y\\quad\\Longleftrightarrow\\quad a^y=x\\qquad(a>0,\\ a\\ne 1).$$\n\n因为 $a^y$ 总是正数，对数的真数必须满足 $x>0$。由定义立刻得到\n\n$$\\log_a 1=0,\\qquad \\log_a a=1,\\qquad a^{\\log_a x}=x,\\qquad \\log_a(a^x)=x.$$\n\n对数的三条运算法则都可以由指数律推出。例如设 $x=a^u$、$y=a^v$，则 $xy=a^{u+v}$，所以\n\n$$\\log_a(xy)=u+v=\\log_a x+\\log_a y.$$\n\n同理有\n\n$$\\log_a\\frac xy=\\log_a x-\\log_a y,\\qquad \\log_a(x^r)=r\\log_a x\\qquad(x,y>0).$$\n\n换底公式把不同底的对数联系起来：\n\n$$\\log_a x=\\frac{\\log_b x}{\\log_b a}.$$\n\n特别地，以 $e\\approx 2.71828$ 为底的**自然对数**记作 $\\ln x$，以 $10$ 为底的**常用对数**记作 $\\lg x$。$e$ 是一个重要常数，会在微积分中反复出现；这里先把它当作一个方便的特殊底数。例如 $\\log_2 8=3$，因为 $2^3=8$；$\\log_3\\frac19=-2$，因为 $3^{-2}=\\frac19$；$\\ln e^5=5$。\n\n对数函数 $y=\\log_a x$（$a>0$，$a\\ne1$）的定义域是 $(0,+\\infty)$，值域是 $\\mathbb R$，图像经过 $(1,0)$。它与指数函数 $y=a^x$ 互为反函数，图像关于直线 $y=x$ 对称：当 $a>1$ 时单调递增，当 $0<a<1$ 时单调递减。底数 $a$ 决定增长的快慢和方向，真数 $x$ 必须为正，这是使用对数时最容易忽略的限制。\n\n## 增长与衰减模型\n\n若一个量每过一单位时间就乘以固定因子 $a$，则 $t$ 个单位时间后\n\n$$y(t)=y_0\\cdot a^t,$$\n\n其中 $y_0=y(0)$ 是初始值。若每期增长率为 $r$，则 $a=1+r$：增长 $20\\%$ 对应 $a=1.2$，减少 $20\\%$ 对应 $a=0.8$。若用自然指数写成 $y(t)=y_0e^{kt}$，则 $k$ 与 $a$ 的关系是 $a=e^k$，即 $k=\\ln a$。\n\n- **翻倍时间**：满足 $a^T=2$，即 $T=\\frac{\\ln 2}{\\ln a}$。例如年增长 $2\\%$ 时，$a=1.02$，$T=\\frac{\\ln 2}{\\ln 1.02}\\approx 35.0$ 年。\n- **半衰期**：满足 $a^T=\\frac12$，即 $T=\\frac{\\ln 2}{|\\ln a|}$。若 $a=\\frac12$，半衰期就是 $1$ 个时间单位。\n\n为什么翻倍时间与初始值无关？因为 $y(t)=y_0a^t$，要求 $y(T)=2y_0$ 就是 $a^T=2$，$y_0$ 被约掉了。增长的比例只由因子 $a$ 决定。这解释了许多“看似反直觉”的现象：只要增长率相同，小基数与大基数需要相同的时间来翻倍。\n\n## 例题\n\n**例 1** 解方程 $3^{2x-1}=27$，以及 $2^x=10$（结果用对数表示，并求近似值）。\n\n$27=3^3$，所以 $3^{2x-1}=3^3$。由于底数 $3>1$，指数函数是一一对应的，比较指数得 $2x-1=3$，即 $x=2$。\n\n对 $2^x=10$，由对数定义 $x=\\log_2 10=\\frac{\\ln 10}{\\ln 2}\\approx\\frac{2.3026}{0.6931}\\approx 3.32$。检验：$2^{3.32}\\approx 10$。\n\n**例 2** 化简 $\\log_2 12-\\log_2 3$，并计算 $\\log_3 27+\\log_3\\frac19$。\n\n$\\log_2 12-\\log_2 3=\\log_2\\frac{12}{3}=\\log_2 4=2$。$\\log_3 27=3$，$\\log_3\\frac19=-2$，所以和为 $3-2=1$。\n\n**例 3** 把 $1000$ 元存入年利率 $5\\%$、每年复利一次的账户。$t$ 年后余额为 $A(t)=1000\\times 1.05^t$ 元。求 $10$ 年后的余额与翻倍所需时间。\n\n$A(10)=1000\\times 1.05^{10}\\approx 1000\\times 1.6289=1628.9$ 元。翻倍要求 $1.05^t=2$，所以 $t=\\frac{\\ln 2}{\\ln 1.05}\\approx\\frac{0.6931}{0.04879}\\approx 14.2$ 年。也就是说，按这个利率大约 $14$ 年后 $1000$ 元变成约 $2000$ 元；若误以为“每年增长 $5\\%$，$20$ 年翻倍”，就忽略了复利是乘法而非加法。\n\n## 常见误区\n\n- **把对数的和用到加法上**：$\\log_a(x+y)\\ne\\log_a x+\\log_a y$；乘法的对数才等于对数的和。\n- **对负数或零取对数**：$\\log_a x$ 只对 $x>0$ 有定义。\n- **把 $\\log_a(xy)$ 写成 $\\log_a x\\cdot\\log_a y$**：正确法则是 $\\log_a(xy)=\\log_a x+\\log_a y$。\n- **混淆增长率与增长因子**：增长 $20\\%$ 是乘 $1.2$，不是乘 $1.2$ 再加 $20\\%$；减少 $20\\%$ 是乘 $0.8$。\n- **认为翻倍时间与初始值有关**：对同一增长因子，翻倍时间与 $y_0$ 无关。\n- **底数不合法**：$a=1$ 或 $a\\le 0$ 时，$a^x$ 不是我们讨论的指数函数；写作 $\\log$ 时要说明底数，$\\ln$ 与 $\\lg$ 含义不同。\n\n指数与对数是一对互逆函数：指数把“加”变成“乘”，对数把“乘”变回“加”。下一课我们转向几何：从公理、全等与相似出发，一步步重建欧氏几何的推理方式。",
      "checks": [
        {
          "type": "single",
          "question": "若 $3^x=81$，则 $x$ 等于多少？",
          "options": [
            "$3$",
            "$4$",
            "$27$",
            "$9$"
          ],
          "answer": 1,
          "explanation": "因为 $81=3^4$，所以 $3^x=3^4$。底数 $3>1$ 时指数函数一一对应，故 $x=4$。$27$ 是 $3^3$，$9$ 是 $3^2$，它们都是幂的结果而不是指数。",
          "id": "functions-2--check-1"
        },
        {
          "type": "input",
          "question": "计算 $\\log_2 16+\\log_2\\frac12$，直接输入结果。",
          "accepted": [
            "3",
            "+3"
          ],
          "placeholder": "输入数值",
          "explanation": "$\\log_2 16=4$（因为 $2^4=16$），$\\log_2\\frac12=-1$（因为 $2^{-1}=\\frac12$），所以和为 $4+(-1)=3$。也可用法则：$\\log_2\\left(16\\times\\frac12\\right)=\\log_2 8=3$。",
          "id": "functions-2--check-2"
        },
        {
          "type": "single",
          "question": "关于函数 $y=\\left(\\frac12\\right)^x$，以下哪项描述正确？",
          "options": [
            "在 $\\mathbb{R}$ 上单调递减，且函数值恒大于 $0$",
            "在 $\\mathbb{R}$ 上单调递增，且函数值恒大于 $0$",
            "图像经过原点 $(0,0)$",
            "值域是全体实数 $\\mathbb{R}$"
          ],
          "answer": 0,
          "explanation": "底数 $0<\\frac12<1$，函数单调递减；指数函数的值恒为正，值域为 $(0,+\\infty)$，图像经过 $(0,1)$ 而不是 $(0,0)$。因此只有第一项正确。",
          "id": "functions-2--check-3"
        },
        {
          "type": "multiple",
          "question": "关于对数运算，以下哪些说法正确？",
          "options": [
            "$\\log_a(xy)=\\log_a x+\\log_a y$（$x,y>0$）",
            "$\\log_a(x+y)=\\log_a x+\\log_a y$（$x,y>0$）",
            "$\\log_a(x^r)=r\\log_a x$（$x>0$）",
            "$\\log_a x$ 在 $x\\le 0$ 时也有定义"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "对数的乘积法则与幂法则是正确的，且都要求真数为正。对数的和不能拆成加法：例如 $\\log_2(2+2)=\\log_2 4=2$，而 $\\log_2 2+\\log_2 2=1+1=2$，只是巧合；取 $x=y=1$ 时左边 $\\log_2 2=1$，右边为 $0$，即可看出不成立。因为 $a^y$ 恒正，真数必须大于 $0$。",
          "id": "functions-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "计算下列各式的值：（1）$\\log_2 8+\\log_2\\frac14$；（2）$\\log_3 27-\\log_3 3$。",
          "hint": "把每个对数都改写为“底数的多少次方等于真数”，或者直接用乘积、商的对数法则。",
          "solution": "（1）$\\log_2 8=3$，因为 $2^3=8$；$\\log_2\\frac14=-2$，因为 $2^{-2}=\\frac14$。所以和为 $3+(-2)=1$。也可以先用乘积法则：$\\log_2 8+\\log_2\\frac14=\\log_2\\left(8\\times\\frac14\\right)=\\log_2 2=1$。（2）$\\log_3 27=3$，$\\log_3 3=1$，差为 $2$，也可由商法则得 $\\log_3\\frac{27}{3}=\\log_3 9=2$。",
          "id": "functions-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "解下列方程：（1）$3^{2x-1}=27$；（2）$2^x=10$（用对数表示精确解，并给出保留两位小数的近似值）。",
          "hint": "第（1）问把 $27$ 写成 $3$ 的幂后比较指数；第（2）问两边取以 $2$ 为底的对数，或使用换底公式 $\\log_2 10=\\frac{\\ln 10}{\\ln 2}$。",
          "solution": "（1）$27=3^3$，所以 $3^{2x-1}=3^3$。底数 $3>1$，指数函数一一对应，得 $2x-1=3$，$x=2$。检验：$3^{2\\times 2-1}=3^3=27$。（2）由对数定义，$x=\\log_2 10=\\frac{\\ln 10}{\\ln 2}\\approx\\frac{2.302585}{0.693147}\\approx 3.32$。检验：$2^{3.32}\\approx 10.0$，符合。",
          "id": "functions-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "某种药物在体内的剩余量每 $6$ 小时减半。某人一次服用 $80$ mg。（1）写出 $t$ 小时后体内剩余药量 $M(t)$ 的表达式；（2）$24$ 小时后还剩多少？（3）剩余量降到 $10$ mg 需要多少小时？",
          "hint": "每 $6$ 小时乘 $\\frac12$，所以 $t$ 小时后乘 $\\left(\\frac12\\right)^{t/6}$。第（3）问把 $2$ 的幂凑成 $8$。",
          "solution": "（1）每过 $6$ 小时剩余量变为原来的一半，因此 $M(t)=80\\times\\left(\\frac12\\right)^{t/6}$ mg。也可以写成 $M(t)=80\\cdot 2^{-t/6}$ 或 $80e^{-(\\ln 2)t/6}$。（2）$t=24$ 时，$M(24)=80\\times\\left(\\frac12\\right)^{24/6}=80\\times\\left(\\frac12\\right)^4=80\\div 16=5$ mg。（3）要求 $80\\cdot 2^{-t/6}=10$，即 $2^{-t/6}=\\frac18=2^{-3}$，所以 $t/6=3$，$t=18$ 小时。检验：$18$ 小时相当于 $3$ 个半衰期，剩余量为 $80\\div 2^3=10$ mg，正确。",
          "id": "functions-2--exercise-3"
        }
      ],
      "takeaways": [
        "指数函数 $y=a^x$（$a>0$，$a\\ne 1$）的值恒正，经过 $(0,1)$；$a>1$ 递增，$0<a<1$ 递减。",
        "对数是“$a$ 的多少次方等于 $x$”的答案：$\\log_a x=y\\iff a^y=x$，真数必须为正。",
        "对数把乘法变成加法：$\\log_a(xy)=\\log_a x+\\log_a y$，$\\log_a(x^r)=r\\log_a x$；换底公式可统一不同底数。",
        "指数模型 $y=y_0a^t$ 中 $a$ 是每期乘的因子；增长率 $r$ 对应 $a=1+r$，翻倍时间与初始值无关。",
        "复利与衰减都是乘法累积，不能按线性增长来估算；计算翻倍时间与半衰期时要解指数方程。"
      ],
      "furtherReading": [
        {
          "title": "Functions and Graphs",
          "author": "I. M. Gelfand, E. G. Glagoleva, E. E. Shnol",
          "note": "用函数与图像的语言讲解指数、对数及其相互关系，篇幅短、视角清晰。"
        },
        {
          "title": "Precalculus: Mathematics for Calculus",
          "author": "James Stewart, Lothar Redlin, Saleem Watson",
          "note": "相关章节系统讲解指数函数、对数函数、换底公式与指数增长模型，配有大量应用习题。"
        },
        {
          "title": "The Calculus Lifesaver",
          "author": "Adrian Banner",
          "note": "以直观方式衔接初等函数与微积分，相关章节有助于理解自然底数 $e$ 与指数增长为何重要。"
        }
      ]
    },
    {
      "id": "geometry-1",
      "courseId": "geometry-trigonometry",
      "order": 1,
      "title": "欧氏几何：全等、相似与圆",
      "summary": "从公理与证明出发，理解三角形内角和、全等与相似的判定，用相似测量高度并证明勾股定理，再掌握圆心角与圆周角的关系。",
      "estimatedMinutes": 55,
      "objectives": [
        "能区分公理、定义与定理，并用已知条件为每一步推理提供依据。",
        "能运用 SSS、SAS、ASA、AAS 证明三角形全等，并说明 SSA 为何失效。",
        "能运用 AA 等判定证明相似，理解面积比等于相似比的平方，并证明勾股定理。",
        "能运用同弧所对圆周角与圆心角的关系，并证明直径所对的圆周角是直角。"
      ],
      "content": "## 从“看起来”到“必然”\n\n在纸上画两个三角形，看起来一样大，能说它们全等吗？不能。几何学关心的不是某一张图碰巧怎样，而是从哪些前提出发，经过推理，结论必定成立。欧氏几何把少数不加证明的基本事实作为**公理**，其余结论都从公理与定义出发用逻辑推出。这一课不可能重建整部《几何原本》，但会走通三条主线：公理与证明、全等与相似、圆。\n\n欧氏几何把“点、直线、平面”当作基本对象，不再定义它们；把“两点确定一条直线”“两点之间线段最短”“过直线外一点有且只有一条直线与已知直线平行”等作为基本事实。由此可以推出“对顶角相等”“同角的补角相等”以及平行线的同位角、内错角关系。写证明时，每一步都要有依据：已知条件、定义、公理或已经证明过的定理，不能只写“显然”。\n\n把命题的条件与结论交换，得到它的**逆命题**。原命题为真时逆命题未必为真。例如“对顶角相等”为真，但“相等的角是对顶角”是假的：两个互不相邻的 $30^\\circ$ 角也可以相等。要反驳一个全称命题，只需举出一个**反例**。证明与反驳，是几何推理的两种基本动作。\n\n## 三角形的角与全等\n\n**三角形内角和定理**：任意三角形的三个内角之和为 $180^\\circ$。证明：过顶点 $A$ 作一条平行于对边 $BC$ 的直线。由平行线的内错角相等，这条直线与 $AB$、$AC$ 所夹的两个角分别等于 $\\angle B$ 与 $\\angle C$；再加上 $\\angle A$，恰好拼成一个平角。\n\n**全等**（congruent）指两个图形经过平移、旋转、翻折能够完全重合。判断两个三角形全等，不必检查所有边和角，有以下基本判定：\n\n- **SSS**：三边分别对应相等；\n- **SAS**：两边及其**夹角**分别对应相等；\n- **ASA**：两角及其**夹边**分别对应相等；\n- **AAS**：两角及其中一角的对边分别对应相等。\n\n“对应”意味着顶点按顺序配对：记 $\\triangle ABC\\cong\\triangle DEF$，就表示 $A$ 对应 $D$、$B$ 对应 $E$、$C$ 对应 $F$。SSA（两边及其中一边的对角）不能判定全等：例如两边为 $3$ 与 $5$、长度为 $3$ 的边所对的角为 $30^\\circ$ 时，可以画出两个形状不同的三角形。AAA 只能判定相似，不能判定全等。AAS 之所以有效，是因为两角确定后第三个角也被确定，从而转化为 ASA。\n\n**例 1** 在 $\\triangle ABC$ 中，$AB=AC$，$D$ 是 $BC$ 的中点。证明 $\\triangle ABD\\cong\\triangle ACD$，并推出 $\\angle B=\\angle C$ 以及 $AD\\perp BC$。\n\n由 $D$ 是 $BC$ 的中点，得 $BD=DC$；已知 $AB=AC$；$AD$ 是公共边。三边分别相等，由 SSS 得 $\\triangle ABD\\cong\\triangle ACD$。对应角相等，所以 $\\angle B=\\angle C$。同时 $\\angle ADB=\\angle ADC$；又 $D$ 在 $BC$ 上，这两个角组成平角，和为 $180^\\circ$，所以每个都是 $90^\\circ$，即 $AD\\perp BC$。这就是“等腰三角形两底角相等、底边上的中线也是高”的证明。\n\n## 相似：形状相同，大小可以不同\n\n两个三角形**相似**（similar），指对应角相等、对应边成比例，记作 $\\triangle ABC\\backsim\\triangle DEF$。判定方法有：\n\n- **AA**：两角分别对应相等；\n- **SAS 相似**：两边成比例且夹角相等；\n- **SSS 相似**：三边成比例。\n\nAA 是基本判定：两角相等则第三角也相等；而三个角固定的三角形，彼此只差一个整体缩放。若把一个三角形按比例放大或缩小，使一对对应边相等，就能借助平行线或叠合证明其余对应边也成比例。相似比 $k$ 是对应边之比。由此可得：**周长比等于 $k$，面积比等于 $k^2$**。把图按 $k$ 倍放大的时候，长度乘 $k$，面积则要乘 $k$ 再乘 $k$。\n\n相似最直接的用途是测量。太阳光可以近似看成平行光，所以同一时刻，人的身高与影长、树的高度与影长构成的两个直角三角形相似（AA：都有一个直角，光线与地面的夹角相同）。若人高 $1.6\\text{ m}$、影长 $2\\text{ m}$，同一时刻树的影长为 $10\\text{ m}$，设树高为 $h$，则\n\n$$\\frac{h}{1.6}=\\frac{10}{2}=5,$$\n\n所以 $h=8\\text{ m}$。这就是“用影子测树高”。\n\n相似还给出**勾股定理**：直角三角形两条直角边 $a,b$ 与斜边 $c$ 满足 $a^2+b^2=c^2$。证明思路是从直角顶点向斜边作高，把斜边分成长为 $p$ 与 $q$ 的两段（$p+q=c$），其中 $p$ 与直角边 $b$ 相邻、$q$ 与直角边 $a$ 相邻。两个小三角形都与原三角形相似，由对应边成比例可得 $a^2=cq$、$b^2=cp$，两式相加得 $a^2+b^2=c(p+q)=c^2$。逆定理也成立：若三边满足 $a^2+b^2=c^2$，则 $c$ 所对的角是直角。$3,4,5$ 与 $5,12,13$ 都是常见的勾股数组。\n\n## 圆：同弧所对的角\n\n圆是到定点（圆心）的距离等于定长（半径）的所有点组成的图形。连接圆上两点的线段叫弦，经过圆心的弦是直径。圆上两点把圆分成两条弧，较长的叫优弧，较短的叫劣弧；若两点恰为直径的两个端点，两条弧都是半圆，通常只在两条弧不相等时区分优弧与劣弧。\n\n顶点在圆心的角叫**圆心角**；顶点在圆上、两边都与圆相交的角叫**圆周角**。核心结论是：\n\n> **圆周角定理** 同一条弧所对的圆周角等于它所对的圆心角的一半。\n\n证明思路如下。设圆心 $O$ 在 $\\angle ACB$ 的内部，连接 $CO$ 并延长到点 $D$。半径相等：$OA=OB=OC$，所以 $\\triangle OAC$ 与 $\\triangle OBC$ 都是等腰三角形，$\\angle OAC=\\angle OCA$，$\\angle OBC=\\angle OCB$。由三角形的外角等于不相邻两内角之和，在 $\\triangle OAC$ 中有 $\\angle AOD=2\\angle ACO$，在 $\\triangle OBC$ 中有 $\\angle BOD=2\\angle BCO$。因为 $O$ 在 $\\angle ACB$ 内部，射线 $OD$ 也落在 $\\angle AOB$ 内部，所以 $\\angle AOB=\\angle AOD+\\angle BOD=2(\\angle ACO+\\angle BCO)=2\\angle ACB$。圆心在角的外部或角的一边上的情形，可用类似的角和差得到。\n\n由此得到两个常用结论：\n\n- 同弧所对的圆周角相等；\n- 半圆（直径）所对的圆周角是 $90^\\circ$；反过来，若 $\\angle ACB=90^\\circ$（$C$ 在圆上），则 $AB$ 是直径。\n\n例如，圆 $O$ 中圆心角 $\\angle AOB=80^\\circ$，点 $C$ 在优弧 $AB$ 上（不含 $A,B$ 的大弧），那么 $\\angle ACB$ 所对的是劣弧 $AB$，其圆心角为 $80^\\circ$，所以 $\\angle ACB=40^\\circ$。若点 $C$ 在劣弧 $AB$ 上，则它对着优弧，圆心角为 $360^\\circ-80^\\circ=280^\\circ$，此时 $\\angle ACB=140^\\circ$。同一个圆心角，从不同弧上观察，结果不同；所以“同弧所对”这个条件不能省。\n\n## 例题\n\n**例 2** 证明：若 $AB$ 是圆 $O$ 的直径，$C$ 是圆上异于 $A,B$ 的一点，则 $\\angle ACB=90^\\circ$。\n\n连接 $OC$。因为 $OA=OC=OB$（都是半径），所以 $\\triangle OAC$ 与 $\\triangle OBC$ 都是等腰三角形。设 $\\angle OAC=\\angle OCA=\\alpha$，$\\angle OBC=\\angle OCB=\\beta$。在 $\\triangle ABC$ 中，$\\angle A+\\angle B+\\angle C=180^\\circ$，即 $\\alpha+\\beta+(\\alpha+\\beta)=180^\\circ$，所以 $\\alpha+\\beta=90^\\circ$，而 $\\angle ACB=\\alpha+\\beta=90^\\circ$。\n\n**例 3** 在 $\\triangle ABC$ 中，点 $D$ 在 $AB$ 上，点 $E$ 在 $AC$ 上，且 $DE\\parallel BC$。若 $AD=3$，$DB=6$，$DE=4$，求 $BC$ 以及 $\\triangle ADE$ 与 $\\triangle ABC$ 的面积比。\n\n因为 $DE\\parallel BC$，所以 $\\angle ADE=\\angle ABC$（同位角），而 $\\angle A$ 是公共角。由 AA 得 $\\triangle ADE\\backsim\\triangle ABC$。相似比 $k=\\frac{AD}{AB}=\\frac{3}{3+6}=\\frac13$。于是 $\\frac{DE}{BC}=\\frac13$，$BC=3\\times 4=12$。面积比为 $k^2=\\frac19$。\n\n## 常见误区\n\n- **把“画得像”当作证明**：几何结论必须由已知与已证定理推出，图形只是辅助。\n- **用 SSA 判定全等**：两边及其中一边的对角不能保证全等；AAA 只能得到相似。\n- **对应顶点写错顺序**：$\\triangle ABC\\cong\\triangle DEF$ 有固定的对应关系，不能用 $\\triangle ABC\\cong\\triangle EDF$ 随便替换。\n- **面积比写成相似比**：相似比为 $k$ 时，面积比是 $k^2$，不是 $k$。\n- **忽略“同弧”条件**：一条弦所对的两个圆周角若位于弦的异侧，它们互补而不是相等。\n- **把逆命题当作原命题**：例如“直角所对的边是直径”需要先说明 $C$ 在圆上，条件不同，结论也不同。\n\n几何的训练，是把“看起来成立”变成“有依据地成立”。下一课我们从直角三角形里的边角比出发，把几何推广到单位圆，并认识刻画周期变化的三角函数。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪一组条件**不能**保证两个三角形全等？",
          "options": [
            "三边分别对应相等（SSS）",
            "两边及其夹角分别对应相等（SAS）",
            "两边及其中一边的对角分别对应相等（SSA）",
            "两角及其夹边分别对应相等（ASA）"
          ],
          "answer": 2,
          "explanation": "SSA 不是全等判定：固定两边及其中一边的对角，可能出现两个形状不同的三角形。SSS、SAS、ASA 都能唯一确定三角形的形状与大小；此外 AAS 也有效，因为第三角随之确定。",
          "id": "geometry-1--check-1"
        },
        {
          "type": "single",
          "question": "圆 $O$ 中，圆心角 $\\angle AOB=70^\\circ$，点 $C$ 在优弧 $AB$ 上（不含 $A,B$ 的大弧）。$\\angle ACB$ 等于多少度？",
          "options": [
            "$35^\\circ$",
            "$70^\\circ$",
            "$140^\\circ$",
            "$110^\\circ$"
          ],
          "answer": 0,
          "explanation": "点 $C$ 在优弧上，它对着的是劣弧 $AB$，该弧所对的圆心角为 $70^\\circ$。同弧所对的圆周角等于圆心角的一半，所以 $\\angle ACB=35^\\circ$。若 $C$ 在劣弧上，它对着优弧，优弧所对圆心角为 $360^\\circ-70^\\circ=290^\\circ$，所以 $\\angle ACB=145^\\circ$，与 $35^\\circ$ 互补。",
          "id": "geometry-1--check-2"
        },
        {
          "type": "input",
          "question": "同一时刻，一名身高 $1.5\\text{ m}$ 的人影长为 $2\\text{ m}$，一棵树的影长为 $8\\text{ m}$。树高多少米？可以只填数值，也可以带单位。",
          "accepted": [
            "6",
            "6m",
            "6 m",
            "6米",
            "6 米"
          ],
          "placeholder": "输入数值或带单位的答案",
          "explanation": "把人、树与各自影子看成两个直角三角形；同一时刻太阳光近似平行，两三角形由 AA 相似。由对应边成比例 $\\frac{\\text{树高}}{1.5}=\\frac{8}{2}=4$，得树高 $6\\text{ m}$。",
          "id": "geometry-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于相似与全等，以下哪些说法正确？",
          "options": [
            "两角分别相等的两个三角形相似",
            "两边及其中一边的对角分别相等的两个三角形一定全等",
            "相似三角形的面积比等于它们的相似比",
            "全等三角形的对应角相等，且相似比为 $1$"
          ],
          "answer": [
            0,
            3
          ],
          "explanation": "两角相等则第三角也相等，由 AA 可判定相似。SSA 不能判定全等，第二项错误。相似比为 $k$ 时，面积比为 $k^2$ 而不是 $k$，第三项错误。全等是相似比为 $1$ 的特殊相似，对应角相等，第四项正确。",
          "id": "geometry-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "在 $\\triangle ABC$ 中，$AB=AC$，$D$ 是 $BC$ 的中点。证明 $\\triangle ABD\\cong\\triangle ACD$，并由此推出 $\\angle B=\\angle C$ 与 $AD\\perp BC$。",
          "hint": "列出三组相等的边，注意 $AD$ 是公共边；全等后利用对应角及平角的性质。",
          "solution": "由 $D$ 是 $BC$ 的中点，得 $BD=CD$；已知 $AB=AC$；$AD=AD$ 是公共边。三边分别对应相等，由 SSS 得 $\\triangle ABD\\cong\\triangle ACD$。于是对应角 $\\angle B=\\angle C$，且 $\\angle ADB=\\angle ADC$。因为 $D$ 在直线 $BC$ 上，$\\angle ADB+\\angle ADC=180^\\circ$，两个相等的角各为 $90^\\circ$，所以 $AD\\perp BC$。",
          "id": "geometry-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $AB$ 是圆 $O$ 的直径，$C$ 是圆上异于 $A,B$ 的一点。证明 $\\angle ACB=90^\\circ$。",
          "hint": "连接 $OC$，利用半径相等得到两个等腰三角形，再在 $\\triangle ABC$ 中用内角和。",
          "solution": "连接 $OC$。因为 $OA=OC=OB$，所以 $\\triangle OAC$ 与 $\\triangle OBC$ 都是等腰三角形。设 $\\angle OAC=\\angle OCA=\\alpha$，$\\angle OBC=\\angle OCB=\\beta$。在 $\\triangle ABC$ 中，$\\angle A+\\angle B+\\angle C=180^\\circ$，即 $\\alpha+\\beta+(\\alpha+\\beta)=180^\\circ$，所以 $\\alpha+\\beta=90^\\circ$，而 $\\angle ACB=\\angle OCA+\\angle OCB=\\alpha+\\beta=90^\\circ$。也可以直接引用圆周角定理：直径 $AB$ 所对的是半圆，其圆心角为 $180^\\circ$，故 $\\angle ACB=90^\\circ$。",
          "id": "geometry-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "在 $\\triangle ABC$ 中，点 $D$ 在 $AB$ 上，点 $E$ 在 $AC$ 上，$DE\\parallel BC$。已知 $AD=3$，$DB=6$，$DE=4$。（1）求 $BC$；（2）求 $\\triangle ADE$ 与 $\\triangle ABC$ 的周长比与面积比。",
          "hint": "先由平行线找相等的角，用 AA 证明相似；相似比是 $AD:AB$，注意 $AB=AD+DB$。",
          "solution": "（1）因为 $DE\\parallel BC$，同位角 $\\angle ADE=\\angle ABC$；$\\angle A$ 是公共角。由 AA 得 $\\triangle ADE\\backsim\\triangle ABC$。$AB=AD+DB=3+6=9$，相似比 $k=\\frac{AD}{AB}=\\frac{3}{9}=\\frac13$。于是 $\\frac{DE}{BC}=\\frac13$，$BC=3\\times 4=12$。（2）周长比等于相似比，为 $1:3$；面积比等于相似比的平方，为 $1:9$。",
          "id": "geometry-1--exercise-3"
        }
      ],
      "takeaways": [
        "几何证明的每一步都要有依据：已知、定义、公理或已证定理；反驳全称命题可以举反例。",
        "三角形内角和为 $180^\\circ$；全等判定有 SSS、SAS、ASA、AAS，SSA 不成立；AAA 只能判定相似。",
        "相似比为 $k$ 时，周长比为 $k$，面积比为 $k^2$；相似可用于影子测高等间接测量。",
        "勾股定理 $a^2+b^2=c^2$ 可由相似证明，其逆定理也成立。",
        "同弧所对的圆周角等于圆心角的一半；直径所对的圆周角是 $90^\\circ$，反之 $90^\\circ$ 圆周角所对的弦是直径。"
      ],
      "furtherReading": [
        {
          "title": "Kiselev's Geometry, Book I: Planimetry",
          "author": "A. P. Kiselev（Alexander Givental 改编）",
          "note": "经典的平面几何教材，推理清楚、内容扎实，适合作为本课之后系统学习全等、相似与圆的主教材。"
        },
        {
          "title": "Introduction to Geometry",
          "author": "Richard Rusczyk",
          "note": "面向初学者的几何教材，配有大量循序渐进的证明与计算练习，适合巩固本课方法。"
        },
        {
          "title": "Euclid's Elements",
          "author": "Euclid",
          "note": "公理化几何的经典源头，可用来体会公理、定义与命题的组织方式；初读可挑读三角形与圆的部分。"
        }
      ]
    },
    {
      "id": "trigonometry-1",
      "courseId": "geometry-trigonometry",
      "order": 2,
      "title": "从直角三角形到单位圆",
      "summary": "从直角三角形中的边角比出发，用单位圆把正弦、余弦、正切推广到任意角，理解符号与周期性，并用正弦定理、余弦定理与面积公式解三角形。",
      "estimatedMinutes": 55,
      "objectives": [
        "能在直角三角形中正确辨认对边、邻边，并计算 $30^\\circ$、$45^\\circ$、$60^\\circ$ 角的三角函数值。",
        "能用单位圆定义任意角的三角函数，判断各象限符号并求特殊角的函数值。",
        "能运用正弦定理、余弦定理与三角形面积公式解三角形。",
        "能说明三角函数为何可以用来描述周期现象。"
      ],
      "content": "## 从测量一棵树的高度说起\n\n你站在离一棵树 $20\\text{ m}$ 的地方，抬头看树顶，视线与水平线的夹角是 $30^\\circ$。不爬树，能算出树有多高吗？仅靠“$30^\\circ$”当然不够，还需要知道这个角与边长之间有什么关系。相似三角形告诉我们：只要角固定，直角三角形各边的比值就固定，与三角形的大小无关。把这种“角与比的对应”提炼出来，就是三角函数。\n\n## 直角三角形中的三个比\n\n在直角三角形 $ABC$ 中，设 $\\angle C=90^\\circ$。对于锐角 $A$，把与 $A$ 相对的直角边 $BC$ 叫对边，与 $A$ 相邻的直角边 $AC$ 叫邻边，斜边是 $AB$。定义\n\n$$\\sin A=\\frac{\\text{对边}}{\\text{斜边}},\\qquad \\cos A=\\frac{\\text{邻边}}{\\text{斜边}},\\qquad \\tan A=\\frac{\\text{对边}}{\\text{邻边}}.$$\n\n为什么这些比值只依赖于角 $A$，而不依赖于三角形的大小？若两个直角三角形都有一个锐角等于 $A$，它们就有两角对应相等，由 AA 判定相似；对应边成比例，所以对边与斜边之比、邻边与斜边之比都相同。因此每个锐角都唯一确定三个比值，称为它的**正弦**（sine）、**余弦**（cosine）与**正切**（tangent）。\n\n“对边”与“邻边”是相对于所讨论的角而言的。换成角 $B$，对边与邻边就对调：$\\sin B=\\frac{AC}{AB}$。不要把某条边永久地记成“对边”。\n\n两个特殊的直角三角形给出最常用的值：\n\n- 取边长为 $2$ 的等边三角形，作一条高，得到含 $30^\\circ$ 与 $60^\\circ$ 的直角三角形：斜边 $2$，$30^\\circ$ 所对的边为 $1$，另一条直角边为 $\\sqrt3$。于是 $\\sin30^\\circ=\\frac12$，$\\cos30^\\circ=\\frac{\\sqrt3}{2}$，$\\tan30^\\circ=\\frac{1}{\\sqrt3}=\\frac{\\sqrt3}{3}$；交换两锐角得 $\\sin60^\\circ=\\frac{\\sqrt3}{2}$，$\\cos60^\\circ=\\frac12$，$\\tan60^\\circ=\\sqrt3$。\n- 等腰直角三角形两直角边为 $1$、$1$，斜边为 $\\sqrt2$，所以 $\\sin45^\\circ=\\cos45^\\circ=\\frac{\\sqrt2}{2}$，$\\tan45^\\circ=1$。\n\n回到开头的问题。设树高为 $h$，视线、水平距离与树构成直角三角形。树高是 $30^\\circ$ 的对边，水平距离 $20\\text{ m}$ 是邻边，所以\n\n$$\\tan30^\\circ=\\frac{h}{20}\\quad\\Longrightarrow\\quad h=20\\tan30^\\circ=\\frac{20\\sqrt3}{3}\\text{ m}\\approx 11.55\\text{ m}.$$\n\n知道一个锐角和一条边，就能求出其余边；知道两条边，也能由比值反推出角。这就是“解直角三角形”。\n\n## 单位圆：把三角比推广到任意角\n\n直角三角形里的角只能是锐角。为了处理转动的角、钝角以及超过 $180^\\circ$ 的角，我们把角放进坐标系：顶点在原点，始边与 $x$ 轴正半轴重合，逆时针旋转为正方向，旋转到某位置时终边所在的角为 $\\theta$。以原点为圆心、半径为 $1$ 的圆叫**单位圆**。设角 $\\theta$ 的终边与单位圆交于点 $P(x,y)$，定义\n\n$$\\cos\\theta=x,\\qquad \\sin\\theta=y,\\qquad \\tan\\theta=\\frac{y}{x}\\quad(x\\ne 0).$$\n\n当 $\\theta$ 是锐角时，从 $P$ 向 $x$ 轴作垂线，得到一个斜边为 $1$ 的直角三角形，其对边长为 $y$、邻边长为 $x$，所以 $y=\\sin\\theta$、$x=\\cos\\theta$，与直角三角形的定义一致。这样，定义就从锐角推广到了任意角。注意单位圆上点的坐标顺序是 $(\\cos\\theta,\\sin\\theta)$，不是反过来。\n\n由坐标的符号可以直接读出三角函数在各象限的符号：\n\n| 象限 | $x=\\cos\\theta$ | $y=\\sin\\theta$ | $\\tan\\theta=\\frac yx$ |\n| --- | --- | --- | --- |\n| 第一 | $+$ | $+$ | $+$ |\n| 第二 | $-$ | $+$ | $-$ |\n| 第三 | $-$ | $-$ | $+$ |\n| 第四 | $+$ | $-$ | $-$ |\n\n坐标轴上的角也容易读出：$\\theta=0^\\circ$ 时点为 $(1,0)$；$90^\\circ$ 时为 $(0,1)$；$180^\\circ$ 时为 $(-1,0)$；$270^\\circ$ 时为 $(0,-1)$。所以 $\\sin90^\\circ=1$、$\\cos90^\\circ=0$，而 $\\tan90^\\circ$ 的分母为 $0$，**没有定义**；同理 $\\tan270^\\circ$ 也没有定义。把角旋转整数圈会回到同一终边，因此\n\n$$\\sin(\\theta+360^\\circ)=\\sin\\theta,\\qquad \\cos(\\theta+360^\\circ)=\\cos\\theta,$$\n\n而 $\\tan\\theta$ 的周期是 $180^\\circ$（因为旋转 $180^\\circ$ 后横纵坐标同时变号，比值不变）。\n\n## 从直角三角形到任意三角形\n\n在任意三角形中，仍有两条把边与角联系起来的定理。记号 $a,b,c$ 分别表示 $\\angle A,\\angle B,\\angle C$ 的对边。\n\n**正弦定理**：\n\n$$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}.$$\n\n它的一个证明是作高：从 $C$ 向 $AB$ 作高 $h$，则 $h=b\\sin A=a\\sin B$，所以 $a\\sin B=b\\sin A$，即 $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$。其余两式同理。已知两角与一边（AAS 或 ASA）时，用正弦定理求其余边最方便；已知两边与其中一边的对角（SSA）时可能出现两个解，需要格外小心。\n\n**余弦定理**：\n\n$$c^2=a^2+b^2-2ab\\cos C,$$\n\n其余两式由字母轮换得到。当 $C=90^\\circ$ 时 $\\cos C=0$，它就退化为勾股定理 $c^2=a^2+b^2$。余弦定理可以用作高、再用两次勾股定理来证明。已知两边及其夹角（SAS）或三边（SSS）时，用余弦定理求第三边或角。\n\n三角形面积还有一个常用公式：\n\n$$S=\\frac12ab\\sin C=\\frac12bc\\sin A=\\frac12ca\\sin B.$$\n\n这是因为从 $C$ 向 $AB$ 作高 $h=b\\sin A$（或 $a\\sin B$），面积等于 $\\frac12 ch$。\n\n解三角形的一般策略是：先看已知量——有直角就用直角三角形的三个比；已知两角与一边用正弦定理；已知两边与夹角或三边用余弦定理；最后用三角形内角和为 $180^\\circ$ 补齐角度，并检查结果是否合理（大边对大角）。\n\n## 例题\n\n**例 1** 求 $\\sin150^\\circ$、$\\cos150^\\circ$、$\\tan150^\\circ$。\n\n$150^\\circ$ 的终边在第二象限，与 $x$ 轴负方向的夹角（参考角）为 $30^\\circ$。单位圆上对应点为 $\\left(-\\frac{\\sqrt3}{2},\\frac12\\right)$，所以\n\n$$\\sin150^\\circ=\\frac12,\\qquad \\cos150^\\circ=-\\frac{\\sqrt3}{2},\\qquad \\tan150^\\circ=-\\frac{\\sqrt3}{3}.$$\n\n第二象限中 $\\sin$ 为正、$\\cos$ 与 $\\tan$ 为负，与符号表一致。\n\n**例 2** 在 $\\triangle ABC$ 中，$a=5$，$b=7$，$\\angle C=60^\\circ$（$a,b,c$ 分别是 $\\angle A,\\angle B,\\angle C$ 的对边）。求 $c$ 与三角形面积。\n\n由**余弦定理** $c^2=a^2+b^2-2ab\\cos C$：\n\n$$c^2=25+49-2\\cdot 5\\cdot 7\\cdot\\frac12=74-35=39,$$\n\n所以 $c=\\sqrt{39}\\approx 6.24$。面积公式为 $S=\\frac12ab\\sin C$，于是\n\n$$S=\\frac12\\cdot 5\\cdot 7\\cdot\\frac{\\sqrt3}{2}=\\frac{35\\sqrt3}{4}\\approx 15.16.$$\n\n## 从三角比到周期现象\n\n单位圆上的点绕圆周匀速转动时，它的横坐标与纵坐标就按余弦、正弦规律周期变化。因此 $\\sin$ 与 $\\cos$ 不只用于测量，还是描述周期现象的语言：潮汐的涨落、声音的振动、交流电的变化，都可以用它们建模。三角函数由此从“三角形的比”走向了“刻画无限重复变化的函数”。角的另一种单位——弧度，会在后面的“三角恒等式、参数方程与极坐标”一课引入，那时三角函数与微积分的联系会更加自然。\n\n## 常见误区\n\n- **把对边、邻边记死**：它们取决于所讨论的角；同一个三角形中，$\\sin A$ 与 $\\sin B$ 用的对边不同。\n- **单位圆坐标顺序写反**：终边与单位圆交点是 $(\\cos\\theta,\\sin\\theta)$。\n- **符号出错**：$150^\\circ$ 的正弦为正、余弦为负；先画图或看象限再定符号。\n- **把 $\\tan90^\\circ$ 当成 $0$**：此时 $\\cos90^\\circ=0$，正切无定义；$\\sin90^\\circ=1$。\n- **计算器模式错误**：用度计算时确认计算器处于角度制（degree）而不是弧度制。\n- **乱用正弦定理处理 SSA**：已知两边与其中一边的对角时，可能有两解；这类问题要结合图形与边角关系判断。\n- **把 $\\sin^2\\theta$ 理解成 $\\sin(\\theta^2)$**：$\\sin^2\\theta$ 是 $(\\sin\\theta)^2$ 的简写。\n\n三角比把角与长度连在一起，单位圆把三角比推广到任意角，正弦定理与余弦定理又让它们适用于任何三角形。下一课我们转向“计数”：如何不靠逐一列举，把排列组合数清楚。",
      "checks": [
        {
          "type": "single",
          "question": "在直角三角形 $ABC$ 中，$\\angle C=90^\\circ$，$a=3$，$b=4$，$c=5$（$a,b$ 为直角边，$c$ 为斜边）。$\\sin A$ 等于多少？",
          "options": [
            "$\\frac35$",
            "$\\frac45$",
            "$\\frac34$",
            "$\\frac43$"
          ],
          "answer": 0,
          "explanation": "$\\angle A$ 的对边是 $a=3$，斜边是 $c=5$，所以 $\\sin A=\\frac{\\text{对边}}{\\text{斜边}}=\\frac35$。$\\frac45$ 是 $\\cos A$（邻边 $b=4$ 比斜边），$\\frac34$ 是 $\\tan A$，$\\frac43$ 是 $\\cot A$。",
          "id": "trigonometry-1--check-1"
        },
        {
          "type": "single",
          "question": "计算 $\\sin150^\\circ$ 的值。",
          "options": [
            "$\\frac12$",
            "$-\\frac12$",
            "$\\frac{\\sqrt3}{2}$",
            "$-\\frac{\\sqrt3}{2}$"
          ],
          "answer": 0,
          "explanation": "$150^\\circ$ 的终边在第二象限，参考角为 $30^\\circ$。第二象限纵坐标为正，所以 $\\sin150^\\circ=\\sin30^\\circ=\\frac12$；而 $\\cos150^\\circ=-\\frac{\\sqrt3}{2}$。",
          "id": "trigonometry-1--check-2"
        },
        {
          "type": "input",
          "question": "从地面距树 $20\\text{ m}$ 处测得树顶的仰角为 $30^\\circ$。树高是多少米？请给出精确值或保留两位小数的近似值。",
          "accepted": [
            "20√3/3",
            "20√3/3 m",
            "20√3/3米",
            "20√3/3 米",
            "20/√3",
            "20/√3 m",
            "11.55",
            "11.55m",
            "11.55 m",
            "11.55米",
            "11.55 米",
            "11.547",
            "约11.55米",
            "约11.55 m"
          ],
          "placeholder": "输入精确值或近似值",
          "explanation": "树高是 $30^\\circ$ 的对边，水平距离是邻边，所以 $h=20\\tan30^\\circ=20\\times\\frac{\\sqrt3}{3}=\\frac{20\\sqrt3}{3}\\approx 11.55\\text{ m}$。$\\sqrt3\\approx 1.732$，故 $20\\times 1.732\\div 3\\approx 11.55$。",
          "id": "trigonometry-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于单位圆与三角比，以下哪些说法正确？",
          "options": [
            "角 $\\theta$ 的终边与单位圆交于 $(\\cos\\theta,\\sin\\theta)$",
            "$\\sin^2\\theta+\\cos^2\\theta=1$ 对任意角 $\\theta$ 都成立",
            "$\\tan90^\\circ$ 有定义，且等于 $0$",
            "$\\sin(\\theta+360^\\circ)=\\sin\\theta$"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "由单位圆定义，交点的横、纵坐标分别是 $\\cos\\theta$、$\\sin\\theta$；由 $x^2+y^2=1$ 得 $\\sin^2\\theta+\\cos^2\\theta=1$。$90^\\circ$ 对应点 $(0,1)$，$\\cos90^\\circ=0$，$\\tan90^\\circ$ 分母为零，没有定义。旋转 $360^\\circ$ 终边相同，正弦值不变，第四项正确。",
          "id": "trigonometry-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "在直角三角形 $ABC$ 中，$\\angle C=90^\\circ$，斜边 $AB=10$，$\\angle A=30^\\circ$。求 $BC$、$AC$ 以及 $\\sin B$。",
          "hint": "$\\angle A$ 的对边是 $BC$，邻边是 $AC$；用 $\\sin A$ 与 $\\cos A$ 分别求对边和邻边。",
          "solution": "由 $\\sin A=\\frac{BC}{AB}$ 得 $BC=10\\sin30^\\circ=10\\times\\frac12=5$。由 $\\cos A=\\frac{AC}{AB}$ 得 $AC=10\\cos30^\\circ=10\\times\\frac{\\sqrt3}{2}=5\\sqrt3$。因为 $\\angle B=60^\\circ$，$\\sin B=\\frac{AC}{AB}=\\frac{5\\sqrt3}{10}=\\frac{\\sqrt3}{2}$。检验：$BC^2+AC^2=25+75=100=AB^2$，符合勾股定理。",
          "id": "trigonometry-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在 $\\triangle ABC$ 中，$a=5$，$b=7$，$\\angle C=60^\\circ$。求边 $c$（精确值及保留两位小数的近似值）与三角形的面积。",
          "hint": "已知两边及其夹角，用余弦定理；面积用 $S=\\frac12ab\\sin C$。",
          "solution": "由余弦定理 $c^2=a^2+b^2-2ab\\cos C=25+49-2\\times 5\\times 7\\times\\frac12=74-35=39$，所以 $c=\\sqrt{39}\\approx 6.24$。面积 $S=\\frac12ab\\sin C=\\frac12\\times 5\\times 7\\times\\frac{\\sqrt3}{2}=\\frac{35\\sqrt3}{4}\\approx 15.16$。检验：$\\sqrt{39}\\approx 6.245$，在两边之差 $2$ 与两边之和 $12$ 之间，三角形存在且合理。",
          "id": "trigonometry-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "求 $\\sin150^\\circ+\\cos240^\\circ+\\tan135^\\circ$ 的值，并逐个说明每个三角函数值的符号与参考角。",
          "hint": "分别判断 $150^\\circ$、$240^\\circ$、$135^\\circ$ 的终边所在象限与参考角，再查特殊角的值。",
          "solution": "$150^\\circ$ 在第二象限，参考角 $30^\\circ$，$\\sin150^\\circ=\\frac12$。$240^\\circ$ 在第三象限，参考角 $60^\\circ$，$\\cos240^\\circ=-\\cos60^\\circ=-\\frac12$。$135^\\circ$ 在第二象限，参考角 $45^\\circ$，$\\tan135^\\circ=-\\tan45^\\circ=-1$。所以原式 $=\\frac12-\\frac12-1=-1$。核对符号：$240^\\circ$ 的余弦为负，$135^\\circ$ 的正切为负，均与象限符号表一致。",
          "id": "trigonometry-1--exercise-3"
        }
      ],
      "takeaways": [
        "直角三角形中 $\\sin A=\\frac{\\text{对边}}{\\text{斜边}}$、$\\cos A=\\frac{\\text{邻边}}{\\text{斜边}}$、$\\tan A=\\frac{\\text{对边}}{\\text{邻边}}$；比值只由角决定。",
        "单位圆上角 $\\theta$ 的终边交点为 $(\\cos\\theta,\\sin\\theta)$，由此可求任意角的函数值并判断符号。",
        "记住 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的值，并会用参考角和象限确定其他特殊角的值。",
        "正弦定理 $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$ 适用于已知两角与一边；余弦定理 $c^2=a^2+b^2-2ab\\cos C$ 适用于已知两边夹角或三边。",
        "三角形面积 $S=\\frac12ab\\sin C$；$\\sin^2\\theta+\\cos^2\\theta=1$，$\\sin$、$\\cos$ 以 $360^\\circ$ 为周期。"
      ],
      "furtherReading": [
        {
          "title": "Trigonometry",
          "author": "I. M. Gelfand, Mark Saul",
          "note": "以单位圆为核心讲三角函数的英文小册子，解释清晰，适合配合本课理解三角比如何推广到任意角。"
        },
        {
          "title": "Precalculus: Mathematics for Calculus",
          "author": "James Stewart, Lothar Redlin, Saleem Watson",
          "note": "相关章节系统讲解直角三角形三角学、单位圆、正弦定理与余弦定理，配有大量应用题。"
        },
        {
          "title": "Geometry",
          "author": "A. P. Kiselev（Alexander Givental 改编）",
          "note": "平面几何部分对相似三角形与圆的性质讲解扎实，可为正弦定理、余弦定理的几何背景提供补充。"
        }
      ]
    },
    {
      "id": "counting-1",
      "courseId": "counting-probability",
      "order": 1,
      "title": "排列组合、二项式定理与归纳法",
      "summary": "从加法原理与乘法原理出发，区分排列与组合并掌握其计数公式，用计数思想证明二项式定理，并学习用数学归纳法证明对任意正整数成立的命题。",
      "estimatedMinutes": 55,
      "objectives": [
        "能识别问题中的“分类”与“分步”，正确使用加法原理与乘法原理。",
        "能判断顺序是否重要，并计算排列数 $P(n,k)$ 与组合数 $C(n,k)$。",
        "能用计数论证解释二项式定理，并求指定项的系数与系数之和。",
        "能写出完整的数学归纳法证明，说明起始情形与归纳步骤各自的作用。"
      ],
      "content": "## 从“数不过来”说起\n\n要数清楚“有多少种”，最朴素的方法是列举。但选项一多，列举既慢又容易漏。计数不是靠运气，而是把问题分解成有结构的步骤。两条基本原理是全部计数的起点：\n\n> **加法原理** 如果完成一件事有若干类互不相交的方式，第一类有 $m_1$ 种，第二类有 $m_2$ 种，……，那么完成这件事共有 $m_1+m_2+\\cdots$ 种方式。\n>\n> **乘法原理** 如果完成一件事要依次经过若干步骤，第一步有 $m_1$ 种选择，第二步有 $m_2$ 种选择，……，那么完成这件事共有 $m_1m_2\\cdots$ 种方式。\n\n加法原理对应“分类”，关键词是“或”：从 $A$ 到 $B$ 可以走 $3$ 条山路或 $4$ 条公路，共 $3+4=7$ 条路。乘法原理对应“分步”，关键词是“先……再……”：$3$ 件上衣配 $4$ 条裤子，每件上衣都可以配任意一条裤子，共 $3\\times 4=12$ 种搭配。使用乘法原理前要检查：每个第一步选择之后，第二步的选择数是否相同；若不同，就要先分类再相乘。\n\n## 排列：顺序重要\n\n从 $n$ 个不同元素中取出 $k$ 个（$0\\le k\\le n$），按一定顺序排成一列，称为一个**排列**。由乘法原理，第一个位置有 $n$ 种选法，第二个位置有 $n-1$ 种，……，第 $k$ 个位置有 $n-k+1$ 种，所以排列数为\n\n$$P(n,k)=n(n-1)\\cdots(n-k+1)=\\frac{n!}{(n-k)!}.$$\n\n这里 $n!=n(n-1)\\cdots 2\\cdot 1$ 叫 $n$ 的**阶乘**，并约定 $0!=1$，使公式在 $k=0$ 与 $k=n$ 时也成立。$k=n$ 时得到 $P(n,n)=n!$，即 $n$ 个元素的**全排列**。\n\n例如，$5$ 个人排成一排有 $5!=120$ 种；从 $5$ 人中选 $3$ 人分别担任班长、学习委员、体育委员，有 $5\\times 4\\times 3=60$ 种。因为职务不同，同样的 $3$ 个人换一种分配就是不同的结果。\n\n## 组合：顺序无关\n\n从 $n$ 个不同元素中取出 $k$ 个，只管“选了哪些”，不管顺序，称为一个**组合**。把组合数记为 $C(n,k)$（也写作 $\\binom nk$）。同一组 $k$ 个元素有 $k!$ 种不同的排列方式，而每一种排列都来自同一个组合，所以\n\n$$C(n,k)=\\frac{P(n,k)}{k!}=\\frac{n!}{k!(n-k)!}.$$\n\n例如 $C(5,3)=\\frac{5!}{3!\\,2!}=\\frac{120}{6\\times 2}=10$：从 $5$ 人中选 $3$ 人组成小组，有 $10$ 种。$5$ 个人两两握手，每两人之间握一次，次数是 $C(5,2)=\\frac{5\\times 4}{2}=10$：选出一个无序的二人组就对应一次握手。\n\n两个常用性质：\n\n- $C(n,k)=C(n,n-k)$：选出 $k$ 个，等价于决定留下哪 $n-k$ 个；\n- $C(n,k)=C(n-1,k-1)+C(n-1,k)$：按“某个指定元素是否被选中”分类。规定某元素被选中，再从其余 $n-1$ 个中选 $k-1$ 个；规定它不被选中，则从其余 $n-1$ 个中选 $k$ 个。这正是帕斯卡三角的递推关系。\n\n排列与组合的区别只有一个问题：**交换顺序是否产生新的结果？** 排队、分配不同职务、组成不同密码时顺序重要，用排列；选代表、组队、握手时顺序无关，用组合。\n\n## 二项式定理\n\n把 $(a+b)^n$ 写成 $n$ 个因子的乘积：\n\n$$(a+b)^n=\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n\\text{ 个}}.$$\n\n展开时，从每个因子中选 $a$ 或选 $b$，再把选出的项相乘。若其中恰有 $k$ 个因子选了 $b$（其余 $n-k$ 个选了 $a$），得到的单项式是 $a^{n-k}b^k$。选择哪 $k$ 个因子贡献 $b$，有 $C(n,k)$ 种方法，所以\n\n$$(a+b)^n=\\sum_{k=0}^{n}C(n,k)a^{n-k}b^k.$$\n\n这就是**二项式定理**。系数 $C(n,k)$ 因此也叫二项式系数，它们按帕斯卡三角排列。注意 $C(n,k)$ 数的是“选 $b$ 的因子数”，因为选 $b$ 的因子一旦确定，其余因子就自动选 $a$，不同的选择方式对应不同的展开过程，合并同类项后得到系数。\n\n例如在 $(x+2)^5$ 中，$x^3$ 的项来自 $3$ 个 $x$ 与 $2$ 个 $2$，系数为 $C(5,2)\\times 2^2=10\\times 4=40$：先选哪 $2$ 个因子贡献常数 $2$，其余三个贡献 $x$。令 $a=b=1$，还得到所有系数之和 $\\sum_{k=0}^n C(n,k)=2^n$，因为左边是 $(1+1)^n$。\n\n## 数学归纳法\n\n有些命题要对所有正整数 $n$ 成立，逐一验证永远验不完。**数学归纳法**把无穷个情形收成两步：\n\n> 设 $P(n)$ 是关于正整数 $n$ 的命题。若能证明：（1）$P(1)$ 成立；（2）对任意 $k\\ge 1$，只要 $P(k)$ 成立，就能推出 $P(k+1)$ 成立，那么 $P(n)$ 对所有正整数 $n$ 都成立。\n\n直观上这像多米诺骨牌：第一块倒下，且每一块倒下都会撞倒下一块，于是所有骨牌都会倒下。严格的理由可以这样看：假如有某个正整数使命题不成立，取其中最小的一个 $m$。因为 $P(1)$ 成立，所以 $m>1$，于是 $m-1$ 使命题成立；由第（2）步可推出 $P(m)$ 也成立，矛盾。\n\n**证明示范** 证明对任意正整数 $n$，$1+2+\\cdots+n=\\frac{n(n+1)}{2}$。\n\n第一步，$n=1$ 时左边为 $1$，右边为 $\\frac{1\\cdot 2}{2}=1$，成立。第二步，假设对某个 $k$ 有 $1+2+\\cdots+k=\\frac{k(k+1)}{2}$。那么\n\n$$1+2+\\cdots+k+(k+1)=\\frac{k(k+1)}{2}+(k+1)=\\frac{(k+1)(k+2)}{2},$$\n\n正是 $n=k+1$ 时的公式。两步都完成，所以命题对所有正整数成立。起始情形不一定是 $n=1$：有些命题从 $n\\ge 2$ 或 $n\\ge 5$ 才开始成立，此时第一步改为验证相应的起点。\n\n## 例题\n\n**例 1** 从 $8$ 人中选 $3$ 人组成小组，有多少种选法？若再把这 $3$ 人分别安排为组长、记录员与发言人，又有多少种？\n\n只组小组不管顺序，用组合：$C(8,3)=\\frac{8!}{3!\\,5!}=\\frac{8\\times 7\\times 6}{3\\times 2\\times 1}=56$ 种。若分配三个不同职务，$3$ 个人有 $3!=6$ 种分配，所以共有 $56\\times 6=336$ 种；也可直接用排列 $P(8,3)=8\\times 7\\times 6=336$。\n\n**例 2** 求 $(x+2)^5$ 展开式中 $x^3$ 的系数，以及各项系数之和。\n\n$x^3$ 项可由“$3$ 个因子取 $x$，$2$ 个因子取 $2$”得到：先选哪 $2$ 个因子取 $2$，有 $C(5,2)=10$ 种，再乘 $2^2=4$，得系数 $40$。令 $x=1$，展开式的值等于 $(1+2)^5=243$，所以各项系数之和是 $243=3^5$。\n\n## 常见误区\n\n- **加乘原理混淆**：“或”用加法，“分步”用乘法；若不同分类之间有重叠，不能直接相加，需要先排除重复。\n- **排列与组合混用**：只要交换顺序后结果不同，就必须用排列；组队、选代表用组合。\n- **忽略“元素能否重复”**：$4$ 位密码每位可取 $0$ 到 $9$，共 $10^4$ 种（可重复）；$4$ 位数字且各位不同，第一位有 $9$ 种选择（不能为 $0$），其余依次有 $9,8,7$ 种，共 $9\\times 9\\times 8\\times 7=4536$ 种。两者是不同的模型。\n- **“至少”问题用补集（正难则反）**：直接分“恰好 $1$ 个、恰好 $2$ 个……”容易漏项；用总数减去“一个都没有”的情形通常更简单。\n- **归纳法只证第二步**：不验证起始情形，或者第二步没有真正用到归纳假设，都是无效论证。\n- **把二项式系数与项数混淆**：$(a+b)^n$ 展开有 $n+1$ 项，但系数并非都相同；$a^{n-k}b^k$ 的系数是 $C(n,k)$。\n\n计数把“有多少”变成了乘法与加法，二项式定理揭示了代数展开背后的计数结构，归纳法则让我们能处理任意多个步骤。下一课把计数用到不确定现象上：如何用概率描述随机事件，又该怎样读懂数据。",
      "checks": [
        {
          "type": "single",
          "question": "从 $5$ 人中选出 $2$ 人分别担任正队长和副队长，共有多少种不同的选法？",
          "options": [
            "$10$",
            "$20$",
            "$25$",
            "$5$"
          ],
          "answer": 1,
          "explanation": "正、副队长职务不同，顺序重要，是排列：$P(5,2)=5\\times 4=20$。$C(5,2)=10$ 只选出了两个人而没有区分正副；$25$ 错误地允许同一人兼任两职；$5$ 只考虑了正队长的人选。",
          "id": "counting-1--check-1"
        },
        {
          "type": "input",
          "question": "求 $(x+1)^5$ 展开式中 $x^3$ 的系数，直接输入数值。",
          "accepted": [
            "10",
            "+10"
          ],
          "placeholder": "输入系数",
          "explanation": "由二项式定理，$(x+1)^5=\\sum_{k=0}^{5}C(5,k)x^{5-k}$。要得到 $x^3$，需 $5-k=3$，即 $k=2$，系数为 $C(5,2)=\\frac{5\\times 4}{2}=10$。也可以理解为从 $5$ 个因子中选 $3$ 个贡献 $x$，有 $C(5,3)=10$ 种。",
          "id": "counting-1--check-2"
        },
        {
          "type": "multiple",
          "question": "关于排列组合与二项式定理，以下哪些说法正确？",
          "options": [
            "$C(n,k)=C(n,n-k)$",
            "$P(n,k)=k!\\cdot C(n,k)$",
            "$(a+b)^n$ 的展开式共有 $n+1$ 项（$n$ 为正整数）",
            "$C(n,k)$ 与选出的 $k$ 个元素的顺序有关"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "选出 $k$ 个与选出要留下的 $n-k$ 个一一对应，所以第一项正确。每个组合对应 $k!$ 种排列，故 $P(n,k)=k!\\,C(n,k)$，第二项正确。展开式中 $b$ 的指数 $k$ 可取 $0,1,\\dots,n$，共 $n+1$ 项，第三项正确。组合不计顺序，第四项错误。",
          "id": "counting-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于数学归纳法，以下哪些说法正确？",
          "options": [
            "第一步验证起始情形，第二步由 $P(k)$ 推出 $P(k+1)$，两步缺一不可",
            "在第二步中，可以假设 $P(k)$ 对某个 $k\\ge 1$ 成立，再证明 $P(k+1)$ 成立",
            "只要第二步的推导正确，即使不验证起始情形，也能保证对所有正整数成立",
            "数学归纳法只能用来证明等式，不能用来证明不等式"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "归纳法由“起始情形”与“递推步骤”两部分组成，缺一不可；只证递推而不验证起点，可能从错误的起点出发。第二步中我们假设的是“对某个 $k$ 成立”，再推出 $k+1$，这是正确的用法。归纳法同样可以证明不等式，例如 $2^n>n$，所以第四项错误。",
          "id": "counting-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "从 $6$ 人中选出 $3$ 人组成一个小组，有多少种选法？如果选出的 $3$ 人还要分别担任组长、记录员和发言人，又有多少种安排？",
          "hint": "先判断“组队”是否区分顺序，再用组合数与排列数，或先选组再分配职务。",
          "solution": "只组成小组时顺序无关，共有 $C(6,3)=\\frac{6\\times 5\\times 4}{3\\times 2\\times 1}=20$ 种。若分别担任三个不同职务，顺序重要，共有 $P(6,3)=6\\times 5\\times 4=120$ 种；也可以先选组 $C(6,3)=20$ 种，再把 $3$ 人分配到三个职务有 $3!=6$ 种，共 $20\\times 6=120$ 种，两种算法一致。",
          "id": "counting-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用数学归纳法证明：对任意正整数 $n$，都有 $2^n>n$。",
          "hint": "起点 $n=1$ 时验证 $2>1$；归纳步骤中假设 $2^k>k$，把 $2^{k+1}$ 写成 $2\\cdot 2^k$，并注意 $2k\\ge k+1$ 对 $k\\ge 1$ 成立。",
          "solution": "（1）当 $n=1$ 时，$2^1=2>1$，命题成立。（2）假设对某个正整数 $k$ 有 $2^k>k$。那么 $2^{k+1}=2\\cdot 2^k>2k$。因为 $k\\ge 1$，所以 $2k=k+k\\ge k+1$，从而 $2^{k+1}>k+1$。这说明命题对 $n=k+1$ 也成立。由数学归纳法，$2^n>n$ 对所有正整数 $n$ 成立。",
          "id": "counting-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "从 $5$ 名男生和 $4$ 名女生中选出 $3$ 人参加活动，要求至少有 $1$ 名女生。共有多少种选法？请用补集方法计算，并用分类相加的方法核对。",
          "hint": "先算任选 $3$ 人的总数，再减去“全是男生”的情形；分类核对时按女生人数为 $1,2,3$ 分三类。",
          "solution": "从 $9$ 人中任选 $3$ 人共有 $C(9,3)=\\frac{9\\times 8\\times 7}{3\\times 2\\times 1}=84$ 种。全为男生的选法有 $C(5,3)=10$ 种，所以至少一名女生的选法为 $84-10=74$ 种。分类核对：恰有 $1$ 名女生有 $C(4,1)C(5,2)=4\\times 10=40$ 种；恰有 $2$ 名女生有 $C(4,2)C(5,1)=6\\times 5=30$ 种；$3$ 名全是女生有 $C(4,3)=4$ 种。共 $40+30+4=74$ 种，与补集结果一致。",
          "id": "counting-1--exercise-3"
        }
      ],
      "takeaways": [
        "加法原理用于分类（“或”），乘法原理用于分步（“先……再……”）；分类要互不相交，分步要乘齐每一步的选择数。",
        "排列计顺序，$P(n,k)=\\frac{n!}{(n-k)!}$；组合不计顺序，$C(n,k)=\\frac{n!}{k!(n-k)!}=\\frac{P(n,k)}{k!}$。",
        "二项式定理 $(a+b)^n=\\sum_{k=0}^n C(n,k)a^{n-k}b^k$ 的系数来自“选哪些因子贡献 $b$”的计数，系数之和为 $2^n$。",
        "数学归纳法必须同时完成起始情形与递推步骤；递推步骤中只能假设“对某个 $k$ 成立”。",
        "遇到“至少”常用总数减去反面；判断能否重复、是否计顺序，是选择计数模型的关键。"
      ],
      "furtherReading": [
        {
          "title": "The Art of Problem Solving, Volume 1: The Basics",
          "author": "Sandor Lehoczky, Richard Rusczyk",
          "note": "面向竞赛与进阶学习的入门书，计数与概率部分有大量由浅入深的排列组合练习。"
        },
        {
          "title": "Introduction to Counting & Probability",
          "author": "David Patrick",
          "note": "系统讲解排列、组合、二项式定理与计数的入门教材，适合在学完本课后继续练习。"
        },
        {
          "title": "Concrete Mathematics",
          "author": "Ronald L. Graham, Donald E. Knuth, Oren Patashnik",
          "note": "较深入的计算机数学教材，关于求和、二项式系数与归纳法的章节可在掌握本课后选读；初读可跳过较难部分。"
        }
      ]
    },
    {
      "id": "probability-statistics-1",
      "courseId": "counting-probability",
      "order": 2,
      "title": "概率直觉、描述统计与数据",
      "summary": "从古典概型与频率直觉出发，学习条件概率、独立性与贝叶斯公式，并用平均数、中位数、方差和标准差描述数据，识别图表与相关性中的常见误导。",
      "estimatedMinutes": 60,
      "objectives": [
        "能用样本空间与等可能结果计算古典概率，并说明概率、频率与单次结果的区别。",
        "能运用条件概率、独立性与贝叶斯公式更新判断，解释基础率的作用。",
        "能计算平均数、中位数、众数、方差与标准差，并比较它们的适用情形。",
        "能识别抽样偏差、截断坐标轴与“相关当因果”等常见数据误导。"
      ],
      "content": "## 确定性之外\n\n天气预报告诉你“明天降水概率 $30\\%$”，体检测试告诉你“阳性”，新闻里说“某地平均工资上涨”。这些说法都关乎不确定性与数据：单次结果无法预知，但我们仍想用数学刻画“有多大可能”、判断“数据说明了什么”。本课分两部分：先建立概率的基本语言与贝叶斯更新，再学习描述统计，并辨认数据呈现中常见的误导。\n\n## 概率：给可能性一个数\n\n一个随机试验的所有可能结果组成的集合叫**样本空间**（sample space），记作 $\\Omega$；我们关心的事件是 $\\Omega$ 的一个子集 $A$。在**古典概型**中，若每个基本结果出现的可能性相同，则\n\n$$P(A)=\\frac{\\text{$A$ 包含的基本结果数}}{\\text{基本结果总数}}=\\frac{|A|}{|\\Omega|}.$$\n\n例如掷一枚均匀骰子，$\\Omega=\\{1,2,3,4,5,6\\}$，掷出偶数的概率是 $\\frac{3}{6}=\\frac12$。这里的“等可能”需要理由：骰子均匀、各面出现机会相同，才可以使用这个公式。若把结果分成“掷出 $6$”与“没有掷出 $6$”两类，它们并不等可能，不能因为“只有两类”就断言概率各为 $\\frac12$。\n\n长期重复试验时，事件发生的**频率**（frequency）通常会在某个数附近稳定下来；这个稳定值就是概率的一种解释。但“通常稳定”不等于每一步都更接近，也不意味着过去的结果会影响下一次。一枚公平硬币即使连续出现 $10$ 次正面，下一次出现反面的概率仍是 $\\frac12$——硬币没有记忆，把“该轮到反面了”当作推理是**赌徒谬误**。\n\n除了古典概型与频率解释，人们有时还把概率理解为个人对某件事的相信程度，称为**主观概率**（subjective probability）。例如“我认为这支球队夺冠的概率是 $60\\%$”，表达的是判断者基于现有信息作出的信念程度；不同人可能给出不同的数。主观概率不能仅靠“等可能”来验证，但可以随新证据按贝叶斯公式更新——这正是下一节要讲的内容。概率是描述不确定性的模型，不是对单次结果的预言。\n\n概率的基本性质可以直接从定义读出：对任意事件 $A$，$0\\le P(A)\\le 1$；$P(\\Omega)=1$；对立事件满足\n\n$$P(\\overline A)=1-P(A).$$\n\n若 $A,B$ 不能同时发生（互斥），则 $P(A\\cup B)=P(A)+P(B)$；一般情形要减去被重复计算的部分：\n\n$$P(A\\cup B)=P(A)+P(B)-P(A\\cap B).$$\n\n## 条件概率、独立性与贝叶斯公式\n\n已知某件事发生后，另一件事的概率可能改变。在 $B$ 已经发生的条件下 $A$ 发生的**条件概率**定义为\n\n$$P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}\\qquad(P(B)>0).$$\n\n它的直观含义是：把样本空间缩小到 $B$ 之内，再用 $A$ 与 $B$ 的交集所占的比例作为新的概率。例如掷骰子，已知点数大于 $3$（即结果为 $4,5,6$），求点数为偶数的概率：在 $\\{4,5,6\\}$ 中有 $4,6$ 两个偶数，所以概率是 $\\frac23$，而不是 $\\frac12$。\n\n由定义可改写为**乘法公式** $P(A\\cap B)=P(A\\mid B)P(B)$。若 $P(A\\mid B)=P(A)$，称 $A$ 与 $B$ **独立**；等价地（当 $P(A),P(B)>0$ 时）\n\n$$P(A\\cap B)=P(A)P(B).$$\n\n独立意味着知道 $B$ 发生与否不改变对 $A$ 的概率判断。抛两次公平硬币，两次都正面的概率是 $\\frac12\\times\\frac12=\\frac14$。注意“互斥”与“独立”完全不同：互斥事件不能同时发生，$P(A\\cap B)=0$；若两者概率都为正，它们乘起来不为零，因而不可能独立。\n\n把条件概率的两个方向联系起来，就得到**贝叶斯公式**：\n\n$$P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}.$$\n\n它不是新公理，只是 $P(A\\cap B)=P(A\\mid B)P(B)=P(B\\mid A)P(A)$ 的移项。它的价值在于：我们常常容易知道“患病者检测阳性的概率”，却真正想知道“检测阳性者患病的概率”。后者必须结合患病的基础概率，不能直接把前者当作答案。\n\n**例 1** 某病在人群中的患病率为 $1\\%$。检测的灵敏度为 $95\\%$（患者检测阳性的概率），假阳性率为 $5\\%$（未患病者检测阳性的概率）。某人检测结果为阳性，他实际患病的概率是多少？\n\n设 $D$ 为患病事件，$+$ 为检测阳性。已知 $P(D)=0.01$，$P(+\\mid D)=0.95$，$P(+\\mid \\overline D)=0.05$。于是\n\n$$P(D\\mid +)=\\frac{P(+\\mid D)P(D)}{P(+\\mid D)P(D)+P(+\\mid \\overline D)P(\\overline D)}=\\frac{0.95\\times 0.01}{0.95\\times 0.01+0.05\\times 0.99}.$$\n\n分母为 $0.0095+0.0495=0.059$，所以 $P(D\\mid +)=\\frac{0.0095}{0.059}\\approx 0.161$，约为 $16.1\\%$。用 $10000$ 人更直观：约 $100$ 人患病，其中 $95$ 人检测阳性；约 $9900$ 人未患病，其中 $495$ 人假阳性。阳性者共 $95+495=590$ 人，真正患病的只有 $95$ 人，占约 $16.1\\%$。虽然检测本身相当准确，但因为患病的人太少，阳性结果中大多数仍是假阳性。这就是**基础率**的作用：$P(+\\mid D)=95\\%$ 与 $P(D\\mid +)\\approx 16\\%$ 问的是两个不同的方向。\n\n## 描述统计：把数据说清楚\n\n统计处理的是数据。我们把要研究的全体对象称为**总体**，实际收集到的一部分称为**样本**。样本要有代表性：只调查某个健身房的会员，不能代表全体居民。**随机抽样**能降低偏差，但即使样本随机，也可能因样本量太小而波动。\n\n数据先要分清类型：像“年级、性别、品牌”这类只能分类的变量是**分类变量**，适合用条形图、饼图呈现；像“身高、收入、温度”这类可以测量比较的变量是**定量变量**，适合用直方图或折线图呈现。图表会“说谎”：把纵轴从非零值开始，会放大微小差异；用面积或立体图形表示数据，会让视觉比例失真；只挑好看的区间展示，也会掩盖整体趋势。读图时要问：纵轴从哪里开始？样本是谁？比较的基准是什么？\n\n描述一组定量数据的**集中趋势**，最常用的有三个量：\n\n- **平均数**：所有数据之和除以个数，$\\bar x=\\frac1n\\sum_{i=1}^n x_i$；\n- **中位数**：把数据从小到大排列后位于中间的数；若个数为偶数，取中间两个数的平均；\n- **众数**：出现次数最多的数，可以没有，也可以有多个。\n\n平均数用到了每个数据，但对极端值非常敏感；中位数只取决于位置，更稳健。例如五位员工的月收入（单位：千元）为 $4,4,5,6,80$。平均数是 $\\frac{4+4+5+6+80}{5}=\\frac{99}{5}=19.8$，中位数是 $5$，众数是 $4$。若用平均数 $19.8$ 代表“典型收入”，会让人以为人人接近两万；中位数 $5$ 更能反映这里大多数人的处境。看到“平均工资”时，不妨同时问中位数是多少。\n\n只看集中趋势还不够：两组数据的平均数可能相同，却疏密不同。**极差**是最大值减最小值；更常用的是**方差**与**标准差**。对数据 $x_1,\\dots,x_n$，平均数记为 $\\bar x$，总体方差定义为\n\n$$\\sigma^2=\\frac1n\\sum_{i=1}^n(x_i-\\bar x)^2,$$\n\n标准差 $\\sigma$ 是它的算术平方根。先把偏差平方再加起来，是为了让正负偏差不相互抵消，同时让离平均数远的点贡献更大；开方则让标准差的单位与原始数据一致。方差大，说明数据更分散；方差小，说明更集中。\n\n**例 2** 求数据 $2,4,4,4,5,5,7,9$ 的平均数、中位数、方差与标准差。\n\n平均数 $\\bar x=\\frac{40}{8}=5$。数据已排好序，中间两个数是 $4,5$，中位数为 $\\frac{4+5}{2}=4.5$。各偏差为 $-3,-1,-1,-1,0,0,2,4$，平方和为 $9+1+1+1+0+0+4+16=32$，所以总体方差 $\\sigma^2=\\frac{32}{8}=4$，标准差 $\\sigma=2$。若这 $8$ 个数是从更大总体中抽出的样本，统计推断中常把分母换成 $n-1=7$ 得到无偏的样本方差；这里我们只是在描述这组数据本身，所以除以 $n$。\n\n## 相关不等于因果\n\n数据中两个变量常常一起变化。例如夏天冰淇淋销量与溺水人数都上升，二者高度相关，但吃冰淇淋并不导致溺水；真正起作用的是气温、季节这样的共同因素。这种“同时变化”称为**相关**，而“一个导致另一个”需要更强的证据。\n\n区分两者要看研究设计：随机对照实验把受试者随机分到不同处理组，能较好地控制混杂因素，从而支持因果结论；观察性研究通常只能发现关联（某些特定设计在明确假设下也能支持因果推断，但需要更细致的论证），即使统计上非常显著，也可能有**混杂变量**或反向因果。看到“研究发现 $X$ 与 $Y$ 相关”时，不要自动读成“$X$ 导致 $Y$”。\n\n## 常见误区\n\n- **把概率当预言**：小概率事件会发生，大概率事件也可能不发生；$30\\%$ 降水概率不是“明天有 $30\\%$ 的时间下雨”。\n- **赌徒谬误**：独立重复试验中，过去的结果不改变下一次的概率。\n- **混淆互斥与独立**：互斥是“不能同时发生”，独立是“互不影响”；正概率的互斥事件不独立。\n- **因果倒置与基础率忽视**：$P(+\\mid D)$ 与 $P(D\\mid +)$ 不同；检测阳性却大概率未患病，原因在基础率很低。\n- **用平均数掩盖极端值**：收入、房价等分布偏斜的数据，中位数往往更有代表性。\n- **把标准差与方差混用**：方差单位是原单位的平方，标准差单位与原数据相同；比较时注意口径（总体除以 $n$，样本常除以 $n-1$）。\n- **把相关当因果**：观察性数据中的相关可能来自混杂因素或巧合。\n\n概率论与数理统计是后续阶段的两门核心课。本课只搭起了直觉框架：概率从“等可能计数”与“长期频率”走来，贝叶斯公式教会我们按证据更新判断；描述统计则提醒我们，在相信一个数字之前，先看它怎样被收集、被平均、被画出来。",
      "checks": [
        {
          "type": "single",
          "question": "掷一枚均匀骰子，已知点数大于 $3$。在此条件下，点数为偶数的概率是多少？",
          "options": [
            "$\\frac12$",
            "$\\frac23$",
            "$\\frac13$",
            "$\\frac34$"
          ],
          "answer": 1,
          "explanation": "已知点数大于 $3$ 后，样本空间缩小为 $\\{4,5,6\\}$。其中偶数有 $4,6$ 两个，所以条件概率为 $\\frac{2}{3}$。若忽略条件，仍用 $\\frac{3}{6}=\\frac12$，就没有把样本空间限制在已知信息之内。",
          "id": "probability-statistics-1--check-1"
        },
        {
          "type": "input",
          "question": "某病患病率为 $1\\%$，检测灵敏度为 $95\\%$（患者中阳性的比例），假阳性率为 $5\\%$（未患病者中阳性的比例）。某人检测结果为阳性，他实际患病的概率约为多少？用百分数回答，取整数或保留一位小数均可。",
          "accepted": [
            "16.1%",
            "16%",
            "0.161",
            "约16.1%",
            "约16%",
            "16.1％",
            "16％",
            "16.10%",
            "95/590"
          ],
          "placeholder": "输入百分数或小数",
          "explanation": "由贝叶斯公式，$P(D\\mid +)=\\frac{0.95\\times 0.01}{0.95\\times 0.01+0.05\\times 0.99}=\\frac{0.0095}{0.059}\\approx 0.161$，约为 $16.1\\%$。按 $10000$ 人计算：患病者约 $100$ 人，其中 $95$ 人阳性；未患病者约 $9900$ 人，其中 $495$ 人假阳性。阳性者共 $590$ 人，真正患病者约 $95$ 人，占 $95/590\\approx 16.1\\%$。",
          "id": "probability-statistics-1--check-2"
        },
        {
          "type": "single",
          "question": "五位员工的月收入（单位：千元）为 $4,4,5,6,80$。这组数据的平均数与中位数分别是多少？",
          "options": [
            "平均数为 $19.8$，中位数为 $5$",
            "平均数为 $5$，中位数为 $19.8$",
            "平均数为 $19.8$，中位数为 $4$",
            "平均数为 $5$，中位数为 $5$"
          ],
          "answer": 0,
          "explanation": "平均数 $=\\frac{4+4+5+6+80}{5}=\\frac{99}{5}=19.8$；排序后正中间的数是 $5$，所以中位数为 $5$。$80$ 这个极端值把平均数拉高，而中位数几乎不受影响；如果关心“典型收入”，中位数 $5$ 更有代表性。",
          "id": "probability-statistics-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于概率与统计，以下哪些说法正确？",
          "options": [
            "中位数通常比平均数更不容易受极端值影响",
            "公平硬币连续 $10$ 次正面后，下一次出现反面的概率大于 $\\frac12$",
            "若两个事件互斥且各自的概率都大于 $0$，则它们不可能独立",
            "两个变量之间有强相关性，就足以说明其中一个导致了另一个"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "中位数只看位置，少数极端值很难改变它，而平均数会被极端值拉动，第一项正确。独立试验中硬币没有记忆，下一次正反面的概率仍各为 $\\frac12$，第二项错误。互斥事件满足 $P(A\\cap B)=0$，若两者概率为正，则 $P(A)P(B)>0$，不可能等于 $P(A\\cap B)$，所以它们不独立，第三项正确。相关可能来自混杂因素或巧合，不能直接推出因果，第四项错误。",
          "id": "probability-statistics-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "同时掷两枚均匀的骰子。（1）求点数之和为 $7$ 的概率；（2）求点数之和至少为 $11$ 的概率。",
          "hint": "把两枚骰子的结果看成有序数对 $(a,b)$，样本空间共有 $6\\times 6=36$ 个等可能结果；分别列出满足条件的结果。",
          "solution": "样本空间为 $(a,b)$，其中 $a,b\\in\\{1,2,3,4,5,6\\}$，共 $36$ 个等可能结果。（1）和为 $7$ 的有 $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$，共 $6$ 个，所以概率为 $\\frac{6}{36}=\\frac16$。（2）和至少为 $11$ 的有 $(5,6),(6,5),(6,6)$，共 $3$ 个，所以概率为 $\\frac{3}{36}=\\frac{1}{12}$。",
          "id": "probability-statistics-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "某组数据为 $2,4,4,4,5,5,7,9$。求它的平均数、中位数、总体方差与标准差，并说明标准差与原始数据的关系。",
          "hint": "先求平均数，再列出每个数与平均数的偏差并平方；方差是平方偏差的平均，标准差是方差的算术平方根。",
          "solution": "平均数 $\\bar x=\\frac{2+4+4+4+5+5+7+9}{8}=\\frac{40}{8}=5$。排序后中间两个数为 $4,5$，中位数为 $\\frac{4+5}{2}=4.5$。各偏差为 $-3,-1,-1,-1,0,0,2,4$，平方和为 $9+1+1+1+0+0+4+16=32$，所以总体方差 $\\sigma^2=\\frac{32}{8}=4$，标准差 $\\sigma=\\sqrt{4}=2$。标准差的单位与原始数据相同，反映数据平均而言偏离平均数约 $2$ 个单位；方差单位是原单位的平方。",
          "id": "probability-statistics-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "一个家庭有两个孩子。假设生男生女等可能且相互独立，并且我们通过“已知至少有一个是女孩”这样的信息来筛选家庭。（1）写出所有等可能的性别组合；（2）求两个都是女孩的概率；（3）如果改成“已知老大是女孩”，两个都是女孩的概率又是多少？比较两问，说明条件信息为何不同。",
          "hint": "把两个孩子按出生顺序记为有序对，男孩记 $B$、女孩记 $G$。第（2）问的条件“至少一个女孩”排除了哪种情况？第（3）问把老大的性别固定后，样本空间又变成了什么？",
          "solution": "（1）四个等可能组合为 $BB,BG,GB,GG$，各占 $\\frac14$。（2）“至少有一个女孩”排除 $BB$，剩下 $BG,GB,GG$ 三个等可能组合，其中只有 $GG$ 是两个女孩，所以概率为 $\\frac13$。（3）若已知老大是女孩，则只剩下 $GB,GG$ 两种等可能情况，其中 $GG$ 占 $\\frac12$。第（2）问的信息只排除了 $BB$，没有指定哪一个孩子是女孩；第（3）问则把老大的性别固定了，样本空间更小，所以概率不同。",
          "id": "probability-statistics-1--exercise-3"
        }
      ],
      "takeaways": [
        "古典概率要求基本结果等可能：$P(A)=\\frac{|A|}{|\\Omega|}$；频率在长期重复中趋于稳定，但单次结果不可预测。",
        "条件概率 $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$ 把样本空间限制在 $B$ 内；$P(A\\cap B)=P(A\\mid B)P(B)$。",
        "互斥与独立不同：互斥事件不能同时发生；正概率的互斥事件不独立。",
        "贝叶斯公式 $P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$ 提醒我们注意基础率：$P(A\\mid B)$ 与 $P(B\\mid A)$ 一般不等。",
        "平均数对极端值敏感，中位数更稳健；方差与标准差刻画离散程度；相关不等于因果。"
      ],
      "furtherReading": [
        {
          "title": "Naked Statistics",
          "author": "Charles Wheelan",
          "note": "用大量生活案例讲解概率、描述统计与统计推断的直觉，适合作为本课的轻松配套读物。"
        },
        {
          "title": "OpenIntro Statistics",
          "author": "David Diez 等",
          "note": "开放的入门统计教材，相关章节系统讨论数据可视化、集中趋势、离散程度、概率与条件概率，并配有练习。"
        },
        {
          "title": "Introduction to Probability",
          "author": "Joseph K. Blitzstein, Jessica Hwang",
          "note": "面向初学者的概率论教材，对条件概率、独立性与贝叶斯公式的讲解清晰，适合在学完本课后继续深入。"
        }
      ]
    },
    {
      "id": "precalculus-1",
      "courseId": "precalculus",
      "order": 1,
      "title": "数列、极限直觉与连续变化",
      "summary": "从数列出发理解“无限逼近”，学习数列极限的定义直觉与运算法则、夹逼定理，再过渡到函数的极限、连续性与介值定理，为微积分建立直观与计算基础。",
      "estimatedMinutes": 60,
      "objectives": [
        "能说清数列极限的含义，并判断简单数列是否收敛。",
        "能运用极限运算法则、夹逼定理与最高次项分析计算数列极限。",
        "能区分函数极限与函数值，判断函数在一点处是否连续。",
        "能运用介值定理说明方程有根，并用二分法近似求根。"
      ],
      "content": "## 从“日取其半”说起\n\n古人说“一尺之棰，日取其半，万世不竭”。长度依次是 $\\frac12,\\frac14,\\frac18,\\dots$，每一项都不为 $0$，却越来越接近 $0$。这里出现了一个新问题：一个永远取不到的“终点”，能不能用精确的数学语言说清楚？同样，$0.999\\ldots$ 究竟是不是 $1$？答案是肯定的：它是数列 $0.9,0.99,0.999,\\dots$ 的极限。这一课用数列与函数的极限，把“无限逼近”变成可以计算、可以判断的对象，为微积分做准备。\n\n## 数列与极限的直觉\n\n**数列**（sequence）是按正整数编号的一列数 $a_1,a_2,a_3,\\dots$，记作 $\\{a_n\\}$，$a_n$ 叫第 $n$ 项。它可以看作定义在正整数上的函数：输入项数 $n$，输出该项的值。常见例子有：\n\n- 等差数列 $a_n=2n+1$：$3,5,7,9,\\dots$；\n- 等比数列 $a_n=\\left(\\frac12\\right)^n$：$\\frac12,\\frac14,\\frac18,\\dots$；\n- 递推数列 $a_1=\\frac12$，$a_{n+1}=\\frac{a_n}{2}$，它给出与上面相同的数列；\n- 常数数列 $a_n=7$；\n- 交替数列 $a_n=(-1)^n$：$-1,1,-1,1,\\dots$。\n\n若数列的项随着 $n$ 增大而越来越接近某个固定实数 $L$，就称 $\\{a_n\\}$ **收敛**于 $L$，记作\n\n$$\\lim_{n\\to\\infty}a_n=L.$$\n\n“越来越接近”不能靠感觉，需要精确化。我们把“接近”说成“距离小于任意给定的正数 $\\varepsilon$”：\n\n> **定义（数列极限）** 若对任意 $\\varepsilon>0$，都存在正整数 $N$，使得当 $n>N$ 时总有 $|a_n-L|<\\varepsilon$，则称数列 $\\{a_n\\}$ 收敛于 $L$。\n\n$\\varepsilon$ 是人为设定的误差容忍度，可以任意小；$N$ 是“从第几项以后”，可以依赖于 $\\varepsilon$。这个定义只关心“充分靠后的项”：前面有限项无论多离谱，都不影响极限。例如 $a_n=\\frac1n$：要让 $\\left|\\frac1n-0\\right|=\\frac1n<\\varepsilon$，只需 $n>\\frac1\\varepsilon$，因此取 $N$ 为大于 $\\frac1\\varepsilon$ 的整数即可，所以 $\\lim_{n\\to\\infty}\\frac1n=0$。$a_n$ 永远不等于 $0$，但它的极限是 $0$：极限描述趋势，不要求取到。\n\n利用这个定义可以判别一些数列：\n\n- $\\lim_{n\\to\\infty}\\left(2+\\frac1n\\right)=2$；\n- $\\lim_{n\\to\\infty}\\frac{(-1)^n}{n}=0$，虽然项在正负之间跳动，但绝对值 $\\frac1n$ 趋于 $0$；\n- $a_n=(-1)^n$ 不收敛：它始终在 $-1$ 与 $1$ 之间跳动，不会停留在某个数附近；\n- $a_n=n$ 也不收敛：它无界地增大，只能说“趋于 $+\\infty$”，但 $+\\infty$ 不是一个实数，不能写成“极限等于 $+\\infty$”。\n\n## 极限的运算法则与夹逼\n\n如果 $\\lim_{n\\to\\infty}a_n=A$、$\\lim_{n\\to\\infty}b_n=B$ 都存在，那么\n\n$$\\lim_{n\\to\\infty}(a_n\\pm b_n)=A\\pm B,\\quad \\lim_{n\\to\\infty}(a_nb_n)=AB,\\quad \\lim_{n\\to\\infty}\\frac{a_n}{b_n}=\\frac AB\\ (B\\ne 0),$$\n\n以及 $\\lim_{n\\to\\infty}(c\\,a_n)=cA$。直观上，两个量各自接近 $A$ 与 $B$ 时，它们的和、积、商也接近 $A\\pm B$、$AB$、$A/B$。这些法则让很多极限不必回到 $\\varepsilon$ 定义去验证，只需做代数变形。\n\n例如求 $\\lim_{n\\to\\infty}\\frac{2n^2+n}{3n^2-5}$。分子分母都随 $n$ 增大而无界增长，不能直接代入。把分子分母同除以 $n^2$：\n\n$$\\frac{2n^2+n}{3n^2-5}=\\frac{2+\\frac1n}{3-\\frac{5}{n^2}}.$$\n\n由 $\\frac1n\\to0$ 与 $\\frac{1}{n^2}\\to0$，分子趋于 $2$，分母趋于 $3$，所以极限为 $\\frac23$。这就是“最高次项决定增长率”的道理。\n\n实际求极限时，可以从三个角度互相印证：**数值**上列出若干项或列表，观察它是否稳定靠近某个数；**图像**上观察曲线或点列是否贴近一条水平线；**代数**上用变形与运算法则算出精确值。前两者帮助形成猜想，代数与定义负责确认猜想；只有“数值看起来接近”还不足以证明极限存在。下面的夹逼定理就是把“被夹住”的直觉变成严格推理的工具。\n\n还有一个常用工具是**夹逼定理**（squeeze theorem）：若对所有充分大的 $n$ 有 $b_n\\le a_n\\le c_n$，且 $\\lim b_n=\\lim c_n=L$，则 $\\lim a_n=L$。一个典型例子是 $\\lim_{n\\to\\infty}\\frac{\\sin n}{n}$：因为 $|\\sin n|\\le1$，所以\n\n$$-\\frac1n\\le\\frac{\\sin n}{n}\\le\\frac1n,$$\n\n左右两头都趋于 $0$，被夹在中间的 $\\frac{\\sin n}{n}$ 也只能趋于 $0$。以后微积分中，三角函数的自变量通常用弧度，但这里只用到“正弦值有界”；为方便理解，可把这里的 $n$ 看作以弧度计的角度（弧度将在下一课详细说明），结论对任意实数自变量同样成立。\n\n等比数列 $a_n=r^n$ 的极限值得单独记住：当 $|r|<1$ 时 $r^n\\to0$；当 $r=1$ 时恒为 $1$；当 $r>1$ 时无界增大，不收敛；当 $r\\le-1$ 时来回跳动，也不收敛。\n\n## 函数的极限与连续\n\n数列的输入是离散的 $n$，函数则可以考察 $x$ 从任意方向靠近 $a$ 时的行为，记作 $\\lim_{x\\to a}f(x)$。它只关心 $x$ **接近但不等于** $a$ 时 $f(x)$ 接近什么，**与 $f(a)$ 是否有定义、等于多少无关**。\n\n例如 $\\lim_{x\\to2}x^2=4$ 很自然。再看\n\n$$f(x)=\\frac{x^2-1}{x-1}.$$\n\n它在 $x=1$ 处没有定义；但对 $x\\ne1$，$x^2-1=(x-1)(x+1)$，可以约去因子 $x-1$，得 $f(x)=x+1$。因此当 $x$ 接近 $1$（且 $x\\ne1$）时，$f(x)$ 接近 $2$，即\n\n$$\\lim_{x\\to1}\\frac{x^2-1}{x-1}=2.$$\n\n图像上，$x=1$ 处是一个“空心点”，但极限存在。约分之所以合法，正是因为极限过程中 $x\\ne1$，所以 $x-1\\ne0$ 可以作为除数。\n\n若函数 $f$ 在 $x=a$ 处有定义，并且\n\n$$\\lim_{x\\to a}f(x)=f(a),$$\n\n就称 $f$ 在 $a$ 处**连续**（continuous）。直观上，连续意味着图像在 $a$ 处没有断裂、没有跳跃、没有空洞。多项式（如 $x^2$、$x^3-x$）处处连续；有理函数在分母不为零处连续；$\\sqrt x$、$|x|$、$\\sin x$、$\\cos x$ 在各自定义域内连续；连续函数的和、差、积、商（分母不为零）以及复合仍连续。$f(x)=\\frac1x$ 在 $x=0$ 处没有定义，当然不连续；$|x|$ 在 $0$ 处连续，但图像有一个尖角——这提示我们：连续不等于“光滑”，以后会看到它不可导。\n\n连续函数有一个重要性质：\n\n> **介值定理** 若 $f$ 在闭区间 $[a,b]$ 上连续，且 $N$ 严格介于 $f(a)$ 与 $f(b)$ 之间，则存在 $c\\in(a,b)$ 使 $f(c)=N$。\n\n直观上，连续曲线从 $f(a)$ 走到 $f(b)$ 时，不可能跳过中间的 $N$。特别地，若 $f(a)$ 与 $f(b)$ 异号，则方程 $f(x)=0$ 在 $(a,b)$ 内至少有一个根。这给出了求根的方法：不断取区间中点，判断根落在左半还是右半，把区间二分缩小，称为**二分法**。\n\n## 例题\n\n**例 1** 求 $\\lim_{n\\to\\infty}\\frac{2n^2+n}{3n^2-5}$。\n\n分子分母同除以 $n^2$，得 $\\frac{2+1/n}{3-5/n^2}$。当 $n\\to\\infty$ 时 $\\frac1n\\to0$、$\\frac{5}{n^2}\\to0$，由极限的商法则得极限为 $\\frac{2}{3}$。这里分母的极限 $3\\ne0$，商法则可用。\n\n**例 2** 求 $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$，并说明函数在该点是否连续。\n\n对 $x\\ne1$，$\\frac{x^2-1}{x-1}=\\frac{(x-1)(x+1)}{x-1}=x+1$。因为极限只考察 $x\\ne1$ 的取值，所以 $\\lim_{x\\to1}\\frac{x^2-1}{x-1}=\\lim_{x\\to1}(x+1)=2$。函数在 $x=1$ 处没有定义，因此不连续；但极限存在，图像只是缺了一个点。\n\n**例 3** 证明方程 $x^3-x-1=0$ 在区间 $(1,2)$ 内有根，并用二分法求近似根。\n\n令 $f(x)=x^3-x-1$，它是多项式，处处连续。$f(1)=1-1-1=-1<0$，$f(2)=8-2-1=5>0$，由介值定理，存在 $c\\in(1,2)$ 使 $f(c)=0$。二分：$f(1.5)=3.375-1.5-1=0.875>0$，根在 $(1,1.5)$；$f(1.25)=1.953125-1.25-1\\approx-0.297<0$，根在 $(1.25,1.5)$；$f(1.375)\\approx0.225>0$，根在 $(1.25,1.375)$；继续计算 $f(1.3125)\\approx-0.052<0$，根在 $(1.3125,1.375)$。不断二分，区间长度每次减半，继续可得根在 $1.32$ 与 $1.33$ 之间，约为 $1.3247$；若保留两位小数则为 $1.32$。每一步只用到函数值的符号与连续性，这就是数值求根的雏形。\n\n## 常见误区\n\n- **把“趋于”当成“等于”**：$\\frac1n$ 永远不等于 $0$，但极限是 $0$；$0.999\\ldots=1$，因为它是 $0.9,0.99,0.999,\\dots$ 的极限。\n- **把 $+\\infty$ 当作极限值**：$a_n=n$ 是发散的，只能说“趋于正无穷”，不能写成极限存在且等于某个实数。\n- **认为极限存在就要求函数在点上有定义**：例 2 在 $x=1$ 处无定义，极限仍为 $2$。\n- **把“连续”与“可导”混为一谈**：$|x|$ 在 $0$ 处连续，却有一个尖角；连续只是可导的必要条件，不是充分条件。\n- **约分时不注意条件**：约去 $x-1$ 只在 $x\\ne1$ 时合法，而求 $x\\to1$ 的极限恰好不考察 $x=1$。\n- **以为子列或有限项决定极限**：极限只看“充分靠后”的趋势，前面有限项可以任意；但对于 $(-1)^n$ 这样来回跳动的数列，不能因为某些项接近某个数就断定它收敛。\n\n极限是微积分的入口：导数定义为差商的极限，定积分定义为和的极限，连续与收敛的严格理论也由此展开。下一课我们会继续用三角恒等式、参数方程与极坐标拓展对函数与曲线的认识，为后面的学习补上最后几块拼图。",
      "checks": [
        {
          "type": "single",
          "question": "数列 $a_n=\\frac{2n+1}{n+3}$ 当 $n\\to\\infty$ 时的极限是多少？",
          "options": [
            "$2$",
            "$\\frac13$",
            "$\\frac23$",
            "不存在"
          ],
          "answer": 0,
          "explanation": "分子分母同除以 $n$：$a_n=\\frac{2+1/n}{1+3/n}$。当 $n\\to\\infty$ 时 $\\frac1n\\to0$，所以分子趋于 $2$、分母趋于 $1$，极限为 $2$。",
          "id": "precalculus-1--check-1"
        },
        {
          "type": "single",
          "question": "计算极限 $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$ 的值。",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "不存在"
          ],
          "answer": 2,
          "explanation": "当 $x\\ne1$ 时，$\\frac{x^2-1}{x-1}=\\frac{(x-1)(x+1)}{x-1}=x+1$。极限只考察 $x$ 接近 $1$ 但不等于 $1$ 的情形，所以极限为 $1+1=2$。函数在 $x=1$ 处没有定义，但这不影响极限。",
          "id": "precalculus-1--check-2"
        },
        {
          "type": "input",
          "question": "求极限 $\\lim_{n\\to\\infty}\\frac{3n^2+2n}{n^2+n+1}$，直接输入结果。",
          "accepted": [
            "3",
            "+3"
          ],
          "placeholder": "输入极限值",
          "explanation": "分子分母同除以 $n^2$：$\\frac{3+2/n}{1+1/n+1/n^2}$。当 $n\\to\\infty$ 时含 $1/n$ 的项都趋于 $0$，所以极限为 $\\frac{3}{1}=3$。",
          "id": "precalculus-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于极限与连续，以下哪些说法正确？",
          "options": [
            "若 $f$ 在 $[a,b]$ 上连续，且 $f(a)<0<f(b)$，则存在 $c\\in(a,b)$ 使 $f(c)=0$",
            "函数 $f(x)=|x|$ 在 $x=0$ 处连续",
            "若 $\\lim_{x\\to a}f(x)$ 存在，则 $f$ 必在 $x=a$ 处连续",
            "数列 $(-1)^n$ 收敛"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "第一项是介值定理的直接推论：连续函数在两端异号时必在中间穿过 $0$。$|x|$ 在 $0$ 处有定义，且当 $x\\to0$ 时 $|x|\\to0=|0|$，所以连续。极限存在只说明 $x\\to a$ 时 $f(x)$ 有确定趋势；还需要 $f(a)$ 有定义且等于该极限，才能说连续，故第三项错误。$(-1)^n$ 在 $-1$ 与 $1$ 之间跳动，不收敛，第四项错误。",
          "id": "precalculus-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "请计算下列两个数列的极限：（1）$\\lim_{n\\to\\infty}\\frac{5n-2}{2n+7}$；（2）$\\lim_{n\\to\\infty}\\left(\\frac45\\right)^n$。",
          "hint": "第（1）问分子分母同除以 $n$；第（2）问回忆等比数列 $r^n$ 在 $|r|<1$ 时的极限。",
          "solution": "（1）分子分母同除以 $n$：$\\frac{5-2/n}{2+7/n}$。当 $n\\to\\infty$ 时 $\\frac2n\\to0$、$\\frac7n\\to0$，所以极限为 $\\frac52$。（2）$\\frac45$ 的绝对值小于 $1$，随着 $n$ 增大，$\\left(\\frac45\\right)^n$ 越来越接近 $0$，所以极限为 $0$。例如 $n=10$ 时约为 $0.107$，$n=20$ 时约为 $0.0115$，确实在缩小。",
          "id": "precalculus-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "求 $\\lim_{x\\to2}\\frac{x^2-4}{x-2}$，并回答：函数 $g(x)=\\frac{x^2-4}{x-2}$ 在 $x=2$ 处是否有定义？是否连续？如何理解这个极限？",
          "hint": "把 $x^2-4$ 因式分解为 $(x-2)(x+2)$；注意极限过程 $x\\ne2$。",
          "solution": "当 $x\\ne2$ 时，$\\frac{x^2-4}{x-2}=\\frac{(x-2)(x+2)}{x-2}=x+2$，所以极限为 $2+2=4$。但 $g(x)$ 在 $x=2$ 时分母为零，没有定义，因此不连续。这个极限表示：当 $x$ 越来越接近 $2$（但不等于 $2$）时，$g(x)$ 越来越接近 $4$；图像在 $(2,4)$ 处是一个空心点。若补充定义 $g(2)=4$，函数就在 $2$ 处连续了。",
          "id": "precalculus-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用夹逼定理证明 $\\lim_{n\\to\\infty}\\frac{\\sin n}{n}=0$，并说明每一步的依据。",
          "hint": "先说明 $|\\sin n|\\le1$，再构造两个趋于 $0$ 的数列把 $\\frac{\\sin n}{n}$ 夹在中间。",
          "solution": "对任意实数 $n$，都有 $|\\sin n|\\le1$。因为 $n>0$，两边同除以 $n$ 得 $\\left|\\frac{\\sin n}{n}\\right|\\le\\frac1n$，即 $-\\frac1n\\le\\frac{\\sin n}{n}\\le\\frac1n$。而 $\\lim_{n\\to\\infty}\\frac1n=0$，$\\lim_{n\\to\\infty}\\left(-\\frac1n\\right)=0$，左右两边的极限相同，都为 $0$。由夹逼定理，中间的 $\\frac{\\sin n}{n}$ 的极限也是 $0$。",
          "id": "precalculus-1--exercise-3"
        }
      ],
      "takeaways": [
        "数列极限描述“$n$ 充分大时项无限接近 $L$”的趋势；极限与前面有限项无关，也不要求取到。",
        "极限运算法则可与四则运算交换（商的极限分母不为零）；夹逼定理通过两头趋于同一值判断中间数列。",
        "函数极限只关心 $x$ 接近 $a$ 但不等于 $a$；函数在该点连续还需要有定义且函数值等于极限。",
        "连续意味着没有断裂与跳跃；介值定理说明连续函数不会跳过中间值，可用来判断方程有根。",
        "二分法利用异号与连续性逐步缩小有根区间；$|x|$ 在 $0$ 处连续但不可导，连续与光滑不是一回事。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "以严格而清晰的方式建立微积分基础的经典教材，开头关于数列、函数极限与连续性的章节适合在学完本课后进阶阅读。"
        },
        {
          "title": "The Calculus Lifesaver",
          "author": "Adrian Banner",
          "note": "面向自学者的微积分辅导书，相关章节把极限、连续与求根的直觉讲得很透，适合作为衔接读物。"
        },
        {
          "title": "What Is Mathematics?",
          "author": "Richard Courant, Herbert Robbins",
          "note": "从整体视角讲解数学的经典著作，关于极限与连续性的章节能帮助理解这些概念为何重要。"
        }
      ]
    },
    {
      "id": "precalculus-2",
      "courseId": "precalculus",
      "order": 2,
      "title": "三角恒等式、参数方程与极坐标",
      "summary": "引入弧度制与扇形公式，推导两角和差、二倍角与基本三角恒等式，并学习用参数方程与极坐标描述曲线，完成从初等数学到微积分的过渡。",
      "estimatedMinutes": 60,
      "objectives": [
        "能进行角度与弧度的换算，并运用 $s=r\\theta$ 与扇形面积公式。",
        "能运用平方关系、和差角公式与二倍角公式求值与化简三角表达式。",
        "能把简单参数方程化为直角坐标方程，并说明参数范围对曲线的影响。",
        "能在极坐标与直角坐标之间转换，并把简单极坐标方程化为直角坐标方程。"
      ],
      "content": "## 从旋转到弧度\n\n角的度数把一周分成 $360$ 份，这是人为约定的单位。但在研究旋转、弧长与微积分时，更自然的度量是**弧度**（radian）：在半径为 $r$ 的圆中，若圆心角所对的弧长为 $s$，则定义该角的弧度数为\n\n$$\\theta=\\frac{s}{r}.$$\n\n当弧长等于半径时，角的大小为 $1$ 弧度。整个圆周的弧长是 $2\\pi r$，对应圆心角 $2\\pi$ 弧度；半圆对应 $\\pi$ 弧度，直角对应 $\\frac\\pi2$ 弧度。因此\n\n$$\\pi\\text{ rad}=180^\\circ,\\qquad 1^\\circ=\\frac{\\pi}{180}\\text{ rad},\\qquad 1\\text{ rad}=\\left(\\frac{180}{\\pi}\\right)^\\circ\\approx57.3^\\circ.$$\n\n常用换算为：$30^\\circ=\\frac\\pi6$，$45^\\circ=\\frac\\pi4$，$60^\\circ=\\frac\\pi3$，$90^\\circ=\\frac\\pi2$，$180^\\circ=\\pi$，$270^\\circ=\\frac{3\\pi}{2}$，$360^\\circ=2\\pi$。\n\n使用弧度时，公式变得简洁：半径为 $r$、圆心角为 $\\theta$（弧度）的扇形，弧长 $s=r\\theta$，面积 $S=\\frac12r^2\\theta$。因为整圆 $\\theta=2\\pi$ 给出 $s=2\\pi r$ 与 $S=\\pi r^2$，按比例即可得到这两个公式。注意 $s=r\\theta$ 只在 $\\theta$ 用弧度时成立；若 $\\theta$ 用度数，就要乘 $\\frac{\\pi}{180}$。例如半径 $3$、圆心角 $\\frac{2\\pi}{3}$ 的弧长为 $3\\times\\frac{2\\pi}{3}=2\\pi$，扇形面积为 $\\frac12\\times 3^2\\times\\frac{2\\pi}{3}=3\\pi$。今后在微积分中，三角函数的自变量默认使用弧度。\n\n## 三角恒等式\n\n有了单位圆，许多恒等式只是坐标关系的改写。角 $\\theta$ 的终边与单位圆交于 $(\\cos\\theta,\\sin\\theta)$，由 $x^2+y^2=1$ 得\n\n$$\\sin^2\\theta+\\cos^2\\theta=1.$$\n\n这是最基本的**平方关系**，对任意角都成立（正弦、余弦总有定义）。由定义还有商数关系 $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$（$\\cos\\theta\\ne0$），以及倒数关系 $\\sec\\theta=\\frac1{\\cos\\theta}$、$\\csc\\theta=\\frac1{\\sin\\theta}$、$\\cot\\theta=\\frac{\\cos\\theta}{\\sin\\theta}$。把平方关系两边同除以 $\\cos^2\\theta$，得 $1+\\tan^2\\theta=\\sec^2\\theta$。\n\n旋转方向的对称性给出**奇偶性**：$\\sin(-\\theta)=-\\sin\\theta$，$\\cos(-\\theta)=\\cos\\theta$，$\\tan(-\\theta)=-\\tan\\theta$；旋转一周回到原位，给出**周期性**：$\\sin(\\theta+2\\pi)=\\sin\\theta$，$\\cos(\\theta+2\\pi)=\\cos\\theta$，$\\tan(\\theta+\\pi)=\\tan\\theta$。这些恒等式让我们能把任意角化到锐角或特殊角再求值。\n\n两角和与差的公式把不同角的三角函数联系起来：\n\n$$\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta,$$\n\n$$\\cos(\\alpha\\pm\\beta)=\\cos\\alpha\\cos\\beta\\mp\\sin\\alpha\\sin\\beta.$$\n\n它们可以用单位圆上的两点距离证明。取单位圆上的点 $P=(\\cos\\alpha,\\sin\\alpha)$ 与 $Q=(\\cos\\beta,-\\sin\\beta)$，则 $\\angle POQ$ 的弧度数为 $\\alpha+\\beta$（模 $2\\pi$），弦长平方为 $2-2\\cos(\\alpha+\\beta)$；另一方面，用两点距离公式计算 $PQ^2$，得 $2-2(\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta)$。比较两式即得 $\\cos(\\alpha+\\beta)=\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta$；把 $\\beta$ 换成 $-\\beta$ 得差角公式；再由 $\\cos\\left(\\frac\\pi2-\\theta\\right)=\\sin\\theta$ 可得正弦的和角公式。\n\n令 $\\alpha=\\beta=\\theta$，就得到**二倍角公式**：\n\n$$\\sin2\\theta=2\\sin\\theta\\cos\\theta,$$\n\n$$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta.$$\n\n$\\cos2\\theta$ 的三种写法各有用途：知道 $\\cos\\theta$ 时用 $2\\cos^2\\theta-1$，知道 $\\sin\\theta$ 时用 $1-2\\sin^2\\theta$。注意 $\\sin2\\theta\\ne2\\sin\\theta$：例如 $\\theta=30^\\circ$ 时左边是 $\\sin60^\\circ=\\frac{\\sqrt3}{2}$，右边是 $1$，二者不等。\n\n## 参数方程：让曲线“动”起来\n\n有些曲线用 $y$ 关于 $x$ 的式子写起来不方便，甚至不是函数（如整个圆）。**参数方程**引入第三个变量 $t$，把 $x$ 与 $y$ 分别写成 $t$ 的函数：\n\n$$\\begin{cases}x=f(t),\\\\ y=g(t),\\end{cases}\\qquad t\\in I.$$\n\n$t$ 叫**参数**，可以表示时间、角度或别的量；$t$ 取遍区间 $I$ 时，点 $(f(t),g(t))$ 描出一条曲线。\n\n例如 $x=\\cos t$，$y=\\sin t$，$0\\le t<2\\pi$。由 $\\cos^2t+\\sin^2t=1$ 得 $x^2+y^2=1$，所以它描出单位圆。$t$ 从 $0$ 增加到 $2\\pi$ 时，点从 $(1,0)$ 出发逆时针绕行一周。如果只取 $0\\le t\\le\\pi$，得到的是上半圆；如果取 $0\\le t\\le4\\pi$，同一个圆被绕行两遍。同一个方程可以对应不同的参数范围，参数范围决定了曲线的哪一部分、被走几遍。\n\n消去参数可以得到直角坐标方程。例如 $x=2\\cos t$，$y=3\\sin t$，$0\\le t<2\\pi$：由 $\\cos t=\\frac x2$、$\\sin t=\\frac y3$ 得\n\n$$\\frac{x^2}{4}+\\frac{y^2}{9}=1,$$\n\n这是长半轴为 $3$、短半轴为 $2$ 的椭圆。又如 $x=1+2t$，$y=3-t$：由 $t=\\frac{x-1}{2}$ 得 $y=3-\\frac{x-1}{2}=\\frac{7-x}{2}$，是一条直线；若参数不限制，就得到整条直线。\n\n参数方程在物理中很自然：不计空气阻力时，以初速度 $v_0$、仰角 $\\alpha$ 抛出的物体，运动轨迹可写成\n\n$$x=(v_0\\cos\\alpha)t,\\qquad y=(v_0\\sin\\alpha)t-\\frac12gt^2,$$\n\n其中 $t$ 是时间，$g$ 是重力加速度。消去 $t$ 得到抛物线。这里的参数 $t$ 有明确的时间意义，而 $y$ 关于 $x$ 的式子描述的是轨迹形状。\n\n## 极坐标：用距离与方向定位\n\n在平面上固定一个点 $O$ 叫极点，从 $O$ 引一条射线叫极轴。对任意点 $P$（非极点），用 $r=OP$ 表示它到极点的距离，用 $\\theta$ 表示从极轴逆时针转到 $OP$ 的角，称 $(r,\\theta)$ 为点 $P$ 的**极坐标**。这里取 $r\\ge0$；有的教材允许 $r$ 为负，本课不采用那种约定。\n\n极坐标与直角坐标（取极点为原点、极轴为 $x$ 轴正半轴）的关系是\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta,$$\n\n反过来\n\n$$r^2=x^2+y^2,\\qquad \\tan\\theta=\\frac yx\\quad(x\\ne0),$$\n\n其中 $\\theta$ 的象限要由 $(x,y)$ 的符号确定，不能只靠 $\\tan\\theta$ 的符号。因为角可以加 $2\\pi$ 的整数倍而终边不变，同一个点有无穷多组极坐标 $(r,\\theta+2\\pi k)$；极点 $r=0$ 对任意 $\\theta$ 都表示同一个点。\n\n例如极坐标 $\\left(2,\\frac\\pi3\\right)$ 对应 $x=2\\cos\\frac\\pi3=1$、$y=2\\sin\\frac\\pi3=\\sqrt3$，即直角坐标 $(1,\\sqrt3)$。把直角坐标 $(1,1)$ 化为极坐标：$r=\\sqrt{1+1}=\\sqrt2$，$\\theta=\\frac\\pi4$（或 $\\frac\\pi4+2\\pi k$）。\n\n一些曲线在极坐标下更简单：\n\n- $r=2$：到极点距离恒为 $2$ 的圆，圆心在极点、半径为 $2$；\n- $\\theta=\\frac\\pi3$：从极点出发、与极轴成 $60^\\circ$ 的射线（含端点）；\n- $r=1+\\cos\\theta$ 是心形线，$r=\\theta$（$\\theta\\ge0$）是阿基米德螺线；这些曲线用直角坐标写会复杂得多。\n\n极坐标适合描述具有旋转对称性的对象，如圆盘、螺线与行星轨道；以后学习复数与极坐标下的积分时，它会反复出现。\n\n## 例题\n\n**例 1** 利用和角公式求 $\\sin75^\\circ$。\n\n因为 $75^\\circ=45^\\circ+30^\\circ$，所以\n\n$$\\sin75^\\circ=\\sin45^\\circ\\cos30^\\circ+\\cos45^\\circ\\sin30^\\circ=\\frac{\\sqrt2}{2}\\cdot\\frac{\\sqrt3}{2}+\\frac{\\sqrt2}{2}\\cdot\\frac12=\\frac{\\sqrt6+\\sqrt2}{4}.$$\n\n检验：$\\sin75^\\circ\\approx0.966$，而 $\\frac{\\sqrt6+\\sqrt2}{4}\\approx\\frac{2.449+1.414}{4}\\approx0.966$，吻合。\n\n**例 2** 已知 $\\sin\\theta=\\frac35$，且 $\\theta$ 在第二象限，求 $\\cos\\theta$、$\\sin2\\theta$、$\\cos2\\theta$。\n\n由 $\\sin^2\\theta+\\cos^2\\theta=1$ 得 $\\cos^2\\theta=1-\\frac9{25}=\\frac{16}{25}$，所以 $\\cos\\theta=\\pm\\frac45$。$\\theta$ 在第二象限，余弦为负，取 $\\cos\\theta=-\\frac45$。于是\n\n$$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\frac35\\cdot\\left(-\\frac45\\right)=-\\frac{24}{25},$$\n\n$$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\frac{16}{25}-\\frac9{25}=\\frac7{25}.$$\n\n用另一种写法核对：$\\cos2\\theta=1-2\\sin^2\\theta=1-\\frac{18}{25}=\\frac7{25}$，一致。\n\n**例 3** 将参数方程 $x=2\\cos t$，$y=3\\sin t$ 化为直角坐标方程，并说明 $0\\le t\\le\\frac\\pi2$ 对应曲线的哪一部分。\n\n由 $\\cos t=\\frac x2$、$\\sin t=\\frac y3$，代入 $\\cos^2t+\\sin^2t=1$ 得 $\\frac{x^2}{4}+\\frac{y^2}{9}=1$，是长半轴 $3$、短半轴 $2$ 的椭圆。当 $t$ 从 $0$ 变到 $\\frac\\pi2$ 时，$x$ 从 $2$ 变到 $0$，$y$ 从 $0$ 变到 $3$，点从 $(2,0)$ 沿第一象限走到 $(0,3)$，因此对应椭圆在第一象限的那一段弧；若要让参数范围覆盖整个椭圆，可取 $0\\le t<2\\pi$。\n\n## 常见误区\n\n- **角度制与弧度制混用**：$s=r\\theta$、$\\sin(\\theta+2\\pi)$ 等公式都要求 $\\theta$ 为弧度；计算器也要调到对应模式。\n- **把 $\\sin(\\alpha+\\beta)$ 拆成 $\\sin\\alpha+\\sin\\beta$**：正确公式是 $\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$；取 $\\alpha=\\beta=30^\\circ$ 即可检验。\n- **把 $\\sin2\\theta$ 写成 $2\\sin\\theta$，或把 $\\cos2\\theta$ 写成 $\\cos^2\\theta+\\sin^2\\theta$**：后者恒等于 $1$，而 $\\cos2\\theta$ 一般不等于 $1$。\n- **忽略象限与定义域**：由 $\\sin^2\\theta+\\cos^2\\theta=1$ 求 $\\cos\\theta$ 时要按象限定符号；$\\tan\\theta$ 在 $\\cos\\theta=0$ 时无定义。\n- **极坐标与直角坐标公式用反**：是 $x=r\\cos\\theta$、$y=r\\sin\\theta$，不是 $x=r\\sin\\theta$、$y=r\\cos\\theta$。\n- **以为极坐标唯一**：$(r,\\theta)$ 与 $(r,\\theta+2\\pi k)$ 表示同一点；极点有无穷多组表示。由 $\\tan\\theta=\\frac yx$ 求角时必须结合象限。\n- **参数范围被忽略**：$x=\\cos t$，$y=\\sin t$ 在 $0\\le t\\le\\pi$ 上只是上半圆；消去参数后方程相同，但图形范围不同。\n- **化为直角坐标或除以 $r$ 时漏查极点**：$r=2\\cos\\theta$ 中，令 $r=0$ 得 $\\cos\\theta=0$，即 $\\theta=\\pm\\frac\\pi2$，所以极点 $(0,0)$ 本来就是圆上的点，不能漏掉。两边同乘 $r$ 得 $r^2=2r\\cos\\theta$ 时，也要注意 $r=0$ 是否真的满足原方程——乘 $r$ 可能额外引入极点，因此应把 $r=0$ 单独代回原方程检验。\n\n这一课补上了进入微积分前的最后几块拼图：弧度让三角函数与弧长、面积和导数自然衔接；恒等式让复杂的三角表达式可以化简；参数方程与极坐标则提供了描述曲线的不同视角。下一站的微积分，会把极限、函数与这些工具汇合在一起。",
      "checks": [
        {
          "type": "single",
          "question": "利用和角公式计算 $\\sin75^\\circ$，结果等于下列哪一项？",
          "options": [
            "$\\frac{\\sqrt6-\\sqrt2}{4}$",
            "$\\frac{\\sqrt6+\\sqrt2}{4}$",
            "$\\frac12$",
            "$\\frac{\\sqrt3}{2}$"
          ],
          "answer": 1,
          "explanation": "$75^\\circ=45^\\circ+30^\\circ$，由 $\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$ 得 $\\sin75^\\circ=\\frac{\\sqrt2}{2}\\cdot\\frac{\\sqrt3}{2}+\\frac{\\sqrt2}{2}\\cdot\\frac12=\\frac{\\sqrt6+\\sqrt2}{4}$。$\\frac{\\sqrt6-\\sqrt2}{4}$ 是 $\\sin15^\\circ$ 的值；$\\frac{\\sqrt3}{2}$ 是 $\\sin60^\\circ$。",
          "id": "precalculus-2--check-1"
        },
        {
          "type": "single",
          "question": "极坐标点 $\\left(2,\\frac\\pi3\\right)$ 对应的直角坐标是什么？",
          "options": [
            "$(1,\\sqrt3)$",
            "$(\\sqrt3,1)$",
            "$(1,1)$",
            "$(2,\\sqrt3)$"
          ],
          "answer": 0,
          "explanation": "由 $x=r\\cos\\theta$、$y=r\\sin\\theta$，得 $x=2\\cdot\\frac12=1$，$y=2\\cdot\\frac{\\sqrt3}{2}=\\sqrt3$，所以直角坐标为 $(1,\\sqrt3)$。若把 $\\sin$、$\\cos$ 用反，会误得 $(\\sqrt3,1)$。",
          "id": "precalculus-2--check-2"
        },
        {
          "type": "input",
          "question": "把参数方程 $x=2\\cos t$，$y=3\\sin t$ 化为直角坐标方程，输入形如 $x^2/4+y^2/9=1$ 的等式。",
          "accepted": [
            "x^2/4+y^2/9=1",
            "x^2/4 + y^2/9 = 1",
            "x²/4+y²/9=1",
            "x²/4 + y²/9 = 1",
            "9x^2+4y^2=36",
            "9x^2 + 4y^2 = 36",
            "9x²+4y²=36",
            "9x² + 4y² = 36"
          ],
          "placeholder": "输入直角坐标方程",
          "explanation": "由 $\\cos t=\\frac x2$、$\\sin t=\\frac y3$，代入 $\\cos^2t+\\sin^2t=1$ 得 $\\frac{x^2}{4}+\\frac{y^2}{9}=1$；两边乘 $36$ 即 $9x^2+4y^2=36$。它表示长半轴为 $3$、短半轴为 $2$ 的椭圆。",
          "id": "precalculus-2--check-3"
        },
        {
          "type": "multiple",
          "question": "关于三角恒等式与极坐标，以下哪些说法正确？",
          "options": [
            "$\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$",
            "$\\sin2\\theta=2\\sin\\theta$",
            "$\\cos(-\\theta)=\\cos\\theta$",
            "极坐标与直角坐标的转换关系是 $x=r\\cos\\theta$，$y=r\\sin\\theta$",
            "$\\cos2\\theta=\\cos^2\\theta+\\sin^2\\theta$"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "第一项是正弦和角公式；余弦是偶函数，所以 $\\cos(-\\theta)=\\cos\\theta$；极坐标转换关系为 $x=r\\cos\\theta$、$y=r\\sin\\theta$。$\\sin2\\theta=2\\sin\\theta\\cos\\theta$，不是 $2\\sin\\theta$，取 $\\theta=30^\\circ$ 即可验证；$\\cos^2\\theta+\\sin^2\\theta=1$，而 $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$，所以第二、第五项错误。",
          "id": "precalculus-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "已知 $\\cos\\theta=-\\frac45$，且 $\\theta$ 在第三象限。求 $\\sin\\theta$、$\\sin2\\theta$ 与 $\\cos2\\theta$。",
          "hint": "先用 $\\sin^2\\theta+\\cos^2\\theta=1$ 求 $\\sin\\theta$，第三象限正弦为负；再用二倍角公式。",
          "solution": "由 $\\sin^2\\theta=1-\\cos^2\\theta=1-\\frac{16}{25}=\\frac9{25}$，得 $\\sin\\theta=\\pm\\frac35$。$\\theta$ 在第三象限，正弦为负，所以 $\\sin\\theta=-\\frac35$。于是 $\\sin2\\theta=2\\sin\\theta\\cos\\theta=2\\cdot\\left(-\\frac35\\right)\\cdot\\left(-\\frac45\\right)=\\frac{24}{25}$；$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=\\frac{16}{25}-\\frac9{25}=\\frac7{25}$。用 $\\cos2\\theta=2\\cos^2\\theta-1=\\frac{32}{25}-1=\\frac7{25}$ 核对，一致。",
          "id": "precalculus-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "请证明下列三角恒等式：$\\sin(\\alpha+\\beta)\\sin(\\alpha-\\beta)=\\sin^2\\alpha-\\sin^2\\beta$。",
          "hint": "把两个括号分别用和角、差角公式展开，注意 $\\sin\\alpha\\cos\\beta$ 与 $\\cos\\alpha\\sin\\beta$ 的平方差，再用 $\\cos^2=1-\\sin^2$ 统一成正弦。",
          "solution": "由和角与差角公式，$\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$，$\\sin(\\alpha-\\beta)=\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta$。两式相乘，用平方差公式：左边 $=\\sin^2\\alpha\\cos^2\\beta-\\cos^2\\alpha\\sin^2\\beta$。把 $\\cos^2\\beta=1-\\sin^2\\beta$、$\\cos^2\\alpha=1-\\sin^2\\alpha$ 代入，得 $\\sin^2\\alpha(1-\\sin^2\\beta)-(1-\\sin^2\\alpha)\\sin^2\\beta=\\sin^2\\alpha-\\sin^2\\alpha\\sin^2\\beta-\\sin^2\\beta+\\sin^2\\alpha\\sin^2\\beta=\\sin^2\\alpha-\\sin^2\\beta$。恒等式成立。",
          "id": "precalculus-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "把极坐标方程 $r=2\\cos\\theta$ 化为直角坐标方程，指出它表示什么曲线（写出圆心与半径），并说明极点 $(0,0)$ 是否在曲线上。",
          "hint": "两边同乘 $r$，用 $r^2=x^2+y^2$ 与 $r\\cos\\theta=x$；再配方成圆的标准方程。注意检查 $r=0$ 的情形。",
          "solution": "两边同乘 $r$ 得 $r^2=2r\\cos\\theta$。由 $r^2=x^2+y^2$、$r\\cos\\theta=x$，化为 $x^2+y^2=2x$，配方得 $(x-1)^2+y^2=1$。这是圆心为 $(1,0)$、半径为 $1$ 的圆。极点 $(0,0)$ 满足 $0^2+0^2=2\\cdot 0$，在圆上；从极坐标看，$r=0$ 时原方程要求 $\\cos\\theta=0$，即 $\\theta=\\pm\\frac\\pi2$，因此乘 $r$ 没有把极点增补进来，也没有丢掉它。当 $\\theta$ 取遍 $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$（此时 $r\\ge0$）时，该方程恰好描出整个圆一次。",
          "id": "precalculus-2--exercise-3"
        }
      ],
      "takeaways": [
        "弧度用弧长与半径之比定义：$\\pi\\text{ rad}=180^\\circ$；弧长 $s=r\\theta$、扇形面积 $S=\\frac12r^2\\theta$ 中的 $\\theta$ 必须用弧度。",
        "平方关系 $\\sin^2\\theta+\\cos^2\\theta=1$、和差角公式与二倍角公式是化简与求值的基本工具。",
        "$\\sin(\\alpha+\\beta)\\ne\\sin\\alpha+\\sin\\beta$，$\\sin2\\theta\\ne2\\sin\\theta$，$\\cos2\\theta$ 有三种等价写法。",
        "参数方程用 $t$ 分别控制 $x$、$y$；消参可得直角坐标方程，但参数范围决定曲线的哪一部分以及被描几遍。",
        "极坐标 $(r,\\theta)$ 通过 $x=r\\cos\\theta$、$y=r\\sin\\theta$ 转换；极坐标不唯一，乘 $r$ 或开方后要检查是否丢解或增解。"
      ],
      "furtherReading": [
        {
          "title": "Trigonometry",
          "author": "I. M. Gelfand, Mark Saul",
          "note": "以单位圆为主线讲解弧度、三角恒等式与三角函数图像，适合配合本课理解公式背后的几何意义。"
        },
        {
          "title": "Precalculus: Mathematics for Calculus",
          "author": "James Stewart, Lothar Redlin, Saleem Watson",
          "note": "相关章节系统讲解弧度、三角恒等式、参数方程与极坐标，并配有大量图像与练习题。"
        },
        {
          "title": "The Calculus Lifesaver",
          "author": "Adrian Banner",
          "note": "以直观方式复习三角与参数曲线并衔接到微积分，适合作为下一阶段学习前的过渡读物。"
        }
      ]
    },
    {
      "id": "calculus1-1",
      "courseId": "single-variable-calculus",
      "order": 1,
      "title": "极限、连续与导数",
      "summary": "从平均速度出发，用极限精确描述“越来越接近”，建立连续与导数的定义，并会用定义和基本极限求简单函数的导数、判断分段函数的可导性。",
      "estimatedMinutes": 55,
      "objectives": [
        "解释极限只依赖点附近的趋势，并区分极限存在、函数值与连续三个概念。",
        "用因式分解、有理化与夹逼定理计算基本极限，包括 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$。",
        "用导数定义计算 $x^2$、$\\frac{1}{x}$、$\\sqrt{x}$、$\\sin x$ 等函数的导数。",
        "用左右导数判断分段函数的可导性，并说明可导与连续的关系。"
      ],
      "content": "## 从平均速度到瞬时速度\n\n一辆车沿直线行驶，位置（单位：米）随时间 $t$（单位：秒）变化：$s(t)=t^2$。它在 $t=2$ 秒时的瞬时速度是多少？\n\n“瞬时”意味着时间间隔为零，可是当 $\\Delta t=0$ 时，$\\Delta s/\\Delta t$ 变成 $0/0$，无法直接计算。退一步，先算区间 $[2,2+h]$ 上的平均速度：\n\n$$\n\\frac{s(2+h)-s(2)}{h}=\\frac{(2+h)^2-4}{h}=\\frac{4h+h^2}{h}=4+h\\qquad(h\\neq 0).\n$$\n\n只要 $h\\neq 0$，就可以约去 $h$。当 $h$ 越来越接近 $0$ 时，平均速度 $4+h$ 越来越接近 $4$。于是我们很自然地把瞬时速度定义为 $4$。这里完成了微积分最核心的一步：**用一族可以计算的近似值，去定义一个无法直接计算的精确值**。把“越来越接近”说精确，就是极限。\n\n## 极限：把“越来越接近”说清楚\n\n设函数 $f$ 在 $a$ 的某个去心邻域内有定义（即 $a$ 附近处处有定义，但 $a$ 本身可以没有定义）。如果当 $x$ 从两侧无限接近 $a$（但始终 $x\\neq a$）时，$f(x)$ 的值可以任意接近常数 $L$，就称 $f$ 在 $a$ 处的极限为 $L$，记作\n\n$$\n\\lim_{x\\to a}f(x)=L.\n$$\n\n这里有两个要点。第一，极限只关心 $x$ **接近** $a$ 时的趋势，与 $f(a)$ 是否存在、等于多少无关。第二，“任意接近”意味着可以比任何给定的误差界更接近，而不是“等于”或“差不多”。\n\n如果只让 $x$ 从大于 $a$ 的一侧接近，得到右极限 $\\lim_{x\\to a^+}f(x)$；从左接近则得到左极限。极限存在当且仅当左右极限都存在且相等。这一条对分段函数尤其重要。\n\n极限满足四则运算律：若 $\\lim f=L$、$\\lim g=M$，则和、差、积的极限分别是 $L\\pm M$、$LM$；当 $M\\neq 0$ 时，商的极限是 $L/M$。因此多项式与在分母非零处的有理函数，可以直接代入求极限。对更复杂的情形，常用三个工具：\n\n1. **因式分解或有理化**，约去趋于零的公因子；\n2. **夹逼定理（squeeze theorem）**：若在 $a$ 附近有 $g(x)\\le f(x)\\le h(x)$，且 $g,h$ 在 $a$ 处极限都是 $L$，则 $f$ 的极限也是 $L$；\n3. **重要三角极限**：当 $x$ 以弧度为单位时，\n   $$\n   \\lim_{x\\to 0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to 0}\\frac{1-\\cos x}{x}=0.\n   $$\n\n以第一个为例，对 $0<x<\\pi/2$，比较三角形与扇形的面积可得 $\\sin x<x<\\tan x$，同除以 $\\sin x$ 并取倒数，得到 $\\cos x<\\frac{\\sin x}{x}<1$；当 $x\\to0^+$ 时两端都趋于 $1$，由夹逼定理即得。左边的情形由偶函数对称性得到。注意这个极限的数值恰好为 $1$，正是弧度制的功劳。\n\n## 连续与介值定理\n\n若 $\\lim_{x\\to a}f(x)=f(a)$，就称 $f$ 在 $a$ 处连续。这个等式把两件事绑在一起：极限存在，而且函数值恰好落在极限上。函数在 $a$ 处不连续，常见的情形有：可去间断点（极限存在，但 $f(a)$ 无定义，或 $f(a)$ 不等于极限）、跳跃间断点（左右极限都存在但不等）、无穷间断点（至少一侧极限为 $\\pm\\infty$）、振荡间断点（如 $f(x)=\\sin(1/x)$ 在 $0$ 处）。直观上，连续意味着图像在该点“一笔画得过去”，没有洞、没有断口、没有竖直的渐近线。\n\n在闭区间端点处，连续与可导按单侧极限（单侧连续、单侧导数）理解；本课如无特别说明，讨论的是内点。例如 $\\sqrt x$ 在 $0$ 处右连续，其右差商趋于 $+\\infty$，所以它在 $0$ 处不可导。\n\n在闭区间 $[a,b]$ 上连续的函数有**介值定理**：对介于 $f(a)$ 与 $f(b)$ 之间的任意值 $y$，存在 $c\\in[a,b]$ 使 $f(c)=y$。特别地，若 $f(a)$ 与 $f(b)$ 异号，则 $f$ 在 $(a,b)$ 内至少有一个零点。例如 $f(x)=x^3+x-1$ 在 $[0,1]$ 上连续，$f(0)=-1<0$，$f(1)=1>0$，所以方程 $x^3+x-1=0$ 在 $(0,1)$ 内至少有一个根。不断取中点、保留变号的那一半，就能把根逼近到任意精度，这就是二分法。\n\n## 导数：瞬时变化率的定义\n\n回到开头的例子。函数 $f$ 在 $x_0$ 处的**导数**定义为差商的极限：\n\n$$\nf'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}{h},\n$$\n\n若这个极限存在，就称 $f$ 在 $x_0$ 处可导。差商 $\\frac{f(x_0+h)-f(x_0)}{h}$ 是连接点 $(x_0,f(x_0))$ 与 $(x_0+h,f(x_0+h))$ 的割线斜率，即区间上的平均变化率；当 $h\\to0$ 时割线绕点 $(x_0,f(x_0))$ 转动，逼近切线，因此 $f'(x_0)$ 就是切线斜率，也是瞬时变化率。$x_0$ 处可导，等价于左右差商的极限都存在且相等；$f'(x)$ 也可记作 $\\frac{dy}{dx}$。\n\n可导必连续。理由是\n\n$$\nf(x)-f(x_0)=\\frac{f(x)-f(x_0)}{x-x_0}\\cdot(x-x_0),\n$$\n\n当 $x\\to x_0$ 时，右边第一项趋于 $f'(x_0)$，第二项趋于 $0$，所以 $f(x)\\to f(x_0)$。反之不成立：$f(x)=|x|$ 在 $0$ 处连续，但 $x>0$ 时差商为 $1$、$x<0$ 时为 $-1$，左右导数不等，故不可导，图像在原点出现“尖角”。$f(x)=\\sqrt{x}$ 在 $0$ 处连续，但差商为 $1/(\\sqrt{x+h}+\\sqrt{x})$，当 $x=0$、$h\\to0^+$ 时趋于 $+\\infty$，图像在该处有竖直切线，同样不可导。\n\n用定义可以直接算出一批基本导数：\n\n| 函数 | 导数 | 条件 |\n| --- | --- | --- |\n| $x^n$ | $nx^{n-1}$ | $n$ 为正整数，$x\\in\\mathbb{R}$ |\n| $\\frac{1}{x}$ | $-\\frac{1}{x^2}$ | $x\\neq0$ |\n| $\\sqrt{x}$ | $\\frac{1}{2\\sqrt{x}}$ | $x>0$ |\n| $\\sin x$ | $\\cos x$ | $x\\in\\mathbb{R}$ |\n| $\\cos x$ | $-\\sin x$ | $x\\in\\mathbb{R}$ |\n| $e^x$ | $e^x$ | $x\\in\\mathbb{R}$ |\n| $\\ln x$ | $\\frac{1}{x}$ | $x>0$ |\n\n例如对 $f(x)=x^2$，差商为 $\\frac{(x+h)^2-x^2}{h}=2x+h$，令 $h\\to0$ 得 $f'(x)=2x$。对 $f(x)=\\frac1x$，差商为 $\\frac{1/(x+h)-1/x}{h}=-\\frac{1}{x(x+h)}$，令 $h\\to0$ 得 $-\\frac{1}{x^2}$。对 $\\sin x$，差商是 $\\sin x\\cdot\\frac{\\cos h-1}{h}+\\cos x\\cdot\\frac{\\sin h}{h}$，利用上面两个三角极限，结果正是 $\\cos x$。这些推导说明：导数不是一套神秘的规则，而是极限定义的直接产物；下一课的任务是把它们组织成高效的计算法则。\n\n## 例题：两种处理 $0/0$ 的思路\n\n**例 1** 求 $\\lim_{x\\to0}\\frac{\\sqrt{1+x}-1}{x}$。\n\n直接代入得到 $0/0$，说明分子分母在 $x=0$ 处同时为零。这里的障碍来自根号，因此把分子有理化：分子分母同乘 $\\sqrt{1+x}+1$，分子变成 $(1+x)-1=x$。于是当 $x\\neq0$ 时，\n\n$$\n\\frac{\\sqrt{1+x}-1}{x}=\\frac{1}{\\sqrt{1+x}+1}\\longrightarrow\\frac{1}{2}.\n$$\n\n注意最后一步才能代入 $x=0$，因为新表达式在 $x=0$ 处有意义。\n\n**例 2** 设\n\n$$\nf(x)=\\begin{cases}x^2,&x\\le 1,\\\\ ax+b,&x>1.\\end{cases}\n$$\n\n要使 $f$ 在 $x=1$ 处可导，$a,b$ 应满足什么条件？\n\n可导必须先连续。左极限与左函数值都是 $1$，右极限是 $a+b$，所以 $a+b=1$。再算左右导数：左侧差商 $\\frac{x^2-1}{x-1}=x+1\\to2$；右侧差商 $\\frac{ax+b-1}{x-1}$，代入 $b=1-a$ 得 $\\frac{a(x-1)}{x-1}=a$。可导要求两侧相等，故 $a=2$，进而 $b=-1$。此时 $f(x)=2x-1$（$x>1$），它在 $x=1$ 处与左侧的抛物线不仅相接而且相切，视觉上是一条光滑连接的曲线。\n\n顺便指出一个更微妙的现象：$f(x)=x^2\\sin(1/x)$（$x\\neq0$）、$f(0)=0$ 在 $0$ 处连续且可导，且 $f'(0)=0$，但 $x\\neq0$ 时 $f'(x)=2x\\sin(1/x)-\\cos(1/x)$，当 $x\\to0$ 时剧烈振荡、没有极限。可见**导数存在并不保证导函数连续**，这是后续分析课要处理的精细问题。\n\n## 常见误区\n\n- 把 $\\lim_{x\\to a}f(x)$ 与 $f(a)$ 混为一谈。极限可以存在而 $f(a)$ 无定义；即使有定义，也可以不等于极限。\n- 把 $0/0$ 当成 $0$。$0/0$ 是“未定式”，它只是告诉我们分子分母趋于零，答案可能不存在，也可能是任何数，必须具体分析。\n- 约分时忘记前提。$\\frac{h}{h}=1$ 只在 $h\\neq0$ 时成立；正因为极限只考察 $x\\neq a$，这种约分才合法。\n- 误以为“连续就可导”。$|x|$ 与 $\\sqrt{x}$ 在原点都是反例；还要检查分段点处的左右导数。\n- 在 $\\frac{\\sin x}{x}$ 中混用角度制。公式 $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$ 只在弧度制下成立。\n- 把“极限为 $+\\infty$”理解为极限存在。$+\\infty$ 不是实数，这种情形只是描述无界增长，严格来说极限不存在。\n\n下一课把导数定义发展成系统的求导法则，并用它解决隐函数、相关变化率和线性近似问题。",
      "checks": [
        {
          "type": "single",
          "question": "关于 $\\lim_{x\\to2}f(x)$ 与 $f(2)$ 的关系，下列说法正确的是哪一项？",
          "options": [
            "极限存在则 $f(2)$ 必存在，且两者相等",
            "极限只关心 $x$ 接近 $2$ 时的趋势，$f(2)$ 可以无定义，也可以不等于极限",
            "$f(2)$ 有定义时，极限必等于 $f(2)$",
            "极限存在当且仅当 $f$ 在 $x=2$ 处连续"
          ],
          "answer": 1,
          "explanation": "极限定义中要求 $x\\neq2$，因此与 $f(2)$ 无关。例如 $f(x)=\\frac{x^2-4}{x-2}$ 在 $x=2$ 处无定义，但极限为 $4$。极限存在且等于 $f(2)$ 才是连续，所以其余选项把极限与连续性混为一谈。",
          "id": "calculus1-1--check-1"
        },
        {
          "type": "single",
          "question": "计算极限 $\\lim_{h\\to0}\\frac{(2+h)^3-8}{h}$ 的值。",
          "options": [
            "$0$",
            "$8$",
            "$12$",
            "$16$"
          ],
          "answer": 2,
          "explanation": "这个极限是 $f(x)=x^3$ 在 $x=2$ 处的差商极限，即 $f'(2)=3\\cdot2^2=12$。也可以展开：$(2+h)^3-8=12h+6h^2+h^3$，除以 $h$ 后为 $12+6h+h^2$，令 $h\\to0$ 得 $12$。",
          "id": "calculus1-1--check-2"
        },
        {
          "type": "input",
          "question": "计算 $\\lim_{x\\to0}\\frac{\\sqrt{4+x}-2}{x}$，输入结果（可写分数或小数）。",
          "accepted": [
            "1/4",
            "0.25",
            "四分之一"
          ],
          "placeholder": "输入答案，例如 1/4",
          "explanation": "分子有理化：分子分母同乘 $\\sqrt{4+x}+2$，分子变为 $(4+x)-4=x$，于是原式为 $\\frac{1}{\\sqrt{4+x}+2}$，令 $x\\to0$ 得 $\\frac{1}{2+2}=\\frac14$。",
          "id": "calculus1-1--check-3"
        },
        {
          "type": "multiple",
          "question": "以下哪些说法正确？",
          "options": [
            "若 $f$ 在 $x_0$ 处可导，则 $f$ 在 $x_0$ 处连续",
            "若 $f$ 在 $x_0$ 处连续，则 $f$ 在 $x_0$ 处必可导",
            "$f(x)=|x|$ 在 $x=0$ 处连续但不可导",
            "$f(x)=x^3$ 在 $x=0$ 处可导，且 $f'(0)=0$"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "可导必连续，因为 $f(x)-f(x_0)=\\frac{f(x)-f(x_0)}{x-x_0}(x-x_0)\\to f'(x_0)\\cdot0=0$，故 A 正确。连续未必可导，B 错：$|x|$ 在 $0$ 处左右导数分别为 $-1$ 与 $1$，C 正确。$x^3$ 在 $0$ 处差商为 $h^2\\to0$，故 D 正确。",
          "id": "calculus1-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用导数定义求 $f(x)=\\sqrt{x}$ 在 $x=4$ 处的导数 $f'(4)$，并说明它的几何意义。",
          "hint": "写出差商，用分子有理化把 $\\sqrt{4+h}-2$ 变成好处理的形式，再令 $h\\to0$。",
          "solution": "按定义，$f'(4)=\\lim_{h\\to0}\\frac{\\sqrt{4+h}-\\sqrt4}{h}$。分子分母同乘 $\\sqrt{4+h}+2$，分子为 $(4+h)-4=h$，所以当 $h\\neq0$ 时差商等于 $\\frac{1}{\\sqrt{4+h}+2}$。令 $h\\to0$，得 $f'(4)=\\frac{1}{4}$。几何上，它是曲线 $y=\\sqrt{x}$ 在点 $(4,2)$ 处切线的斜率，即切线为 $y-2=\\frac14(x-4)$。",
          "id": "calculus1-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $f(x)=x^2\\sin\\frac1x$（$x\\neq0$），且 $f(0)=0$。判断 $f$ 在 $x=0$ 处是否连续、是否可导；再说明 $f'$ 在 $x=0$ 处是否连续。",
          "hint": "连续性用 $|\\sin(1/x)|\\le1$ 夹逼；可导性直接写 $x=0$ 处的差商；$x\\neq0$ 时用乘积与链式法则求 $f'$，再观察 $x\\to0$ 时 $\\cos(1/x)$ 的行为。",
          "solution": "连续性：$|f(x)-f(0)|=|x^2\\sin(1/x)|\\le x^2\\to0$，所以 $f(x)\\to0=f(0)$，$f$ 在 $0$ 处连续。可导性：$f$ 在 $0$ 处的差商为 $\\frac{(0+h)^2\\sin(1/h)-0}{h}=h\\sin(1/h)$，其绝对值不超过 $|h|$，故极限为 $0$，即 $f'(0)=0$。对 $x\\neq0$，求导得 $f'(x)=2x\\sin(1/x)-\\cos(1/x)$。当 $x\\to0$ 时第一项趋于 $0$，第二项在 $-1$ 与 $1$ 之间振荡、没有极限，所以 $f'(x)$ 不趋于 $f'(0)=0$，导函数在 $0$ 处不连续。这说明可导并不保证导函数连续。",
          "id": "calculus1-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明：若 $f$ 在 $x_0$ 处可导，则 $f$ 在 $x_0$ 处连续。再给出一个连续但不可导的例子，并解释它为什么躲过了这个结论。",
          "hint": "把 $f(x)-f(x_0)$ 写成差商与 $(x-x_0)$ 的乘积，再用极限的乘积法则；注意 $x\\to x_0$ 时 $x-x_0\\to0$。",
          "solution": "由导数定义，$\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}=f'(x_0)$，且 $\\lim_{x\\to x_0}(x-x_0)=0$。由极限的乘积法则，$\\lim_{x\\to x_0}(f(x)-f(x_0))=\\lim_{x\\to x_0}\\left[\\frac{f(x)-f(x_0)}{x-x_0}\\cdot(x-x_0)\\right]=f'(x_0)\\cdot0=0$，所以 $\\lim_{x\\to x_0}f(x)=f(x_0)$，即 $f$ 在 $x_0$ 处连续。反例：$f(x)=|x|$ 在 $0$ 处连续但不可导，因为左右差商分别为 $-1$ 和 $1$，导数定义中的双侧极限不存在。这个例子并不违反结论：结论只从可导推出连续，并未断言连续可以推出可导。",
          "id": "calculus1-1--exercise-3"
        }
      ],
      "takeaways": [
        "极限描述点附近的变化趋势，与函数在该点是否有定义无关。",
        "连续要求极限存在并等于函数值；可导要求差商极限存在，可导必连续而连续未必可导。",
        "导数是瞬时变化率，几何上是切线斜率，所有求导法则都可以从差商极限推出。",
        "处理 $0/0$ 型极限时先因式分解或有理化；约分的前提是变量不等于该点。",
        "分段点处的可导性必须分别检查左右导数，判断连续性则要检查左右极限与函数值。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "从极限的严格定义讲起的经典微积分教材。初读时可先看极限与导数部分，熟悉计算后再回头体会定义的精确性。"
        },
        {
          "title": "The Calculus Lifesaver: All the Tools You Need to Excel at Calculus",
          "author": "Adrian Banner",
          "note": "面向自学者的英文入门书，语气亲切，极限和导数的例题丰富，适合配合本讲义补足计算练习。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "广泛使用的大学微积分教材，图形直觉与标准习题充足，相关章节可用来系统操练极限与导数的计算。"
        }
      ]
    },
    {
      "id": "calculus1-2",
      "courseId": "single-variable-calculus",
      "order": 2,
      "title": "求导法则与变化率",
      "summary": "推导并熟练运用和差、乘积、商与链式法则，学会隐函数求导、相关变化率和线性近似，把导数用到具体的瞬时变化率问题上。",
      "estimatedMinutes": 55,
      "objectives": [
        "正确使用乘积、商与链式法则计算复合函数的导数，并说明各法则的适用条件。",
        "通过隐函数求导求曲线切线的斜率与切线方程。",
        "建立变量间的关系式，解决梯子、气球等相关变化率问题。",
        "用线性近似估计函数值，并解释近似误差为何随远离切点而增大。"
      ],
      "content": "## 为什么需要求导法则\n\n上一课我们用定义算出了 $x^2$、$1/x$、$\\sin x$ 等几个导数。但如果每次遇到 $y=(x^2+1)^{10}$ 或 $y=\\frac{\\ln x}{x}$ 都从头写差商、求极限，既不现实也容易出错。求导法则的作用，是把“变化率如何组合”这件事一次性地解决，此后只需辨认函数的结构。\n\n复合函数尤其能说明问题：$x^2+1$ 之所以被先算出来，是因为它是“先平方再加一”，然后外面再套一个十次方。变化不是直接发生的，而是**一层一层传递**的。链式法则正是对这种传递的定量描述。\n\n## 和、积、商与高阶导数\n\n对可导函数 $u,v$ 及常数 $c$，有\n\n$$\n(cu)'=cu',\\qquad (u\\pm v)'=u'\\pm v',\n$$\n$$\n(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\quad(v\\neq0).\n$$\n\n乘积法则可以从几何上看清。把 $u,v$ 看作矩形的两边，当 $x$ 增加 $h$ 时，面积 $uv$ 的增量为\n\n$$\n\\Delta(u v)=u\\,\\Delta v+v\\,\\Delta u+\\Delta u\\,\\Delta v.\n$$\n\n其中 $\\Delta u\\Delta v$ 是“小矩形的角”，与 $h$ 相比是二阶小量，除以 $h$ 后趋于 $0$。前两项在除以 $h$ 并令 $h\\to0$ 后分别给出 $uv'$ 与 $u'v$。所以乘积法则并不神秘，它就是“一边变、另一边不变”两种效应的叠加；而把 $u$ 换成常数 $c$（$c'=0$）就退化为 $(cv)'=cv'$。\n\n商法则可由乘积法则与链式法则推出，也可以从 $\\frac{u}{v}\\cdot v=u$ 出发：两边求导得 $\\left(\\frac uv\\right)'v+\\frac uv v'=u'$，解出即得。要特别小心分子中的次序：是 $u'v-uv'$，不是 $uv'-u'v$。\n\n对导数再求导，得到二阶导数 $f''(x)$，依此类推。若 $s(t)$ 是位置，则 $s'(t)$ 是速度、$s''(t)$ 是加速度，这给出了高阶导数的物理含义。例如\n\n$$\n(x^2e^x)'=2xe^x+x^2e^x=xe^x(x+2).\n$$\n\n这里 $u=x^2$、$v=e^x$，两项分别对应“$x^2$ 变了”与“$e^x$ 变了”。\n\n## 链式法则：变化如何传递\n\n设 $g$ 在 $x$ 处可导、$f$ 在 $g(x)$ 处可导，记 $y=f(u)$、$u=g(x)$，则复合函数 $y=f(g(x))$ 的导数为\n\n$$\n\\frac{dy}{dx}=f'(g(x))\\,g'(x).\n$$\n\n用莱布尼茨记号写成 $\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$，看起来像分数约分，这正是它好记的原因；但严格地说，链式法则的证明要用到可导性与局部线性化，并不是“约掉 $du$”。直观上，如果 $u$ 关于 $x$ 的变化率是 $g'(x)$，而 $y$ 关于 $u$ 的变化率是 $f'(u)$，那么 $y$ 关于 $x$ 的变化率就是把两个倍率乘起来。齿轮传动也是同一道理：大齿轮转一圈、小齿轮转三圈，则输出转速是输入的三倍。\n\n操作口诀是“由外向内，逐层求导，再相乘”：\n\n$$\n\\big((x^2+1)^{10}\\big)'=10(x^2+1)^9\\cdot 2x=20x(x^2+1)^9,\n$$\n$$\n(\\sin(x^2))'=\\cos(x^2)\\cdot 2x,\\qquad (e^{3x})'=3e^{3x},\\qquad (\\ln(x^2+1))'=\\frac{2x}{x^2+1}.\n$$\n\n如果一层套一层，就连续使用，例如\n$$\n\\big(\\sin(e^{x^2})\\big)'=\\cos(e^{x^2})\\cdot e^{x^2}\\cdot2x.\n$$\n常见的错误是只对最外层求导而漏掉内层，例如把 $\\sin(x^2)$ 的导数写成 $\\cos(x^2)$。检查的办法是问自己：当 $x$ 变化时，内层 $x^2$ 也在变，它的变化率乘进去了吗？\n\n由链式法则还可以得到一批常用公式，例如对 $a>0,a\\neq1$，\n$$\n(a^x)'=a^x\\ln a,\\qquad (\\log_a x)'=\\frac{1}{x\\ln a},\n$$\n以及 $(\\tan x)'=\\sec^2x$（把 $\\tan x=\\frac{\\sin x}{\\cos x}$ 用商法则）。这些公式不必逐条死记，但应当能手推，并熟记 $\\sin,\\cos,e^x,\\ln x$ 四条主线。\n\n## 隐函数求导\n\n有些曲线不是以 $y=f(x)$ 的形式给出，而是以方程 $F(x,y)=0$ 给出，例如圆 $x^2+y^2=25$。在点 $(3,4)$ 附近，圆的上半部分确实可以看作 $y=\\sqrt{25-x^2}$，但把这个式子写出来再求导很麻烦。隐函数求导的做法是：**把 $y$ 看作 $x$ 的函数，方程两边同时对 $x$ 求导，再解出 $y'$**。\n\n对 $x^2+y^2=25$ 两边求导，注意 $y^2$ 是复合函数，得到\n\n$$\n2x+2y\\,y'=0\\quad\\Longrightarrow\\quad y'=-\\frac{x}{y}\\qquad(y\\neq0).\n$$\n\n在 $(3,4)$ 处，斜率为 $-\\frac34$，切线是 $y-4=-\\frac34(x-3)$，即 $3x+4y=25$。结果是合理的：圆的切线垂直于半径，半径斜率为 $\\frac43$，切线斜率正是其负倒数。注意在点 $(\\pm5,0)$ 处 $y=0$，$y'$ 的公式失效，因为那里切线竖直，不是函数图像的通常切点。\n\n更一般地，若 $F$ 在点 $(x_0,y_0)$ 附近连续可微（即 $F_x,F_y$ 存在且连续）、$F(x_0,y_0)=0$ 且 $F_y(x_0,y_0)\\neq0$，则在 $x_0$ 附近可解出 $y=y(x)$，且 $y'=-\\frac{F_x}{F_y}$（完整证明见多元微积分）。例如对 $F=x^2+y^2-25$，$F_x=2x$、$F_y=2y$ 在 $y\\ne0$ 处连续，于是 $y'=-\\frac{x}{y}$，与上面一致。\n\n**例** 求曲线 $x^3+y^3=6xy$ 在点 $(3,3)$ 处的切线方程。\n\n先确认 $(3,3)$ 在曲线上：$27+27=54=6\\cdot3\\cdot3$。两边对 $x$ 求导：\n\n$$\n3x^2+3y^2y'=6y+6xy'.\n$$\n\n这里右边要用乘积法则，因为 $xy$ 中 $y$ 也随 $x$ 变化。把含 $y'$ 的项移到一边：\n\n$$\ny'(3y^2-6x)=6y-3x^2.\n$$\n\n代入 $x=y=3$：左边系数为 $27-18=9$，右边为 $18-27=-9$，所以 $y'=-1$。切线为 $y-3=-(x-3)$，即 $x+y=6$。注意：应当先解出 $y'$ 的一般表达式，再代入点的坐标；若先把 $(3,3)$ 代入方程，会得到恒等式而丢失 $y'$ 的信息。\n\n## 相关变化率\n\n如果两个量 $x$ 与 $y$ 由某个方程联系，而它们都随时间 $t$ 变化，那么对联系方程关于 $t$ 求导，就得到变化率之间的关系。这类问题的标准步骤是：画图或明确变量含义，写出关系式，对 $t$ 求导，最后代入该时刻的瞬时值。\n\n**例** 一架长 $5$ 米的梯子斜靠竖直墙面，下端以 $1$ 米/秒的速率沿地面远离墙。当梯子下端距墙 $3$ 米时，上端沿墙下滑的速率是多少？\n\n设下端距墙 $x$ 米、上端高度 $y$ 米，则 $x^2+y^2=25$。对 $t$ 求导：\n\n$$\n2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0\\quad\\Longrightarrow\\quad \\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}.\n$$\n\n当 $x=3$ 时，$y=\\sqrt{25-9}=4$，又 $\\frac{dx}{dt}=1$，所以 $\\frac{dy}{dt}=-\\frac34$ 米/秒。负号表示高度在减小，下滑速率为 $\\frac34$ 米/秒。若下端距墙 $4$ 米，则 $y=3$，得 $\\frac{dy}{dt}=-\\frac43$ 米/秒，上端反而滑得更快。这符合直觉：梯子越“平”，落地前越快。一个常见错误是先代入 $x=3,y=4$ 再求导，那样 $x,y$ 被当作常数，导数全为零，问题就消失了。瞬时值只能在求导之后代入。\n\n**例** 气球充气，半径以 $2$ 厘米/秒的速率增大。半径达到 $5$ 厘米时体积的增长率为多少？\n\n体积 $V=\\frac43\\pi r^3$，所以\n\n$$\n\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}=4\\pi\\cdot25\\cdot2=200\\pi.\n$$\n\n即体积增长率为 $200\\pi$ 立方厘米每秒。这里 $r$ 是随时间变化的量，不能把 $r=5$ 先代进去再求导。\n\n## 线性近似与微分\n\n导数只描述了函数在一点附近的**线性主部**。当 $h$ 很小时，割线几乎与切线重合，于是\n\n$$\nf(x_0+h)\\approx f(x_0)+f'(x_0)h.\n$$\n\n写成微分形式就是 $dy=f'(x)\\,dx$。这不只是记号游戏：它告诉我们，在局部范围内，函数的增量近似等于导数乘以自变量的增量，误差是比 $h$ 更高阶的小量。\n\n**例** 估计 $\\sqrt{4.1}$。取 $f(x)=\\sqrt x$、$x_0=4$、$h=0.1$，则 $f(4)=2$、$f'(4)=\\frac14$，所以\n\n$$\n\\sqrt{4.1}\\approx 2+\\frac14\\cdot0.1=2.025.\n$$\n\n实际值约为 $2.0248457$，误差约 $1.5\\times10^{-4}$。这个近似之所以好用，是因为 $h=0.1$ 相对 $x_0=4$ 很小。类似地，$(1.02)^{10}\\approx1+10\\cdot0.02=1.2$。但若用 $x=4$ 处的切线近似去估计 $\\sqrt{400.1}$，同样的线性近似就会错得离谱；线性近似永远是局部的，离切点越远，弯曲造成的误差越大。后面的中值定理会把误差定量地写出来。\n\n在莱布尼茨记号下，链式法则写作 $\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}$，关联变化率时常写成 $2x\\,dx+2y\\,dy=0$，这种“微分形式”在物理和工程中非常方便，也直接启示了多元微积分中的全微分。\n\n## 常见误区\n\n- 把乘积法则写成 $(uv)'=u'v'$，或把商法则的分子写成 $uv'-u'v$。可以用 $u=x$、$v=x$ 检验：$(x^2)'=2x$，而 $u'v'=1$，显然不对。\n- 链式法则只求外层，忘记乘内层导数；三层复合时只乘了一层。\n- 隐函数求导时把 $y$ 当常数，或对 $xy$、$y^2$ 漏用乘积法则与链式法则。记住：$y$ 是 $x$ 的函数，$(y^2)'=2yy'$，$(xy)'=y+xy'$。\n- 相关变化率中先把瞬时值代入再求导，或忽略“增大/减小”对应的正负号。\n- 把线性近似当作全局等式。$f(x)\\approx f(x_0)+f'(x_0)(x-x_0)$ 只在 $x_0$ 附近准确，误差的大小取决于函数的弯曲程度与距离。\n- 记住 $y'$ 是 $y$ 对 $x$ 的导数，而相关变化率中的 $\\frac{dy}{dt}$ 是对时间 $t$ 的导数，两者不要混用。\n\n下一课我们不再满足于“会求导”，而是用导数反过来研究函数本身：哪里上升、哪里下降、哪里取极值，以及如何在约束下求最优。",
      "checks": [
        {
          "type": "single",
          "question": "关于求导法则，下列说法正确的是哪一项？",
          "options": [
            "乘积的导数等于导数的乘积：$(uv)'=u'v'$",
            "$(\\sin(x^2))'=\\cos(x^2)$",
            "链式法则：$\\frac{d}{dx}f(g(x))=f'(g(x))g'(x)$",
            "由 $x^2+y^2=25$ 两边对 $x$ 求导得 $2x+2y=0$"
          ],
          "answer": 2,
          "explanation": "乘积法则是 $(uv)'=u'v+uv'$，A 错；$\\sin(x^2)$ 是复合函数，还要乘内层导数 $2x$，B 错；C 是链式法则的正确表述；对 $x^2+y^2=25$ 求导时 $y^2$ 是复合函数，应得 $2x+2yy'=0$，D 漏了 $y'$。",
          "id": "calculus1-2--check-1"
        },
        {
          "type": "single",
          "question": "求导 $\\frac{d}{dx}(x^2e^x)$，结果应为哪一项？",
          "options": [
            "$2xe^x$",
            "$x^2e^x$",
            "$xe^x(x+2)$",
            "$2xe^x+x^2$"
          ],
          "answer": 2,
          "explanation": "由乘积法则，$(x^2e^x)'=(x^2)'e^x+x^2(e^x)'=2xe^x+x^2e^x=xe^x(x+2)$。选项 A 漏了 $x^2$ 乘 $e^x$ 的那一项，B 只保留了第二项，D 把 $e^x$ 的导数写错成了 $1$。",
          "id": "calculus1-2--check-2"
        },
        {
          "type": "input",
          "question": "曲线 $x^2+y^2=25$ 在点 $(3,4)$ 处的切线斜率 $\\frac{dy}{dx}$ 是多少？输入数值。",
          "accepted": [
            "-3/4",
            "-0.75",
            "−3/4",
            "−0.75",
            "负四分之三"
          ],
          "placeholder": "输入斜率，例如 -3/4",
          "explanation": "两边对 $x$ 求导得 $2x+2yy'=0$，所以 $y'=-\\frac{x}{y}$。代入 $x=3,y=4$ 得 $y'=-\\frac34$。几何上它等于半径斜率的负倒数：半径斜率为 $\\frac43$，切线与之垂直。",
          "id": "calculus1-2--check-3"
        },
        {
          "type": "input",
          "question": "用线性近似估计 $\\sqrt{4.1}$（取 $x_0=4$），输入你的近似值。",
          "accepted": [
            "2.025",
            "81/40",
            "2.0250"
          ],
          "placeholder": "输入近似值",
          "explanation": "取 $f(x)=\\sqrt{x}$，$f(4)=2$，$f'(4)=\\frac{1}{2\\sqrt4}=\\frac14$。于是 $\\sqrt{4.1}\\approx f(4)+f'(4)\\cdot0.1=2+0.025=2.025$。真实值约为 $2.02485$，误差约 $1.5\\times10^{-4}$。",
          "id": "calculus1-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求下列函数的导数：（1）$y=(x^2+2x)^5$；（2）$y=\\frac{\\ln x}{x}$。",
          "hint": "（1）外层是五次方、内层是 $x^2+2x$，用链式法则；（2）用商法则，注意 $(\\ln x)'=\\frac1x$。",
          "solution": "（1）令 $u=x^2+2x$，则 $y=u^5$。由链式法则，$y'=5u^4\\cdot u'=5(x^2+2x)^4(2x+2)=10(x+1)(x^2+2x)^4$。（2）由商法则，$y'=\\frac{(\\ln x)'\\cdot x-\\ln x\\cdot(x)'}{x^2}=\\frac{\\frac1x\\cdot x-\\ln x}{x^2}=\\frac{1-\\ln x}{x^2}$，定义域为 $x>0$。检验：当 $x=e$ 时分子为零，原函数在此取最大值，与导数符号一致。",
          "id": "calculus1-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "求曲线 $x^3+y^3=6xy$ 在点 $(3,3)$ 处的切线方程，并说明每一步为什么可以这样做。",
          "hint": "先验证点在曲线上；把 $y$ 看作 $x$ 的函数，两边对 $x$ 求导，注意 $y^3$ 与 $xy$ 都要用链式法则或乘积法则，先解出 $y'$ 再代点。",
          "solution": "首先 $3^3+3^3=54=6\\cdot3\\cdot3$，点 $(3,3)$ 在曲线上。把 $y$ 视为 $x$ 的可导函数，两边对 $x$ 求导：$(x^3)'=3x^2$，$(y^3)'=3y^2y'$，$(6xy)'=6y+6xy'$，所以 $3x^2+3y^2y'=6y+6xy'$。整理得 $y'(3y^2-6x)=6y-3x^2$。代入 $x=3,y=3$：$y'(27-18)=18-27$，即 $9y'=-9$，所以 $y'=-1$。切线为 $y-3=-(x-3)$，即 $x+y=6$。由于 $3y^2-6x=9\\neq0$，在 $(3,3)$ 附近局部地 $y$ 可以写成 $x$ 的函数，隐函数求导在此有效。",
          "id": "calculus1-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "一架长 $5$ 米的梯子斜靠竖直墙面，下端以 $1$ 米/秒的速率沿地面远离墙。分别求下端距墙 $3$ 米和 $4$ 米时上端沿墙下滑的速率，并解释为什么后者更快。",
          "hint": "设下端距墙 $x$ 米、上端高度 $y$ 米，由勾股定理 $x^2+y^2=25$。两边对时间 $t$ 求导，求出 $\\frac{dy}{dt}$ 的表达式后再代入瞬时值。",
          "solution": "由 $x^2+y^2=25$ 对 $t$ 求导得 $2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0$，即 $\\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}$，其中 $\\frac{dx}{dt}=1$ 米/秒。当 $x=3$ 时 $y=4$，$\\frac{dy}{dt}=-\\frac34$ 米/秒，所以下滑速率为 $\\frac34$ 米/秒。当 $x=4$ 时 $y=3$，$\\frac{dy}{dt}=-\\frac43$ 米/秒，下滑速率为 $\\frac43$ 米/秒，比前者快。原因是上端速率为下端速率的 $\\frac{x}{y}$ 倍；下端离墙越远，$x/y$ 越大，同样的水平速度对应更大的竖直速度。当 $y\\to0$ 时公式预言速率趋于无穷，这提醒我们该模型在梯子即将落地的极限情形下已不再符合物理实际。",
          "id": "calculus1-2--exercise-3"
        }
      ],
      "takeaways": [
        "和差、乘积、商与复合函数各有求导法则；乘积法则是 $u'v+uv'$，不是分别求导再相乘。",
        "链式法则的要点是“由外向内、逐层求导、再相乘”，内层导数不能漏。",
        "隐函数求导把 $y$ 看成 $x$ 的函数，凡含 $y$ 的项都要用链式法则，最后解出 $y'$。",
        "相关变化率问题先对联系方程关于时间求导，再代入该时刻的瞬时值；正负号表示变化方向。",
        "线性近似 $f(x_0+h)\\approx f(x_0)+f'(x_0)h$ 是局部结论，距离越远或弯曲越厉害，误差越大。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "链式法则、隐函数求导与线性近似的严格处理见相关章节，适合在掌握计算后加深对“局部线性化”的理解。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "相关变化率与线性化部分配有大量来自物理和工程的例题与习题，适合按节练习。"
        },
        {
          "title": "The Calculus Lifesaver: All the Tools You Need to Excel at Calculus",
          "author": "Adrian Banner",
          "note": "对链式法则“由外向内”的操作和常见错误讲得直白，适合作为自学者做题前的快速复习。"
        }
      ]
    },
    {
      "id": "calculus1-3",
      "courseId": "single-variable-calculus",
      "order": 3,
      "title": "导数的应用：极值、凹凸与优化",
      "summary": "用中值定理连接导数与整体行为，掌握单调性、极值、凹凸与拐点的判定，学会洛必达法则与把实际优化问题转化为求极值。",
      "estimatedMinutes": 55,
      "objectives": [
        "陈述并解释拉格朗日中值定理，用它由导数的符号推出单调性与常数性。",
        "求函数的临界点，利用一阶、二阶导数判别法确定局部极值与闭区间上的最值。",
        "判断曲线的凹凸区间与拐点，并结合渐近行为描绘函数图像。",
        "正确使用洛必达法则计算 $0/0$ 与 $\\infty/\\infty$ 型极限，识别其失效情形。",
        "建立实际优化问题的目标函数与定义域，求出并验证全局最优解。"
      ],
      "content": "## 从“哪里最大”到“斜率何时为零”\n\n定价多少利润最高、什么尺寸最省材料、曲线在哪里由“凹向下”转为“凹向上”，这类问题都可以归结为：研究函数在何处上升、何处下降、何处取得最大或最小。\n\n导数是局部的：它只告诉我们某一点附近的变化方向。要把局部信息变成关于整个函数的结论，中间还需要一座桥，这就是中值定理。例如 $y=x^3$ 在原点的切线水平，曲线却继续上升，可见切线水平未必是山顶。本课先用中值定理把导数与整体行为连起来，再用一阶、二阶导数判定极值与形状，最后用于优化。\n\n## 中值定理：把导数与整体行为连起来\n\n**罗尔定理** 若 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $f(a)=f(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=0$。\n\n**拉格朗日中值定理** 在上述连续与可导条件下，存在 $c\\in(a,b)$ 使\n\n$$\nf(b)-f(a)=f'(c)(b-a).\n$$\n\n几何上，左边是割线的纵向增量，$\\frac{f(b)-f(a)}{b-a}$ 是割线斜率，所以定理断言：在区间内至少有一点的切线斜率等于割线斜率，即切线与割线平行。罗尔定理是 $f(a)=f(b)$ 的特例。证明中值定理的标准思路是“把割线拉平”：令\n\n$$\nh(x)=f(x)-\\left[f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)\\right],\n$$\n\n则 $h(a)=h(b)=0$，由罗尔定理存在 $c$ 使 $h'(c)=0$，展开即得结论。\n\n中值定理最有用的推论都与导数的符号有关。设 $f$ 在区间 $I$ 上可导：\n\n- 若 $f'=0$ 在 $I$ 上恒成立，则 $f$ 在 $I$ 上为常数。因为对任意 $x_1<x_2$，有 $f(x_2)-f(x_1)=f'(c)(x_2-x_1)=0$。\n- 若 $f'>0$ 在 $I$ 上恒成立，则 $f$ 严格递增；$f'<0$ 则严格递减。这条结论把“每一点的变化方向”升级成了“整个区间的单调性”。\n- 若 $|f'|\\le M$ 在区间上成立，则 $|f(x)-f(y)|\\le M|x-y|$，函数的变化被导数一致地控制住了。\n\n中值定理也给出线性近似的误差：$f(x_0+h)-[f(x_0)+f'(x_0)h]=\\big(f'(c)-f'(x_0)\\big)h$，$c$ 介于 $x_0$ 与 $x_0+h$ 之间；若 $f'$ 连续，$h\\to0$ 时误差是 $h$ 的高阶小量。\n\n## 单调性、临界点与极值\n\n若 $c$ 是定义域的内点，且 $f$ 在 $c$ 处可导并取得局部极值，则必有 $f'(c)=0$（费马引理）。因此局部极值只可能出现在以下两类点：$f'(c)=0$ 的点，或 $f$ 在 $c$ 处不可导的点。这两类点统称为**临界点（critical point）**。例如 $f(x)=|x|$ 在 $0$ 处不可导，却取得极小值。\n\n但临界点只是“候选”，还需判断它是否真的让单调性发生反转。**一阶导数判别法**说：若 $f$ 在 $c$ 附近连续，且 $f'$ 在 $c$ 左侧为正、右侧为负，则 $c$ 是局部极大点；左负右正则 $c$ 是局部极小点；两侧同号则不是极值点。\n\n**例** 分析 $f(x)=x^3-3x$。$f'(x)=3x^2-3=3(x-1)(x+1)$，临界点为 $\\pm1$。列表可见：在 $(-\\infty,-1)$ 上 $f'>0$，在 $(-1,1)$ 上 $f'<0$，在 $(1,\\infty)$ 上 $f'>0$。所以 $x=-1$ 左侧递增、右侧递减，$f(-1)=2$ 是局部极大值；$x=1$ 左侧递减、右侧递增，$f(1)=-2$ 是局部极小值。\n\n求闭区间上的最大值与最小值时，除了比较所有临界点的函数值，**还必须比较两个端点的函数值**。例如 $f(x)=x$ 在 $[0,1]$ 上没有临界点，最大值却在端点 $1$ 处取得。若区间是开的或者无界的，则要考察端点附近与无穷远处的行为，不能只凭临界点下结论。\n\n## 凹凸、拐点与二阶判别法\n\n二阶导数告诉我们函数“上升的方式”：是加速上升还是增速放缓。若 $f''>0$ 在区间上成立，则 $f'$ 递增，曲线开口向上，称为**凹向上（concave up，也称凸函数）**，此时曲线位于其切线的上方；若 $f''<0$，曲线开口向下，称为**凹向下（concave down）**，位于切线下方。凹凸性改变的点称为**拐点（inflection point）**。\n\n若 $f$ 在 $c$ 处二阶可导且 $f'(c)=0$，则当 $f''(c)>0$ 时 $c$ 是局部极小点，当 $f''(c)<0$ 时 $c$ 是局部极大点；当 $f''(c)=0$ 时判别法失效，必须回到一阶导数或更高阶导数。例如 $x^3$ 在 $0$ 处 $f'=f''=0$ 但不是极值点，$x^4$ 在 $0$ 处同样 $f'=f''=0$ 却是极小点。\n\n**例** 分析 $f(x)=xe^{-x}$ 并画出草图。求导：\n\n$$\nf'(x)=e^{-x}(1-x),\\qquad f''(x)=e^{-x}(x-2).\n$$\n\n令 $f'=0$ 得 $x=1$；$x<1$ 时 $f'>0$，$x>1$ 时 $f'<0$，所以 $f$ 在 $(-\\infty,1)$ 上递增、在 $(1,\\infty)$ 上递减，$x=1$ 处取得局部极大值 $f(1)=e^{-1}$。再看二阶导数：$x<2$ 时 $f''<0$，图像向下凹；$x>2$ 时 $f''>0$，图像向上凹；拐点为 $(2,2e^{-2})$。当 $x\\to+\\infty$ 时 $f(x)=\\frac{x}{e^x}\\to0$，所以直线 $y=0$ 是右端渐近线；当 $x\\to-\\infty$ 时 $f(x)\\to-\\infty$。结合零点 $x=0$ 与上述单调、凹凸信息，就可以画出相当准确的图像。又因为在 $(-\\infty,1)$ 上递增、在 $(1,\\infty)$ 上递减，$f(1)=e^{-1}$ 还是全局最大值。\n\n## 洛必达法则：用导数计算未定式\n\n导数的另一项应用是计算 $0/0$ 或 $\\infty/\\infty$ 型的极限。若 $f,g$ 在 $a$ 附近可导（$a$ 本身可以除外），$g'(x)\\neq0$，且 $f,g$ 都趋于 $0$ 或都趋于 $\\infty$，而 $\\lim\\frac{f'(x)}{g'(x)}$ 存在（或为 $\\pm\\infty$），则\n\n$$\n\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}.\n$$\n\n在 $x\\to a^\\pm$、$x\\to\\pm\\infty$ 时同样适用。它的本质是把“两个小量的比较”转化为“它们变化速度的比较”。计算时务必先确认是 $0/0$ 或 $\\infty/\\infty$；其他未定式（如 $0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$）要先通过代数变形或取对数化归。\n\n例如 $\\lim_{x\\to0}\\frac{e^x-1}{x}$ 是 $0/0$ 型，用洛必达法则得 $\\lim_{x\\to0}\\frac{e^x}{1}=1$。再看 $\\lim_{x\\to0^+}x\\ln x$，它是 $0\\cdot(-\\infty)$ 型，改写成 $\\frac{\\ln x}{1/x}$ 后成为 $-\\infty/\\infty$ 型，求导得 $\\lim_{x\\to0^+}\\frac{1/x}{-1/x^2}=\\lim_{x\\to0^+}(-x)=0$。需要提醒：不要用洛必达法则去“证明” $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$，因为 $\\sin x$ 的导数公式本身就用到了这个极限，那样会形成循环论证。\n\n渐近线也可以用极限来刻画。对 $x\\to+\\infty$ 与 $x\\to-\\infty$ 分别考察：若 $\\lim_{x\\to+\\infty}f(x)=b$（或 $\\lim_{x\\to-\\infty}f(x)=b$），则 $y=b$ 是相应一侧的水平渐近线；若 $\\lim_{x\\to+\\infty}\\frac{f(x)}x=a$ 且 $\\lim_{x\\to+\\infty}(f(x)-ax)=b$，则 $y=ax+b$ 是 $x\\to+\\infty$ 一侧的斜渐近线，对 $x\\to-\\infty$ 同样单独考察；在有限点 $x_0$ 处，若 $f(x)\\to\\pm\\infty$（当 $x\\to x_0^+$ 或 $x\\to x_0^-$），则 $x=x_0$ 是竖直渐近线。例如 $\\frac{x^2}{x-1}=x+1+\\frac1{x-1}$ 有竖直渐近线 $x=1$ 与斜渐近线 $y=x+1$。画图时可先画出这些骨架，再用单调性与凹凸性补全曲线。\n\n## 优化：从实际问题到极值\n\n最优化问题的标准流程是：\n\n1. 明确要最大或最小化的**目标函数**，以及自变量和它的**定义域**（由实际约束决定）；\n2. 写出目标函数，必要时用约束消去其他变量；\n3. 求导，找出定义域内的临界点；\n4. **验证它是全局最优**：可以通过导数符号、二阶导数、端点值与无穷远行为，或者利用“唯一驻点加实际问题保证存在最优”来论证。\n\n**例** 用一张边长 $20$ 厘米的正方形纸板，四角各剪去一个边长为 $x$ 厘米的小正方形，再把四边折起做成无盖盒子。问 $x$ 取何值时容积最大？\n\n盒底是边长 $(20-2x)$ 厘米的正方形，高为 $x$，所以\n\n$$\nV(x)=x(20-2x)^2,\\qquad 0<x<10.\n$$\n\n求导时不要先展开，用乘积法则更快：\n\n$$\nV'(x)=(20-2x)^2+x\\cdot2(20-2x)(-2)=(20-2x)\\big[(20-2x)-4x\\big]=(20-2x)(20-6x).\n$$\n\n在 $(0,10)$ 内 $20-2x>0$，故 $V'(x)=0$ 只有 $x=\\frac{10}{3}$。当 $0<x<\\frac{10}{3}$ 时 $V'>0$，当 $\\frac{10}{3}<x<10$ 时 $V'<0$，所以 $x=\\frac{10}{3}$ 是唯一极大点也是最大点。此时\n\n$$\nV\\left(\\frac{10}{3}\\right)=\\frac{10}{3}\\left(\\frac{40}{3}\\right)^2=\\frac{16000}{27}\\approx592.6.\n$$\n\n即最大容积约为 $592.6$ 立方厘米。边界处 $V(0)=V(10)=0$，进一步确认了最大值确实在内部取得。\n\n## 常见误区\n\n- 把 $f'(c)=0$ 当作极值的充分条件。$x^3$ 在 $0$ 处导数为零，却不是极值点；必须检查导数是否变号。\n- 漏掉不可导的临界点。$|x|$ 的极小值出现在 $x=0$，那里导数不存在。\n- 求闭区间最值时只比较驻点，忘记端点；求开区间或无界区间的最值时只看驻点，忘记考察边界行为。\n- 由 $f''(c)=0$ 直接断定 $c$ 是拐点。$x^4$ 在 $0$ 处二阶导数为零，但两侧都开口向上，凹凸性并未改变；拐点要求凹凸性真正发生改变。\n- 滥用洛必达法则：没验证 $0/0$ 或 $\\infty/\\infty$、忽略可导性条件，或用它循环论证基本三角极限。当求导后的极限不存在时，也不能反推原极限不存在。\n- 优化问题中只解出驻点就宣布“最大”，却没有说明它在定义域内是全局最优；或者没有根据实际意义限定定义域。\n\n至此，单变量微分学的主线已经完整：极限定义变化率，求导法则计算变化率，中值定理与极值理论解释并应用变化率。下一课转向另一条主线——累积。",
      "checks": [
        {
          "type": "single",
          "question": "下列关于中值定理与极值的说法，正确的是哪一项？",
          "options": [
            "若 $f'(c)=0$，则 $f$ 在 $c$ 处必取得局部极值",
            "若 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，则存在 $c\\in(a,b)$ 使 $f'(c)=\\frac{f(b)-f(a)}{b-a}$",
            "函数在闭区间上的最大值一定在驻点处取得",
            "若 $f''(c)=0$，则 $c$ 一定是曲线的拐点"
          ],
          "answer": 1,
          "explanation": "B 正是拉格朗日中值定理。A 错：$f(x)=x^3$ 在 $0$ 处导数为零却不是极值点，需检查导数是否变号。C 错：最大值可能在端点取得，例如 $f(x)=x$ 在 $[0,1]$ 上。D 错：$f(x)=x^4$ 在 $0$ 处二阶导数为零，但两侧凹凸性相同，不是拐点。",
          "id": "calculus1-3--check-1"
        },
        {
          "type": "single",
          "question": "函数 $f(x)=x^3-3x$ 的局部极大值是多少？",
          "options": [
            "$-2$",
            "$0$",
            "$2$",
            "$1$"
          ],
          "answer": 2,
          "explanation": "$f'(x)=3x^2-3=3(x-1)(x+1)$，临界点为 $\\pm1$。$x=-1$ 左侧 $f'>0$、右侧 $f'<0$，故 $x=-1$ 为极大点，$f(-1)=-1+3=2$；$x=1$ 处为极小值 $-2$。",
          "id": "calculus1-3--check-2"
        },
        {
          "type": "input",
          "question": "函数 $f(x)=xe^{-x}$ 的最大值是多少？输入精确值（例如 1/e）。",
          "accepted": [
            "1/e",
            "e^{-1}",
            "e^(-1)",
            "e^-1"
          ],
          "placeholder": "输入最大值",
          "explanation": "$f'(x)=e^{-x}(1-x)$，故 $x<1$ 时递增、$x>1$ 时递减，$x=1$ 是唯一极大点也是全局最大点，$f(1)=e^{-1}=\\frac1e$。",
          "id": "calculus1-3--check-3"
        },
        {
          "type": "input",
          "question": "用 $100$ 米篱笆靠墙围一块矩形菜地，墙对面的边不用篱笆。能围出的最大面积是多少平方米？只输入数值即可。",
          "accepted": [
            "1250",
            "1250平方米",
            "1250 m^2",
            "1250m²",
            "1250 m²",
            "1250m^2"
          ],
          "placeholder": "输入面积",
          "explanation": "设垂直墙的两边各长 $x$ 米，则平行墙的边长为 $100-2x$ 米，面积 $A(x)=x(100-2x)=100x-2x^2$，$0<x<50$。$A'(x)=100-4x$，令其为零得 $x=25$，此时另一边为 $50$ 米，面积为 $25\\times50=1250$ 平方米。又 $A''(x)=-4<0$，确实是最大值。",
          "id": "calculus1-3--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $f(x)=x^3-3x^2+1$。求它的单调区间、局部极值、凹凸区间与拐点。",
          "hint": "先求 $f'(x)$ 并因式分解，再求 $f''(x)$；用 $f'$ 的变号判断极值，用 $f''$ 的变号判断拐点。",
          "solution": "$f'(x)=3x^2-6x=3x(x-2)$，临界点为 $x=0,2$。当 $x<0$ 时 $f'>0$，当 $0<x<2$ 时 $f'<0$，当 $x>2$ 时 $f'>0$，所以 $f$ 在 $(-\\infty,0)$ 与 $(2,\\infty)$ 上递增，在 $(0,2)$ 上递减。$x=0$ 处导数由正变负，为极大点，$f(0)=1$；$x=2$ 处由负变正，为极小点，$f(2)=8-12+1=-3$。又 $f''(x)=6x-6=6(x-1)$，$x<1$ 时 $f''<0$（凹向下），$x>1$ 时 $f''>0$（凹向上），拐点为 $(1,f(1))=(1,-1)$。",
          "id": "calculus1-3--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用一张边长 $20$ 厘米的正方形纸板，四角各剪去一个边长为 $x$ 厘米的小正方形，折成一个无盖盒子。求使容积最大的 $x$ 及最大容积。",
          "hint": "写出容积 $V(x)=x(20-2x)^2$ 以及定义域 $0<x<10$；求导后因式分解，用导数符号确认最大值。",
          "solution": "盒底边长为 $20-2x$，高为 $x$，故 $V(x)=x(20-2x)^2$，定义域 $0<x<10$。求导并因式分解：$V'(x)=(20-2x)^2-4x(20-2x)=(20-2x)(20-6x)$。在 $(0,10)$ 内 $20-2x>0$，所以 $V'(x)=0$ 仅当 $20-6x=0$，即 $x=\\frac{10}{3}$。当 $0<x<\\frac{10}{3}$ 时 $V'>0$，当 $\\frac{10}{3}<x<10$ 时 $V'<0$，故 $V$ 先增后减，$x=\\frac{10}{3}$ 是最大值点。最大容积为 $V(\\frac{10}{3})=\\frac{10}{3}(20-\\frac{20}{3})^2=\\frac{10}{3}\\cdot\\frac{1600}{9}=\\frac{16000}{27}$ 立方厘米，约为 $592.6$ 立方厘米。边界 $x\\to0$ 或 $x\\to10$ 时体积趋于 $0$，与结论一致。",
          "id": "calculus1-3--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "利用拉格朗日中值定理证明：对任意 $x>0$，有 $\\frac{x}{1+x}<\\ln(1+x)<x$。并由此估计 $\\ln1.1$ 的范围。",
          "hint": "对 $f(t)=\\ln(1+t)$ 在区间 $[0,x]$ 上用中值定理，注意 $f'(t)=\\frac{1}{1+t}$ 在 $[0,x]$ 上单调递减，从而得到 $f'(x)<f'(c)<f'(0)$。",
          "solution": "设 $f(t)=\\ln(1+t)$，它在 $[0,x]$ 上连续、在 $(0,x)$ 内可导，且 $f'(t)=\\frac{1}{1+t}$。由中值定理，存在 $c\\in(0,x)$ 使 $\\ln(1+x)-\\ln1=f'(c)(x-0)=\\frac{x}{1+c}$。因为 $0<c<x$，所以 $\\frac{1}{1+x}<\\frac{1}{1+c}<1$，乘以正数 $x$ 得 $\\frac{x}{1+x}<\\ln(1+x)<x$。取 $x=0.1$，得到 $\\frac{0.1}{1.1}=\\frac1{11}<\\ln1.1<0.1$，即 $0.0909\\ldots<\\ln1.1<0.1$，与近似值 $0.09531\\ldots$ 相符。这个例子说明中值定理不仅用于判定单调性，也能定量地估计函数值。",
          "id": "calculus1-3--exercise-3"
        }
      ],
      "takeaways": [
        "中值定理把割线与切线联系起来，是从导数符号推出单调性、常数性与误差估计的桥梁。",
        "局部极值只能出现在临界点，但临界点未必是极值点；闭区间最值还要比较端点。",
        "二阶导数刻画凹凸性，拐点是凹凸性改变的点；$f''(c)=0$ 只是候选条件，不是充分条件。",
        "优化问题要写清目标函数与定义域，解出临界点后必须验证它是全局最优。",
        "洛必达法则只适用于 $0/0$ 或 $\\infty/\\infty$ 型；求导后的极限不存在时不能推出原极限不存在。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "中值定理及其应用是这本书的核心内容之一，证明细致且强调条件，适合在会计算之后深入阅读。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "极值、曲线描绘与优化部分有大量分步骤例题和实际应用题，适合系统操练。"
        },
        {
          "title": "The Calculus Lifesaver: All the Tools You Need to Excel at Calculus",
          "author": "Adrian Banner",
          "note": "对何时用一阶导数、何时用二阶导数以及优化题的解题流程讲得清楚，适合做题时查阅。"
        }
      ]
    },
    {
      "id": "calculus2-1",
      "courseId": "integral-calculus",
      "order": 1,
      "title": "定积分与微积分基本定理",
      "summary": "从曲边面积出发，把定积分定义为黎曼和的极限，理解定积分的意义与性质，掌握微积分基本定理并用它计算积分、处理变上限积分和累积量。",
      "estimatedMinutes": 60,
      "objectives": [
        "用黎曼和的定义计算简单函数的定积分，并说明定积分是带符号的面积。",
        "叙述定积分的线性、区间可加、方向与比较性质，并用它们估计积分。",
        "证明并运用微积分基本定理：变上限积分的导数等于被积函数，定积分等于原函数增量。",
        "结合链式法则对变上限积分求导，区分位移与总路程并会计算。"
      ],
      "content": "## 从“曲边图形有多大”说起\n\n矩形面积好算，三角形的面积也好算，但抛物线 $y=x^2$ 与 $x$ 轴、直线 $x=1$ 围成的图形，面积该怎么求？边是弯曲的，没有现成的面积公式。\n\n一个自然的办法是用矩形去逼近。把区间 $[0,1]$ 等分成 $n$ 段，每段宽 $\\frac1n$，用每段右端点的高度作矩形的高，得到 $n$ 个窄矩形的面积之和：\n\n$$\nS_n=\\sum_{i=1}^{n}\\left(\\frac in\\right)^2\\cdot\\frac1n=\\frac{1}{n^3}\\sum_{i=1}^{n}i^2\n=\\frac{1}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6}\n=\\frac{(n+1)(2n+1)}{6n^2}.\n$$\n\n当 $n$ 越来越大时，$S_n\\to\\frac13$。这个极限值理当就是那块曲边图形的面积。注意每一个 $S_n$ 都只是近似，精确值只有在取极限之后才出现。积分就是把这个过程一般化。\n\n## 定积分：黎曼和的极限\n\n设 $f$ 定义在 $[a,b]$ 上。把 $[a,b]$ 分成若干小区间，分点为\n\n$$\na=x_0<x_1<\\cdots<x_n=b,\n$$\n\n记 $\\Delta x_i=x_i-x_{i-1}$，并在第 $i$ 个小区间内任取一点 $\\xi_i$。和式\n\n$$\n\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i\n$$\n\n称为一个**黎曼和（Riemann sum）**。当所有小区间都足够短，即最大区间长度 $\\max\\Delta x_i\\to0$ 时，如果黎曼和趋于一个与分法、与 $\\xi_i$ 的取法都无关的常数 $I$，就称 $f$ 在 $[a,b]$ 上可积，并记\n\n$$\n\\int_a^b f(x)\\,dx=I.\n$$\n\n这个 $I$ 就是**定积分**。可以证明，闭区间上的连续函数一定可积，分段连续且有界的函数也可积；但并非所有函数都可积，例如在有理点取 $1$、无理点取 $0$ 的函数：若每个小区间的样本点都取有理点，黎曼和为 $1$；都取无理点，黎曼和为 $0$；取法不同可使黎曼和取不同值，所以它不可积。$dx$ 来自 $\\Delta x_i$ 的极限，提醒我们积分是“函数值乘以微小区间长度”的累积；它也提示积分的量纲：若 $f$ 是速度（米/秒）、$x$ 是时间（秒），积分就是路程（米）。\n\n定积分的几何意义是**带符号的面积**：$f(x)>0$ 的部分贡献正面积，$f(x)<0$ 的部分贡献负面积，恰好为零的地方没有贡献。例如 $\\int_0^{2\\pi}\\sin x\\,dx=0$，因为正负两块面积相互抵消，并不是“面积为 $0$”。\n\n由定义立刻得到以下性质（设相关积分存在）：\n\n- 线性：$\\int_a^b(\\alpha f+\\beta g)\\,dx=\\alpha\\int_a^b f\\,dx+\\beta\\int_a^b g\\,dx$；\n- 区间可加：$\\int_a^b f\\,dx+\\int_b^c f\\,dx=\\int_a^c f\\,dx$；\n- 方向：$\\int_b^a f\\,dx=-\\int_a^b f\\,dx$，特别地 $\\int_a^a f\\,dx=0$；\n- 比较：若 $f\\le g$，则 $\\int_a^b f\\,dx\\le\\int_a^b g\\,dx$，于是当 $f\\ge0$ 时积分非负；\n- 估计：若 $m\\le f\\le M$，则 $m(b-a)\\le\\int_a^b f\\,dx\\le M(b-a)$。\n\n最后一条虽然简单，却很有用：它说明积分可以用有限个数估计，也给出了“平均值”$\\frac{1}{b-a}\\int_a^b f\\,dx$ 的合理定义。连续函数在区间上的平均值一定能在某点取到，这就是积分中值定理。\n\n## 累积函数与微积分基本定理\n\n前面的面积问题告诉我们积分是“求和”。但 $\\sum i^2$ 的公式并不总是好找，靠定义算积分非常吃力。真正的突破来自一个出人意料的联系：积分与求导互为逆运算。\n\n固定 $a$ 与连续函数 $f$，定义**累积函数**\n\n$$\nF(x)=\\int_a^x f(t)\\,dt.\n$$\n\n它表示从 $a$ 到 $x$ 的带符号面积。当 $x$ 增加一点点 $h$ 时，新增的部分近似是宽为 $h$、高为 $f(x)$ 的细矩形，所以 $F(x+h)-F(x)\\approx f(x)h$，即 $F$ 的瞬时变化率应当等于 $f(x)$。严格地说，设 $m_h,M_h$ 分别是 $f$ 在 $x$ 与 $x+h$ 之间的最小值与最大值，由比较性质有\n\n$$\nm_h\\le\\frac{F(x+h)-F(x)}{h}=\\frac1h\\int_x^{x+h}f(t)\\,dt\\le M_h.\n$$\n\n当 $h\\to0$ 时，由 $f$ 在 $x$ 处连续，$m_h,M_h\\to f(x)$，由夹逼定理得 $F'(x)=f(x)$。这就是**微积分基本定理的第一部分**：变上限积分对上限的导数等于被积函数。它说明“先累积再求变化率”会回到原来的函数；反过来说，$F$ 是 $f$ 的一个原函数。\n\n**微积分基本定理的第二部分**接着给出定积分的计算办法：设 $f$ 在 $[a,b]$ 上连续，若 $G$ 是 $f$ 在 $[a,b]$ 上的任意一个原函数（即 $G'=f$），则\n\n$$\n\\int_a^b f(x)\\,dx=G(b)-G(a).\n$$\n\n证明只需注意 $\\int_a^x f(t)\\,dt$ 与 $G(x)$ 的导数都等于 $f(x)$，两者相差一个常数；令 $x=a$ 定出这个常数，再令 $x=b$ 即可。通常把 $G(b)-G(a)$ 记作 $\\big[G(x)\\big]_a^b$。\n\n**例** 计算 $\\int_0^1 x^2\\,dx$。$x^3/3$ 是 $x^2$ 的一个原函数，所以\n\n$$\n\\int_0^1 x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac13-0=\\frac13,\n$$\n\n与前面用黎曼和得到的极限一致。再如\n\n$$\n\\int_1^4\\frac{1}{\\sqrt x}\\,dx=\\big[2\\sqrt x\\big]_1^4=4-2=2,\n\\qquad\n\\int_0^{\\pi/2}\\cos x\\,dx=\\big[\\sin x\\big]_0^{\\pi/2}=1.\n$$\n\n求原函数的基本公式与求导公式互逆，常用的有：\n\n$$\n\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\ (n\\neq-1),\\quad\n\\int\\frac1x\\,dx=\\ln|x|+C,\\quad\n\\int e^x\\,dx=e^x+C,\n$$\n$$\n\\int\\sin x\\,dx=-\\cos x+C,\\quad\n\\int\\cos x\\,dx=\\sin x+C,\\quad\n\\int\\frac{1}{1+x^2}\\,dx=\\arctan x+C.\n$$\n\n不定积分表示的是全体原函数，因此必须写 $+C$；而定积分是一个确定的数，求值时常数相消，不必写 $+C$。还要注意 $\\ln|x|$ 中的绝对值，以及 $\\int x^{-1}\\,dx$ 只能在不跨过 $0$ 的区间上使用。\n\n## 变上限积分与链式法则\n\n实际遇到的累积函数，上限常常不是 $x$ 本身，而是 $x$ 的函数。若 $F(x)=\\int_a^{u(x)}f(t)\\,dt$，把 $F$ 看作“先累积到 $u$，再复合到 $x$”，由链式法则得\n\n$$\n\\frac{d}{dx}\\int_a^{u(x)}f(t)\\,dt=f(u(x))\\,u'(x).\n$$\n\n例如\n\n$$\n\\frac{d}{dx}\\int_0^{x^2}\\sin t\\,dt=\\sin(x^2)\\cdot2x,\n\\qquad\n\\frac{d}{dx}\\int_1^{x^3}\\frac{1}{1+t^2}\\,dt=\\frac{3x^2}{1+x^6}.\n$$\n\n这里最容易犯的错误是漏掉上限的导数。还要记住积分变量只是“哑变量”：$\\int_a^b f(t)\\,dt$ 与 $\\int_a^b f(s)\\,ds$ 是同一个数；但 $F(x)=\\int_a^x f(t)\\,dt$ 是关于 $x$ 的函数，两者不能混为一谈。\n\n## 积分表示累积：位移与总路程\n\n若质点沿直线运动，速度 $v(t)$ 可正可负，则从 $t=a$ 到 $t=b$ 的**位移**是\n\n$$\ns(b)-s(a)=\\int_a^b v(t)\\,dt,\n$$\n\n因为位移的瞬时变化率就是速度，这正是基本定理的另一种读法。但**总路程**要累计每一小段运动的长度，等于\n\n$$\n\\int_a^b |v(t)|\\,dt.\n$$\n\n**例** 设 $v(t)=t-2$（米/秒），求 $0\\le t\\le3$ 内的位移与总路程。位移（单位：米）为\n\n$$\n\\int_0^3(t-2)\\,dt=\\left[\\frac{t^2}{2}-2t\\right]_0^3=\\frac92-6=-\\frac32.\n$$\n\n负号表示最终位置比起始位置落后 $1.5$ 米。速度在 $t=2$ 时变号，因此总路程（单位：米）为\n\n$$\n\\int_0^3|t-2|\\,dt=\\int_0^2(2-t)\\,dt+\\int_2^3(t-2)\\,dt\n=2+\\frac12=\\frac52.\n$$\n\n位移只看首尾，路程则要逐段累积；积分允许我们把“变化率”还原为“总量的净变化”，关键就是要分清带符号的量与非负的量。\n\n## 常见误区\n\n- 把定积分等同于几何面积。定积分是带符号面积的代数和，$f<0$ 的部分为负；求几何面积时应积分 $|f|$，或不加绝对值而分段处理。\n- 把不定积分与定积分混为一谈。前者是一族函数（写 $+C$），后者是一个数；换用不同原函数只会把常数消掉。\n- 忘记基本定理的条件。$f$ 在 $[a,b]$ 上连续（或至少可积且有连续原函数）时公式才可直接套用；对不连续的函数，变上限积分未必可导。\n- 变上限求导时漏掉链式因子，或把 $\\int_a^x f(t)\\,dt$ 与 $\\int_a^x f(x)\\,dx$ 混写。积分变量与上限变量必须用不同字母区分。\n- 交换上下限忘记变号，或把 $\\int_a^a f\\,dx$ 当作“面积为 $0$ 的图形”而不知其定义就是 $0$。\n- 以为黎曼和“取足够多矩形”就自动精确。有限和永远是近似，只有在最大区间长度趋于零时取极限，才得到定积分。\n\n下一课我们学习如何高效地求原函数：换元、分部积分与部分分式，以及当原函数求不出来时如何用数值方法近似，并用积分计算面积、体积、功与平均值。",
      "checks": [
        {
          "type": "single",
          "question": "关于定积分 $\\int_a^b f(x)\\,dx$，下列说法正确的是哪一项？",
          "options": [
            "它表示曲线下方的几何面积，因此总是非负的",
            "它是黎曼和的极限，是一个数；当 $f<0$ 时相应部分贡献负值",
            "对任意函数 $f$，它都等于某个原函数在两端点处函数值之差",
            "交换积分上下限不改变它的值"
          ],
          "answer": 1,
          "explanation": "定积分是带符号面积的代数和，A 错而 B 对。C 错：微积分基本定理要求 $f$ 连续（或满足可积且有连续原函数等条件），一般的有界可积函数未必有原函数。D 错：$\\int_b^a f\\,dx=-\\int_a^b f\\,dx$，交换上下限要变号。",
          "id": "calculus2-1--check-1"
        },
        {
          "type": "single",
          "question": "计算定积分 $\\int_0^2(3x^2-2x)\\,dx$ 的值。",
          "options": [
            "$2$",
            "$4$",
            "$8$",
            "$12$"
          ],
          "answer": 1,
          "explanation": "$3x^2$ 的原函数是 $x^3$，$2x$ 的原函数是 $x^2$。由基本定理，原式 $=\\big[x^3-x^2\\big]_0^2=(8-4)-0=4$。",
          "id": "calculus2-1--check-2"
        },
        {
          "type": "single",
          "question": "设 $F(x)=\\int_0^{x^2}\\sin t\\,dt$，则 $F'(x)$ 等于哪一项？",
          "options": [
            "$\\sin(x^2)$",
            "$2x\\sin(x^2)$",
            "$2x\\cos(x^2)$",
            "$-\\cos(x^2)$"
          ],
          "answer": 1,
          "explanation": "先对上限 $u=x^2$ 求导得 $\\sin u$，再乘上限的导数 $u'=2x$，所以 $F'(x)=2x\\sin(x^2)$。选项 A 漏掉了链式因子 $2x$；C 把被积函数的导数混入了结果。",
          "id": "calculus2-1--check-3"
        },
        {
          "type": "input",
          "question": "一质点沿直线运动，速度 $v(t)=t-2$（米/秒）。求 $0\\le t\\le3$ 内质点的位移（米），只输入数值。",
          "accepted": [
            "-3/2",
            "-1.5",
            "−3/2",
            "−1.5"
          ],
          "placeholder": "输入位移数值（注意符号）",
          "explanation": "位移 $=\\int_0^3(t-2)\\,dt=\\big[\\frac{t^2}{2}-2t\\big]_0^3=\\frac92-6=-\\frac32$ 米。负号表示末位置比起始位置落后 $1.5$ 米。总路程则为 $\\int_0^3|t-2|\\,dt=\\int_0^2(2-t)\\,dt+\\int_2^3(t-2)\\,dt=2+\\frac12=\\frac52$ 米，与位移不同。",
          "id": "calculus2-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用微积分基本定理计算：（1）$\\int_1^4\\frac{1}{\\sqrt x}\\,dx$；（2）$\\int_0^{\\pi/2}\\cos x\\,dx$。",
          "hint": "$\\frac{1}{\\sqrt x}=x^{-1/2}$，其原函数为 $2\\sqrt x$；$\\cos x$ 的原函数是 $\\sin x$。注意代入上下限相减。",
          "solution": "（1）$x^{-1/2}$ 的原函数是 $2x^{1/2}=2\\sqrt x$，所以 $\\int_1^4\\frac{1}{\\sqrt x}\\,dx=\\big[2\\sqrt x\\big]_1^4=2\\cdot2-2\\cdot1=2$。（2）$\\cos x$ 的原函数是 $\\sin x$，所以 $\\int_0^{\\pi/2}\\cos x\\,dx=\\big[\\sin x\\big]_0^{\\pi/2}=\\sin\\frac{\\pi}{2}-\\sin0=1$。两题都先检查被积函数在积分区间上连续，再使用基本定理。",
          "id": "calculus2-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "不用原函数公式，只用黎曼和的定义证明 $\\int_0^2x^2\\,dx=\\frac83$。取区间的 $n$ 等分与右端点作为样本点，并用 $\\sum_{i=1}^n i^2=\\frac{n(n+1)(2n+1)}{6}$。",
          "hint": "此时 $\\Delta x=\\frac2n$，第 $i$ 个右端点为 $x_i=\\frac{2i}{n}$，黎曼和是一个关于 $n$ 的表达式；先化简，再令 $n\\to\\infty$。",
          "solution": "把 $[0,2]$ 等分成 $n$ 段，则 $\\Delta x=\\frac2n$，取右端点 $\\xi_i=\\frac{2i}{n}$。黎曼和为 $R_n=\\sum_{i=1}^n\\left(\\frac{2i}{n}\\right)^2\\cdot\\frac2n=\\frac{8}{n^3}\\sum_{i=1}^n i^2=\\frac{8}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6}=\\frac43\\cdot\\frac{(n+1)(2n+1)}{n^2}=\\frac43\\left(2+\\frac3n+\\frac1{n^2}\\right)$。当 $n\\to\\infty$ 时，括号内趋于 $2$，所以 $R_n\\to\\frac83$。对连续函数 $x^2$，黎曼和的极限与取点方式无关，故 $\\int_0^2x^2\\,dx=\\frac83$。用原函数验证：$\\big[\\frac{x^3}{3}\\big]_0^2=\\frac83$，一致。",
          "id": "calculus2-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $F(x)=\\int_0^x(x-t)e^{-t}\\,dt$。先把 $x$ 看作常数并拆成两项，求 $F'(x)$；再求 $F''(x)$，并解释它为什么等于 $e^{-x}$；最后求出 $F(x)$ 的显式表达式并验证。",
          "hint": "把积分拆成 $x\\int_0^xe^{-t}\\,dt-\\int_0^xt e^{-t}\\,dt$。对第一项用乘积法则与变上限求导，第二项直接求导；注意 $t e^{-t}$ 的原函数是 $-(t+1)e^{-t}$。",
          "solution": "按提示拆分：$F(x)=x\\int_0^xe^{-t}\\,dt-\\int_0^xt e^{-t}\\,dt$。记 $A(x)=\\int_0^xe^{-t}\\,dt$，则 $A'=e^{-x}$。对第一项用乘积法则得 $(xA)'=A+xe^{-x}$，对第二项用变上限求导得 $xe^{-x}$，所以 $F'(x)=A+xe^{-x}-xe^{-x}=\\int_0^xe^{-t}\\,dt=1-e^{-x}$。再求导得 $F''(x)=e^{-x}$，它正是把积分变量 $t$ 换为上限 $x$ 后被积因子 $e^{-t}$ 的取值，与“变上限积分求导还原被积函数”的精神一致。求显式表达式：$\\int_0^xe^{-t}\\,dt=1-e^{-x}$，$\\int_0^xt e^{-t}\\,dt=\\big[-(t+1)e^{-t}\\big]_0^x=1-(x+1)e^{-x}$，所以 $F(x)=x(1-e^{-x})-1+(x+1)e^{-x}=x-1+e^{-x}$。验证：$F(0)=0-1+1=0$，$F'(x)=1-e^{-x}$，$F''(x)=e^{-x}$，均与前面一致。",
          "id": "calculus2-1--exercise-3"
        }
      ],
      "takeaways": [
        "定积分是黎曼和的极限，表示带符号的面积，是一个确定的数，而不是函数或几何面积本身。",
        "微积分基本定理把两条主线接在一起：变上限积分的导数等于被积函数，定积分等于原函数的增量。",
        "求不定积分要写 $+C$，求定积分时代入上下限相减；变上限积分求导要乘上限的导数。",
        "连续函数一定可积，积分具有线性、区间可加、方向与比较性质，可用于估计。",
        "位移是速度的带符号积分，总路程是速率的积分；两者不同，区别在是否取绝对值。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "对积分的存在性、黎曼和的极限与微积分基本定理给出严格而清晰的讲解，适合想弄清“为什么”的读者。"
        },
        {
          "title": "Calculus, Vol. 1: One-Variable Calculus, with an Introduction to Linear Algebra",
          "author": "Tom M. Apostol",
          "note": "经典的单变量微积分教材，积分与基本定理的处理兼具严格性与物理动机，可作为本课程的深化读物。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "定积分、黎曼和与基本定理的例题和图形丰富，适合用来巩固计算和估算练习。"
        }
      ]
    },
    {
      "id": "calculus2-2",
      "courseId": "integral-calculus",
      "order": 2,
      "title": "积分技巧、数值积分与应用",
      "summary": "掌握换元、分部积分与部分分式三类求原函数的方法，了解梯形与 Simpson 数值积分及误差，并会用积分求面积、体积、弧长、功与平均值，处理简单的反常积分。",
      "estimatedMinutes": 60,
      "objectives": [
        "识别并正确使用换元积分法，定积分换元时同步更换上下限。",
        "用分部积分法计算 $\\int xe^x\\,dx$、$\\int\\ln x\\,dx$ 等积分，并说明 $u$、$dv$ 的选择理由。",
        "用部分分式计算有理函数的积分，说明分子次数与分母因式的处理方式。",
        "用梯形公式与 Simpson 公式近似定积分并比较误差，给出误差上界的使用方式。",
        "用积分求面积、旋转体体积、弧长、功与平均值，并判断简单反常积分的收敛性。"
      ],
      "content": "## 求原函数为什么更难\n\n求导有一套机械的法则：和差、乘积、商、链式，只要认出函数的结构，就可以一步推一步。求原函数却像解谜：它要反向执行这些法则，而同一个问题可能有多种换元方式。更麻烦的是，有些初等函数的原函数根本无法用初等函数表示，例如 $e^{-x^2}$、$\\frac{\\sin x}{x}$、$\\sqrt{1+x^4}$。这并不是我们不够聪明，而是这类积分本质上超出了初等函数所能表达的范围。\n\n因此本课有两条线。第一条是技巧：换元、分部积分与部分分式，分别对应链式法则、乘积法则与代数分解的逆过程。第二条是出路：当原函数写不出来或计算太繁时，用数值积分给出可控精度的近似；同时学会用积分计算面积、体积、弧长、功与平均值，处理反常积分。\n\n## 换元积分法\n\n链式法则说 $\\frac{d}{dx}F(g(x))=F'(g(x))g'(x)$。两边积分，把 $u=g(x)$、$du=g'(x)\\,dx$ 代入，便得到\n\n$$\n\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\n$$\n\n用法的关键是“凑出 $g'(x)\\,dx$”。例如 $\\int xe^{x^2}\\,dx$ 中，令 $u=x^2$，则 $du=2x\\,dx$，所以原式 $=\\frac12\\int e^u\\,du=\\frac12e^{x^2}+C$。\n\n定积分换元时，**上下限要一起换成新变量的值**，而且算完不需要再回代。例如\n\n$$\n\\int_0^1 x\\sqrt{1+x^2}\\,dx,\\qquad u=1+x^2,\\ du=2x\\,dx.\n$$\n\n当 $x=0$ 时 $u=1$，当 $x=1$ 时 $u=2$，所以\n\n$$\n\\int_0^1 x\\sqrt{1+x^2}\\,dx=\\frac12\\int_1^2\\sqrt u\\,du\n=\\frac12\\cdot\\frac23\\big[u^{3/2}\\big]_1^2=\\frac{2\\sqrt2-1}{3}.\n$$\n\n如果忘了换上下限而又不回代，答案就会变成另一个量。另两个常用换元是三角换元（如 $\\sqrt{a^2-x^2}$ 令 $x=a\\sin\\theta$）与倒数换元（如 $\\int\\frac{1}{x^2+1}$ 相关类型），它们都是把代数式化成三角恒等式或标准形式。\n\n## 分部积分法\n\n乘积法则 $(uv)'=u'v+uv'$ 两边积分并移项，得到\n\n$$\n\\int u\\,dv=uv-\\int v\\,du.\n$$\n\n它的作用是：把一个积分转移到另一个积分上，希望后者更简单。选取 $u$ 的经验规则是“对数、反三角、代数、三角、指数”中排在前面的优先作 $u$，因为对数与反三角求导后变简单，而指数与三角适合被积进去。\n\n**例** 求 $\\int xe^x\\,dx$。取 $u=x$、$dv=e^x\\,dx$，则 $du=dx$、$v=e^x$，于是\n\n$$\n\\int xe^x\\,dx=xe^x-\\int e^x\\,dx=xe^x-e^x+C.\n$$\n\n定积分同理：$\\int_0^1xe^x\\,dx=\\big[xe^x-e^x\\big]_0^1=(e-e)-(0-1)=1$。若反过来取 $u=e^x$、$dv=x\\,dx$，会得到 $\\int xe^x dx=\\frac12x^2e^x-\\frac12\\int x^2e^x dx$，反而更复杂。再如 $\\int\\ln x\\,dx$，取 $u=\\ln x$、$dv=dx$，得 $\\int\\ln x\\,dx=x\\ln x-\\int x\\cdot\\frac1x\\,dx=x\\ln x-x+C$。有些积分（如 $\\int e^x\\sin x\\,dx$）分部两次后会回到原积分，移项解方程即可，这类技巧在后续学习中会反复出现。\n\n## 部分分式与代数化简\n\n有理函数 $\\frac{P(x)}{Q(x)}$ 的积分有系统办法：先做多项式除法使分子次数低于分母，再把分母因式分解，把分式拆成\n\n$$\n\\frac{A}{x-a},\\quad \\frac{A}{(x-a)^k},\\quad \\frac{Ax+B}{x^2+px+q}\n$$\n\n之和。第一类 $\\frac{A}{x-a}$ 以及第二类中 $k=1$ 的情形产生对数；$k\\ge2$ 时 $\\frac{A}{(x-a)^k}$ 的积分为 $\\frac{A}{1-k}(x-a)^{1-k}+C$，是负幂函数。最后一种（不可约二次因式）配方后产生对数与反正切。\n\n**例** 求 $\\int\\frac{1}{x^2-1}\\,dx$。因为 $\\frac{1}{x^2-1}=\\frac12\\left(\\frac1{x-1}-\\frac1{x+1}\\right)$，所以\n\n$$\n\\int\\frac{1}{x^2-1}\\,dx=\\frac12\\ln|x-1|-\\frac12\\ln|x+1|+C\n=\\frac12\\ln\\left|\\frac{x-1}{x+1}\\right|+C.\n$$\n\n一般地，设 $\\frac{2x+3}{(x-1)(x+2)}=\\frac{A}{x-1}+\\frac{B}{x+2}$，去分母得 $2x+3=A(x+2)+B(x-1)$；令 $x=1$ 得 $A=\\frac53$，令 $x=-2$ 得 $B=\\frac13$。积分便化为两个对数之和。注意：分子次数不低于分母时，必须先做除法；分母有重因式或不可约二次因式时，分解的形式也要相应调整。\n\n## 数值积分：当原函数写不出来时\n\n若原函数无法用初等函数表示，或者只是想要一个足够精确的数值，就用数值积分。**梯形公式**用梯形代替每段曲边梯形：把 $[a,b]$ 等分为 $n$ 段，步长 $h=\\frac{b-a}{n}$，\n\n$$\nT_n=h\\left[\\frac12f(a)+\\sum_{i=1}^{n-1}f(a+ih)+\\frac12f(b)\\right],\n$$\n\n误差满足 $|E_T|\\le\\frac{(b-a)^3}{12n^2}\\max|f''|$。**辛普森（Simpson）公式**用抛物线代替每小段曲线，要求 $n$ 为偶数：\n\n$$\nS_n=\\frac h3\\left[f(a)+4\\sum_{i\\ \\mathrm{odd}}f(a+ih)+2\\sum_{i\\ \\mathrm{even}}f(a+ih)+f(b)\\right],\n$$\n\n误差满足 $|E_S|\\le\\frac{(b-a)^5}{180n^4}\\max|f^{(4)}|$。式中两个求和都只对 $1\\le i\\le n-1$ 进行，且 $n$ 为偶数。两者都把区间越分越细来提升精度，而 Simpson 公式收敛更快。\n\n**例** 估计 $\\int_0^1e^{-x^2}\\,dx$。这个被积函数没有初等原函数。取 $n=2$、$h=0.5$，\n$$\nT_2=0.5\\left[\\frac12\\cdot1+e^{-0.25}+\\frac12e^{-1}\\right]\\approx0.73137,\n$$\n$$\nS_2=\\frac{0.5}{3}\\big[1+4e^{-0.25}+e^{-1}\\big]\\approx0.74718.\n$$\n真实值约为 $0.746824$。只用了三个函数值，Simpson 的误差约 $3.6\\times10^{-4}$，已经远小于梯形的约 $1.5\\times10^{-2}$，这个对比直观地说明了高阶方法的价值。\n\n## 积分的应用：面积、体积、弧长、功与平均值\n\n积分的应用可以概括为一句话：把要求的量切成微小的部分，每部分近似写成“密度 × 长度/面积/体积”，积分就是把这些部分加起来的极限。\n\n- **面积**：若在 $[a,b]$ 上 $f\\ge g$，两曲线之间的面积为 $\\int_a^b[f(x)-g(x)]\\,dx$。例如 $y=x$ 与 $y=x^2$ 在 $[0,1]$ 之间的面积是 $\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$。\n- **旋转体体积**：曲线 $y=f(x)$（$f\\ge0$）绕 $x$ 轴旋转，截面是半径 $f(x)$ 的圆盘，故 $V=\\pi\\int_a^b f(x)^2\\,dx$；若中空则用外半径平方减内半径平方。例如 $y=\\sqrt x$ 在 $[0,1]$ 上绕 $x$ 轴旋转所得体积为 $\\pi\\int_0^1x\\,dx=\\frac\\pi2$。取 $y=\\sqrt{R^2-x^2}$ 在 $[-R,R]$ 上积分，得到球体积 $\\pi\\int_{-R}^R(R^2-x^2)\\,dx=\\frac43\\pi R^3$。绕 $y$ 轴旋转时可以用圆柱壳公式 $V=2\\pi\\int_a^b x f(x)\\,dx$。\n- **弧长**：$y=f(x)$ 在 $[a,b]$ 上的弧长为 $\\int_a^b\\sqrt{1+f'(x)^2}\\,dx$。例如 $y=\\frac23x^{3/2}$ 在 $[0,1]$ 上，$f'(x)=\\sqrt x$，弧长 $=\\int_0^1\\sqrt{1+x}\\,dx=\\frac23(2\\sqrt2-1)$。\n- **功与平均值**：变力沿直线做功 $W=\\int_a^bF(x)\\,dx$；例如弹簧满足胡克定律 $F=kx$，拉伸 $d$ 所做的功为 $\\frac12kd^2$。函数在 $[a,b]$ 上的平均值为 $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$，例如 $\\sin x$ 在 $[0,\\pi]$ 上的平均值为 $\\frac{2}{\\pi}$。\n\n## 反常积分\n\n若积分区间无界，或被积函数在端点附近无界，就得到**反常积分**，其定义是正常积分的极限：\n\n$$\n\\int_a^\\infty f(x)\\,dx=\\lim_{t\\to\\infty}\\int_a^t f(x)\\,dx,\n\\qquad\n\\int_a^b f(x)\\,dx=\\lim_{t\\to b^-}\\int_a^t f(x)\\,dx.\n$$\n\n若极限存在且有限，称反常积分收敛，否则称发散。例如\n\n$$\n\\int_1^\\infty\\frac{1}{x^2}\\,dx=\\lim_{t\\to\\infty}\\left[-\\frac1x\\right]_1^t=1,\n\\qquad\n\\int_0^1\\frac{1}{\\sqrt x}\\,dx=\\lim_{t\\to0^+}\\big[2\\sqrt x\\big]_t^1=2.\n$$\n\n而 $\\int_1^\\infty\\frac1x\\,dx=\\lim_{t\\to\\infty}\\ln t=\\infty$ 发散。一般地，$\\int_1^\\infty x^{-p}\\,dx$ 当且仅当 $p>1$ 时收敛；$\\int_0^1x^{-p}\\,dx$ 当且仅当 $p<1$ 时收敛。被积函数变号或两端都有问题时，要拆成若干部分分别判断；$\\int_{-\\infty}^{\\infty}$ 型还要求两部分都收敛。注意 $\\int_{-1}^{1}\\frac1x\\,dx$ 并不等于 $0$：在 $0$ 两侧各自的积分都发散，即使按对称方式取极限得到“主值” $0$，反常积分本身仍不存在。\n\n## 常见误区\n\n- 换元时只换被积函数不换 $dx$，或定积分换元后忘记换上下限；三角换元最后没有回到原变量（不定积分时）。\n- 分部积分把符号写错，或选错了 $u$、$dv$，使积分越做越复杂；套用 $u$ 的优先级只是经验，不是定理。\n- 有理函数没有先检查“真分式”，或把重因式的分解形式写错；分解出的系数要靠恒等式确定，不能凭外形猜测。\n- 用梯形公式时忽略误差上界中的 $|f''|$ 与函数的光滑性；凹凸性符号也容易记反：在凹向上（凸，$f''>0$）的函数上梯形公式给出高估，在凹向下（$f''<0$）的函数上给出低估（例如 $x^2$ 与 $-x^2$ 在 $[0,1]$ 上）。对固定的 $C^2$ 被积函数，$n$ 增大时误差上界按 $1/n^2$ 缩小，但实际精度还受 $|f''|$、光滑性与舍入误差影响。Simpson 公式要求 $n$ 为偶数。\n- 面积不分上下曲线，旋转体不分绕哪条轴，或把“体积公式”里的半径用错；结果应检查是否为正、量纲是否正确。\n- 把 $\\infty$ 当成普通数直接代入；对 $\\int_{-\\infty}^{\\infty}$ 或含内部瑕点的反常积分不拆分就计算，或把“主值”当作积分值。\n\n到这里，积分的计算与应用已经成形。下一阶段我们要问一个更基本的问题：当求和的对象有无穷多项时，“和”究竟是什么意思？这会把我们引向级数、幂级数与 Taylor 展开。",
      "checks": [
        {
          "type": "single",
          "question": "计算定积分 $\\int_0^1x\\sqrt{1+x^2}\\,dx$，结果是哪一项？",
          "options": [
            "$\\frac{2\\sqrt2-1}{3}$",
            "$\\frac{2\\sqrt2+1}{3}$",
            "$2\\sqrt2-1$",
            "$\\frac{2\\sqrt2}{3}$"
          ],
          "answer": 0,
          "explanation": "令 $u=1+x^2$，则 $du=2x\\,dx$；$x=0$ 时 $u=1$，$x=1$ 时 $u=2$。原式 $=\\frac12\\int_1^2u^{1/2}\\,du=\\frac12\\cdot\\frac23\\big[u^{3/2}\\big]_1^2=\\frac13(2\\sqrt2-1)$。选项 B 把下限的贡献写成了加号；C 漏了系数 $\\frac13$；D 漏掉了减 $1$ 的那一项。",
          "id": "calculus2-2--check-1"
        },
        {
          "type": "input",
          "question": "计算反常积分 $\\int_1^{\\infty}\\frac{1}{x^2}\\,dx$，输入它的值（若发散请输入“发散”）。",
          "accepted": [
            "1",
            "1.0",
            "一"
          ],
          "placeholder": "输入积分的值",
          "explanation": "按定义，$\\int_1^{\\infty}x^{-2}\\,dx=\\lim_{t\\to\\infty}\\int_1^t x^{-2}\\,dx=\\lim_{t\\to\\infty}\\big[-\\frac1x\\big]_1^t=\\lim_{t\\to\\infty}(1-\\frac1t)=1$。作为对比，$\\int_1^{\\infty}\\frac1x\\,dx$ 发散。",
          "id": "calculus2-2--check-2"
        },
        {
          "type": "single",
          "question": "关于本课的积分技巧与数值方法，下列说法正确的是哪一项？",
          "options": [
            "定积分换元时，上下限应换成新变量对应的值，而且不必再回代原变量",
            "分部积分公式是 $\\int u\\,dv=uv+\\int v\\,du$",
            "每个初等函数都有初等原函数，只是有时很难找到",
            "对复合函数积分时，$\\int f(g(x))\\,dx$ 总可以直接令 $u=g(x)$ 化为 $\\int f(u)\\,du$"
          ],
          "answer": 0,
          "explanation": "A 正确：定积分换元同时换限，算出的是同一个数，不需要回代。B 的符号应为减号，即 $\\int u\\,dv=uv-\\int v\\,du$。C 错：$e^{-x^2}$、$\\frac{\\sin x}{x}$ 等没有初等原函数。D 错：必须凑出 $g'(x)\\,dx$，一般需要 $du=g'(x)\\,dx$ 才能换元。",
          "id": "calculus2-2--check-3"
        },
        {
          "type": "input",
          "question": "求曲线 $y=x$ 与 $y=x^2$ 在 $[0,1]$ 上所围区域的面积，输入精确值。",
          "accepted": [
            "1/6",
            "六分之一",
            "0.1667",
            "0.167"
          ],
          "placeholder": "输入面积",
          "explanation": "在 $[0,1]$ 上 $x\\ge x^2$，所以面积为 $\\int_0^1(x-x^2)\\,dx=\\big[\\frac{x^2}{2}-\\frac{x^3}{3}\\big]_0^1=\\frac12-\\frac13=\\frac16$。",
          "id": "calculus2-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "（1）求不定积分 $\\int xe^x\\,dx$；（2）计算定积分 $\\int_0^1xe^x\\,dx$。",
          "hint": "取 $u=x$、$dv=e^x\\,dx$，用分部积分；定积分求出原函数后代入上下限。",
          "solution": "（1）令 $u=x$、$dv=e^x\\,dx$，则 $du=dx$、$v=e^x$。由分部积分公式，$\\int xe^x\\,dx=xe^x-\\int e^x\\,dx=xe^x-e^x+C=e^x(x-1)+C$。验证：$(e^x(x-1))'=e^x(x-1)+e^x=xe^x$。（2）由基本定理，$\\int_0^1xe^x\\,dx=\\big[e^x(x-1)\\big]_0^1=e^1\\cdot0-e^0\\cdot(-1)=1$。负负得正，答案为 $1$。",
          "id": "calculus2-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "求 $\\int\\frac{2x+3}{(x-1)(x+2)}\\,dx$，并由此计算 $\\int_2^3\\frac{2x+3}{(x-1)(x+2)}\\,dx$。",
          "hint": "先把被积函数写成 $\\frac{A}{x-1}+\\frac{B}{x+2}$，去分母后比较系数或代入特殊值求 $A,B$；注意积分区间 $[2,3]$ 不含分母的零点。",
          "solution": "设 $\\frac{2x+3}{(x-1)(x+2)}=\\frac{A}{x-1}+\\frac{B}{x+2}$，去分母得 $2x+3=A(x+2)+B(x-1)$。令 $x=1$ 得 $5=3A$，故 $A=\\frac53$；令 $x=-2$ 得 $-1=-3B$，故 $B=\\frac13$。于是原积分 $=\\frac53\\ln|x-1|+\\frac13\\ln|x+2|+C$。在 $[2,3]$ 上 $x-1>0$、$x+2>0$，所以定积分为 $\\big[\\frac53\\ln(x-1)+\\frac13\\ln(x+2)\\big]_2^3=(\\frac53\\ln2+\\frac13\\ln5)-(\\frac53\\ln1+\\frac13\\ln4)$。由于 $\\ln1=0$、$\\ln4=2\\ln2$，化简得 $(\\frac53-\\frac23)\\ln2+\\frac13\\ln5=\\ln2+\\frac13\\ln5\\approx0.6931+0.5365=1.2296$。",
          "id": "calculus2-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）用圆盘法推导半径为 $R$ 的球体体积公式。（2）用 $n=2$ 的梯形公式与 Simpson 公式近似 $\\int_0^1e^{-x^2}\\,dx$，并与真实值 $0.746824$ 比较误差。",
          "hint": "（1）球是曲线 $y=\\sqrt{R^2-x^2}$ 在 $[-R,R]$ 上绕 $x$ 轴旋转所得，截面积为 $\\pi y^2$。（2）$n=2$ 时 $h=0.5$，节点为 $0,0.5,1$，函数值约为 $1,0.778801,0.367879$；注意 Simpson 公式中间节点的系数为 $4$。",
          "solution": "（1）在 $x$ 处垂直于 $x$ 轴的截面是半径 $y=\\sqrt{R^2-x^2}$ 的圆，面积为 $\\pi(R^2-x^2)$。由圆盘法，$V=\\pi\\int_{-R}^R(R^2-x^2)\\,dx=\\pi\\big[R^2x-\\frac{x^3}{3}\\big]_{-R}^R=\\pi\\big[(R^3-\\frac{R^3}{3})-(-R^3+\\frac{R^3}{3})\\big]=\\frac43\\pi R^3$。（2）$f(x)=e^{-x^2}$，$f(0)=1$，$f(0.5)=e^{-0.25}\\approx0.778801$，$f(1)=e^{-1}\\approx0.367879$。梯形公式：$T_2=0.5\\big[\\frac12\\cdot1+0.778801+\\frac12\\cdot0.367879\\big]\\approx0.731370$，误差约 $-0.015454$。Simpson 公式：$S_2=\\frac{0.5}{3}\\big[1+4\\cdot0.778801+0.367879\\big]\\approx0.747180$，误差约 $+0.000356$。Simpson 公式的误差约为梯形的四十三分之一，因为它的误差阶是 $h^4$ 而梯形是 $h^2$，在节点数相同的条件下精度高得多。",
          "id": "calculus2-2--exercise-3"
        }
      ],
      "takeaways": [
        "换元积分法逆用链式法则；定积分换元要同时更换上下限，算完不必回代。",
        "分部积分法逆用乘积法则，关键是选好 $u$ 与 $dv$，并注意相减的符号。",
        "有理函数先用部分分式分解；并非所有初等函数都有初等原函数，此时应借助数值方法或级数。",
        "梯形公式误差为 $O(h^2)$，Simpson 公式误差为 $O(h^4)$ 且要求 $n$ 为偶数；误差上界可用来选择步长。",
        "积分可用于面积、旋转体体积、弧长、功与平均值；反常积分用极限定义，$p$ 积分收敛性由 $p$ 与区间决定。"
      ],
      "furtherReading": [
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "积分技巧、数值积分与几何应用各成专节，例题与图示丰富，适合配套操练。"
        },
        {
          "title": "Calculus, Vol. 1: One-Variable Calculus, with an Introduction to Linear Algebra",
          "author": "Tom M. Apostol",
          "note": "对积分技巧、反常积分与应用的论述严格而有条理，适合想进一步理解收敛性条件的读者。"
        },
        {
          "title": "Numerical Analysis",
          "author": "Richard L. Burden, J. Douglas Faires",
          "note": "数值分析的标准入门教材，相关章节系统讲解梯形、Simpson 公式及误差估计，可配合本课数值积分部分阅读。"
        }
      ]
    },
    {
      "id": "series-1",
      "courseId": "infinite-series",
      "order": 1,
      "title": "级数收敛与判别法",
      "summary": "用部分和的极限定义级数收敛，掌握几何级数、p 级数与裂项求和，并运用比较、积分、比值、根值及交错级数判别法判断敛散性，区分绝对收敛与条件收敛。",
      "estimatedMinutes": 60,
      "objectives": [
        "用部分和的极限解释级数收敛，并说明为什么通项趋于零只是必要条件。",
        "计算几何级数、裂项级数的和，并用分组法证明调和级数发散。",
        "根据通项结构选用比较、极限比较、积分、比值或根值判别法，并说明条件。",
        "用莱布尼茨判别法判断交错级数收敛并估计余项，区分绝对收敛与条件收敛。"
      ],
      "content": "## 无穷多个数相加是什么意思\n\n“一尺之棰，日取其半，万世不竭。”把每天取下的长度加起来：\n\n$$\n\\frac12+\\frac14+\\frac18+\\cdots\n$$\n\n照直觉应当等于 $1$。但“无限次相加”不是有限加法的直接推广，我们必须先说清楚它到底指什么。更让人意外的是，级数\n\n$$\n1+\\frac12+\\frac13+\\frac14+\\cdots\n$$\n\n的每一项都趋于 $0$，它的和却无限增大。可见“越加越多”与“加出有限值”需要严格区分。\n\n办法是回到我们熟悉的极限：先只加前 $N$ 项，得到**部分和**\n\n$$\nS_N=\\sum_{n=1}^{N}a_n.\n$$\n\n若数列 $\\{S_N\\}$ 当 $N\\to\\infty$ 时趋于有限极限 $S$，就称级数 $\\sum_{n=1}^{\\infty}a_n$ **收敛**，并把这个极限定义为级数的和；否则称它**发散**。于是级数问题本质上就是部分和数列的极限问题。这一节我们关心的核心问题是：哪些级数收敛，哪些发散。\n\n## 几何级数与裂项级数\n\n**几何级数**是最基本的例子。对 $r\\neq1$，部分和为\n\n$$\nS_N=1+r+r^2+\\cdots+r^N=\\frac{1-r^{N+1}}{1-r}.\n$$\n\n当 $|r|<1$ 时 $r^{N+1}\\to0$，故 $S_N\\to\\frac1{1-r}$；当 $|r|\\ge1$ 时，$r^{N+1}$ 不趋于 $0$（或 $r=1$ 时 $S_N=N+1$），级数发散。因此\n\n$$\n\\sum_{n=0}^{\\infty}r^n=\\frac1{1-r}\\quad(|r|<1).\n$$\n\n特别地，$\\frac12+\\frac14+\\frac18+\\cdots=\\frac{1/2}{1-1/2}=1$。注意首项是 $a$ 时和为 $\\frac{a}{1-r}$，例如 $\\sum_{n=1}^\\infty\\frac{2}{3^n}=\\frac{2/3}{1-1/3}=1$。\n\n**裂项级数**靠抵消求和。例如\n\n$$\n\\sum_{n=1}^{\\infty}\\frac{1}{n(n+1)}\n=\\sum_{n=1}^{\\infty}\\left(\\frac1n-\\frac1{n+1}\\right).\n$$\n\n前 $N$ 项和为 $1-\\frac1{N+1}$，令 $N\\to\\infty$ 得和为 $1$。这种“中间项全部抵消、只剩首尾”的结构非常常见，关键在于把通项拆成两项之差。\n\n## 收敛的必要条件与调和级数\n\n**必要条件**：若 $\\sum a_n$ 收敛，则 $a_n\\to0$。因为 $a_n=S_n-S_{n-1}$，而两个部分和都趋于 $S$，其差趋于 $0$。它的逆否形式是常用的**发散判别法**：若 $a_n$ 不趋于 $0$，则级数发散。例如 $\\sum\\frac{n}{n+1}$ 的通项趋于 $1$，故发散；$\\sum(-1)^n$ 的通项不趋于 $0$，也发散。\n\n但反过来不成立。**调和级数** $\\sum\\frac1n$ 的通项趋于 $0$，级数却发散。证明只需按“块”分组：\n\n$$\n1+\\frac12+\\left(\\frac13+\\frac14\\right)+\\left(\\frac15+\\cdots+\\frac18\\right)+\\cdots\n$$\n\n把第 $k$ 块取为 $\\frac{1}{2^{k-1}+1}+\\cdots+\\frac{1}{2^k}$（$k\\ge2$），它含 $2^{k-1}$ 项，每项都不小于该块最后一项 $\\frac1{2^k}$，所以每块之和至少为 $2^{k-1}\\cdot\\frac1{2^k}=\\frac12$。块数无限，部分和便无界，因此调和级数发散。这个例子说明“项趋于零”只是必要条件，远非充分条件。\n\n## 非负项级数的判别法\n\n若 $a_n\\ge0$，部分和 $S_N$ 单调递增，于是它要么有界而收敛，要么无界而发散。围绕这一事实有一组判别法。\n\n**积分判别法**：若 $f$ 在 $[1,\\infty)$ 上连续、非负、单调递减，且 $f(n)=a_n$，则 $\\sum_{n=1}^{\\infty}a_n$ 收敛当且仅当反常积分 $\\int_1^{\\infty}f(x)\\,dx$ 收敛。理由来自面积比较：$f(n)\\le\\int_{n-1}^n f(x)\\,dx\\le f(n-1)$，所以部分和与积分相互控制。由此得到重要的 **$p$ 级数**：级数\n\n$$\n\\sum_{n=1}^{\\infty}\\frac1{n^p}\n$$\n\n当且仅当 $p>1$ 时收敛。$p=1$ 的调和级数发散，$p=2$ 的 $\\sum\\frac1{n^2}$ 收敛（其和将在后续课程中求出为 $\\frac{\\pi^2}{6}$）。积分判别法还能给出误差估计：若级数收敛，则余项 $R_N=\\sum_{n=N+1}^\\infty a_n$ 满足 $0\\le R_N\\le\\int_N^\\infty f(x)\\,dx$，这为“截断到多少项才够准”提供了依据。\n\n**比较判别法**：若从某项起 $0\\le a_n\\le b_n$，则 $\\sum b_n$ 收敛时 $\\sum a_n$ 收敛；$\\sum a_n$ 发散时 $\\sum b_n$ 发散。例如 $\\frac1{n^2+1}<\\frac1{n^2}$，故 $\\sum\\frac1{n^2+1}$ 收敛；而 $\\frac1{\\sqrt n}>\\frac1n$，故 $\\sum\\frac1{\\sqrt n}$ 发散。\n\n**极限比较判别法**：若 $a_n,b_n>0$，且 $\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=c\\in(0,\\infty)$，则两个级数同敛散。它把“量级比较”变成求极限。例如 $\\frac{1}{n^2+n}\\sim\\frac1{n^2}$，故收敛；$\\frac{1}{n+\\sqrt n}\\sim\\frac1n$，故发散。\n\n**比值判别法**：设 $a_n\\neq0$，$L=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|$。若 $L<1$ 则级数绝对收敛，$L>1$ 则发散，$L=1$ 时无法判定。例如 $\\sum\\frac{2^n}{n!}$ 的比值极限为 $\\frac{2}{n+1}\\to0$，故收敛；$\\sum\\frac{n!}{n^n}$ 的比值极限为 $\\left(\\frac{n}{n+1}\\right)^n\\to\\frac1e<1$，也收敛。\n\n**根值判别法**：若 $L=\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}$，结论与比值判别法相同（$L<1$ 绝对收敛，$L>1$ 发散，$L=1$ 失效）。对含 $n$ 次方的通项，它往往更快，例如 $\\sum\\left(\\frac{n}{2n+1}\\right)^n$ 的根值极限为 $\\frac12$，收敛。\n\n这些判别法各有适用场景：有阶乘或指数因子时优先比值，有一般 $n$ 次方时优先根值，能与 $p$ 级数或几何级数比出量级时优先比较，含对数或缺少简单比较对象时可试积分判别法。\n\n## 交错级数、绝对收敛与条件收敛\n\n通项变号的级数需要新的工具。**莱布尼茨判别法**说：若 $a_n\\ge0$ 单调递减且 $a_n\\to0$，则交错级数\n\n$$\n\\sum_{n=1}^{\\infty}(-1)^{n-1}a_n=a_1-a_2+a_3-a_4+\\cdots\n$$\n\n收敛，并且余项满足 $|R_N|\\le a_{N+1}$，即用前 $N$ 项近似时，误差不超过第一个被舍弃的项。原因可以用部分和来说明：$S_{2k}$ 递增、$S_{2k-1}$ 递减，且两者之差 $a_{2k}\\to0$，于是它们夹在同一个极限上。例如 $\\sum\\frac{(-1)^{n-1}}{n}$ 收敛，且前 $3$ 项之和 $1-\\frac12+\\frac13=\\frac56$ 与真实值的误差不超过 $\\frac14$。\n\n接下来区分两种收敛。若 $\\sum|a_n|$ 收敛，称 $\\sum a_n$ **绝对收敛**；若 $\\sum a_n$ 收敛而 $\\sum|a_n|$ 发散，称它**条件收敛**。由三角不等式，绝对收敛必收敛。交错调和级数 $\\sum\\frac{(-1)^{n-1}}{n}$ 是条件收敛的典型：它本身收敛，但去掉符号后的调和级数发散。\n\n绝对收敛与条件收敛的差别不是术语游戏。绝对收敛的级数可以任意改变求和次序而不改变和，也可以任意加括号；条件收敛的级数则不然：改变次序可能改变和，甚至使其发散。这就是“什么时候可以放心地重排各项”的答案。至于括号，收敛级数任意加括号不改变和，但**发散**级数不能靠加括号“变成收敛”：$1-1+1-1+\\cdots$ 按 $(1-1)+(1-1)+\\cdots$ 看像 $0$，原级数却并不收敛。判断收敛必须回到部分和的极限，不能先入为主地重组。\n\n## 判别策略与常见误区\n\n遇到一个级数，可按如下顺序检查：\n\n1. 通项是否趋于 $0$？若不趋于 $0$，直接判定发散。\n2. 是否为几何级数、$p$ 级数或可裂项的级数？是则用现成结论。\n3. 非负项：比较、极限比较、积分、比值、根值，按通项结构选用。\n4. 交错或变号：先检查绝对收敛（用正项判别法）；若不绝对收敛，再试莱布尼茨判别法或部分和。\n5. 若以上都失效，回到定义或其他更精细的方法。\n\n常见误区有：\n\n- 由 $a_n\\to0$ 断定级数收敛，调和级数是反例。\n- 把比较判别法用于变号级数，或比较时忘记最终要“从某项起”成立大小关系。\n- 比值或根值判别法得到 $L=1$ 仍强行下结论。此时既可能收敛也可能发散：$\\sum\\frac1{n^2}$ 与 $\\sum\\frac1n$ 的比值极限都是 $1$。\n- 对条件收敛级数随便**重排**（重排可能改变和，甚至使其发散）；保持原次序加括号则是安全的——任何收敛级数任意加括号都不改变和。不要把重排与加括号混为一谈。另：把 $\\sum(a_n+b_n)$ 当作 $\\sum a_n+\\sum b_n$ 时，必须检查两个级数是否都收敛。\n- 几何级数公式记错首项，或忽略条件 $|r|<1$；例如 $\\sum_{n=0}^\\infty2^n$ 发散，不能写成 $\\frac1{1-2}=-1$。\n\n下一课把级数与函数结合起来：让每一项都含有变量 $x$，研究幂级数在哪些 $x$ 处收敛，以及如何把它变成新的函数并用来近似计算。",
      "checks": [
        {
          "type": "single",
          "question": "关于级数的收敛性，下列说法正确的是哪一项？",
          "options": [
            "若 $a_n\\to0$，则 $\\sum a_n$ 一定收敛",
            "若 $\\sum a_n$ 收敛，则 $a_n\\to0$",
            "若 $\\sum|a_n|$ 收敛，则 $\\sum a_n$ 条件收敛",
            "比值判别法中若极限 $L=1$，则级数一定发散"
          ],
          "answer": 1,
          "explanation": "B 是收敛的必要条件：$a_n=S_n-S_{n-1}\\to S-S=0$。A 错，调和级数通项趋于 $0$ 却发散。C 错：$\\sum|a_n|$ 收敛时 $\\sum a_n$ 绝对收敛，不是条件收敛。D 错：$L=1$ 时无法判定，例如 $\\sum1/n^2$ 收敛、$\\sum1/n$ 发散，比值极限都为 $1$。",
          "id": "series-1--check-1"
        },
        {
          "type": "single",
          "question": "计算级数 $\\sum_{n=1}^{\\infty}\\frac{1}{n(n+1)}$ 的和。",
          "options": [
            "$\\frac12$",
            "$1$",
            "$2$",
            "发散"
          ],
          "answer": 1,
          "explanation": "通项裂项为 $\\frac1n-\\frac1{n+1}$，前 $N$ 项和 $S_N=1-\\frac1{N+1}$，令 $N\\to\\infty$ 得 $1$。该级数收敛，所以不是发散。",
          "id": "series-1--check-2"
        },
        {
          "type": "single",
          "question": "下列级数中，哪一个是收敛的？",
          "options": [
            "$\\sum_{n=1}^{\\infty}\\frac1{\\sqrt n}$",
            "$\\sum_{n=1}^{\\infty}\\frac1n$",
            "$\\sum_{n=1}^{\\infty}\\frac1{n^2}$",
            "$\\sum_{n=2}^{\\infty}\\frac1{\\ln n}$"
          ],
          "answer": 2,
          "explanation": "$p$ 级数 $\\sum1/n^p$ 当且仅当 $p>1$ 收敛，故 $\\sum1/n^2$ 收敛，$\\sum1/n$（$p=1$）与 $\\sum1/\\sqrt n$（$p=\\frac12$）发散。对 $n\\ge2$ 有 $\\ln n<n$，故 $\\frac1{\\ln n}>\\frac1n$，由比较判别法 $\\sum_{n=2}^\\infty\\frac1{\\ln n}$ 也发散。",
          "id": "series-1--check-3"
        },
        {
          "type": "input",
          "question": "交错级数 $\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}$ 收敛。用它的前 $3$ 项之和近似其和，误差的绝对值不超过多少？输入数值。",
          "accepted": [
            "1/4",
            "0.25",
            "四分之一"
          ],
          "placeholder": "输入误差上界",
          "explanation": "这是莱布尼茨型交错级数，$a_n=\\frac1n$ 单调递减趋于 $0$。用前 $N$ 项近似时，误差不超过第一个被舍弃项的绝对值，取 $N=3$ 得 $|R_3|\\le a_4=\\frac14$。",
          "id": "series-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求下列级数的和：（1）$\\sum_{n=1}^{\\infty}\\left(\\frac23\\right)^n$；（2）$\\sum_{n=1}^{\\infty}\\frac{1}{n(n+2)}$。",
          "hint": "（1）是首项为 $\\frac23$、公比为 $\\frac23$ 的几何级数；（2）把 $\\frac{1}{n(n+2)}$ 拆成 $\\frac12\\left(\\frac1n-\\frac1{n+2}\\right)$，写出前 $N$ 项和再看抵消后剩下什么。",
          "solution": "（1）首项 $a=\\frac23$，公比 $r=\\frac23$，满足 $|r|<1$，所以和为 $\\frac{a}{1-r}=\\frac{2/3}{1/3}=2$。（2）$\\frac{1}{n(n+2)}=\\frac12\\left(\\frac1n-\\frac1{n+2}\\right)$，于是前 $N$ 项和 $S_N=\\frac12\\left[\\left(1+\\frac12+\\cdots+\\frac1N\\right)-\\left(\\frac13+\\frac14+\\cdots+\\frac1{N+2}\\right)\\right]=\\frac12\\left(1+\\frac12-\\frac1{N+1}-\\frac1{N+2}\\right)$。令 $N\\to\\infty$，后两项趋于 $0$，得和为 $\\frac12\\cdot\\frac32=\\frac34$。",
          "id": "series-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "判断下列级数的敛散性，并写明所用的判别法：（1）$\\sum_{n=1}^{\\infty}\\frac{1}{n^2+1}$；（2）$\\sum_{n=1}^{\\infty}\\frac{1}{n+\\sqrt n}$；（3）$\\sum_{n=1}^{\\infty}\\frac{n!}{n^n}$。",
          "hint": "（1）与 $\\frac1{n^2}$ 比较；（2）与 $\\frac1n$ 作极限比较，或说明它大于某个常数倍的 $\\frac1n$；（3）含阶乘与 $n$ 次方，用比值判别法，注意 $\\left(\\frac{n}{n+1}\\right)^n\\to\\frac1e$。",
          "solution": "（1）对 $n\\ge1$，$0<\\frac1{n^2+1}<\\frac1{n^2}$，而 $\\sum\\frac1{n^2}$ 是 $p=2$ 的收敛 $p$ 级数，由比较判别法，原级数收敛。（2）$\\lim_{n\\to\\infty}\\frac{1/(n+\\sqrt n)}{1/n}=\\lim_{n\\to\\infty}\\frac{n}{n+\\sqrt n}=\\lim_{n\\to\\infty}\\frac{1}{1+1/\\sqrt n}=1\\in(0,\\infty)$，而调和级数发散，由极限比较判别法，原级数发散。（3）令 $a_n=\\frac{n!}{n^n}>0$，则 $\\frac{a_{n+1}}{a_n}=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!}=\\frac{n^n}{(n+1)^n}=\\left(\\frac{n}{n+1}\\right)^n\\to\\frac1e<1$，由比值判别法，原级数收敛。",
          "id": "series-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）用分组的方法证明调和级数 $\\sum_{n=1}^{\\infty}\\frac1n$ 发散。（2）判断级数 $\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}n}{n^2+1}$ 是绝对收敛、条件收敛还是发散，并写出理由。",
          "hint": "（1）从第三项起按 $2$ 项、$4$ 项、$8$ 项分组，说明每组之和至少为 $\\frac12$。（2）先看绝对值级数，它与 $\\sum\\frac1n$ 作极限比较；再看 $a_n=\\frac{n}{n^2+1}$ 是否单调递减趋于 $0$（可比较 $a_{n+1}$ 与 $a_n$，或对 $\\frac{x}{x^2+1}$ 求导）。",
          "solution": "（1）记 $H_N=\\sum_{n=1}^N\\frac1n$。对 $k\\ge2$，第 $k$ 组为 $\\frac1{2^{k-1}+1}+\\cdots+\\frac1{2^k}$，共 $2^{k-1}$ 项，每项不小于 $\\frac1{2^k}$，故该组之和不小于 $\\frac12$。于是 $H_{2^m}\\ge1+\\frac m2$（从 $1$ 之后有 $m$ 组），当 $m\\to\\infty$ 时无界，所以调和级数发散。（2）记 $a_n=\\frac{n}{n^2+1}>0$。先看绝对值级数 $\\sum a_n$：$\\lim_{n\\to\\infty}\\frac{a_n}{1/n}=\\lim_{n\\to\\infty}\\frac{n^2}{n^2+1}=1$，而 $\\sum\\frac1n$ 发散，故 $\\sum a_n$ 发散，原级数不绝对收敛。再判断 $a_n$ 是否单调递减且趋于 $0$：$a_{n+1}-a_n=\\frac{(n+1)(n^2+1)-n((n+1)^2+1)}{((n+1)^2+1)(n^2+1)}=\\frac{-n^2-n+1}{((n+1)^2+1)(n^2+1)}<0$ 对一切 $n\\ge1$ 成立，且 $a_n=\\frac{1/n}{1+1/n^2}\\to0$。由莱布尼茨判别法，原交错级数收敛。综上，它条件收敛。",
          "id": "series-1--exercise-3"
        }
      ],
      "takeaways": [
        "级数的和是部分和数列的极限；先定义收敛，再谈求和与运算。",
        "通项趋于零是收敛的必要条件而非充分条件；调和级数用分组法可证发散。",
        "几何级数、p 级数与裂项级数是基准；比较、积分、比值、根值判别法各有适用结构与失效情形。",
        "莱布尼茨判别法要求 $a_n$ 单调递减趋于零，余项绝对值不超过第一个被舍弃的项。",
        "绝对收敛保证可以任意重排；任何收敛级数保持原次序加括号都不改变和；条件收敛级数改变次序可能改变和，发散级数不能靠加括号“变成收敛”。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "对级数收敛、绝对收敛与重排问题的处理严格而清楚，适合在会判别之后追问“为什么可以这样做”。"
        },
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "以讨论方式讲解级数、绝对收敛与条件收敛，第 2 章相关部分可帮助把判别法放回分析学的框架中理解。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "各类判别法的标准例题与习题齐全，适合用来熟悉判别流程和书写规范。"
        }
      ]
    },
    {
      "id": "series-2",
      "courseId": "infinite-series",
      "order": 2,
      "title": "幂级数、Taylor 展开与逼近",
      "summary": "求幂级数的收敛半径与收敛区间，理解逐项求导、积分与一致收敛的作用，掌握常见函数的 Taylor 展开并用拉格朗日余项控制近似误差。",
      "estimatedMinutes": 60,
      "objectives": [
        "求幂级数的收敛半径与收敛区间，并单独判断端点处的敛散性。",
        "说明幂级数为何可以在收敛区间内逐项求导与积分，并能由几何级数生成常见展开。",
        "写出 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$\\arctan x$ 等函数的 Maclaurin 级数。",
        "用拉格朗日余项和交错级数估计误差，用级数求极限与近似值。"
      ],
      "content": "## 从“把函数写成级数”说起\n\n计算器是怎样算出 $\\sin 0.3$、$e^{0.1}$ 的？它并没有查一个无限精确的表，而是用有限次的加减乘除去逼近。上一课我们研究了常数项级数，现在让每一项都带上变量 $x$，级数就变成了函数：\n\n$$\n1+x+x^2+x^3+\\cdots=\\frac1{1-x}\\qquad(|x|<1).\n$$\n\n左边是无穷多项的和，右边是一个熟悉的函数；这个等式只在 $|x|<1$ 时成立。把函数表示为幂级数，意味着我们可以用多项式去逼近它、用逐项求导或积分来研究它，也可以用级数做数值计算。本课要把三件事说清楚：幂级数在什么范围内收敛，Taylor 展开是怎样构造出来的，以及近似时误差如何控制。\n\n## 幂级数与收敛半径\n\n形如\n\n$$\n\\sum_{n=0}^{\\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\\cdots\n$$\n\n的级数称为以 $a$ 为中心的**幂级数**；$a=0$ 时也就是 Maclaurin 级数。对固定的 $x$，它是上一课意义下的常数项级数。\n\n幂级数的收敛集合有非常整齐的形状。若它在某点 $x_0$ 收敛，则对满足 $|x-a|<|x_0-a|$ 的 $x$ 它绝对收敛，进而收敛；由此存在唯一的数 $R\\in[0,\\infty]$，称为**收敛半径**，使得 $|x-a|<R$ 时级数绝对收敛，$|x-a|>R$ 时发散。$R=0$ 表示只在 $x=a$ 处收敛，$R=\\infty$ 表示对所有实数收敛。在两个端点 $x=a\\pm R$ 处，级数可能收敛也可能发散，必须单独代入判断。\n\n若 $c_n\\neq0$ 且 $\\lim_{n\\to\\infty}\\left|\\frac{c_{n+1}}{c_n}\\right|=\\rho$ 存在（$\\rho$ 可以为 $0$ 或 $\\infty$），则 $R=\\frac1\\rho$；用根值判别法也可得到类似公式。\n\n**例** 求 $\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$ 的收敛区间。比值极限为 $\\frac{n}{n+1}\\to1$，故 $R=1$。在 $x=1$ 处是调和级数，发散；在 $x=-1$ 处是交错调和级数，收敛。所以收敛区间为 $[-1,1)$，注意它是一个半开区间。\n\n再如 $\\sum n!x^n$ 的比值含因子 $(n+1)|x|$，除 $x=0$ 外都趋于无穷，故 $R=0$；$\\sum\\frac{x^n}{n!}$ 的比值极限为 $\\frac{|x|}{n+1}\\to0$，故 $R=\\infty$。\n\n## 逐项求导与逐项积分\n\n在收敛区间内部，幂级数可以像多项式一样逐项求导与逐项积分，收敛半径不变：\n\n$$\n\\frac{d}{dx}\\sum_{n=0}^{\\infty}c_n(x-a)^n=\\sum_{n=1}^{\\infty}nc_n(x-a)^{n-1},\n$$\n$$\n\\int\\sum_{n=0}^{\\infty}c_n(x-a)^n\\,dx=\\sum_{n=0}^{\\infty}\\frac{c_n}{n+1}(x-a)^{n+1}+C.\n$$\n\n这不是对任意函数级数都成立的性质，它依赖于幂级数在收敛区间内部每个闭子区间上**一致收敛**。一致收敛保证“和的极限”与“极限的和”可以交换，从而保证逐项运算合法。\n\n由几何级数出发，可以生成出一批重要展开。对 $|x|<1$，有 $\\frac1{1-x}=\\sum_{n=0}^\\infty x^n$。两边求导得\n\n$$\n\\frac{1}{(1-x)^2}=\\sum_{n=1}^{\\infty}nx^{n-1}=\\sum_{n=0}^{\\infty}(n+1)x^n.\n$$\n\n把 $\\frac1{1+x}=\\sum_{n=0}^\\infty(-1)^nx^n$ 从 $0$ 到 $x$ 逐项积分，得\n\n$$\n\\ln(1+x)=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{n+1}}{n+1}\n=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}x^n}{n}\\qquad(|x|<1).\n$$\n\n右端在 $x=1$ 处是收敛的交错调和级数，而 $\\ln(1+x)$ 在 $1$ 处连续，因此由阿贝尔（Abel）定理，端点处也有 $\\ln2=1-\\frac12+\\frac13-\\cdots$。类似地，由 $\\frac1{1+x^2}=\\sum(-1)^nx^{2n}$ 逐项积分可得\n\n$$\n\\arctan x=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n+1}}{2n+1}\\qquad(|x|<1),\n$$\n\n它在 $x=\\pm1$ 也收敛，取 $x=1$ 便得到 $\\frac{\\pi}{4}=1-\\frac13+\\frac15-\\cdots$。\n\n## Taylor 级数与余项\n\n逐项求导的方法很有效，但并非每个函数都能从几何级数变出来。更一般的做法是：用一个 $n$ 次多项式去匹配函数在一点 $a$ 处的各阶导数。令\n\n$$\nT_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k,\n$$\n\n则逐次求导并代入 $x=a$ 可知 $T_n^{(k)}(a)=f^{(k)}(a)$（$0\\le k\\le n$）。$T_n$ 称为 $f$ 在 $a$ 处的 $n$ 阶 **Taylor 多项式**；当 $n\\to\\infty$ 时得到的级数称为 Taylor 级数，$a=0$ 时也称 Maclaurin 级数。系数里的 $k!$ 正是为了让求导时产生的阶乘被消掉。\n\n常用的 Maclaurin 展开如下：\n\n| 函数 | 级数 | 收敛范围 |\n| --- | --- | --- |\n| $e^x$ | $\\sum_{n=0}^\\infty\\frac{x^n}{n!}$ | 所有实数 |\n| $\\sin x$ | $\\sum_{n=0}^\\infty\\frac{(-1)^nx^{2n+1}}{(2n+1)!}$ | 所有实数 |\n| $\\cos x$ | $\\sum_{n=0}^\\infty\\frac{(-1)^nx^{2n}}{(2n)!}$ | 所有实数 |\n| $\\frac1{1-x}$ | $\\sum_{n=0}^\\infty x^n$ | $|x|<1$ |\n| $\\ln(1+x)$ | $\\sum_{n=1}^\\infty\\frac{(-1)^{n-1}x^n}{n}$ | $-1<x\\le1$ |\n| $\\arctan x$ | $\\sum_{n=0}^\\infty\\frac{(-1)^nx^{2n+1}}{2n+1}$ | $-1\\le x\\le1$ |\n| $(1+x)^\\alpha$ | $\\sum_{n=0}^\\infty\\binom{\\alpha}{n}x^n$ | $|x|<1$（$\\alpha$ 不是非负整数） |\n\n其中 $\\binom{\\alpha}{n}=\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}$。\n\n要谈“近似”，就必须谈误差。**拉格朗日余项**指出：若 $f$ 在 $a$ 与 $x$ 之间 $n+1$ 阶可导，则\n\n$$\nf(x)=T_n(x)+R_n(x),\\qquad R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1},\n$$\n\n其中 $c$ 介于 $a$ 与 $x$ 之间。余项公式把误差表示成“下一项的形状乘上一个有界的导数因子”，只要估计出 $f^{(n+1)}$ 在区间上的界，就能给出误差上界。\n\n## 用级数做近似与求极限\n\n**例** 用 $e^x$ 的 Maclaurin 级数计算 $e^{0.1}$，并估计误差。取 $n=3$：\n\n$$\nT_3(0.1)=1+0.1+\\frac{0.1^2}{2}+\\frac{0.1^3}{6}=1+0.1+0.005+0.0001667=1.1051667\\ldots\n$$\n\n余项中 $c\\in(0,0.1)$，故 $e^c<e^{0.1}<3$，于是\n\n$$\n|R_3(0.1)|=\\frac{e^c}{4!}\\cdot0.1^4<\\frac{3}{24}\\cdot10^{-4}=1.25\\times10^{-5}.\n$$\n\n所以 $e^{0.1}\\approx1.10517$，误差小于 $1.25\\times10^{-5}$。只用四项就得到五位小数的精度，这正是级数的威力。\n\n**例** 求极限 $\\lim_{x\\to0}\\frac{\\sin x-x}{x^3}$。直接代入是 $0/0$，用洛必达法则需要求三次导。改用级数：在 $x=0$ 附近\n\n$$\n\\sin x=x-\\frac{x^3}{6}+\\frac{x^5}{120}-\\cdots,\n$$\n\n所以分子为 $-\\frac{x^3}{6}+O(x^5)$，除以 $x^3$ 得 $-\\frac16+O(x^2)$，令 $x\\to0$ 得极限为 $-\\frac16$。这里用到了“收敛的幂级数可以与多项式一样做运算”，而余项 $O(x^5)$ 保证了除以 $x^3$ 后仍趋于 $0$。\n\n同样，Taylor 展开也解释了为什么在 $x=0$ 附近可以用 $T_n$ 代替 $f$：距离 $|x-a|$ 越小、阶数 $n$ 越高、$f^{(n+1)}$ 的界越小，余项就越小。若 $|x-a|$ 超出收敛半径，或者 $f$ 的导数增长很快，近似可能很差甚至无效。\n\n## 一致收敛：为什么可以逐项运算\n\n前面反复使用了“逐项求导与积分”。对幂级数，在收敛区间内的任意闭子区间上它一致收敛，所以这些操作合法；但对一般的函数项级数，仅有逐点收敛是不够的。例如 $f_n(x)=x^n$ 在 $[0,1]$ 上逐点收敛到“在 $[0,1)$ 上为 $0$、在 $1$ 处为 $1$”的函数，极限不连续，说明逐点收敛不保持连续性。一致收敛则要求足够多的项之后，所有 $x$ 同时被控制住，这才能保证连续性、逐项积分与逐项求导（后者还需导函数级数一致收敛）。对常数项级数，绝对收敛保证可以任意重排；对函数项级数，交换极限、积分与求和次序需要一致收敛（或相应的控制收敛等定理），仅有逐点绝对收敛一般不够。把这两类条件分开确认，是避免错误的关键。\n\n## 常见误区\n\n- 混淆收敛半径与收敛区间。$R=1$ 只说明内部 $(-1,1)$ 绝对收敛，两个端点要单独判断，可能得到 $(-1,1)$、$[-1,1)$、$(-1,1]$ 或 $[-1,1]$。\n- 把 Taylor 多项式与 Taylor 级数混为一谈，或认为 $f$ 的 Taylor 级数一定收敛到 $f$。$f(x)=e^{-1/x^2}$（$x\\neq0$）、$f(0)=0$ 在 $0$ 处各阶导数都存在且全为零，其 Maclaurin 级数恒为 $0$，但函数只在 $x=0$ 处与它相等。逐项求导法只对级数收敛到 $f$ 的情形有效。\n- 在收敛半径之外逐项求导或积分，或忘记端点处需要额外论证（如阿贝尔定理）；对 $\\frac1{1-x}$ 的级数代入 $x=1$ 更是直接得到 $1+1+1+\\cdots$（即 $\\sum_{n=0}^\\infty1$）这一发散级数。\n- 用交错级数的“下一项误差界”去估计非交错级数，或没有验证 $a_n$ 单调递减趋于零。\n- 忽略余项中的阶乘与 $(x-a)^{n+1}$ 的相互作用，误以为“展开项数多就一定更准”；在收敛区间边缘附近，余项可能很大。\n- 混淆不同中心：Taylor 级数可以在任意 $a$ 处展开，Maclaurin 级数只是 $a=0$ 的特例。\n\n级数是“用无穷逼近有限”的典型：幂级数把函数变成了可以逐项运算的对象，Taylor 展开则告诉我们这个对象的系数由各阶导数决定。下一阶段，我们把这套“局部线性化”的思想推广到多变量的情形。",
      "checks": [
        {
          "type": "single",
          "question": "幂级数 $\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$ 的收敛半径与收敛区间是下列哪一项？",
          "options": [
            "$R=1$，收敛区间为 $[-1,1]$",
            "$R=1$，收敛区间为 $[-1,1)$",
            "$R=1$，收敛区间为 $(-1,1]$",
            "$R=\\infty$，对所有实数收敛"
          ],
          "answer": 1,
          "explanation": "系数 $c_n=\\frac1n$，比值 $\\left|\\frac{c_{n+1}}{c_n}\\right|=\\frac{n}{n+1}\\to1$，故 $R=1$，内部 $(-1,1)$ 绝对收敛。$x=1$ 时为调和级数，发散；$x=-1$ 时为交错调和级数，由莱布尼茨判别法收敛。因此收敛区间为 $[-1,1)$。",
          "id": "series-2--check-1"
        },
        {
          "type": "single",
          "question": "$\\sin x$ 的 Maclaurin 级数的前三个非零项是下列哪一项？",
          "options": [
            "$x-\\frac{x^2}{2}+\\frac{x^3}{6}$",
            "$x-\\frac{x^3}{6}+\\frac{x^5}{120}$",
            "$1-\\frac{x^2}{2}+\\frac{x^4}{24}$",
            "$x+\\frac{x^3}{6}+\\frac{x^5}{120}$"
          ],
          "answer": 1,
          "explanation": "$\\sin x$ 的展开为 $\\sum_{n=0}^\\infty\\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots$，即 $x-\\frac{x^3}{6}+\\frac{x^5}{120}-\\cdots$。选项 C 是 $\\cos x$ 的展开；D 的符号应正负交替，因为 $\\sin x$ 的各阶导数在 $0$ 处循环取 $0,1,0,-1$。",
          "id": "series-2--check-2"
        },
        {
          "type": "input",
          "question": "用 $\\sin x$ 的 Maclaurin 级数求极限 $\\lim_{x\\to0}\\frac{\\sin x-x}{x^3}$，输入结果。",
          "accepted": [
            "-1/6",
            "−1/6",
            "-0.1667",
            "−0.1667",
            "负六分之一"
          ],
          "placeholder": "输入极限值",
          "explanation": "$\\sin x=x-\\frac{x^3}{6}+\\frac{x^5}{120}-\\cdots$，所以 $\\frac{\\sin x-x}{x^3}=-\\frac16+\\frac{x^2}{120}-\\cdots$，令 $x\\to0$ 得 $-\\frac16$。",
          "id": "series-2--check-3"
        },
        {
          "type": "input",
          "question": "用 $e^x$ 的 Maclaurin 级数计算 $e^{0.1}$，结果保留四位小数。",
          "accepted": [
            "1.1052",
            "1.10517"
          ],
          "placeholder": "输入近似值",
          "explanation": "$e^{0.1}=1+0.1+\\frac{0.1^2}{2}+\\frac{0.1^3}{6}+\\frac{0.1^4}{24}+\\cdots\\approx1+0.1+0.005+0.0001667+0.0000042=1.1051709$，保留四位小数为 $1.1052$。用 $T_3$ 即可保证误差小于 $1.25\\times10^{-5}$。",
          "id": "series-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求 $f(x)=\\ln(1+x)$ 的 Maclaurin 级数及其收敛区间，并由此计算 $\\ln1.1$（保留四位小数），估计截断误差。",
          "hint": "由 $\\frac1{1+x}=\\sum_{n=0}^\\infty(-1)^nx^n$ 从 $0$ 到 $x$ 逐项积分；在 $x=0.1$ 处得到交错级数，因此误差不超过第一个被舍弃项的绝对值。",
          "solution": "对 $|x|<1$，$\\frac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^nx^n$，从 $0$ 到 $x$ 逐项积分得 $\\ln(1+x)=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{n+1}}{n+1}=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}x^n}{n}$。$x=1$ 时为交错调和级数，收敛；$x=-1$ 时为调和级数，发散；故收敛区间为 $(-1,1]$。取 $x=0.1$：$\\ln1.1=0.1-\\frac{0.1^2}{2}+\\frac{0.1^3}{3}-\\frac{0.1^4}{4}+\\cdots=0.1-0.005+0.00033333-0.000025+\\cdots$。前四项之和为 $0.09530833$，这是单调递减趋于零的交错级数，余项绝对值不超过下一项 $\\frac{0.1^5}{5}=2\\times10^{-6}$，所以 $\\ln1.1\\approx0.0953$（四位小数），与真实值 $0.095310\\ldots$ 相符。",
          "id": "series-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用 $e^x$ 的 Maclaurin 级数计算 $e^{0.5}$，要求误差小于 $10^{-4}$。至少需要展开到 $x^5/5!$ 还是 $x^4/4!$？请用拉格朗日余项说明，并给出近似值。",
          "hint": "余项 $|R_n(0.5)|=\\frac{e^c}{(n+1)!}0.5^{n+1}$，其中 $0<c<0.5$，可用 $e^c<e^{0.5}<2$ 放大；分别检验 $n=4$ 与 $n=5$。",
          "solution": "由拉格朗日余项，$|R_n(0.5)|=\\frac{e^c}{(n+1)!}\\cdot0.5^{n+1}$，$0<c<0.5$，故 $e^c<e^{0.5}<2$。若 $n=4$，则 $|R_4(0.5)|<\\frac{2\\cdot0.5^5}{120}=\\frac{0.0625}{120}\\approx5.2\\times10^{-4}>10^{-4}$，不能保证要求；若 $n=5$，则 $|R_5(0.5)|<\\frac{2\\cdot0.5^6}{720}=\\frac{0.03125}{720}\\approx4.3\\times10^{-5}<10^{-4}$，满足要求。因此至少展开到 $x^5/5!$ 项，即取 $T_5$：$e^{0.5}\\approx1+0.5+\\frac{0.5^2}{2}+\\frac{0.5^3}{6}+\\frac{0.5^4}{24}+\\frac{0.5^5}{120}=1+0.5+0.125+0.0208333+0.0026042+0.0002604\\approx1.64870$。真实值 $e^{0.5}\\approx1.6487213$，误差约 $2.3\\times10^{-5}$，与估计一致。",
          "id": "series-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）用级数求极限 $\\lim_{x\\to0}\\frac{\\cos x-1+\\frac{x^2}{2}}{x^4}$。（2）由 $\\frac{1}{1+x^2}$ 的展开逐项积分推导 $\\arctan x$ 的 Maclaurin 级数，并说明 $\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}=\\frac{\\pi}{4}$。",
          "hint": "（1）写出 $\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}-\\cdots$，代入分子后除以 $x^4$。（2）先说明 $\\frac{1}{1+x^2}=\\sum(-1)^nx^{2n}$ 在 $|x|<1$ 成立，积分得级数；$x=1$ 时用莱布尼茨判别法说明收敛，再用阿贝尔定理或连续性取极限。",
          "solution": "（1）$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}-\\frac{x^6}{720}+\\cdots$，所以分子 $=\\frac{x^4}{24}-\\frac{x^6}{720}+\\cdots$，除以 $x^4$ 得 $\\frac{1}{24}-\\frac{x^2}{720}+\\cdots$，令 $x\\to0$ 得极限 $\\frac{1}{24}$。（2）对 $|x|<1$，$\\frac{1}{1+x^2}=\\sum_{n=0}^{\\infty}(-1)^nx^{2n}$。从 $0$ 到 $x$ 逐项积分得 $\\arctan x=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n+1}}{2n+1}$，收敛半径仍为 $1$。当 $x=1$ 时右端为 $\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{2n+1}$，通项绝对值 $\\frac{1}{2n+1}$ 单调递减趋于 $0$，由莱布尼茨判别法收敛。由于 $\\arctan x$ 在 $x=1$ 连续，阿贝尔定理给出该级数的和等于 $\\arctan1=\\frac{\\pi}{4}$。注意在 $x=1$ 处这是条件收敛，不能把“收敛半径内绝对收敛”的结论直接推广到端点。",
          "id": "series-2--exercise-3"
        }
      ],
      "takeaways": [
        "幂级数在收敛半径内部绝对收敛，端点需单独判断；收敛区间可能半开、全开或全闭。",
        "收敛区间内部可逐项求导与积分，依据是一致收敛；端点处要额外论证（如阿贝尔定理）。",
        "Taylor 多项式用 $\\frac{f^{(k)}(a)}{k!}$ 匹配各阶导数，拉格朗日余项由下一阶导数和 $(x-a)^{n+1}$ 控制。",
        "熟记 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$\\arctan x$ 与二项式级数，可用于求极限和数值近似。",
        "Taylor 级数未必收敛到原函数；逐点收敛也不足以交换极限、积分与求和，一致收敛才是可靠依据。"
      ],
      "furtherReading": [
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "Taylor 级数、余项估计与一致收敛相关章节论证细致，适合想弄清“级数何时真正代表函数”的读者。"
        },
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "第 6 章讨论函数项级数与一致收敛，能帮助理解为什么逐项求导、积分需要一致收敛这一条件。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "幂级数、Taylor 多项式与误差估计部分例题充足，适合练习展开与近似计算。"
        }
      ]
    },
    {
      "id": "multivar-1",
      "courseId": "multivariable-calculus",
      "order": 1,
      "title": "多元函数、偏导与梯度",
      "summary": "从等高线与多元极限出发，理解偏导数、可微与切平面，掌握链式法则、方向导数与梯度，并会用 Hessian 判别法和拉格朗日乘数法求多元极值。",
      "estimatedMinutes": 65,
      "objectives": [
        "用等高线描述二元函数，判断多元极限是否存在并解释与一元的差别。",
        "计算一阶、二阶偏导数，区分偏导存在、连续与可微。",
        "求切平面与全微分，并用多元链式法则和隐函数公式求导。",
        "计算方向导数与梯度，说明梯度与最速上升方向、等高线的关系。",
        "用 Hessian 判别法分类临界点，并用拉格朗日乘数法求解约束极值。"
      ],
      "content": "## 从一元到多元：函数、图像与等高线\n\n把一张平面地图放在桌上，每一点 $(x,y)$ 都有一个海拔高度 $z=f(x,y)$，这就得到了一个二元函数。二元函数的定义域是平面上的一个区域，图像是三维空间中的一张曲面；它不再是“一条曲线”，变化可以发生在各个方向上。\n\n直接看三维曲面有时不够方便，地图更常用**等高线**：把满足 $f(x,y)=c$ 的点连成曲线。例如 $f(x,y)=x^2+y^2$ 的等高线是同心圆，函数在原点取最小值 $0$，图像是开口向上的旋转抛物面；$f(x,y)=xy$ 的等高线在 $c\\ne0$ 时是双曲线（$c=0$ 时退化为两条坐标轴），原点附近是“马鞍”形的：沿直线 $y=x$ 上升，沿 $y=-x$ 下降，而沿两条坐标轴函数值恒为零。在同组等高线的间距下，等高线越密，说明垂直穿过它们的梯度方向函数变化越快。\n\n要研究多元函数，我们仍需回答一元微积分的三个问题：极限与连续、变化率、以及极值。只是这一次，每一处都要问“沿哪个方向”。\n\n## 多元极限与连续\n\n设 $f$ 在点 $(a,b)$ 附近有定义。若当 $(x,y)$ 以**任意方式**趋近 $(a,b)$ 时，$f(x,y)$ 都趋于同一个数 $L$，就称 $f$ 在 $(a,b)$ 处有极限 $L$。当极限存在时，沿任何路径趋近所得的极限都相同；反之，只要找到两条路径得到不同的极限，就可以断定极限不存在。\n\n例如 $f(x,y)=\\frac{xy}{x^2+y^2}$（原点处另行定义或暂不定义）。沿直线 $y=mx$ 趋近原点：\n\n$$\nf(x,mx)=\\frac{mx^2}{x^2+m^2x^2}=\\frac{m}{1+m^2},\n$$\n\n这个值随 $m$ 的不同而不同，所以原点处的极限不存在。注意，只检验沿几条路径相同不能证明极限存在；例如 $f(x,y)=\\frac{xy^2}{x^2+y^4}$ 沿所有直线都趋于 $0$，但沿抛物线 $x=y^2$ 有 $f(y^2,y)=\\frac{y^4}{2y^4}=\\frac12$，极限仍不存在。极限的严格定义需要控制点 $(x,y)$ 到 $(a,b)$ 的距离，而不仅仅是各自坐标的接近。\n\n若 $\\lim_{(x,y)\\to(a,b)}f(x,y)=f(a,b)$，则称 $f$ 在 $(a,b)$ 处连续。连续函数的和、积、商（分母非零处）与复合仍连续；初等函数在其定义域内的点处连续。\n\n## 偏导数与高阶偏导\n\n**偏导数**是把其他变量暂时冻结后的一元导数。对二元函数 $f$：\n\n$$\n\\frac{\\partial f}{\\partial x}(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h},\\qquad\n\\frac{\\partial f}{\\partial y}(a,b)=\\lim_{k\\to0}\\frac{f(a,b+k)-f(a,b)}{k}.\n$$\n\n$\\frac{\\partial f}{\\partial x}$ 表示固定 $y$ 时，$z$ 随 $x$ 的变化率，几何上是曲面在 $y=b$ 的截线在点处的切线斜率；$\\frac{\\partial f}{\\partial y}$ 同理。计算时并不需要新规则：对 $x$ 求偏导就把 $y$ 当作常数用一元法则，反之亦然。例如\n\n$$\nf(x,y)=x^2y+e^{xy},\\qquad\nf_x=2xy+ye^{xy},\\qquad f_y=x^2+xe^{xy}.\n$$\n\n再求导得到二阶偏导 $f_{xx},f_{xy},f_{yx},f_{yy}$。若这些混合偏导在某点附近连续，则求导次序无关：$f_{xy}=f_{yx}$。这是**克莱罗（Clairaut）定理**，也是多数计算中默认成立的事实。对上面的 $f$，\n\n$$\nf_{xy}=\\frac{\\partial}{\\partial y}(2xy+ye^{xy})=2x+e^{xy}+xye^{xy}=f_{yx}.\n$$\n\n必须强调：**偏导数存在并不推出函数连续**。$f(x,y)=\\frac{xy}{x^2+y^2}$（$f(0,0)=0$）的两个偏导数在原点都等于 $0$（沿坐标轴上函数恒为零），但前面已经看到它在原点不连续。偏导数只考察两个坐标方向的变化，无法控制沿斜方向的剧烈起伏。\n\n## 可微、切平面与链式法则\n\n对多元函数，真正合适的“可导”概念是**可微**。称 $f$ 在 $(a,b)$ 处可微，如果\n\n$$\nf(a+\\Delta x,b+\\Delta y)-f(a,b)=f_x(a,b)\\Delta x+f_y(a,b)\\Delta y+o\\!\\left(\\sqrt{\\Delta x^2+\\Delta y^2}\\right),\n$$\n\n即函数的增量可以用线性部分加一个高阶小量逼近。可微必连续；偏导数连续（$C^1$）则可微。此时曲面在点 $(a,b,f(a,b))$ 处有**切平面**\n\n$$\nz=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b),\n$$\n\n它的法向量可取 $(f_x(a,b),f_y(a,b),-1)$ 或 $(-f_x(a,b),-f_y(a,b),1)$。例如 $z=x^2+y^2$ 在 $(1,2)$ 处 $f=5$、$f_x=2$、$f_y=4$，切平面为 $z=5+2(x-1)+4(y-2)=2x+4y-5$。当 $(x,y)$ 很接近 $(1,2)$ 时，用切平面上的值代替 $z$ 就得到线性近似，误差由二阶偏导控制。\n\n多元复合函数有对应的**链式法则**。设 $z=f(x,y)$ 在 $(x,y)$ 处可微，而 $x=x(t)$、$y=y(t)$ 在 $t$ 处可导，则\n\n$$\n\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}.\n$$\n\n更一般地，若 $f$ 在 $(x,y)$ 处可微，且 $x=x(s,t)$、$y=y(s,t)$ 对 $s$ 的偏导存在，则 $\\frac{\\partial z}{\\partial s}=f_x\\frac{\\partial x}{\\partial s}+f_y\\frac{\\partial y}{\\partial s}$，对 $t$ 同理。记忆方法是“画依赖树，沿每条路径乘起来再相加”。例如 $z=x^2+y^2$，$x=\\cos t$，$y=\\sin t$，则\n\n$$\n\\frac{dz}{dt}=2x(-\\sin t)+2y(\\cos t)=0,\n$$\n\n与 $z=\\cos^2t+\\sin^2t=1$ 为常数一致。\n\n隐函数求导也有多元版本：若 $F$ 在点 $(x_0,y_0,z_0)$ 附近连续可微、$F(x_0,y_0,z_0)=0$ 且 $F_z(x_0,y_0,z_0)\\neq0$，则在该点附近可解出 $z=z(x,y)$，且（以下偏导均在对应的点处取值）\n\n$$\n\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}.\n$$\n\n例如 $x^2+y^2+z^2=9$ 在 $z\\neq0$ 处给出 $z_x=-\\frac{x}{z}$，与直接对上半球面求导一致。\n\n## 方向导数与梯度\n\n如果只沿某个单位方向 $u=(u_1,u_2)$ 移动，变化率就是**方向导数**\n\n$$\nD_uf(a,b)=\\lim_{t\\to0}\\frac{f(a+tu_1,b+tu_2)-f(a,b)}{t}.\n$$\n\n当 $f$ 在 $(a,b)$ 处可微时，把 $(tu_1,tu_2)$ 代入可微的定义，就得到\n\n$$\nD_uf(a,b)=f_x(a,b)u_1+f_y(a,b)u_2=\\nabla f(a,b)\\cdot u,\n$$\n\n其中 $\\nabla f=(f_x,f_y)$ 称为**梯度**。于是方向导数就是梯度在方向 $u$ 上的投影。由柯西不等式，$|\\nabla f\\cdot u|\\le|\\nabla f|$，且：\n\n- 当 $u$ 取 $\\nabla f$ 的方向时，方向导数达到最大值 $|\\nabla f|$，这是函数上升最快的方向；\n- 当 $u$ 取 $-\\nabla f$ 的方向时，方向导数最小（下降最快）；\n- 当 $u$ 与 $\\nabla f$ 垂直时，方向导数为 $0$，这正沿着等高线的切线方向。\n\n因此梯度垂直于等高线，并且指向函数值增大的方向。例如 $f(x,y)=x^2+3y^2$ 在 $(1,1)$ 处 $\\nabla f=(2,6)$，最大方向导数为 $|\\nabla f|=\\sqrt{40}=2\\sqrt{10}$，方向为 $\\frac{1}{\\sqrt{10}}(1,3)$；沿等高线 $x^2+3y^2=4$ 的切线方向 $\\frac{1}{\\sqrt{10}}(3,-1)$ 走，方向导数为 $0$。梯度还给出了等高线与切平面的法向：曲面 $z=f(x,y)$ 在点处的法向量是 $(f_x,f_y,-1)$。这就是为什么梯度在优化中如此核心：沿着梯度走，函数上升最快。\n\n## 多元极值与拉格朗日乘数法\n\n若 $f$ 在内部点 $(a,b)$ 处可微并取得局部极值，则 $\\nabla f(a,b)=0$。满足 $\\nabla f(a,b)=0$ 的点称为**驻点**（也常称临界点）；此外，$f$ 在该点不可微时也可能取得极值，需要单独检查（例如 $f(x,y)=\\sqrt{x^2+y^2}$ 在原点取得极小值但不可微）。和一元情形一样，驻点只是候选，需要用二阶信息分类。以下设 $f$ 二阶连续可微，记二阶偏导矩阵（Hessian 矩阵）的行列式\n\n$$\nD=f_{xx}f_{yy}-f_{xy}^2.\n$$\n\n在 $f_x=f_y=0$ 的点处：\n\n- 若 $D>0$ 且 $f_{xx}>0$，则是局部极小点；\n- 若 $D>0$ 且 $f_{xx}<0$，则是局部极大点；\n- 若 $D<0$，则是鞍点；\n- 若 $D=0$，判别法失效，需要其他方法。\n\n**例** 求 $f(x,y)=x^3-3x+y^2$ 的临界点并分类。$f_x=3x^2-3=0$ 得 $x=\\pm1$，$f_y=2y=0$ 得 $y=0$。$f_{xx}=6x$、$f_{yy}=2$、$f_{xy}=0$，故 $D=12x$。在 $(1,0)$ 处 $D=12>0$、$f_{xx}=6>0$，是局部极小点，$f(1,0)=-2$；在 $(-1,0)$ 处 $D=-12<0$，是鞍点。这个例子也说明多元极值可以同时存在极大、极小之外的鞍点，这是新现象。\n\n约束条件下的极值要用**拉格朗日乘数法**。设 $f,g$ 连续可微。要优化 $f(x,y)$，同时满足约束 $g(x,y)=c$，并且 $\\nabla g\\neq0$，则极值点满足\n\n$$\n\\nabla f=\\lambda\\nabla g,\\qquad g(x,y)=c.\n$$\n\n几何理由是：在最优的约束点，等高线 $f=k$（$k$ 为 $f$ 在该点的值，即极值）与约束曲线 $g=c$ 相切，否则可以沿约束曲线继续移动到更大的 $f$；而两条曲线的法向量分别是 $\\nabla f$ 与 $\\nabla g$，相切意味着它们平行。\n\n**例** 在 $x+y=10$ 下求 $xy$ 的最大值（$x,y>0$）。令 $f=xy$、$g=x+y$，则 $\\nabla f=(y,x)=\\lambda(1,1)$，故 $x=y=\\lambda$，再由约束得 $x=y=5$，最大值为 $25$。当 $x\\to0^+$ 或 $x\\to10^-$ 时乘积趋于 $0$，所以在 $x=5$ 处确实取得最大值。拉格朗日乘数法给出的只是必要条件，仍需结合约束的端点行为或二阶条件确认它是最大值。\n\n## 常见误区\n\n- 认为两个偏导数存在就足以推出连续或可微。$\\frac{xy}{x^2+y^2}$ 在原点偏导数为零，却不连续。\n- 用“沿几条直线趋近极限相同”来证明多元极限存在。必须考虑所有路径；沿抛物线的反例正是为此而设。\n- 把偏导数与方向导数混淆。偏导只沿坐标轴方向；一般方向的变化率由梯度与方向向量的点积给出。\n- 把梯度方向当作“指向最近的极大值点”。梯度只表示局部的上升最快方向，沿梯度走未必直接到达极值点。\n- 在只有 $D=0$ 时仍用二阶判别法下结论；或忘记检查约束极值的边界与整个可行域上的比较。\n- 默认 $f_{xy}=f_{yx}$ 总成立；它需要混合偏导连续。拉格朗日乘数法也要求 $\\nabla g\\neq0$，否则约束可能退化。\n\n下一课将把“一元累积”推广到高维：二重积分、变量替换的 Jacobian，以及线积分、面积分与三大积分定理。",
      "checks": [
        {
          "type": "single",
          "question": "关于多元函数的极限、连续与可微，下列说法正确的是哪一项？",
          "options": [
            "若 $f(x,y)$ 在 $(0,0)$ 处的两个偏导数都存在，则 $f$ 在 $(0,0)$ 处连续",
            "若 $f$ 在 $(0,0)$ 处可微，则 $f$ 在 $(0,0)$ 处连续",
            "若 $(x,y)$ 沿所有直线趋近 $(0,0)$ 时 $f$ 的极限都相同，则 $f$ 在 $(0,0)$ 处极限存在",
            "梯度方向是函数值下降最快的方向"
          ],
          "answer": 1,
          "explanation": "可微推出连续，B 正确。A 错：$f(x,y)=\\frac{xy}{x^2+y^2}$（原点处取 $0$）在原点两个偏导数均为 $0$，但函数不连续。C 错：$f(x,y)=\\frac{xy^2}{x^2+y^4}$ 沿所有直线趋于 $0$，沿抛物线 $x=y^2$ 却趋于 $\\frac12$。D 错：梯度方向是上升最快的方向，下降最快的方向是负梯度方向。",
          "id": "multivar-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $f(x,y)=x^2y+e^{xy}$，则 $f_y(1,0)$ 等于多少？",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$e$"
          ],
          "answer": 2,
          "explanation": "对 $y$ 求偏导时把 $x$ 当常数：$f_y=x^2+xe^{xy}$。代入 $x=1,y=0$ 得 $f_y(1,0)=1+1\\cdot e^0=2$。若误把 $x^2y$ 对 $y$ 的导数写成 $x^2$ 之外的项，或把 $e^{xy}$ 对 $y$ 的导数写成 $e^{xy}$ 而漏掉因子 $x$，就会得到错误选项。",
          "id": "multivar-1--check-2"
        },
        {
          "type": "single",
          "question": "设 $f(x,y)=x^2+3y^2$。在点 $(1,1)$ 处，沿单位方向的方向导数最大值是多少？",
          "options": [
            "$2\\sqrt{10}$",
            "$\\sqrt{10}$",
            "$8$",
            "$2\\sqrt2$"
          ],
          "answer": 0,
          "explanation": "$\\nabla f=(2x,6y)$，在 $(1,1)$ 处为 $(2,6)$，模长 $\\sqrt{4+36}=\\sqrt{40}=2\\sqrt{10}$。方向导数的最大值就是梯度的模长，在方向 $\\frac{(2,6)}{2\\sqrt{10}}=\\frac{1}{\\sqrt{10}}(1,3)$ 上取得。",
          "id": "multivar-1--check-3"
        },
        {
          "type": "input",
          "question": "在约束 $x+y=10$ 下，求 $xy$ 的最大值，输入该最大值。",
          "accepted": [
            "25"
          ],
          "placeholder": "输入最大值",
          "explanation": "令 $f=xy$、$g=x+y$。由 $\\nabla f=\\lambda\\nabla g$ 得 $(y,x)=\\lambda(1,1)$，所以 $x=y$；再由约束得 $x=y=5$，$f=25$。也可由 $xy\\le\\left(\\frac{x+y}{2}\\right)^2=25$ 直接看出。",
          "id": "multivar-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $f(x,y)=x^3y^2+\\sin(xy)$。求 $f_x$、$f_y$、$f_{xy}$ 与 $f_{yx}$，并验证混合偏导相等。",
          "hint": "对 $x$ 求偏导时把 $y$ 当常数，反之亦然；$\\sin(xy)$ 对 $x$ 求导得 $y\\cos(xy)$。求 $f_{xy}$ 时对 $f_x$ 再对 $y$ 求导，注意 $y\\cos(xy)$ 要用乘积法则。",
          "solution": "$f_x=3x^2y^2+y\\cos(xy)$，$f_y=2x^3y+x\\cos(xy)$。再求混合偏导：$f_{xy}=\\frac{\\partial}{\\partial y}\\big(3x^2y^2+y\\cos(xy)\\big)=6x^2y+\\cos(xy)-xy\\sin(xy)$；$f_{yx}=\\frac{\\partial}{\\partial x}\\big(2x^3y+x\\cos(xy)\\big)=6x^2y+\\cos(xy)-xy\\sin(xy)$。两者相等。这里各二阶偏导都是连续函数，符合克莱罗定理；若混合偏导不连续，相等性未必成立。",
          "id": "multivar-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "求曲面 $z=x^2+2y^2$ 在点 $(1,1,3)$ 处的切平面方程，并用它近似 $z$ 在 $(1.02,0.99)$ 处的值，与真实值比较。",
          "hint": "切平面为 $z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$；先算 $f(1,1)$、$f_x(1,1)$、$f_y(1,1)$。",
          "solution": "$f(1,1)=1+2=3$，$f_x=2x$、$f_y=4y$，故 $f_x(1,1)=2$、$f_y(1,1)=4$。切平面为 $z=3+2(x-1)+4(y-1)$，即 $z=2x+4y-3$。在 $(1.02,0.99)$ 处，$\\Delta x=0.02$、$\\Delta y=-0.01$，近似值为 $3+2(0.02)+4(-0.01)=3.00$。真实值 $f(1.02,0.99)=1.02^2+2\\cdot0.99^2=1.0404+1.9602=3.0006$，误差约 $6\\times10^{-4}$，与增量平方同阶，符合可微定义中高阶小量的预期。",
          "id": "multivar-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）求 $f(x,y)=x^4+y^4-4xy$ 的所有临界点，并用 Hessian 判别法分类。（2）用拉格朗日乘数法求 $f(x,y)=x^2+y^2$ 在约束 $x+2y=5$ 下的最小值，并说明其几何意义。",
          "hint": "（1）由 $f_x=4x^3-4y=0$、$f_y=4y^3-4x=0$ 得 $y=x^3$ 与 $x=y^3$，消元得到 $x=x^9$；二阶偏导为 $f_{xx}=12x^2$、$f_{yy}=12y^2$、$f_{xy}=-4$。（2）解 $\\nabla f=\\lambda\\nabla g$ 与约束方程，比较候选点；几何上这是原点到直线 $x+2y=5$ 的最短距离的平方。",
          "solution": "（1）$f_x=4x^3-4y=0\\Rightarrow y=x^3$；$f_y=4y^3-4x=0\\Rightarrow x=y^3$。代入得 $x=x^9$，即 $x(x^8-1)=0$，所以 $x=0,\\pm1$，对应临界点为 $(0,0)$、$(1,1)$、$(-1,-1)$。二阶偏导 $f_{xx}=12x^2$、$f_{yy}=12y^2$、$f_{xy}=-4$，故 $D=144x^2y^2-16$。在 $(0,0)$ 处 $D=-16<0$，是鞍点。在 $(1,1)$ 与 $(-1,-1)$ 处 $D=144-16=128>0$ 且 $f_{xx}=12>0$，都是局部极小点，极小值 $f=1+1-4=-2$。（2）令 $f=x^2+y^2$、$g=x+2y$。由 $\\nabla f=\\lambda\\nabla g$ 得 $(2x,2y)=\\lambda(1,2)$，即 $x=\\frac{\\lambda}{2}$、$y=\\lambda$，所以 $y=2x$。代入约束 $x+2(2x)=5$ 得 $x=1$、$y=2$，此时 $f=5$。几何上，直线 $x+2y=5$ 到原点的距离为 $\\frac{|5|}{\\sqrt{1^2+2^2}}=\\sqrt5$，距离平方为 $5$，垂足正是 $(1,2)$；拉格朗日条件 $\\nabla f\\parallel\\nabla g$ 表示以原点为圆心的圆与该直线相切。",
          "id": "multivar-1--exercise-3"
        }
      ],
      "takeaways": [
        "等高线把二元函数降到平面：其疏密反映坡度，梯度垂直于等高线并指向函数增大的方向。",
        "多元极限要求所有路径趋近都得到同一值；沿直线相同不足以证明极限存在。",
        "偏导数把其他变量固定，偏导存在既不推出连续也不推出可微；可微则必连续，并有切平面与全微分。",
        "梯度方向是局部最速上升方向，模长是最大方向导数；链式法则沿依赖路径相乘再相加。",
        "多元极值先在可微点中求驻点（临界点），再用 Hessian 行列式分类；不可微点需单独检查；约束极值用拉格朗日乘数法，但所得只是候选，需再比较。"
      ],
      "furtherReading": [
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "偏导数、方向导数、梯度与拉格朗日乘数法部分图示和例题丰富，适合配合本课做系统练习。"
        },
        {
          "title": "Calculus, Vol. 2: Multi-Variable Calculus and Linear Algebra, with Applications to Differential Equations and Probability",
          "author": "Tom M. Apostol",
          "note": "对多元函数的极限、可微性与极值给出更严格的论述，适合作为下一阶段的深化读物。"
        },
        {
          "title": "Calculus on Manifolds",
          "author": "Michael Spivak",
          "note": "篇幅短小但抽象，适合在熟悉本课计算后进一步理解多元微积分的统一框架，不建议作为第一本教材。"
        }
      ]
    },
    {
      "id": "multivar-2",
      "courseId": "multivariable-calculus",
      "order": 2,
      "title": "重积分、向量场与三大积分定理",
      "summary": "把累积推广到高维：用累次积分与 Jacobian 计算二重、三重积分，理解线积分、通量、散度与旋度，并掌握 Green、Stokes 与 Gauss 三大积分定理的定向与用法。",
      "estimatedMinutes": 70,
      "objectives": [
        "用累次积分计算矩形与一般区域上的二重积分，并会交换积分次序。",
        "用极坐标、柱坐标与球坐标计算积分，解释 Jacobian 的几何意义。",
        "计算向量场的线积分与通量，判断保守场并说明单连通条件的作用。",
        "叙述并使用 Green、Stokes 与 Gauss 定理，注意边界定向并解释三者的一致性。"
      ],
      "content": "## 从“不均匀薄片的质量”说起\n\n一块薄片占据平面区域 $D$，每一点的面密度 $\\rho(x,y)$ 不相同，总质量怎么算？和一元的情形一样，把区域切成许多小块，每块质量近似为“该点密度 × 小块面积”，求和再取极限，就得到**二重积分**\n\n$$\n\\iint_D \\rho(x,y)\\,dA=\\lim\\sum_i \\rho(x_i^*,y_i^*)\\,\\Delta A_i.\n$$\n\n当 $\\rho\\ge0$ 时，它也等于曲面 $z=\\rho(x,y)$ 下方、区域 $D$ 上方的体积；当 $\\rho$ 变号时，积分表示带符号的体积。把“小面积”换成“小体积”就得到三重积分。这一课的第一部分研究如何计算这些高维积分；第二部分把积分从“区域上的累积”推广到“沿曲线、沿曲面的累积”，并介绍连接它们的三大定理：Green、Stokes 与 Gauss。\n\n## 二重积分与累次积分\n\n在矩形 $[a,b]\\times[c,d]$ 上，如果 $f$ 连续，**富比尼（Fubini）定理**允许我们把二重积分写成累次积分：\n\n$$\n\\iint_R f(x,y)\\,dA=\\int_a^b\\left(\\int_c^d f(x,y)\\,dy\\right)dx\n=\\int_c^d\\left(\\int_a^b f(x,y)\\,dx\\right)dy.\n$$\n\n例如 $\\iint_{[0,1]\\times[0,2]}(x+y)\\,dA=\\int_0^1(2x+2)\\,dx=3$。对一般区域，关键是写出正确的积分限。若 $D$ 由 $a\\le x\\le b$、$g_1(x)\\le y\\le g_2(x)$ 给出，则\n\n$$\n\\iint_D f(x,y)\\,dA=\\int_a^b\\int_{g_1(x)}^{g_2(x)}f(x,y)\\,dy\\,dx.\n$$\n\n例如 $D$ 是三角形 $0\\le y\\le x\\le1$，则\n\n$$\n\\iint_D x\\,dA=\\int_0^1\\int_0^x x\\,dy\\,dx=\\int_0^1x^2\\,dx=\\frac13.\n$$\n\n也可以交换次序：$0\\le y\\le1$、$y\\le x\\le1$，于是 $\\int_0^1\\int_y^1 x\\,dx\\,dy=\\int_0^1\\frac{1-y^2}{2}\\,dy=\\frac13$，结果一致。交换积分次序是重要的技巧：有时一种次序算不出来，另一种却很容易，但要重新画出区域、正确改写积分限。\n\n**极坐标**是处理圆对称区域的标准工具。令 $x=r\\cos\\theta$、$y=r\\sin\\theta$，则面积元\n\n$$\ndA=r\\,dr\\,d\\theta,\n$$\n\n多出的因子 $r$ 来自扇形小块的面积。例如单位圆盘 $x^2+y^2\\le1$ 上的积分\n\n$$\n\\iint_D e^{-(x^2+y^2)}\\,dA=\\int_0^{2\\pi}\\int_0^1e^{-r^2}r\\,dr\\,d\\theta\n=2\\pi\\cdot\\frac12(1-e^{-1})=\\pi(1-e^{-1}).\n$$\n\n若漏掉面积元中的 $r$，会得到 $2\\pi\\int_0^1e^{-r^2}\\,dr$；若保留 $r$ 但漏掉换元 $u=r^2$ 产生的 $\\frac12$，才会得到 $2\\pi(1-e^{-1})$。两者都是需要避免的错误。极坐标特别适合被积函数含 $x^2+y^2$、区域为圆、扇形或圆环的情形。\n\n## 变量替换与 Jacobian\n\n极坐标是更一般的变量替换的特例。本课在常见情形下使用变量替换公式：变换 $x=x(u,v)$、$y=y(u,v)$ 连续可微（$C^1$），在区域内部除退化集外一一，边界分段光滑。此时小矩形的面积被拉伸或压缩了因子 $|J|$，其中\n\n$$\nJ=\\frac{\\partial(x,y)}{\\partial(u,v)}\n=\\det\\begin{pmatrix}x_u&x_v\\\\ y_u&y_v\\end{pmatrix}.\n$$\n\n于是\n\n$$\n\\iint_D f(x,y)\\,dx\\,dy=\\iint_{D'}f(x(u,v),y(u,v))\\,|J|\\,du\\,dv.\n$$\n\n在一般公式中取 $(u,v)=(r,\\theta)$，由 $x=r\\cos\\theta$、$y=r\\sin\\theta$ 可算得 $J=r$。**雅可比行列式的绝对值**衡量面积元的局部伸缩；$J=0$ 处变换退化，需要单独留意。一维换元中 $dx=g'(u)\\,du$ 的 $|g'(u)|$ 正是这里的 $|J|$ 在低维的对应物（$g'$ 可负，而面积伸缩非负）。\n\n三重积分也有相应公式。柱坐标下 $dV=r\\,dr\\,d\\theta\\,dz$；球坐标下，若 $\\rho$ 是到原点的距离、$\\varphi$ 是与正 $z$ 轴的夹角、$\\theta$ 是方位角，\n\n$$\nx=\\rho\\sin\\varphi\\cos\\theta,\\quad y=\\rho\\sin\\varphi\\sin\\theta,\\quad z=\\rho\\cos\\varphi,\n\\qquad dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta.\n$$\n\n例如半径为 $R$ 的球体体积为\n\n$$\n\\int_0^{2\\pi}\\int_0^\\pi\\int_0^R\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\n=2\\pi\\cdot2\\cdot\\frac{R^3}{3}=\\frac43\\pi R^3.\n$$\n\n## 向量场与线积分\n\n现在让积分的对象动起来。向量场 $\\mathbf F(x,y,z)=(P,Q,R)$ 在每一点给出一个向量，可以想象成流体的速度场或力场。沿有向曲线 $C$ 的**线积分**\n\n$$\n\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_C P\\,dx+Q\\,dy+R\\,dz\n$$\n\n在 $\\mathbf F$ 是力场时表示所做的功；若 $\\mathbf F$ 是速度场，它表示沿曲线的流量积分，曲线闭合时称为**环流**。若曲线由 $\\mathbf r(t)$，$a\\le t\\le b$ 参数化，则\n\n$$\n\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt.\n$$\n\n例如 $\\mathbf F=(-y,x)$ 沿单位圆 $\\mathbf r(t)=(\\cos t,\\sin t)$、$0\\le t\\le2\\pi$ 逆时针一圈：\n\n$$\n\\oint_C\\mathbf F\\cdot d\\mathbf r\n=\\int_0^{2\\pi}\\big((-\\sin t)(-\\sin t)+\\cos t\\cos t\\big)\\,dt\n=\\int_0^{2\\pi}1\\,dt=2\\pi.\n$$\n\n若 $\\mathbf F=\\nabla f$ 是某个标量函数的梯度，则称它是**保守场**，此时线积分只依赖起点与终点：\n\n$$\n\\int_C\\nabla f\\cdot d\\mathbf r=f(B)-f(A),\n$$\n\n与路径无关。在平面单连通区域上（直观上，区域内任意闭曲线都可在区域内连续收缩为一点，即“没有洞”），若 $P,Q$ 具有连续偏导数，则 $\\mathbf F=(P,Q)$ 为保守场的判据是 $Q_x=P_y$（即旋度为零）。例如 $\\mathbf F=(2xy,x^2)=\\nabla(x^2y)$，从 $(0,0)$ 到 $(1,2)$ 的线积分等于 $x^2y\\big|_{(0,0)}^{(1,2)}=2$，不必知道走哪条路。但要小心：$Q_x=P_y$ 只在**单连通**区域上足够。$\\mathbf F=\\frac{(-y,x)}{x^2+y^2}$ 在去掉原点的平面上旋度为零，绕单位圆一周的环流却是 $2\\pi\\neq0$，所以它不是保守场；“挖去一个洞”的区域不再单连通，正是原因所在。\n\n## 通量、散度与旋度\n\n沿闭曲线的线积分衡量“沿曲线转动的趋势”；**通量**则衡量向量场穿过曲线的多少。对逆时针的闭曲线 $C$，向外法向的通量为\n\n$$\n\\oint_C\\mathbf F\\cdot\\mathbf n\\,ds=\\oint_C P\\,dy-Q\\,dx.\n$$\n\n对于三维向量场，**散度**与**旋度**定义为\n\n$$\n\\operatorname{div}\\mathbf F=P_x+Q_y+R_z,\n$$\n$$\n\\operatorname{curl}\\mathbf F=\\big(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y\\big).\n$$\n\n散度描述某点是源还是汇（净流出的密度），旋度描述某点附近环绕的强度；二维情形 $\\operatorname{curl}\\mathbf F$ 只看 $z$ 分量 $Q_x-P_y$。散度定理与 Stokes 定理正是把“边界上的积分”与“内部的散度/旋度积分”联系起来。\n\n## 三大积分定理\n\n以下三个定理默认涉及的边界或曲面分段光滑，向量场有足够正则性（例如 Green 定理中的 $P,Q$ 有连续偏导，Stokes 与 Gauss 定理中的 $\\mathbf F$ 有连续偏导）；带洞区域的内边界取向也要相应处理。\n\n**格林（Green）定理**：设 $D$ 是平面区域，边界 $C=\\partial D$ 取正向（逆时针，区域在左侧），$P,Q$ 有连续偏导，则\n\n$$\n\\oint_C P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA.\n$$\n\n它的通量形式是 $\\oint_C P\\,dy-Q\\,dx=\\iint_D(P_x+Q_y)\\,dA$。例如对 $\\mathbf F=(-y,x)$，$Q_x-P_y=2$，单位圆盘上二重积分为 $2\\pi$，恰等于上一节直接算出的环流 $2\\pi$。\n\n**斯托克斯（Stokes）定理**：设 $S$ 是有向曲面，边界 $\\partial S$ 的方向与曲面法向满足右手定则，则\n\n$$\n\\oint_{\\partial S}\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\operatorname{curl}\\mathbf F)\\cdot\\mathbf n\\,dS.\n$$\n\n**高斯（Gauss）散度定理**：设 $V$ 是空间区域，边界 $\\partial V$ 取外法向，则\n\n$$\n\\iint_{\\partial V}\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_V\\operatorname{div}\\mathbf F\\,dV.\n$$\n\n例如 $\\mathbf F=(x,y,z)$ 在单位球上，$\\operatorname{div}\\mathbf F=3$，故通量为 $3\\cdot\\frac43\\pi=4\\pi$；直接验证：球面上 $\\mathbf F\\cdot\\mathbf n=(x,y,z)\\cdot(x,y,z)=1$，球面面积为 $4\\pi$，两者一致。再如 $\\mathbf F=(-y,x,0)$ 在上半球面 $z=\\sqrt{1-x^2-y^2}$ 上，$\\operatorname{curl}\\mathbf F=(0,0,2)$，$\\iint_S 2n_z\\,dS=2\\times$（投影圆盘面积）$=2\\pi$，与沿赤道逆时针的环流相同，这验证了 Stokes 定理。\n\n这三个定理本质上是同一句话：**边界上的积分等于内部导数的积分**。微积分基本定理 $\\int_a^b f'=f(b)-f(a)$ 是它们的一维原型；Green 定理是 Stokes 定理在平面上的特殊形式，而散度定理则把“环量-旋度”换成了“通量-散度”。方向与定向至关重要：Green 要求逆时针，Gauss 要求外法向，Stokes 要求边界方向与法向成右手系，符号错了整个结果就会反号。\n\n## 常见误区\n\n- 极坐标下漏掉面积元中的 $r$；柱坐标、球坐标的体积元也常记错。最稳妥的办法是从 Jacobian 重新算一遍。\n- 变量替换时忘记取 Jacobian 的绝对值，或把行列式的行写反；交换区域与积分次序时没有重画区域、改错积分限。\n- 把 Green 定理用在没有验证偏导连续、边界方向不对或不规则区域上；对带“洞”的区域直接套用还要注意内边界的定向。\n- 认为“旋度为零”就能推出保守场。$\\frac{(-y,x)}{x^2+y^2}$ 在去掉原点的平面上旋度为零却有非零环流，问题出在区域不是单连通的。\n- 混淆环量与通量：$\\oint P\\,dx+Q\\,dy$ 与 $\\oint P\\,dy-Q\\,dx$ 是两个不同的积分，分别对应旋度与散度。\n- 在 Stokes 与 Gauss 定理中忽略定向：散度定理必须用外法向，Stokes 的边界方向必须与曲面法向成右手系。\n- 把线积分与路径无关当成无条件成立；只有保守场（或在区域内存在全局势函数）才与路径无关。\n\n下一阶段，我们将用积分与导数描述随时间演化的系统，即常微分方程，把“变化率”与“累积”真正合在一起使用。",
      "checks": [
        {
          "type": "single",
          "question": "设 $D$ 为三角形区域 $0\\le y\\le x\\le1$，则 $\\iint_Dx\\,dA$ 等于多少？",
          "options": [
            "$\\frac16$",
            "$\\frac13$",
            "$\\frac12$",
            "$1$"
          ],
          "answer": 1,
          "explanation": "先对 $y$ 积分：$\\int_0^1\\int_0^xx\\,dy\\,dx=\\int_0^1x^2\\,dx=\\frac13$。交换次序也可验证：$\\int_0^1\\int_y^1x\\,dx\\,dy=\\int_0^1\\frac{1-y^2}{2}\\,dy=\\frac13$。",
          "id": "multivar-2--check-1"
        },
        {
          "type": "single",
          "question": "设 $D$ 为单位圆盘 $x^2+y^2\\le1$，则 $\\iint_De^{-(x^2+y^2)}\\,dA$ 等于哪一项？",
          "options": [
            "$\\pi(1-e^{-1})$",
            "$2\\pi(1-e^{-1})$",
            "$\\frac{\\pi}{2}(1-e^{-1})$",
            "$\\pi e^{-1}$"
          ],
          "answer": 0,
          "explanation": "用极坐标，$dA=r\\,dr\\,d\\theta$，故原式 $=\\int_0^{2\\pi}\\int_0^1e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\big[-\\frac12e^{-r^2}\\big]_0^1=2\\pi\\cdot\\frac12(1-e^{-1})=\\pi(1-e^{-1})$。选项 B 是正确值的两倍，通常来自把 $\\int_0^1e^{-r^2}r\\,dr$ 误算为 $1-e^{-1}$（漏掉换元产生的 $\\frac12$）；若完全不写面积元中的 $r$，得到的是 $2\\pi\\int_0^1e^{-r^2}dr$，也不是正确值。",
          "id": "multivar-2--check-2"
        },
        {
          "type": "single",
          "question": "关于向量场与三大积分定理，下列说法正确的是哪一项？",
          "options": [
            "在平面单连通区域上，若 $P,Q$ 有连续偏导数且 $Q_x=P_y$，则 $\\mathbf F=(P,Q)$ 是保守场",
            "格林公式中边界曲线的正向规定为顺时针方向",
            "散度定理把边界上的环流与内部的旋度积分联系起来",
            "向量场 $\\mathbf F=\\frac{(-y,x)}{x^2+y^2}$ 在去掉原点的平面上是保守场，因为其旋度为零"
          ],
          "answer": 0,
          "explanation": "A 是平面保守场的判据（要求区域单连通）。B 错：Green 公式中边界取逆时针正向。C 错：联系环流与旋度积分的是 Stokes 定理；散度定理联系的是通量与散度积分。D 错：该场在去掉原点的平面上旋度为零，但绕单位圆的环流为 $2\\pi\\neq0$，区域有洞，不是保守场。",
          "id": "multivar-2--check-3"
        },
        {
          "type": "input",
          "question": "求向量场 $\\mathbf F=(x,y,z)$ 通过单位球面（取外侧）的通量，输入结果（可含 $\\pi$）。",
          "accepted": [
            "4π",
            "4pi",
            "4*pi",
            "4 pi",
            "12.566",
            "12.57"
          ],
          "placeholder": "输入通量",
          "explanation": "由散度定理，通量 $=\\iiint_V\\operatorname{div}\\mathbf F\\,dV=\\iiint_V 3\\,dV=3\\cdot\\frac43\\pi=4\\pi$。直接验证：单位球面上外法向 $\\mathbf n=(x,y,z)$，$\\mathbf F\\cdot\\mathbf n=x^2+y^2+z^2=1$，乘以球面面积 $4\\pi$ 也得 $4\\pi$。",
          "id": "multivar-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "计算：（1）$\\iint_{[0,1]\\times[0,2]}(x+y)\\,dA$；（2）$\\iint_D(2x+y)\\,dA$，其中 $D$ 由 $0\\le x\\le1$、$0\\le y\\le x$ 给出。",
          "hint": "矩形上先对 $y$ 后对 $x$ 积分；三角形区域先对 $y$ 积分，上限是 $x$，再对 $x$ 从 $0$ 到 $1$ 积分。",
          "solution": "（1）$\\iint_{[0,1]\\times[0,2]}(x+y)\\,dA=\\int_0^1\\left(\\int_0^2(x+y)\\,dy\\right)dx=\\int_0^1(2x+2)\\,dx=\\big[x^2+2x\\big]_0^1=3$。（2）$\\iint_D(2x+y)\\,dA=\\int_0^1\\int_0^x(2x+y)\\,dy\\,dx=\\int_0^1\\big[2xy+\\frac{y^2}{2}\\big]_{y=0}^{y=x}dx=\\int_0^1\\left(2x^2+\\frac{x^2}{2}\\right)dx=\\frac52\\int_0^1x^2\\,dx=\\frac52\\cdot\\frac13=\\frac56$。",
          "id": "multivar-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "（1）用极坐标计算 $\\iint_D(x^2+y^2)\\,dA$，其中 $D$ 为单位圆盘 $x^2+y^2\\le1$。（2）设变换 $x=u+v$、$y=u-v$，求 Jacobian $J=\\frac{\\partial(x,y)}{\\partial(u,v)}$，并求由 $0\\le u\\le1$、$0\\le v\\le1$ 映成的区域面积。",
          "hint": "（1）$x^2+y^2=r^2$，面积元为 $r\\,dr\\,d\\theta$，故被积式变为 $r^3\\,dr\\,d\\theta$。（2）$J$ 是 $2\\times2$ 行列式 $\\det\\begin{pmatrix}x_u&x_v\\\\y_u&y_v\\end{pmatrix}$；面积伸缩因子是 $|J|$。",
          "solution": "（1）$\\iint_D(x^2+y^2)\\,dA=\\int_0^{2\\pi}\\int_0^1r^2\\cdot r\\,dr\\,d\\theta=2\\pi\\cdot\\frac14=\\frac{\\pi}{2}$。（2）$x_u=1$、$x_v=1$、$y_u=1$、$y_v=-1$，所以 $J=\\det\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}=-1-1=-2$，$|J|=2$。因此面积元 $dA=|J|\\,du\\,dv=2\\,du\\,dv$，单位正方形 $0\\le u,v\\le1$ 的像的面积为 $\\iint2\\,du\\,dv=2$。几何上该变换把 $uv$ 平面中的正方形旋转并拉伸成面积为 $2$ 的菱形。",
          "id": "multivar-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "分别用三大定理计算：（1）Green：$\\oint_C(x^2-y)\\,dx+(x+y^2)\\,dy$，其中 $C$ 为单位圆，取逆时针方向。（2）Stokes：$\\oint_C(-y\\,dx+x\\,dy)$，其中 $C$ 为单位圆（逆时针），取上半单位球面为 $S$。（3）Gauss：$\\mathbf F=(x^3,y^3,z^3)$ 通过单位球面（外侧）的通量。",
          "hint": "（1）$P=x^2-y$、$Q=x+y^2$，算 $Q_x-P_y$，在单位圆盘上积分。（2）$\\operatorname{curl}\\mathbf F=(0,0,2)$，$\\iint_S2n_z\\,dS$ 等于 $2$ 乘以上半球在 $xy$ 平面上的投影面积。（3）$\\operatorname{div}\\mathbf F=3(x^2+y^2+z^2)$，用球坐标积分，$dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$。",
          "solution": "（1）$P=x^2-y$、$Q=x+y^2$，故 $Q_x-P_y=1-(-1)=2$。单位圆盘面积为 $\\pi$，由 Green 定理，原积分 $=\\iint_D2\\,dA=2\\pi$。（2）$\\mathbf F=(-y,x,0)$，$\\operatorname{curl}\\mathbf F=(0,0,2)$。上半单位球面的边界是单位圆，取从上方看的逆时针方向，与法向成右手系。由 Stokes 定理，环流 $=\\iint_S2n_z\\,dS=2\\times$（上半球在 $xy$ 平面上的投影面积）$=2\\pi$。直接参数化单位圆也可验证：$\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi$。（3）$\\operatorname{div}\\mathbf F=3(x^2+y^2+z^2)=3\\rho^2$。由 Gauss 定理，通量 $=\\iiint_V3\\rho^2\\,dV=3\\int_0^{2\\pi}\\int_0^{\\pi}\\int_0^1\\rho^4\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta=3\\cdot2\\pi\\cdot2\\cdot\\frac15=\\frac{12\\pi}{5}$。",
          "id": "multivar-2--exercise-3"
        }
      ],
      "takeaways": [
        "二重、三重积分是黎曼和的极限，可用累次积分计算；交换次序必须重新确定积分限。",
        "极坐标面积元 $dA=r\\,dr\\,d\\theta$，球坐标体积元 $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$；一般变换的面积伸缩由 $|J|$ 给出。",
        "线积分 $\\int_C\\mathbf F\\cdot d\\mathbf r$ 衡量功或环流；保守场与路径无关，单连通区域上可由 $Q_x=P_y$ 判定。",
        "散度刻画源汇密度，旋度刻画环流密度；零旋度在有洞区域不一定推出保守。",
        "Green、Stokes、Gauss 定理都是“边界积分等于内部导数积分”，使用时必须确认方向与其适用条件。"
      ],
      "furtherReading": [
        {
          "title": "Vector Calculus",
          "author": "Jerrold E. Marsden, Anthony J. Tromba",
          "note": "向量微积分的标准教材，对线积分、曲面积分与三大定理的几何与物理解释完整，适合系统学习。"
        },
        {
          "title": "Div, Grad, Curl, and All That: An Informal Text on Vector Calculus",
          "author": "H. M. Schey",
          "note": "以直观和物理图像讲解散度、旋度与三大定理，篇幅不长，适合在学完计算后加深理解。"
        },
        {
          "title": "Calculus: Early Transcendentals",
          "author": "James Stewart",
          "note": "重积分与向量微积分部分例题、图示和习题丰富，适合巩固计算与定向判断。"
        }
      ]
    },
    {
      "id": "ode-1",
      "courseId": "differential-equations",
      "order": 1,
      "title": "一阶方程与建模",
      "summary": "理解微分方程、初值问题与方向场，掌握可分离变量方程和一阶线性方程的积分因子法，并会用指数增长、牛顿冷却、混合与 logistic 模型描述实际系统的演化。",
      "estimatedMinutes": 65,
      "objectives": [
        "解释微分方程、通解、特解与初值问题的含义，并从方向场判断解的定性行为。",
        "用分离变量法求解可分离方程，注意常数解与隐式解，并验证结果。",
        "用积分因子求解一阶线性方程，理解通解由特解与齐次通解组成。",
        "建立指数增长、牛顿冷却、混合与 logistic 模型，求其解并解释长期行为。",
        "判断自治方程平衡点的稳定性，并说明存在唯一性定理的条件与有限时间爆破现象。"
      ],
      "content": "## 从“变化率决定未来”说起\n\n人口增长、放射性衰变、咖啡冷却、盐水混合，这些系统的共同点是：我们未必知道那个量怎样随时间变化，却常常知道它**此刻的变化率**由什么决定。例如“变化率与当前数量成正比”“冷却速度与温差成正比”。把这类规律写成含有未知函数及其导数的方程，就是微分方程（differential equation）。求解它，不是求一个数，而是求一个函数；这个函数描述系统随时间的整个演化。\n\n最经典的一阶方程是\n\n$$\n\\frac{dy}{dt}=ky.\n$$\n\n它表示变化率与当前值成正比。容易验证 $y(t)=Ce^{kt}$ 对任意常数 $C$ 都满足方程；给定初始值 $y(0)=y_0$ 就定出 $C=y_0$。$k>0$ 描述增长，$k<0$ 描述衰减。但现实中的增长不会永远保持指数速度，资源有限时常用 logistic 方程 $y'=ry(1-y/K)$ 刻画；这正是本课要讨论的建模思想。\n\n## 基本语言与初值问题\n\n含有未知函数导数（可以是一阶、二阶……）的方程称为常微分方程（ordinary differential equation，ODE）；最高阶导数的阶数称为方程的阶。若函数 $y(t)$ 在一个区间上满足方程，就称它是解。含有任意常数的一族解称为通解，给定初始条件后定出的解称为特解。由“方程 + 初始条件”\n\n$$\ny'=f(t,y),\\qquad y(t_0)=y_0\n$$\n\n组成的问题称为初值问题（initial value problem，IVP）。\n\n从几何上看，$y'=f(t,y)$ 在平面每一点 $(t,y)$ 指定了斜率 $f(t,y)$，这些短线段构成**方向场**（斜率场）。解曲线在每一点都与该处的短线段相切。即使不会求解，方向场也能告诉我们解是增长还是下降、是否趋于某个平衡水平。例如 $y'=y$ 在 $y>0$ 处斜率为正、在 $y<0$ 处斜率为负；解 $y=Ce^t$ 当 $t\\to-\\infty$ 时都趋于 $0$，$C>0$ 时随 $t$ 增大而增长，$C<0$ 时向负方向发散，这与方向场一致。\n\n## 可分离变量方程\n\n若方程能写成\n\n$$\n\\frac{dy}{dt}=g(t)h(y),\n$$\n\n就称它**可分离变量**。在 $h(y)\\neq0$ 的范围内把 $y$ 的因子移到左边，得到\n\n$$\n\\frac{1}{h(y)}\\,dy=g(t)\\,dt.\n$$\n\n两边积分便给出 $y$ 与 $t$ 的关系。这个过程可以理解为链式法则的逆用：$\\frac{d}{dt}H(y(t))=H'(y)y'=\\frac{1}{h(y)}y'$，所以积分是合法的。解出 $y$ 后最好代回原方程检验，并检查 $h(y)=0$ 的那些常数解是否在分离时被漏掉。\n\n**例** 解初值问题 $y'=2xy$，$y(0)=3$。分离变量得 $\\frac{dy}{y}=2x\\,dx$（$y\\neq0$），积分得 $\\ln|y|=x^2+C$，故 $y=C_1e^{x^2}$。由 $y(0)=3$ 得 $C_1=3$，所以 $y=3e^{x^2}$。另外 $y\\equiv0$ 也是原方程的解，它在分离时被除掉了，必须单独补上；本例中初始条件 $y(0)=3$ 排除了它。若解以隐式出现也无妨，例如 $y'=x/y$ 给出 $y^2-x^2=C$，它表示一族双曲线，具体分支由初始条件决定。\n\n## 一阶线性方程与积分因子\n\n形如\n\n$$\ny'+P(t)y=Q(t)\n$$\n\n的方程称为一阶线性方程。思路是找一个因子 $\\mu(t)$，使得左边乘以 $\\mu$ 后成为某个乘积的导数：\n\n$$\n\\mu y'+\\mu P y=(\\mu y)'=\\mu y'+\\mu' y.\n$$\n\n因此只需 $\\mu'=\\mu P$，取 $\\mu(t)=e^{\\int P(t)\\,dt}$（任意常数不影响结果）。这个 $\\mu$ 称为**积分因子**。乘上它之后，\n\n$$\n(\\mu y)'=\\mu Q\\quad\\Longrightarrow\\quad \\mu y=\\int\\mu Q\\,dt+C,\n$$\n\n从而 $y=\\frac{1}{\\mu}\\left(\\int\\mu Q\\,dt+C\\right)$。\n\n**例** 解 $y'+2y=e^{-t}$，$y(0)=1$。这里 $P=2$、$Q=e^{-t}$，取 $\\mu=e^{2t}$。方程两边乘 $\\mu$ 得 $(e^{2t}y)'=e^t$，积分得 $e^{2t}y=e^t+C$，即\n\n$$\ny=e^{-t}+Ce^{-2t}.\n$$\n\n代入 $y(0)=1$ 得 $1=1+C$，所以 $C=0$，$y=e^{-t}$。检验：$y'=-e^{-t}$，$y'+2y=-e^{-t}+2e^{-t}=e^{-t}$，成立。注意通解由“特解 $e^{-t}$”加上“齐次方程 $y'+2y=0$ 的解 $Ce^{-2t}$”组成，这是线性方程解的结构：非齐次方程的通解等于某个特解加齐次方程的通解。\n\n## 建模：增长、冷却、混合与 logistic\n\n建模的第一步是把文字条件翻译成“变化率 = 流入率 − 流出率”。\n\n**指数增长与衰减**：$y'=ky$ 的通解是 $y=y_0e^{kt}$。$k>0$ 时以相对速率 $k$ 增长，$k<0$ 时衰减；放射性物质的半衰期由 $e^{kt}=\\frac12$ 给出，$t=\\frac{\\ln2}{-k}$。\n\n**牛顿冷却定律**：物体温度 $T$ 与环境温度 $A$ 的温差以正比于温差的速度缩小，即 $T'=-k(T-A)$（$k>0$）。令 $u=T-A$，则 $u'=-ku$，故\n\n$$\nT(t)=A+(T_0-A)e^{-kt}.\n$$\n\n例如 $90^\\circ\\mathrm C$ 的咖啡放在 $20^\\circ\\mathrm C$ 的房间，$10$ 分钟后为 $70^\\circ\\mathrm C$：由 $70=20+70e^{-10k}$ 得 $e^{-10k}=\\frac57$，即 $k=\\frac1{10}\\ln\\frac75$。当 $T=40$ 时 $e^{-kt}=\\frac27$，故 $t=\\frac{\\ln(7/2)}{k}=10\\frac{\\ln(7/2)}{\\ln(7/5)}\\approx37.2$ 分钟。温度趋近 $20^\\circ\\mathrm C$，但理论上永远不会真正到达，这与实验直觉一致。\n\n**混合问题**：设容器中盐量为 $Q(t)$、盐水体积为 $V$，流入浓度为 $c_{\\text{in}}$、流量为 $r_{\\text{in}}$，流出流量为 $r_{\\text{out}}$。当 $r_{\\text{in}}=r_{\\text{out}}$、体积 $V$ 保持不变时，\n\n$$\nQ'=c_{\\text{in}}r_{\\text{in}}-\\frac{Q}{V}r_{\\text{out}}.\n$$\n\n若流入、流出流量不等，则体积 $V=V(t)$ 随时间变化，流出项应写成 $Q(t)r_{\\text{out}}/V(t)$。“流出浓度等于容器内浓度”来自充分搅拌的假设。这是一个一阶线性方程，下一课的练习会完整求解。\n\n**logistic 增长**：$y'=ry\\left(1-\\frac yK\\right)$，其中 $r>0$ 是内禀增长率，$K$ 是环境容纳量。分离变量并作部分分式分解可得\n\n$$\ny(t)=\\frac{K}{1+Ae^{-rt}},\\qquad A=\\frac{K-y_0}{y_0}.\n$$\n\n对 $0<y_0<K$，$y$ 从 $y_0$ 单调递增地趋近 $K$，当 $y=K/2$ 时增长速率最大，之后增速放缓；若 $y_0>K$，则从上方单调递减趋近 $K$（中途不经过 $K/2$）；$y_0=K$ 时为常数解。与指数模型相比，logistic 模型多了“密度制约”这一项 $-\\frac{r}{K}y^2$，更符合资源有限的实际。\n\n## 平衡点、稳定性与存在唯一性\n\n对不显含 $t$ 的方程 $y'=f(y)$（称为自治方程），若 $f(y^*)=0$，则 $y\\equiv y^*$ 是常数解，称为**平衡点**（equilibrium）。在平衡点附近，$f$ 的符号决定解往哪边走：若 $f'(y^*)<0$，平衡点是稳定的（附近解趋近于它）；若 $f'(y^*)>0$，则不稳定；若 $f'(y^*)=0$，一阶线性化判据失效，需进一步考察 $f$ 在该点附近的符号或高阶项（例如 $y'=-y^3$ 的原点仍渐近稳定，而 $y'=y^3$ 的原点不稳定）。对 logistic 方程，$f(y)=ry(1-y/K)$，平衡点为 $0$ 与 $K$，且 $f'(0)=r>0$、$f'(K)=-r<0$，所以 $0$ 不稳定、$K$ 稳定。从相位线看，$0<y<K$ 时 $f>0$、$y>K$ 时 $f<0$，因此所有正初值都趋向 $K$。\n\n最后，解是否一定存在、是否唯一？**皮卡–林德勒夫（Picard–Lindelöf）定理**说：若 $f(t,y)$ 与 $\\frac{\\partial f}{\\partial y}$ 在 $(t_0,y_0)$ 附近连续，则初值问题在 $t_0$ 附近有唯一解。若只要求 $f$ 连续，解可能不唯一：$y'=\\sqrt y$、$y(0)=0$ 同时有 $y\\equiv0$ 与 $y=\\frac{x^2}{4}$（$x\\ge0$）两个解。另一方面，解未必能延拓到任意时间：$y'=y^2$、$y(0)=1$ 的解是 $y=\\frac{1}{1-t}$，在 $t=1$ 处发散到无穷，这称为有限时间爆破。可见对一般的 $f$，存在唯一性定理只给出局部解，解能否延拓到更大区间要另行考察（例如系数连续的一阶线性方程，解可延拓到系数连续的整个区间），讨论长时间行为时要留意定义域。\n\n## 常见误区\n\n- 分离变量时直接除以 $h(y)$，丢掉 $h(y)=0$ 的常数解；也不检查积分常数，或忘记验证最终表达式确实满足原方程。\n- 积分因子写成 $e^{\\int Q\\,dt}$ 或漏掉 $\\int P\\,dt$ 中的积分；求 $\\mu$ 时不必加积分常数，但乘以 $\\mu$ 后别忘了右边的 $C$。\n- 先代入初值再求通解，或把初始条件代入前就把 $C$ 定为 $0$；正确顺序是先求通解、再用初始条件定 $C$。\n- 把 $y'=f(t,y)$ 中的 $dy/dt$ 随意当分数消去而不说明理由；分离变量背后是链式法则，得到隐式解后要检查它是否给出 $y$ 是 $t$ 的函数。\n- 建模时忽略单位、假设与适用条件：指数模型没有上限，logistic 模型人为设定了容纳量，牛顿冷却只在温差不太大时近似成立。\n- 把“平衡点”与“稳定”混为一谈；平衡点只是常数解，是否稳定还要看附近解的行为。也不要把 $y'=y^2$ 那样的爆破解误以为可以延拓到所有时间。\n\n下一课处理不能分离、也不一定是一阶线性的情形：二阶线性方程、线性方程组、振动与稳定性，把本课的“变化率—解—长期行为”主线推向更丰富的结构。",
      "checks": [
        {
          "type": "single",
          "question": "关于一阶微分方程的解与求解方法，下列说法正确的是哪一项？",
          "options": [
            "可分离变量方程 $y'=g(t)h(y)$ 的全部解都能由 $\\int\\frac{dy}{h(y)}=\\int g(t)\\,dt$ 得到",
            "若 $f$ 与 $\\frac{\\partial f}{\\partial y}$ 在 $(t_0,y_0)$ 附近连续，则初值问题 $y'=f(t,y)$、$y(t_0)=y_0$ 在 $t_0$ 附近有唯一解",
            "一阶线性方程 $y'+P(t)y=Q(t)$ 的积分因子是 $e^{\\int Q(t)\\,dt}$",
            "若 $y_1,y_2$ 都是 $y'=y$ 的解，则 $y_1+y_2$ 一定不是解"
          ],
          "answer": 1,
          "explanation": "B 是皮卡–林德勒夫定理的表述。A 错：分离变量时除以 $h(y)$ 可能丢掉 $h(y)=0$ 的常数解。C 错：积分因子应为 $e^{\\int P(t)\\,dt}$。D 错：$y'=y$ 是线性齐次方程，解的线性组合仍是解；$y_1+y_2$ 当然也是解。",
          "id": "ode-1--check-1"
        },
        {
          "type": "single",
          "question": "初值问题 $y'=2xy$，$y(0)=3$ 的解在 $x=1$ 处的值是多少？",
          "options": [
            "$3$",
            "$3e$",
            "$3e^2$",
            "$e^3$"
          ],
          "answer": 1,
          "explanation": "分离变量：$\\frac{dy}{y}=2x\\,dx$，积分得 $\\ln|y|=x^2+C$，故 $y=Ce^{x^2}$。由 $y(0)=3$ 得 $C=3$，所以 $y=3e^{x^2}$，在 $x=1$ 处为 $3e$。另外 $y\\equiv0$ 也是解，但不满足初值条件。",
          "id": "ode-1--check-2"
        },
        {
          "type": "single",
          "question": "对 logistic 方程 $y'=y(1-y)$，两个平衡点 $y=0$ 与 $y=1$ 的稳定性如何？",
          "options": [
            "$y=0$ 稳定，$y=1$ 不稳定",
            "$y=0$ 不稳定，$y=1$ 稳定",
            "$y=0$ 与 $y=1$ 都稳定",
            "$y=0$ 与 $y=1$ 都不稳定"
          ],
          "answer": 1,
          "explanation": "令 $f(y)=y(1-y)$，则 $f'(y)=1-2y$。$f'(0)=1>0$，平衡点 $0$ 不稳定；$f'(1)=-1<0$，平衡点 $1$ 稳定。由符号也可看出：$0<y<1$ 时 $y'>0$，解递增趋向 $1$；$y>1$ 时 $y'<0$，解递减趋向 $1$。",
          "id": "ode-1--check-3"
        },
        {
          "type": "input",
          "question": "初值问题 $y'+2y=e^{-t}$，$y(0)=1$ 的解为 $y=e^{-t}$。求 $y(1)$，输入结果（可写 $1/e$）。",
          "accepted": [
            "1/e",
            "e^{-1}",
            "e^(-1)",
            "e^-1",
            "0.3679",
            "0.368"
          ],
          "placeholder": "输入 y(1)",
          "explanation": "积分因子 $\\mu=e^{2t}$，乘上后 $(e^{2t}y)'=e^t$，积分得 $e^{2t}y=e^t+C$，即 $y=e^{-t}+Ce^{-2t}$。由 $y(0)=1$ 得 $C=0$，所以 $y=e^{-t}$，$y(1)=e^{-1}=\\frac1e$。",
          "id": "ode-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "解下列初值问题：（1）$y'=3x^2y$，$y(0)=2$；（2）$y'+y=e^{-t}$，$y(0)=1$。",
          "hint": "（1）可分离变量，注意 $y\\equiv0$ 的情形；（2）一阶线性，积分因子为 $e^{\\int1\\,dt}=e^t$，乘上后右边变成 $1$，注意与齐次解相比会出现共振因子 $t$。",
          "solution": "（1）分离变量：$\\frac{dy}{y}=3x^2\\,dx$（$y\\neq0$），积分得 $\\ln|y|=x^3+C$，所以 $y=C_1e^{x^3}$。由 $y(0)=2$ 得 $C_1=2$，故 $y=2e^{x^3}$。检验：$y'=6x^2e^{x^3}$，而 $3x^2y=6x^2e^{x^3}$，成立；$y\\equiv0$ 也是解，但不满足初值。（2）$P=1$、$Q=e^{-t}$，取 $\\mu=e^t$，原方程化为 $(e^ty)'=1$，积分得 $e^ty=t+C$，即 $y=(t+C)e^{-t}$。代入 $y(0)=1$ 得 $C=1$，所以 $y=(t+1)e^{-t}$。验证：$y'=e^{-t}-(t+1)e^{-t}=-te^{-t}$，$y'+y=-te^{-t}+(t+1)e^{-t}=e^{-t}$，正确。",
          "id": "ode-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "一个容器内初始有 $100$ 升水与 $10$ 千克盐。浓度 $0.2$ 千克/升的盐水以 $5$ 升/分钟的速率流入，充分搅拌后的混合液以 $5$ 升/分钟的速率流出。（1）求盐量 $Q(t)$ 满足的初值问题并求解；（2）求 $t\\to\\infty$ 时盐量的极限；（3）何时盐量达到 $15$ 千克？",
          "hint": "体积始终保持 $100$ 升。流入盐速率为 $0.2\\times5=1$ 千克/分钟，流出盐速率为 $\\frac{Q}{100}\\times5$ 千克/分钟，故 $Q'=1-\\frac{Q}{20}$。这是线性方程，积分因子为 $e^{t/20}$。",
          "solution": "（1）由“变化率 = 流入 − 流出”，$Q'=0.2\\cdot5-\\frac{Q}{100}\\cdot5=1-\\frac{Q}{20}$，即 $Q'+\\frac1{20}Q=1$，初值 $Q(0)=10$。积分因子 $\\mu=e^{t/20}$，乘上得 $(Qe^{t/20})'=e^{t/20}$，积分得 $Qe^{t/20}=20e^{t/20}+C$，即 $Q=20+Ce^{-t/20}$。代入 $Q(0)=10$ 得 $C=-10$，所以 $Q(t)=20-10e^{-t/20}$（千克）。（2）当 $t\\to\\infty$ 时 $e^{-t/20}\\to0$，故 $Q\\to20$ 千克，正好等于流入盐水的浓度与容器体积的乘积 $0.2\\times100=20$，符合直觉。（3）令 $20-10e^{-t/20}=15$，得 $e^{-t/20}=\\frac12$，所以 $t=20\\ln2\\approx13.9$ 分钟。",
          "id": "ode-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "某鱼群数量 $N(t)$ 满足 logistic 方程 $N'=0.2N\\left(1-\\frac{N}{1000}\\right)$，初始数量 $N(0)=100$。（1）求 $N(t)$ 的表达式；（2）何时 $N=500$？（3）何时增长速率最大？（4）说明 $t\\to\\infty$ 时的长期趋势。",
          "hint": "这是 $r=0.2$、$K=1000$ 的 logistic 方程，解为 $N=\\frac{K}{1+Ae^{-rt}}$，其中 $A=\\frac{K-N_0}{N_0}$。增长速率 $N'$ 是 $N$ 的二次函数，在 $N=K/2$ 时最大。",
          "solution": "（1）$K=1000$、$r=0.2$、$N_0=100$，故 $A=\\frac{1000-100}{100}=9$，$N(t)=\\frac{1000}{1+9e^{-0.2t}}$。（2）令 $N=500$：$\\frac{1000}{1+9e^{-0.2t}}=500\\Rightarrow1+9e^{-0.2t}=2\\Rightarrow e^{-0.2t}=\\frac19$，所以 $t=\\frac{\\ln9}{0.2}=5\\ln9=10\\ln3\\approx10.99$（时间单位）。（3）$N'=0.2N(1-N/1000)$ 作为 $N$ 的函数是开口向下的二次函数，在 $N=500$ 时取最大值，因此增长速率最大的时刻正是（2）中求出的 $t=5\\ln9\\approx10.99$。这也对应 S 形曲线的拐点。（4）当 $t\\to\\infty$ 时 $e^{-0.2t}\\to0$，$N(t)\\to1000$。由解的形式也可看出，若 $N_0>1000$，解同样递减趋近 $1000$；$1000$ 是稳定的环境容纳量，而 $N=0$ 是不稳定的平衡点。",
          "id": "ode-1--exercise-3"
        }
      ],
      "takeaways": [
        "微分方程的解是函数；通解含任意常数，初值条件确定特解，方向场给出不解方程时的定性图景。",
        "可分离变量方程通过分离与积分求解，除以 $h(y)$ 时可能丢掉常数解，最后应代回验证。",
        "一阶线性方程用积分因子 $e^{\\int P\\,dt}$ 化为乘积的导数；通解 = 特解 + 齐次方程通解。",
        "建模的核心是“变化率 = 流入率 − 流出率”与比例假设：指数、冷却、混合与 logistic 是四类基本模型。",
        "自治方程平衡点的稳定性可看 $f'(y^*)$ 的符号；存在唯一性需要 $f$ 与 $f_y$ 连续，解还可能在有限时间爆破。"
      ],
      "furtherReading": [
        {
          "title": "Elementary Differential Equations and Boundary Value Problems",
          "author": "William E. Boyce, Richard C. DiPrima",
          "note": "标准的微分方程入门教材，一阶方程与建模章节例题规范，适合系统学习。"
        },
        {
          "title": "Ordinary Differential Equations",
          "author": "Morris Tenenbaum, Harry Pollard",
          "note": "面向自学者的经典读物，讲解细致、习题量大，适合在课堂教材之外补充大量练习。"
        },
        {
          "title": "Differential Equations with Applications and Historical Notes",
          "author": "George F. Simmons",
          "note": "把方程与物理、生物模型及历史背景结合讲述，能帮助理解建模假设的来源与局限。"
        }
      ]
    },
    {
      "id": "ode-2",
      "courseId": "differential-equations",
      "order": 2,
      "title": "二阶线性方程、方程组与稳定性",
      "summary": "理解二阶线性方程的解结构与朗斯基行列式，掌握常系数齐次方程、受迫振动与共振，学会用特征值和相平面分析一阶线性系统，并对非线性平衡点做线性化稳定分析；开头附矩阵、特征值与复指数工具的自足速览。",
      "estimatedMinutes": 80,
      "objectives": [
        "叙述二阶线性齐次与非齐次方程的解结构，并用朗斯基行列式判断基本解。",
        "用特征方程求解常系数齐次方程，正确处理不同实根、重根与共轭复根。",
        "用待定系数法解简单受迫振动，解释共振与拍，并了解常数变易法。",
        "借助本讲预备速览中的矩阵与特征值工具，求一阶线性系统的特征值与解，用迹和行列式判断平衡点类型与稳定性。",
        "对非线性系统在平衡点处线性化并判断局部稳定性，说明零实部情形的局限。"
      ],
      "content": "## 从弹簧振子到耦合系统\n\n一个质量为 $m$ 的物体挂在弹簧上，受阻力与外力作用，位移 $y(t)$ 满足\n\n$$\nmy''+cy'+ky=F(t),\n$$\n\n其中 $k$ 是弹簧刚度，$c$ 是阻尼系数，$F(t)$ 是外力。这既是一个二阶线性方程，也是本课的主线：先研究齐次方程的解结构，再处理外力引起的受迫振动，最后转向由多个变量相互耦合而成的一阶线性系统，并用特征值判断平衡点的稳定性。\n\n与一阶方程不同，二阶方程的通解含有两个任意常数，因此确定一个解需要两个初始条件 $y(t_0)=y_0$、$y'(t_0)=v_0$。物理上这很自然：知道初始位置和初始速度，才能确定之后的运动。\n\n本讲后半部分会用到矩阵、特征值与特征向量、欧拉公式和雅可比矩阵。这些工具在下面的“预备速览”中从零讲起，没有学过线性代数的读者可以先读这一节；系统理论则留给后续的线性代数与复变函数课程。\n\n## 预备速览：矩阵、向量、特征值与复指数\n\n以下内容只求“够用”：把本讲后半部分会出现的线性代数与复数工具，用 $2\\times2$ 的具体情形讲清楚。已经熟悉的读者可以跳过，直接进入下一节。\n\n### 矩阵与向量\n\n把两个数排成一列，得到向量 $\\mathbf x=\\begin{pmatrix}x\\\\y\\end{pmatrix}$。一个 $2\\times2$ 矩阵 $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ 作用在向量上，定义为\n\n$$\nA\\mathbf x=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}ax+by\\\\cx+dy\\end{pmatrix}.\n$$\n\n例如 $A=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$ 时，$A\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}y\\\\-x\\end{pmatrix}$。若 $x(t),y(t)$ 都是 $t$ 的函数，则方程组\n\n$$\nx'=ax+by,\\qquad y'=cx+dy\n$$\n\n可以紧凑地写成向量形式 $\\mathbf x'=A\\mathbf x$，其中 $\\mathbf x'=\\begin{pmatrix}x'\\\\y'\\end{pmatrix}$。把 $x'=y$、$y'=-x$ 这样的两个一阶方程并排写成 $\\mathbf x'=A\\mathbf x$，只是换了一种更紧凑的记号。\n\n### 行列式、迹、特征值与特征向量\n\n对 $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$，定义**行列式**与**迹**为\n\n$$\n\\det A=ad-bc,\\qquad \\operatorname{tr}A=a+d.\n$$\n\n**特征值** $\\lambda$ 与对应的**特征向量** $\\mathbf v\\ne\\mathbf 0$ 满足 $A\\mathbf v=\\lambda\\mathbf v$。把分量写出来，这个等式就是 $(A-\\lambda I)\\mathbf v=\\mathbf 0$，其中 $I$ 是单位矩阵。它有非零解当且仅当\n\n$$\n\\det(A-\\lambda I)=\\lambda^2-(\\operatorname{tr}A)\\lambda+\\det A=0.\n$$\n\n这是关于 $\\lambda$ 的二次方程，称为**特征方程**；它的两个根（可能相等，也可能是一对共轭复数）就是 $A$ 的两个特征值。求出 $\\lambda$ 后，代回 $(A-\\lambda I)\\mathbf v=\\mathbf 0$ 解出一组非零的 $\\mathbf v$，就是对应的特征向量。\n\n例如 $A=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$ 满足 $\\operatorname{tr}A=0$、$\\det A=1$，特征方程为 $\\lambda^2+1=0$，特征值为 $\\lambda=\\pm i$；对 $\\lambda=i$，解 $(A-iI)\\mathbf v=\\mathbf 0$ 可取 $\\mathbf v=\\begin{pmatrix}1\\\\ i\\end{pmatrix}$。又如 $A=\\begin{pmatrix}0&1\\\\-1&-1\\end{pmatrix}$ 满足 $\\operatorname{tr}A=-1$、$\\det A=1$，特征方程为 $\\lambda^2+\\lambda+1=0$，特征值为 $\\lambda=-\\frac12\\pm i\\frac{\\sqrt3}{2}$。对角矩阵 $A=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ 的两个特征值就是 $2,3$，对应特征向量可取 $\\begin{pmatrix}1\\\\0\\end{pmatrix}$ 与 $\\begin{pmatrix}0\\\\1\\end{pmatrix}$。\n\n后面判定稳定性时，只需看两个特征值的实部：两者都小于 $0$ 时，所有解都衰减；有实部大于 $0$ 的特征值时，存在增长的解，平衡点不稳定；两者都是纯虚数时解振荡、不衰减也不增长。更细的分类（结点、焦点、鞍点、中心）见后文“稳定性分类与线性化”。\n\n### 复数与欧拉公式\n\n记 $i^2=-1$。复数 $z=\\alpha+i\\beta$ 的实部是 $\\alpha$、虚部是 $\\beta$；$\\alpha+i\\beta$ 与 $\\alpha-i\\beta$ 互为共轭。对实数 $\\alpha,\\beta$，有**欧拉公式**\n\n$$\ne^{(\\alpha+i\\beta)t}=e^{\\alpha t}(\\cos\\beta t+i\\sin\\beta t),\n$$\n\n其特例是 $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$。于是 $e^{(\\alpha+i\\beta)t}$ 的实部 $e^{\\alpha t}\\cos\\beta t$ 与虚部 $e^{\\alpha t}\\sin\\beta t$ 都是实值函数；当 $\\beta\\ne0$ 时它们表示带指数因子的振荡：$\\alpha$ 控制增长或衰减，$\\beta$ 控制振荡频率。对 $2\\times2$ 矩阵，当特征值为共轭复数 $\\alpha\\pm i\\beta$ 时，解中出现 $e^{\\alpha t}\\cos\\beta t$ 与 $e^{\\alpha t}\\sin\\beta t$，正是这个原因。\n\n### 雅可比矩阵与线性化\n\n对非线性系统\n\n$$\nx'=f(x,y),\\qquad y'=g(x,y),\n$$\n\n设 $f,g$ 在平衡点 $(x^*,y^*)$ 附近连续可微。把右端的一阶偏导在平衡点处排成矩阵\n\n$$\nJ=\\begin{pmatrix}f_x(x^*,y^*)&f_y(x^*,y^*)\\\\ g_x(x^*,y^*)&g_y(x^*,y^*)\\end{pmatrix},\n$$\n\n称为**雅可比矩阵**。令 $u=x-x^*$、$v=y-y^*$。当 $(u,v)$ 很小时，由多元函数的一阶 Taylor 近似，有\n\n$$\n\\begin{pmatrix}u'\\\\v'\\end{pmatrix}\\approx J\\begin{pmatrix}u\\\\v\\end{pmatrix}.\n$$\n\n右端系统 $\\mathbf u'=J\\mathbf u$ 称为原系统在平衡点处的**线性化**；$J$ 的特征值决定线性化平衡点的类型。若 $J$ 的两个特征值实部都不为零，则原非线性系统在平衡点附近的定性行为与线性化系统相同（后文会用到这一线性化判据）；若存在实部为零的特征值，线性化不足以判定，需要回到非线性系统本身。\n\n以单摆 $\\theta''+\\sin\\theta=0$ 为例：令 $x=\\theta$、$y=\\theta'$，得 $x'=y$、$y'=-\\sin x$。在 $(0,0)$ 处 $J=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$，特征值为 $\\pm i$；在 $(\\pi,0)$ 处 $J=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，特征值为 $\\pm1$。后文会说明：前者在线性化下是中心，但非线性系统原点仍为稳定中心，这需要能量守恒来确认；后者线性化是鞍点，故倒立摆位置不稳定。\n\n## 二阶线性方程的解结构\n\n把方程写成标准形式\n\n$$\ny''+p(t)y'+q(t)y=g(t).\n$$\n\n当 $g=0$ 时称齐次方程；当 $g\\neq0$ 时称非齐次方程。齐次方程有**叠加原理**：若 $y_1,y_2$ 都是齐次方程的解，则 $c_1y_1+c_2y_2$ 也是解。原因是求导与线性组合可以交换。若两个解在区间上线性无关，它们就构成一组基本解，通解为 $c_1y_1+c_2y_2$；判断线性无关可以用朗斯基行列式\n\n$$\nW(y_1,y_2)=y_1y_2'-y_1'y_2.\n$$\n\n对二阶线性齐次方程，在 $p,q$ 连续的区间上，$W$ 要么恒为零，要么处处不为零。对非齐次方程，通解的结构是\n\n$$\ny=y_h+y_p,\n$$\n\n其中 $y_h$ 是齐次方程的通解，$y_p$ 是非齐次方程的任意一个特解。两个特解之差是齐次解，这是处理受迫振动时的基本出发点。\n\n## 常系数齐次方程：特征方程\n\n当 $p,q$ 为常数时，把 $y=e^{rt}$ 代入 $y''+py'+qy=0$，得到**特征方程**\n\n$$\nr^2+pr+q=0.\n$$\n\n它的根决定解的形态，分三种情形：\n\n| 特征根 | 通解 |\n| --- | --- |\n| 两个不同实根 $r_1,r_2$ | $c_1e^{r_1t}+c_2e^{r_2t}$ |\n| 二重实根 $r$ | $(c_1+c_2t)e^{rt}$ |\n| 共轭复根 $\\alpha\\pm i\\beta$ | $e^{\\alpha t}(c_1\\cos\\beta t+c_2\\sin\\beta t)$ |\n\n重根时出现 $t e^{rt}$，是因为 $e^{rt}$ 与 $te^{rt}$ 恰好提供两个线性无关的解；复根时用欧拉公式 $e^{(\\alpha+i\\beta)t}=e^{\\alpha t}(\\cos\\beta t+i\\sin\\beta t)$，取实部与虚部得到两个实值解。\n\n例如：\n\n- $y''-3y'+2y=0$：$r^2-3r+2=0$，根为 $1,2$，通解 $c_1e^t+c_2e^{2t}$；\n- $y''+4y=0$：$r^2+4=0$，根为 $\\pm2i$，通解 $c_1\\cos2t+c_2\\sin2t$；\n- $y''-4y'+4y=0$：$(r-2)^2=0$，通解 $(c_1+c_2t)e^{2t}$；\n- $y''+2y'+5y=0$：$r^2+2r+5=0$，根为 $-1\\pm2i$，通解 $e^{-t}(c_1\\cos2t+c_2\\sin2t)$。\n\n前两种中，实根给出指数增长或衰减；复根的实部 $\\alpha$ 决定增长或衰减，虚部 $\\beta$ 决定振荡频率。当 $\\alpha<0$ 时振荡衰减，当 $\\alpha>0$ 时振荡发散，当 $\\alpha=0$ 时等幅振荡。无阻尼弹簧 $y''+\\omega^2y=0$ 的解 $c_1\\cos\\omega t+c_2\\sin\\omega t$ 可以写成 $A\\cos(\\omega t-\\varphi)$，振幅 $A$、角频率 $\\omega$，周期为 $\\frac{2\\pi}{\\omega}$。\n\n## 受迫振动、待定系数法与共振\n\n对非齐次方程 $y''+py'+qy=g(t)$，若 $g$ 是多项式、指数函数、正弦或余弦及其乘积，可用**待定系数法**：按 $g$ 的类型猜测一个带未知系数的特解，代入后比较系数。若猜出的形式恰好是齐次方程的解，就要乘上 $t$（或更高的幂）。\n\n**例** 解 $y''+4y=\\cos3t$。齐次通解为 $c_1\\cos2t+c_2\\sin2t$。设 $y_p=A\\cos3t+B\\sin3t$，代入得 $(-9A+4A)\\cos3t+(-9B+4B)\\sin3t=\\cos3t$，故 $A=-\\frac15$、$B=0$。通解为\n\n$$\ny=c_1\\cos2t+c_2\\sin2t-\\frac15\\cos3t.\n$$\n\n**共振**发生在激励频率等于固有频率时。例如 $y''+4y=\\cos2t$，若仍设 $y_p=A\\cos2t+B\\sin2t$，代入左边恒为零，无法匹配。此时设 $y_p=t(A\\cos2t+B\\sin2t)$，代入比较得 $A=0$、$B=\\frac14$，于是\n\n$$\ny=c_1\\cos2t+c_2\\sin2t+\\frac t4\\sin2t.\n$$\n\n特解的振幅随 $t$ 线性增长，这就是共振的数学表现。实际系统总有阻尼，振幅不会无限增大，但在共振附近会显著放大。若激励频率与固有频率不同但很接近，会出现“拍”的现象：振幅缓慢起伏。\n\n对于一般的 $g(t)$（包括变系数方程），可用**常数变易法**。设 $y_1,y_2$ 是齐次方程的基本解，则\n\n$$\ny_p=-y_1\\int\\frac{y_2g}{W}\\,dt+y_2\\int\\frac{y_1g}{W}\\,dt.\n$$\n\n例如 $y''+y=\\tan t$ 在 $(-\\frac\\pi2,\\frac\\pi2)$ 上，取 $y_1=\\cos t$、$y_2=\\sin t$、$W=1$，积分得 $y_p=-\\cos t\\ln|\\sec t+\\tan t|$，通解为 $y=c_1\\cos t+c_2\\sin t-\\cos t\\ln|\\sec t+\\tan t|$。待定系数法只适用于特殊类型的 $g$，常数变易法则没有这个限制，代价是要做积分。\n\n## 一阶线性系统与相平面\n\n很多问题天然是耦合的：两个种群相互影响、两个弹簧相连、电路的电流与电压。把它们写成向量形式\n\n$$\n\\mathbf x'=A\\mathbf x+\\mathbf b,\n$$\n\n其中 $\\mathbf x=(x,y)^T$，$A$ 是 $2\\times2$ 矩阵。当 $\\mathbf b=0$ 时，若 $\\lambda$ 是 $A$ 的特征值、$\\mathbf v$ 是对应的特征向量，则 $e^{\\lambda t}\\mathbf v$ 是解。两个线性无关的解组成通解；若特征值为复数 $\\alpha\\pm i\\beta$，解中出现 $e^{\\alpha t}$ 的指数因子与 $\\cos\\beta t,\\sin\\beta t$ 的振荡，分别控制增衰与旋转。\n\n例如 $x'=y$、$y'=-x$ 对应矩阵 $\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$，特征值为 $\\pm i$，解为 $x=c_1\\cos t+c_2\\sin t$、$y=-c_1\\sin t+c_2\\cos t$，相图中的轨线是以原点为圆心的同心圆：原点是**中心**，稳定但非渐近稳定。若改为 $x'=y$、$y'=-x-y$，它等价于 $x''+x'+x=0$，特征值为 $-\\frac12\\pm i\\frac{\\sqrt3}{2}$，轨线是顺时针卷入原点的螺线，原点是**稳定焦点**（渐近稳定）。\n\n## 稳定性分类与线性化\n\n对 $2\\times2$ 系统 $\\mathbf x'=A\\mathbf x$，原点（或其他平衡点）的稳定性由特征值的实部决定：\n\n- 所有特征值实部都小于零：原点是渐近稳定的，附近的解都趋于它；\n- 只要有一个特征值实部大于零：原点不稳定；\n- 特征值为一对纯虚数：原点是中心，解有界但不趋于原点，所以不是渐近稳定的；\n- 两个特征值为异号实数：原点是鞍点，不稳定。\n\n当 $D\\ne0$ 时，用迹 $T=\\operatorname{tr}A$ 与行列式 $D=\\det A$ 可以快速分类：$D<0$ 为鞍点（不稳定）；$D>0$、$T<0$ 时渐近稳定，$T>0$ 时不稳定；$D>0$、$T=0$ 时为中心（稳定但非渐近稳定）；在 $D>0$ 且 $T\\ne0$ 时，再由 $T^2-4D$ 的符号区分结点（$T^2-4D\\ge0$）与焦点（$T^2-4D<0$）。若 $D=0$，则至少有一个特征值为零，平衡点不再孤立（例如整条直线上的点都是平衡点），属于退化情形，需单独判断，不能直接套用上述四类。这与二阶方程特征根的判别完全一致，因为 $x'=y$、$y'=-py-qx$ 等价于 $x''+px'+qx=0$。\n\n对非线性系统，设右端在平衡点附近连续可微，可以在平衡点处**线性化**：计算雅可比矩阵 $J$（定义见“预备速览”），若 $J$ 的所有特征值实部都不为零，则平衡点附近的定性行为与线性化系统相同；若有特征值实部为零，线性化不足以判定，需要更高阶信息或其他方法。以单摆 $\\theta''+\\sin\\theta=0$ 为例，平衡点为 $(0,0)$ 与 $(\\pi,0)$（把 $(\\theta,\\theta')$ 写成系统）。在 $(0,0)$ 附近线性化为 $\\theta''+\\theta=0$，特征值 $\\pm i$，线性化只是中心，但能量守恒表明原点是稳定的中心；在 $(\\pi,0)$ 附近令 $\\varphi=\\theta-\\pi$，得 $\\varphi''-\\varphi\\approx0$，特征值 $\\pm1$，是鞍点，故倒立摆位置不稳定。这个例子正好说明：特征值实部为零时不能仅凭线性化下结论。\n\n阻尼振动也由特征根分类：$y''+2\\zeta\\omega_0y'+\\omega_0^2y=0$ 中，$\\zeta>1$ 为过阻尼（两个不同负实根），$\\zeta=1$ 为临界阻尼（重负根），$0<\\zeta<1$ 为欠阻尼（共轭复根，带指数衰减的振荡）；$\\zeta<0$ 时振幅增长，系统不稳定。上面的 $y''+2y'+5y=0$ 即欠阻尼，解按 $e^{-t}$ 衰减振荡。\n\n## 常见误区\n\n- 特征方程写错符号，或把 $y''+4y=0$ 的特征根写成 $\\pm2$ 而不是 $\\pm2i$；重根时忘记补上 $te^{rt}$。\n- 二阶初值问题只用一个初始条件；通解中的两个常数需要两个条件才能确定。\n- 把非齐次方程的两个特解相加当作特解。实际上两个特解之差是齐次解，相加一般不再是解；非齐次通解应为齐次通解加一个特解。\n- 共振时仍按普通待定系数法设 $A\\cos\\omega t+B\\sin\\omega t$，发现“无解”就认为方程无解；正确做法是乘上 $t$。有阻尼时共振振幅有限，不能把无阻尼的线性增长结论照搬到实际系统。\n- 把纯虚特征值对应的中心说成渐近稳定；也把线性化直接用于特征值实部为零的情形。单摆 $(0,0)$ 的线性化是中心，非线性系统也确实是中心，但这是需要能量守恒另外证明的，不能用线性化直接断言；真正的反例是 $x'=-y+x(x^2+y^2)$、$y'=x+y(x^2+y^2)$，其线性化为中心，而非线性系统是不稳定焦点。\n- 对角化时忽略重特征值可能需要广义特征向量；$2\\times2$ 分类时只看行列式不看过迹与判别式。\n- 把“所有特征值实部为负”当作非线性系统全局结论：它只保证局部渐近稳定，远处可能有其他平衡点、极限环或发散的解。\n\n下一阶段进入更严格的数学分析：把本课反复依赖的极限、连续与一致收敛重新用 $\\varepsilon$–$\\delta$ 语言建立起来。",
      "checks": [
        {
          "type": "single",
          "question": "微分方程 $y''+2y'+5y=0$ 的特征根是哪一项？",
          "options": [
            "$-1\\pm2i$",
            "$1\\pm2i$",
            "$-1\\pm\\sqrt6$",
            "$-2\\pm i$"
          ],
          "answer": 0,
          "explanation": "特征方程为 $r^2+2r+5=0$，求根公式给出 $r=\\frac{-2\\pm\\sqrt{4-20}}{2}=-1\\pm2i$。于是通解为 $e^{-t}(c_1\\cos2t+c_2\\sin2t)$，是衰减振荡；若误写成 $-2\\pm i$，常常是把一次项系数的一半与二次项系数混淆了。",
          "id": "ode-2--check-1"
        },
        {
          "type": "single",
          "question": "用待定系数法求 $y''+4y=\\cos2t$ 的特解时，应设成下列哪种形式？",
          "options": [
            "$A\\cos2t$",
            "$A\\sin2t$",
            "$At\\cos2t+Bt\\sin2t$",
            "$Ae^{2t}$"
          ],
          "answer": 2,
          "explanation": "齐次方程 $y''+4y=0$ 的解为 $c_1\\cos2t+c_2\\sin2t$，而右端 $\\cos2t$ 正是齐次解，所以普通试设 $A\\cos2t+B\\sin2t$ 代入左边会恒为零。必须乘上 $t$，设 $At\\cos2t+Bt\\sin2t$，比较后得 $A=0$、$B=\\frac14$，特解为 $\\frac t4\\sin2t$，振幅随时间线性增长，这是共振。",
          "id": "ode-2--check-2"
        },
        {
          "type": "single",
          "question": "关于二阶线性方程与线性系统的稳定性，下列说法正确的是哪一项？",
          "options": [
            "非齐次线性方程的两个特解之差仍是该非齐次方程的解",
            "特征方程有重根 $r$ 时，齐次方程的通解为 $c_1e^{rt}+c_2e^{rt}$",
            "若一阶线性系统 $\\mathbf x'=A\\mathbf x$ 的所有特征值实部都小于 $0$，则原点是渐近稳定的",
            "若线性系统的特征值为纯虚数 $\\pm i\\omega$，则原点是渐近稳定的"
          ],
          "answer": 2,
          "explanation": "C 是线性系统渐近稳定的判据。A 错：两个特解之差满足对应的齐次方程。B 错：重根时通解应为 $(c_1+c_2t)e^{rt}$，两个 $e^{rt}$ 线性相关。D 错：纯虚特征值对应中心，解有界振荡但不趋于原点，只是稳定而非渐近稳定。",
          "id": "ode-2--check-3"
        },
        {
          "type": "input",
          "question": "初值问题 $y''+4y=0$，$y(0)=1$，$y'(0)=2$ 的解满足 $y\\left(\\frac\\pi4\\right)$ 等于多少？输入数值。",
          "accepted": [
            "1",
            "1.0",
            "一"
          ],
          "placeholder": "输入数值",
          "explanation": "通解为 $y=c_1\\cos2t+c_2\\sin2t$。由 $y(0)=1$ 得 $c_1=1$；$y'=-2c_1\\sin2t+2c_2\\cos2t$，由 $y'(0)=2$ 得 $2c_2=2$，故 $c_2=1$。于是 $y=\\cos2t+\\sin2t$，$y(\\frac\\pi4)=\\cos\\frac\\pi2+\\sin\\frac\\pi2=1$。",
          "id": "ode-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求下列常系数齐次方程的通解：（1）$y''-3y'+2y=0$；（2）$y''+4y'+4y=0$；（3）$y''+2y'+5y=0$。",
          "hint": "分别写出特征方程并求根，按不同实根、重根、共轭复根三种情形套用通解形式；第（2）题不要漏掉 $te^{rt}$ 项。",
          "solution": "（1）特征方程 $r^2-3r+2=(r-1)(r-2)=0$，根为 $1,2$，通解 $y=c_1e^t+c_2e^{2t}$。（2）特征方程 $r^2+4r+4=(r+2)^2=0$，二重根 $r=-2$，通解 $y=(c_1+c_2t)e^{-2t}$。（3）特征方程 $r^2+2r+5=0$，根为 $-1\\pm2i$，通解 $y=e^{-t}(c_1\\cos2t+c_2\\sin2t)$。三种情形分别对应过阻尼、临界阻尼与欠阻尼的典型形式。",
          "id": "ode-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "解初值问题 $y''+4y'+5y=0$，$y(0)=1$，$y'(0)=0$。说明它属于哪种阻尼情形，并描述 $t\\to\\infty$ 时解的行为。",
          "hint": "特征根为 $-2\\pm i$，通解形如 $e^{-2t}(c_1\\cos t+c_2\\sin t)$；代入 $y(0)=1$ 与 $y'(0)=0$ 求两个常数。",
          "solution": "特征方程 $r^2+4r+5=0$ 的根为 $-2\\pm i$，所以 $y=e^{-2t}(c_1\\cos t+c_2\\sin t)$。由 $y(0)=1$ 得 $c_1=1$。求导：$y'=e^{-2t}\\big[-2(c_1\\cos t+c_2\\sin t)+(-c_1\\sin t+c_2\\cos t)\\big]$，代入 $t=0$ 得 $y'(0)=-2c_1+c_2=0$，故 $c_2=2$。于是 $y=e^{-2t}(\\cos t+2\\sin t)$。特征值为共轭复根且实部为负，属于欠阻尼（0<ζ<1），解是振幅按 $e^{-2t}$ 衰减的振荡。事实上 $\\cos t+2\\sin t=\\sqrt5\\cos(t-\\varphi)$（其中 $\\tan\\varphi=2$），故 $y=\\sqrt5 e^{-2t}\\cos(t-\\varphi)$，振幅 $\\sqrt5e^{-2t}\\to0$，$t\\to\\infty$ 时解趋于 $0$，原点渐近稳定。",
          "id": "ode-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "（1）解共振初值问题 $y''+4y=\\cos2t$，$y(0)=0$，$y'(0)=0$，并说明振幅的增长方式。（2）对系统 $x'=y$、$y'=-x-y$，求特征值，判断原点类型与稳定性，并定性描述相图。",
          "hint": "（1）齐次通解为 $c_1\\cos2t+c_2\\sin2t$，特解设为 $\\frac t4\\sin2t$（或设 $At\\cos2t+Bt\\sin2t$ 再比较），再用初始条件定常数。（2）矩阵为 $\\begin{pmatrix}0&1\\\\-1&-1\\end{pmatrix}$，迹为 $-1$、行列式为 $1$，特征值为 $-\\frac12\\pm i\\frac{\\sqrt3}{2}$；也可化为 $x''+x'+x=0$。",
          "solution": "（1）齐次通解为 $c_1\\cos2t+c_2\\sin2t$。共振时设 $y_p=t(A\\cos2t+B\\sin2t)$，代入 $y''+4y=\\cos2t$ 比较系数得 $A=0$、$B=\\frac14$，故 $y=c_1\\cos2t+c_2\\sin2t+\\frac t4\\sin2t$。由 $y(0)=0$ 得 $c_1=0$；求导 $y'=2c_2\\cos2t+\\frac14\\sin2t+\\frac t2\\cos2t$，由 $y'(0)=0$ 得 $2c_2=0$，故 $c_2=0$。所以 $y(t)=\\frac t4\\sin2t$。振幅 $\\frac t4$ 随时间线性增长，这是无阻尼共振的特征；有阻尼时振幅会被限制在有限大小，但共振附近仍显著增大。（2）矩阵 $A=\\begin{pmatrix}0&1\\\\-1&-1\\end{pmatrix}$，$\\operatorname{tr}A=-1$、$\\det A=1$，特征值满足 $\\lambda^2+\\lambda+1=0$，即 $\\lambda=-\\frac12\\pm i\\frac{\\sqrt3}{2}$。由于 $T^2-4D=1-4=-3<0$，为焦点；又实部 $-\\frac12<0$，故原点是渐近稳定的焦点（稳定螺线）。由 $x'=y$、$y'=-x-y$ 知它等价于 $x''+x'+x=0$，是带阻尼的振子；相图上轨线绕原点旋转，因 $y'=-x-y$ 在 $(1,0)$ 处为 $-1$，旋转方向为顺时针，并随 $t$ 增大呈螺线形卷入原点。",
          "id": "ode-2--exercise-3"
        }
      ],
      "takeaways": [
        "二阶线性齐次方程的解空间是二维的，通解为 $c_1y_1+c_2y_2$；非齐次通解是齐次通解加一个特解。",
        "常系数齐次方程由特征方程决定：不同实根给指数组合，重根给 $(c_1+c_2t)e^{rt}$，共轭复根给带指数因子的振荡。",
        "受迫振动用待定系数法或常数变易法；激励频率等于固有频率时发生共振，特解需乘 $t$，无阻尼时振幅线性增长。",
        "一阶线性系统 $\\mathbf x'=A\\mathbf x$ 的稳定性由特征值实部决定；$2\\times2$ 情形可用迹与行列式快速分类。",
        "非线性系统在平衡点处线性化时，若特征值实部都非零则可判定局部类型；纯虚特征值需要更高阶分析，如单摆的稳定中心。"
      ],
      "furtherReading": [
        {
          "title": "Elementary Differential Equations and Boundary Value Problems",
          "author": "William E. Boyce, Richard C. DiPrima",
          "note": "二阶线性方程、受迫振动与线性系统的标准教材，例题与习题系统完整，适合配套练习。"
        },
        {
          "title": "Nonlinear Dynamics and Chaos",
          "author": "Steven H. Strogatz",
          "note": "从相平面、线性化到分岔与极限环的经典入门书，对理解稳定性判据的适用边界尤其有帮助。"
        },
        {
          "title": "Differential Equations, Dynamical Systems, and an Introduction to Chaos",
          "author": "Morris W. Hirsch, Stephen Smale, Robert L. Devaney",
          "note": "以动力系统观点讲线性与非线性方程，适合在本课之后进一步学习稳定性与相图理论。"
        }
      ]
    },
    {
      "id": "proofs-1",
      "courseId": "proofs-logic",
      "order": 1,
      "title": "命题、量词、证明方法与反例",
      "summary": "从命题逻辑与量词出发，训练直接证明、逆否命题、反证法、归纳法、构造法与反例的使用；学完后能准确否定含多个量词的命题，并写出步骤完整、理由清楚的基础证明。",
      "estimatedMinutes": 50,
      "objectives": [
        "准确写出命题的否定、逆命题、否命题与逆否命题，并判断它们的真假关系。",
        "识别并正确使用全称量词与存在量词，说明量词顺序对命题意义的影响。",
        "用直接证明、逆否命题与反证法证明初等数论和不等式中的简单命题。",
        "使用数学归纳法、构造法与分类讨论，并用反例否定全称命题。"
      ],
      "content": "## 为什么需要“把话说死”\n\n考虑下面两个句子：\n\n- 对每个实数 $x$，都存在实数 $y$，使得 $x<y$；\n- 存在实数 $y$，使得对每个实数 $x$，都有 $x<y$。\n\n第一句为真：给定 $x$，取 $y=x+1$ 即可。第二句为假：不存在比所有实数都大的实数。两句话用了几乎相同的词，只交换了“对每个”和“存在”的位置，真假却相反。数学中的证明之所以能被别人逐行检查，靠的不是例子多、语气肯定，而是每个词都有精确含义。本课先把这些词说清楚，再训练几种最常用的证明方式。\n\n## 命题、联结词与真值\n\n> **定义（命题）** 能够判断真假的陈述句称为命题（proposition）。真命题的真值为真，假命题的真值为假。\n\n“$3$ 是奇数”“$2+2=5$”是命题；“$x>1$”本身不是命题，因为它的真假取决于 $x$。像“$x>1$”这样含变量的句子称为命题函数，给它一个取值范围并加上量词后，才成为命题。\n\n用联结词可以把简单命题组合成复合命题：\n\n- 否定 $\\neg P$：$P$ 为假时 $\\neg P$ 为真。\n- 合取 $P\\land Q$：$P$ 与 $Q$ 都真时才真。\n- 析取 $P\\lor Q$：$P$ 与 $Q$ 至少一个为真时就真。数学中的“或”通常是相容的，不排除两者都真。\n- 蕴含 $P\\to Q$：只有当 $P$ 为真而 $Q$ 为假时为假，其余情形都为真。\n- 等价 $P\\leftrightarrow Q$：$P$ 与 $Q$ 真值相同时为真。\n\n蕴含的真值表最容易被误解：\n\n| $P$ | $Q$ | $P\\to Q$ |\n| --- | --- | --- |\n| 真 | 真 | 真 |\n| 真 | 假 | 假 |\n| 假 | 真 | 真 |\n| 假 | 假 | 真 |\n\n也就是说，“$P\\to Q$”只排除“$P$ 真而 $Q$ 假”这一种情况。例如“若 $2>3$，则 $1=1$”在逻辑上为真，因为前件为假。这与日常语言里“因为……所以……”的因果意味不同：数学只关心真值。\n\n对条件命题 $P\\to Q$，有三个常被混淆的“变体”：\n\n- 逆命题（converse）：$Q\\to P$；\n- 否命题（inverse）：$\\neg P\\to\\neg Q$；\n- 逆否命题（contrapositive）：$\\neg Q\\to\\neg P$。\n\n其中原命题与逆否命题等价，逆命题与否命题等价，但原命题与逆命题一般不等价。以“若 $x=2$，则 $x^2=4$”为例：原命题为真，逆命题“若 $x^2=4$，则 $x=2$”为假（$x=-2$ 是反例），否命题也为假，逆否命题“若 $x^2\\ne 4$，则 $x\\ne 2$”为真。\n\n## 量词：顺序决定意义\n\n> **定义（全称量词与存在量词）** $\\forall x\\in D,\\ P(x)$ 表示“对每个 $D$ 中的 $x$，$P(x)$ 成立”；$\\exists x\\in D,\\ P(x)$ 表示“存在至少一个 $D$ 中的 $x$，使 $P(x)$ 成立”。\n\n量词的否定规则是：\n\n$$\n\\neg\\bigl(\\forall x\\in D,\\ P(x)\\bigr)\\equiv \\exists x\\in D,\\ \\neg P(x),\\qquad\n\\neg\\bigl(\\exists x\\in D,\\ P(x)\\bigr)\\equiv \\forall x\\in D,\\ \\neg P(x).\n$$\n\n例如“$\\forall x\\in\\mathbb R,\\ x^2\\ge 0$”的否定是“$\\exists x\\in\\mathbb R,\\ x^2<0$”，而不是“$\\forall x\\in\\mathbb R,\\ x^2<0$”。否定时既要换量词，也要否定结论。\n\n多个量词的先后顺序同样不能随意交换。比较\n\n$$\n\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R\\ (x<y)\n\\qquad\\text{与}\\qquad\n\\exists y\\in\\mathbb R\\ \\forall x\\in\\mathbb R\\ (x<y).\n$$\n\n前者为真，后者为假。再如函数在区间 $I$ 上逐点连续与一致连续：逐点连续允许 $\\delta$ 依赖于点 $x$，而一致连续要求存在一个对所有 $x$ 都管用的 $\\delta$：\n\n$$\n\\forall x\\in I\\ \\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall y\\in I:\\ |x-y|<\\delta\\Rightarrow |f(x)-f(y)|<\\varepsilon,\n$$\n$$\n\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x,y\\in I:\\ |x-y|<\\delta\\Rightarrow |f(x)-f(y)|<\\varepsilon.\n$$\n\n数学分析 I 会证明 $f(x)=x^2$ 在 $\\mathbb R$ 上逐点连续但不是一致连续。两句话的差别，全在量词的位置。\n\n## 常用证明方法\n\n### 直接证明与逆否命题\n\n直接证明从假设出发，逐步使用定义、已知定理和运算律，推出结论。例如证明“若整数 $n$ 是奇数，则 $n^2$ 是奇数”：设 $n=2k+1$，则\n\n$$\nn^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1,\n$$\n\n仍是奇数。\n\n要证明 $P\\to Q$，也可以证明其逆否命题 $\\neg Q\\to\\neg P$。例如证明“若 $n^2$ 是偶数，则 $n$ 是偶数”：若 $n$ 是奇数，由上面的计算 $n^2$ 是奇数，与 $n^2$ 为偶数矛盾；故 $n$ 必为偶数。注意这不是反证法：逆否命题证明是对“$n$ 为奇数”这个新假设作直接推理。\n\n### 反证法\n\n反证法（proof by contradiction）先假设结论不成立（连同原假设一起），推出矛盾，从而说明结论必须成立。要证 $P\\to Q$，反证法假设的是 $P\\land\\neg Q$。这个否定必须是整个命题的否定：只否定结论、却丢掉假设 $P$，是不合法的。\n\n一个最简单的例子是证明 $\\sqrt2$ 不是有理数，完整的证明见下文例题。反证法特别适合处理“不存在”“不能表示”“无限多”这类否定性结论：否定之后得到一个可操作的对象，矛盾就容易暴露出来。\n\n### 存在性证明：构造与非构造\n\n要证明“存在 $x$ 满足 $P(x)$”，最直接的办法是具体找出一个 $x$ 并验证。例如要证明“存在整数 $n$ 使 $n^2+n$ 为偶数”，取 $n=1$ 即可。\n\n但也有非构造性的存在证明。比如证明：**存在无理数 $x,y$，使 $x^y$ 是有理数。** 考虑数 $a=\\sqrt2^{\\sqrt2}$。若 $a$ 是有理数，就取 $x=y=\\sqrt2$；若 $a$ 是无理数，就取 $x=a$、$y=\\sqrt2$，则\n\n$$\nx^y=\\left(\\sqrt2^{\\sqrt2}\\right)^{\\sqrt2}=\\sqrt2^{\\,2}=2\n$$\n\n是有理数。两种情形必有一种发生，所以所需的无理数 $x,y$ 存在。这个证明并没有告诉我们 $a$ 究竟是有理数还是无理数，它依赖排中律和指数运算律。这类论证告诉我们“必定存在”，却不给出可计算的具体对象。\n\n### 数学归纳法\n\n数学归纳法用于证明“对所有正整数 $n$，$P(n)$ 成立”。它由两部分组成：\n\n1. 奠基：证明 $P(1)$ 成立；\n2. 归纳步：对任意正整数 $k$，假设 $P(k)$ 成立（归纳假设），证明 $P(k+1)$ 成立。\n\n例如证明前 $n$ 个奇数之和为 $n^2$：当 $n=1$ 时左端为 $1=1^2$；若\n\n$$\n1+3+\\cdots+(2k-1)=k^2,\n$$\n\n则\n\n$$\n1+3+\\cdots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2,\n$$\n\n归纳完成。强归纳法在归纳步中假设 $P(1),\\dots,P(k)$ 全部成立，常用于“若 $n$ 是合数，则 $n=ab$ 且 $a,b$ 更小”这类论证，例如证明每个大于 $1$ 的整数都有素因子。要小心：归纳假设必须被真正用到，奠基不能省略。\n\n### 分类讨论与反例\n\n若结论在不同情形下需要不同论证，可以分情况讨论。例如证明“对任意实数 $x$，$x^2\\ge 0$”：当 $x\\ge 0$ 时由正整数序关系得 $x^2\\ge 0$；当 $x<0$ 时 $-x>0$，于是 $x^2=(-x)^2>0$。使用“不妨设”之前要检查对称性确实成立。\n\n否定全称命题只需一个反例。例如“所有连续函数都可导”被 $f(x)=|x|$ 在 $0$ 处否定；“若 $x^2>1$，则 $x>1$”被 $x=-2$ 否定。反过来，一个例子永远不能证明全称命题，哪怕验算一百个例子也不行。\n\n## 例题\n\n### 例 1：$\\sqrt2$ 不是有理数\n\n**证明。** 反设 $\\sqrt2$ 是有理数，则可写成最简分数\n\n$$\n\\sqrt2=\\frac pq,\\qquad p,q\\in\\mathbb Z,\\ q>0,\\ \\gcd(p,q)=1.\n$$\n\n两边平方得 $p^2=2q^2$，所以 $p^2$ 是偶数。若 $p$ 是奇数，则 $p^2$ 是奇数，矛盾；故 $p$ 是偶数，设 $p=2m$。代入得\n\n$$\n4m^2=2q^2,\\qquad \\text{即}\\qquad q^2=2m^2.\n$$\n\n同理 $q$ 是偶数。于是 $2\\mid p$ 且 $2\\mid q$，与 $\\gcd(p,q)=1$ 矛盾。因此 $\\sqrt2$ 不是有理数。$\\square$\n\n**为什么这样想：** 要直接证明“不存在有理数 $p/q$ 满足 $(p/q)^2=2$”无从下手；反证法把“不存在”变成“存在并具有既约形式”，既约条件又能在通分之后制造矛盾。关键的两步（偶数的平方是偶数、奇数的平方是奇数）都是直接证明。\n\n### 例 2：一个带量词的 $\\varepsilon$–$\\delta$ 命题\n\n**命题。** 对任意 $\\varepsilon>0$，存在 $\\delta>0$，使得对所有实数 $x$，若 $|x-2|<\\delta$，则 $|x^2-4|<\\varepsilon$。\n\n**证明。** 任取 $\\varepsilon>0$。取\n\n$$\n\\delta=\\min\\left\\{1,\\frac{\\varepsilon}{5}\\right\\}.\n$$\n\n若 $|x-2|<\\delta$，则 $|x-2|<1$，从而\n\n$$\n|x+2|=|(x-2)+4|\\le |x-2|+4<5.\n$$\n\n于是\n\n$$\n|x^2-4|=|x-2|\\,|x+2|<5|x-2|<5\\delta\\le \\varepsilon.\n$$\n\n这就完成了证明。\n\n**量词结构：** 证明的开头“任取 $\\varepsilon>0$”对应 $\\forall\\varepsilon$；接着具体给出 $\\delta$ 对应 $\\exists\\delta$；最后对任意满足 $|x-2|<\\delta$ 的 $x$ 作估计，对应 $\\forall x$。注意 $\\delta$ 依赖于 $\\varepsilon$，这并不违反命题。若要否定它，需要给出一个 $\\varepsilon>0$，使得对每个 $\\delta>0$ 都存在 $x$ 满足 $|x-2|<\\delta$ 却 $|x^2-4|\\ge\\varepsilon$；本证明恰好说明这样的 $\\varepsilon$ 不存在。\n\n## 常见逻辑错误\n\n- **用例子代替全称证明。** 验证 $n=1,2,3$ 成立不能证明“对所有 $n$ 成立”。\n- **否定时忘记换量词。** $\\neg(\\forall x\\,P(x))$ 是 $\\exists x\\,\\neg P(x)$，不是 $\\forall x\\,\\neg P(x)$。\n- **否定蕴含写错。** $\\neg(P\\to Q)$ 等价于 $P\\land\\neg Q$，不是 $\\neg P\\to\\neg Q$，也不是 $P\\to\\neg Q$。\n- **把逆命题当原命题。** 由 $P\\to Q$ 与 $Q$ 推出 $P$，或由 $P\\to Q$ 与 $\\neg P$ 推出 $\\neg Q$，都是无效推理。\n- **反证法假设不完整。** 要证 $P\\to Q$，应假设 $P$ 且 $\\neg Q$；只假设 $\\neg Q$ 会丢掉可用的条件。\n- **循环论证。** 把待证结论或其等价形式当作已知使用，或者把“显然”当成证明。每一步都应能指出依据：定义、假设、已证定理或运算律。\n- **“不妨设”缺少对称性。** 交换变量或取反之前，先确认问题在相应变换下不变。\n- **归纳法漏掉奠基或不用归纳假设。** 奠基与归纳步缺一不可；只验证若干情形不是归纳证明。\n- **丢解或增解。** 两边平方、约去可能为零的因子、开方时，要检查是否改变了解集。\n\n## 写证明的检查清单\n\n1. 先写出假设与结论；如果含多个量词，画出量词顺序。\n2. 想清楚结论的形式：全称、存在、蕴含、唯一性？据此选择直接证明、逆否命题、反证法、构造或归纳。\n3. 展开定义，把未知问题化为已知命题；每一步注明理由。\n4. 检查边界情形：等号、零、端点、空集、分母为零。\n5. 最后回读：有没有用未证明的断言？有没有把结论偷偷当前提？是否真正从假设推出了结论？\n\n下一课会把这种精确语言用于集合、关系、函数与基数。届时“存在一个双射”本身就是一个带量词的关系，而 Cantor 对角线法将展示一个漂亮的、以构造为核心的反证。",
      "checks": [
        {
          "type": "single",
          "question": "命题“$\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R,\\ y^2=x$”的否定是哪一个？",
          "options": [
            "$\\exists x\\in\\mathbb R\\ \\forall y\\in\\mathbb R,\\ y^2\\ne x$",
            "$\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R,\\ y^2\\ne x$",
            "$\\exists x\\in\\mathbb R\\ \\exists y\\in\\mathbb R,\\ y^2\\ne x$",
            "$\\forall x\\in\\mathbb R\\ \\forall y\\in\\mathbb R,\\ y^2\\ne x$"
          ],
          "answer": 0,
          "explanation": "否定“对每个 $x$ 都存在 $y$”时，$\\forall x$ 变成 $\\exists x$，$\\exists y$ 变成 $\\forall y$，并把结论 $y^2=x$ 否定为 $y^2\\ne x$，得到“存在 $x$，使得对每个 $y$ 都有 $y^2\\ne x$”。原命题其实是假的：取 $x=-1$ 就没有实数 $y$ 满足 $y^2=-1$；它的否定为真。",
          "id": "proofs-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $n$ 为整数。命题“若 $n^2$ 是奇数，则 $n$ 是奇数”的逆否命题是哪一个？",
          "options": [
            "若 $n$ 是奇数，则 $n^2$ 是奇数",
            "若 $n$ 是偶数，则 $n^2$ 是偶数",
            "若 $n^2$ 是偶数，则 $n$ 是偶数",
            "若 $n^2$ 是奇数，则 $n$ 是偶数"
          ],
          "answer": 1,
          "explanation": "原命题的条件是 $P$：$n^2$ 是奇数，结论是 $Q$：$n$ 是奇数。逆否命题是 $\\neg Q\\to\\neg P$，即“若 $n$ 不是奇数（$n$ 为偶数），则 $n^2$ 不是奇数（$n^2$ 为偶数）”。选项 A 是原命题的逆命题，选项 C 是否命题，它们一般不与原命题等价；选项 D 甚至不是原命题的三种变体之一。",
          "id": "proofs-1--check-2"
        },
        {
          "type": "multiple",
          "question": "以下哪些做法是合法的证明策略？",
          "options": [
            "要证明“对所有正整数 $n$，$P(n)$”，验证 $P(1),P(2),P(3)$ 就够了",
            "要证明 $P\\to Q$，可以假设 $P$ 且 $\\neg Q$，推出矛盾",
            "要证明 $P\\to Q$，可以改证其逆否命题 $\\neg Q\\to\\neg P$",
            "要证明“存在 $x$ 使 $P(x)$”，找出一个具体的 $x$ 并验证 $P(x)$ 是合法的"
          ],
          "answer": [
            1,
            2,
            3
          ],
          "explanation": "A 错：有限的验证不能证明全称命题，例如命题“$n<100$ 对所有正整数 $n$ 成立”在 $n=101$ 处失败。B 是反证法，假设的是整个命题的否定 $P\\land\\neg Q$，合法。C 利用了原命题与逆否命题等价，合法。D 是构造性存在证明，合法。",
          "id": "proofs-1--check-3"
        },
        {
          "type": "input",
          "question": "命题“对所有实数 $x$，都有 $x^2>0$”的一个反例是 $x=$____（填一个实数）。",
          "accepted": [
            "0",
            "零",
            "x=0"
          ],
          "placeholder": "输入一个实数",
          "explanation": "取 $x=0$，则 $x^2=0$，并不大于 $0$，所以该全称命题为假。注意 $x=0$ 是唯一使 $x^2\\le 0$ 的实数；一个反例就足以推翻全称命题。",
          "id": "proofs-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "写出下列命题的否定，并判断原命题与否定命题的真假：\n\n(1) $\\forall x\\in\\mathbb R,\\ \\exists y\\in\\mathbb R,\\ y^2=x$；\n\n(2) $\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in\\mathbb R:\\ |x|<\\delta\\Rightarrow |x^2|<\\varepsilon$。",
          "hint": "按“否定全称得存在、否定存在得全称”的规则逐个量词处理，并注意把最后的结论取否定。判断真假时，先取特殊值试探。",
          "solution": "(1) 否定为 $\\exists x\\in\\mathbb R\\ \\forall y\\in\\mathbb R,\\ y^2\\ne x$。原命题为假：取 $x=-1$，则对任意实数 $y$，$y^2\\ge 0>-1=x$，故 $y^2\\ne x$，即不存在 $y$ 使 $y^2=-1$。否定命题为真。\n\n(2) 否定为 $\\exists\\varepsilon>0\\ \\forall\\delta>0\\ \\exists x\\in\\mathbb R:\\ |x|<\\delta\\ \\text{且}\\ |x^2|\\ge\\varepsilon$。原命题为真：任给 $\\varepsilon>0$，取 $\\delta=\\sqrt{\\varepsilon}$，则 $|x|<\\delta$ 蕴含 $|x^2|=|x|^2<\\delta^2=\\varepsilon$。既然原命题为真，其否定为假。",
          "id": "proofs-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明：$\\sqrt3$ 不是有理数。请明确写出反证法的假设，并说明每一步整除推理的依据。",
          "hint": "假设 $\\sqrt3=p/q$ 为最简分数，得到 $p^2=3q^2$。先证明：若 $3\\mid n^2$，则 $3\\mid n$，可以用 $n=3k+r$ 分类讨论。",
          "solution": "反设 $\\sqrt3$ 是有理数，写成 $\\sqrt3=p/q$，其中 $p,q\\in\\mathbb Z$，$q>0$，$\\gcd(p,q)=1$。平方得 $p^2=3q^2$，于是 $3\\mid p^2$。\n\n先证引理：若整数 $n$ 满足 $3\\mid n^2$，则 $3\\mid n$。若 $n=3k+r$，其中 $r\\in\\{0,1,2\\}$，则 $n^2=9k^2+6kr+r^2$。当 $r=1$ 或 $r=2$ 时，$r^2$ 除以 $3$ 的余数都是 $1$，于是 $n^2\\equiv 1\\pmod 3$，不被 $3$ 整除，与 $3\\mid n^2$ 矛盾。故只能 $r=0$，即 $3\\mid n$。\n\n由 $3\\mid p^2$ 与引理得 $3\\mid p$，设 $p=3m$。代入 $p^2=3q^2$ 得 $9m^2=3q^2$，即 $q^2=3m^2$，所以 $3\\mid q^2$，再由引理得 $3\\mid q$。于是 $3$ 同时整除 $p$ 与 $q$，与 $\\gcd(p,q)=1$ 矛盾。因此 $\\sqrt3$ 不是有理数。",
          "id": "proofs-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用数学归纳法证明：对所有整数 $n\\ge 5$，都有 $2^n>n^2$。",
          "hint": "奠基取 $n=5$。归纳步中 $2^{n+1}=2\\cdot 2^n>2n^2$，只需再证明 $2n^2\\ge(n+1)^2$（对 $n\\ge 5$）；把差写成完全平方来判断符号。",
          "solution": "奠基：$n=5$ 时 $2^5=32>25=5^2$，成立。\n\n归纳步：假设对某个 $n\\ge 5$ 有 $2^n>n^2$。则\n$$2^{n+1}=2\\cdot 2^n>2n^2.$$\n另一方面，\n$$2n^2-(n+1)^2=n^2-2n-1=(n-1)^2-2.$$\n因为 $n\\ge 5$，所以 $(n-1)^2-2\\ge 16-2=14>0$，即 $2n^2>(n+1)^2$。合并得\n$$2^{n+1}>2n^2>(n+1)^2,$$\n归纳步完成。由数学归纳法，对所有整数 $n\\ge 5$ 都有 $2^n>n^2$。\n\n检查：$n=5$ 时 $32>25$，$n=6$ 时 $64>36$；而 $n=4$ 时 $16=16$ 不成立，所以条件 $n\\ge 5$ 确实不能减弱为 $n\\ge 4$。",
          "id": "proofs-1--exercise-3"
        }
      ],
      "takeaways": [
        "蕴含 $P\\to Q$ 只在 $P$ 真 $Q$ 假时为假；其否定是 $P\\land\\neg Q$。",
        "否定含多个量词的命题要逐个换量词并否定结论；量词顺序不能随意交换。",
        "原命题与逆否命题等价，与逆命题不一定等价；“由 $Q$ 推 $P$”是常见谬误。",
        "反证法假设整个命题的否定；逆否命题证明是对新假设的直接论证，两者都合法但不同。",
        "全称命题靠证明，存在命题靠构造或反证；一个反例就足以推翻全称命题。"
      ],
      "furtherReading": [
        {
          "title": "How to Prove It: A Structured Approach",
          "author": "Daniel J. Velleman",
          "note": "系统的证明入门书，逻辑、量词、证明方法与集合部分与本课高度对应，适合边读边做习题。"
        },
        {
          "title": "Book of Proof",
          "author": "Richard Hammack",
          "note": "开放获取的证明入门教材，语言简洁，量词、反证法与归纳法部分适合作为本讲义的英文对照。"
        },
        {
          "title": "How to Read and Do Proofs",
          "author": "Daniel Solow",
          "note": "侧重“怎样想到证明”，把证明技巧拆成可操作的步骤，适合在卡住时查阅策略而非记结论。"
        }
      ]
    },
    {
      "id": "proofs-2",
      "courseId": "proofs-logic",
      "order": 2,
      "title": "集合、关系、函数与基数",
      "summary": "以元素归属和双射为工具，学习集合运算、等价关系与划分、函数的单射满射与双射，以及可数集与不可数集；学完后能用对角线法证明不可数性，并判断常见结构是否为等价关系或双射。",
      "estimatedMinutes": 55,
      "objectives": [
        "用元素法证明集合恒等式，并判断关系是否为等价关系、描述其等价类。",
        "准确判断函数的单射、满射与双射，求像与原像，构造简单的反函数或双射。",
        "用对角线枚举证明 $\\mathbb N\\times\\mathbb N$ 可数，用 Cantor 对角线法证明 $\\mathbb R$ 不可数。",
        "区分可数无限与不可数基数，说明 Cantor–Schröder–Bernstein 定理与选择公理在可数性论证中的作用。"
      ],
      "content": "## 无穷集合可以“一样大”吗\n\n自然数全体 $\\mathbb N$ 与偶数全体 $2\\mathbb N$，哪一个元素更多？直觉会说自然数更多，因为偶数只是自然数的一部分。但映射 $n\\mapsto 2n$ 把每个自然数唯一地送到一个偶数，而且每个偶数恰好被送到一次。就“能否一一配对”而言，两个集合一样大。\n\n这种用双射比较大小的想法，在有限集上就是数数：数一个篮子里的苹果，本质上是把苹果与 $1,2,3,\\dots$ 建立双射。到了无穷集合，它带来许多反直觉的结论：自然数对、整数、有理数、甚至代数数全都“一样多”，而实数则严格更多。本课先把集合、关系与函数这些语言准备好，再进入基数的世界。\n\n## 集合与集合运算\n\n集合是对象的汇集，对象 $x$ 属于集合 $A$ 记作 $x\\in A$。两个集合相等当且仅当它们有相同的元素：\n\n$$\nA=B\\iff \\forall x\\ (x\\in A\\leftrightarrow x\\in B).\n$$\n\n这条外延公理式的约定说明：证明集合相等，通常就是证明两个方向包含关系。常见运算有\n\n- 并集 $A\\cup B=\\{x:x\\in A\\ \\text{或}\\ x\\in B\\}$；\n- 交集 $A\\cap B=\\{x:x\\in A\\ \\text{且}\\ x\\in B\\}$；\n- 差集 $A\\setminus B=\\{x:x\\in A\\ \\text{且}\\ x\\notin B\\}$；\n- 补集 $A^c=\\{x\\in U:x\\notin A\\}$，其中 $U$ 是当前讨论的全集；\n- 幂集 $\\mathcal P(A)=\\{B:B\\subseteq A\\}$；\n- 笛卡尔积 $A\\times B=\\{(a,b):a\\in A,\\ b\\in B\\}$。\n\n集合恒等式可以用“元素法”证明。例如 De Morgan 律 $(A\\cup B)^c=A^c\\cap B^c$：对任意 $x$，\n\n$$\nx\\in (A\\cup B)^c\\iff x\\notin A\\cup B\\iff x\\notin A\\ \\text{且}\\ x\\notin B\\iff x\\in A^c\\cap B^c.\n$$\n\n因为 $x$ 任意，两边集合相等。这里每一步都是逻辑等价，而不是单向蕴含；这是元素法证明最需要检查的地方。我们默认 ZFC 集合论中的常用规则与选择公理，不展开公理集合论的技术细节。\n\n## 关系、等价关系与划分\n\n> **定义（关系）** 从 $A$ 到 $B$ 的关系是 $A\\times B$ 的一个子集。若 $(a,b)$ 属于关系 $R$，记作 $a\\,R\\,b$。\n\n集合 $A$ 上的关系 $\\sim$ 若满足以下三条，就称为等价关系（equivalence relation）：\n\n1. 自反性：$\\forall a\\in A$，$a\\sim a$；\n2. 对称性：$a\\sim b\\Rightarrow b\\sim a$；\n3. 传递性：$a\\sim b$ 且 $b\\sim c\\Rightarrow a\\sim c$。\n\n对每个 $a\\in A$，等价类 $[a]=\\{x\\in A:x\\sim a\\}$。等价关系把集合切成互不相交的块：$a\\in[a]$；$[a]=[b]$ 当且仅当 $a\\sim b$；若 $[a]\\cap[b]\\ne\\varnothing$，则两个类相等。反之，$A$ 的任意一个划分也定义一个等价关系“在同一块中”。因此“等价关系”与“划分”是同一件事的两种说法，这一点在群论、线性代数与测度论中反复出现。\n\n判断等价关系时，三个性质都要逐一验证。例如实数上的关系 $x\\sim y\\iff x-y\\in\\mathbb Z$：自反性来自 $x-x=0\\in\\mathbb Z$；对称性来自 $-(x-y)\\in\\mathbb Z$；传递性来自 $(x-y)+(y-z)=x-z\\in\\mathbb Z$。它把实数按小数部分分类，$[0]=\\mathbb Z$，$[x]\\cap[0,1)$ 恰有一个点。非例子也很有用：$<$ 不自反、不对称；$|x-y|\\le 1$ 不自反？它自反且对称，但不传递：$0\\sim1$、$1\\sim2$，而 $0\\not\\sim2$。\n\n若把“对称”换成“反对称”（$a\\sim b$ 且 $b\\sim a\\Rightarrow a=b$），再保留自反与传递，就得到偏序（partial order），例如正整数集上的整除关系、幂集上的包含关系。等价关系做分类，偏序做层次，这是两种最基本的组织结构。\n\n## 函数：单射、满射、双射\n\n> **定义（函数）** 函数 $f:A\\to B$ 给每个 $a\\in A$ 指定唯一一个 $f(a)\\in B$。$A$ 称为定义域，$B$ 称为陪域。\n\n$f$ 的像为 $f(A)=\\{f(a):a\\in A\\}\\subseteq B$；对 $S\\subseteq B$，原像 $f^{-1}(S)=\\{a\\in A:f(a)\\in S\\}$。请注意原像 $f^{-1}(S)$ 对任何函数都有定义，不要与反函数混淆。\n\n- 单射（injective）：$f(a)=f(a')\\Rightarrow a=a'$，不同输入给不同输出。\n- 满射（surjective）：对每个 $b\\in B$，存在 $a\\in A$ 使 $f(a)=b$，即 $f(A)=B$。\n- 双射（bijective）：既单又满，即 $A$ 与 $B$ 的元素可以一一配对。\n\n例如 $f:\\mathbb R\\to\\mathbb R$，$f(x)=x^2$ 不是单射（$f(-1)=f(1)$），不是满射（像为 $[0,\\infty)$），所以不是双射；但把定义域与陪域都换成 $[0,\\infty)$，$g(x)=x^2$ 就是双射，其反函数是 $g^{-1}(y)=\\sqrt y$。$h:\\mathbb N\\to\\mathbb N$，$h(n)=n+1$ 是单射但不是满射（$1$ 没有原像）。这些例子说明：单射、满射、双射都同时依赖于定义域和陪域的选取。\n\n复合 $(g\\circ f)(x)=g(f(x))$ 满足结合律。若 $f,g$ 都是单射，则 $g\\circ f$ 是单射；若 $f$ 是满射、$g$ 是满射，则 $g\\circ f$ 是满射；因此双射的复合仍是双射。反过来也有用：若 $g\\circ f$ 是单射，则 $f$ 是单射；若 $g\\circ f$ 是满射，则 $g$ 是满射。函数 $f:A\\to B$ 存在反函数 $f^{-1}:B\\to A$ 当且仅当 $f$ 是双射；反函数满足 $f^{-1}\\circ f=\\mathrm{id}_A$、$f\\circ f^{-1}=\\mathrm{id}_B$，并且唯一。\n\n## 基数：无穷集合的大小\n\n> **定义（等势与可数）** 若存在双射 $f:A\\to B$，称 $A$ 与 $B$ 等势，记作 $|A|=|B|$。与 $\\mathbb N$ 等势的集合称为可数无限（countably infinite）；有限集与可数无限集统称至多可数（at most countable）。\n\n按这个定义，$2\\mathbb N$ 与 $\\mathbb N$ 等势（$n\\mapsto 2n$），$\\mathbb N$ 与 $\\mathbb N\\cup\\{\\ast\\}$ 等势（把 $\\ast$ 映到 $1$，把 $n$ 映到 $n+1$）。这是“无穷旅馆”现象的数学内容：无穷集合可以加上一个元素仍与自身等势，也可以删去一个元素仍与自身等势。\n\n**$\\mathbb N\\times\\mathbb N$ 可数。** 按对角线枚举：\n\n$$\n(1,1);\\ (1,2),(2,1);\\ (1,3),(2,2),(3,1);\\ (1,4),(2,3),(3,2),(4,1);\\ \\dots\n$$\n\n每一对 $(i,j)$ 唯一出现在第 $i+j$ 条对角线上，因此这是一个双射 $\\mathbb N\\to\\mathbb N\\times\\mathbb N$。\n\n由这个事实可以推出：$\\mathbb Z$ 可数（枚举 $0,1,-1,2,-2,\\dots$）；$\\mathbb Q$ 可数（下文练习）；可数个可数集的并仍可数。后一条在 ZFC 中成立，证明用到可数选择公理：把每个可数集逐一枚举，再沿对角线排列。这个“可数并”结论在测度论中会再次出现。\n\n**$\\mathbb R$ 不可数。** 只需证明 $(0,1)$ 不可数：若 $\\mathbb R$ 可数，其子集 $(0,1)$ 也至多可数；而 $(0,1)$ 是无限集，于是可数，矛盾。反设\n\n$$\n(0,1)=\\{x_1,x_2,x_3,\\dots\\}.\n$$\n\n约定每个 $x_n$ 的十进制展开取“不以无穷多个 $9$ 结尾”的那一种（有限小数取末尾补 $0$ 的写法）。记\n\n$$\nx_n=0.d_{n1}d_{n2}d_{n3}\\cdots,\\qquad d_{nk}\\in\\{0,1,\\dots,9\\}.\n$$\n\n构造 $y=0.a_1a_2a_3\\cdots$：若 $d_{nn}=1$ 则令 $a_n=2$，否则令 $a_n=1$。这样 $y\\in(0,1)$，且 $y$ 的十进制数字只取 $1$ 或 $2$，因此它的十进制展开是唯一的。对每个 $n$，$y$ 的第 $n$ 位与 $x_n$ 的第 $n$ 位不同；又两者的展开都不是以无穷多个 $9$ 结尾的写法，所以 $y\\ne x_n$。这与 $\\{x_1,x_2,\\dots\\}$ 列出了 $(0,1)$ 的全部元素矛盾。故 $\\mathbb R$ 不可数。这个论证称为 Cantor 对角线法（diagonal argument）。\n\n更一般地，对任意集合 $A$，都有 $|\\mathcal P(A)|>|A|$。假设存在双射 $f:A\\to\\mathcal P(A)$，令\n\n$$\nD=\\{a\\in A:a\\notin f(a)\\}.\n$$\n\n$D$ 是 $A$ 的子集，故 $D=f(a_0)$ 对某个 $a_0\\in A$ 成立。于是 $a_0\\in D\\iff a_0\\notin f(a_0)=D$，矛盾。这说明幂集总是严格更大；特别地 $|\\mathcal P(\\mathbb N)|>|\\mathbb N|$。可以证明 $|\\mathbb R|=|\\mathcal P(\\mathbb N)|$，但连续统假设（是否存在基数严格介于 $|\\mathbb N|$ 与 $|\\mathbb R|$ 之间的集合）独立于 ZFC，本课程不展开。\n\n比较基数还有一个常用工具：**Cantor–Schröder–Bernstein 定理**——若存在单射 $A\\to B$ 与单射 $B\\to A$，则存在双射 $A\\to B$。其证明通过追踪元素在两次单射下的“链条”并决定哪些元素取第一个映射、哪些取第二个映射来完成，这里只陈述结论。它常用来避免显式构造双射：分别给出两个方向的单射即可。\n\n## 例题\n\n### 例 1：$\\mathbb N\\times\\mathbb N$ 的显式双射\n\n上面已经给出对角线枚举。形式化地，按 $i+j=2,3,4,\\dots$ 分组，第 $m$ 组列出\n\n$$\n(1,m-1),(2,m-2),\\dots,(m-1,1),\n$$\n\n组内按第一个坐标递增。第 $m$ 组有 $m-1$ 个元素，因此每个正整数恰好出现一次：若 $i+j=m$，则 $(i,j)$ 在组内第 $i$ 个位置。这给出双射 $\\mathbb N\\to\\mathbb N\\times\\mathbb N$。\n\n**为什么这样想：** 直接把 $\\mathbb N\\times\\mathbb N$ 排成无穷矩阵，会发现第一行永远列不完；对角线把“两个方向都无限”的结构切成一条条有限的斜线，每条斜线只有有限多个元素，于是可以一条一条地数完。\n\n### 例 2：$\\mathbb R$ 上的等价关系 $x\\sim y\\iff x-y\\in\\mathbb Q$\n\n**验证。** 自反：$x-x=0\\in\\mathbb Q$。对称：若 $x-y\\in\\mathbb Q$，则 $y-x=-(x-y)\\in\\mathbb Q$。传递：若 $x-y\\in\\mathbb Q$ 且 $y-z\\in\\mathbb Q$，则 $x-z=(x-y)+(y-z)\\in\\mathbb Q$。所以 $\\sim$ 是等价关系。\n\n等价类是 $[x]=x+\\mathbb Q=\\{x+q:q\\in\\mathbb Q\\}$。$[0]=\\mathbb Q$；不同等价类互不相交；每个等价类都是可数无限集；每个等价类都在 $\\mathbb R$ 中稠密（因为 $\\mathbb Q$ 稠密）。于是\n\n$$\n\\mathbb R=\\bigcup_{x\\in\\mathbb R}[x]\n$$\n\n把实数分成不可数多个可数集。为什么不可数？若只有可数多个类，则 $\\mathbb R$ 是可数个可数集的并，从而是可数的，矛盾。因此 $\\mathbb R/\\sim$ 是不可数集。这个例子说明：用等价关系“取商”可以把一个不可数集压成一个不可数商集，而每个纤维（等价类）本身又很小；测度论中的“平移不变性”与选择公理带来的不可测集，也正与这类结构有关。\n\n### 例 3：$(0,1)$ 与 $\\mathbb R$ 等势\n\n令 $f:(0,1)\\to\\mathbb R$，$f(x)=\\tan\\bigl(\\pi(x-\\tfrac12)\\bigr)$。当 $x$ 从 $0$ 变到 $1$ 时，$\\pi(x-\\tfrac12)$ 从 $-\\tfrac\\pi2$ 变到 $\\tfrac\\pi2$，而 $\\tan$ 在该区间上严格递增，值域为 $\\mathbb R$。因此 $f$ 是双射，$(0,1)$ 与 $\\mathbb R$ 等势。\n\n结合例 2 可以看到，基数只关心“能否一一配对”，完全忽略长度、距离、面积等几何信息。$(0,1)$ 与 $\\mathbb R$ 长度不同，基数却相同；这类“不变量”之间的差异，正是下一阶段引入测度与 Lebesgue 积分的动机之一。\n\n## 常见误区\n\n- **把子集关系当成基数比较。** $2\\mathbb N\\subsetneq\\mathbb N$，但两者等势；有限集的“真子集更小”不能推广到无限集。\n- **把“可数”与“有限”混淆。** 本课中“可数无限”指与 $\\mathbb N$ 等势；有限集与可数无限集统称至多可数。\n- **以为 $\\mathbb Q$ 比 $\\mathbb N$“更密”就更大。** 稠密性与基数无关：$\\mathbb Q$ 稠密但是可数的，$\\mathbb R$ 才不可数。\n- **对角线法只写“构造一个不在列表中的数”而不处理十进制歧义。** $0.4999\\dots=0.5000\\dots$，必须约定展开或避开 $0$ 与 $9$，否则论证不完整。\n- **把原像当反函数。** $f^{-1}(S)$ 对任何函数都有意义；反函数只对双射存在。\n- **只验证部分性质就断定等价关系。** 忘记传递性是常见错误；“$|x-y|\\le 1$”就是反例。\n- **在无限集里用有限的直觉。** “可数并仍可数”依赖可数选择（在 ZFC 中成立）；若去掉选择公理，基数之间可能出现不可比较的情形。本课程在 ZFC 下讨论，不涉及这些更深的基础问题。\n\n## 从集合到结构\n\n集合、关系、函数是后面所有课程的通用语言：线性代数中的线性映射就是保持运算的函数，群同态就是保持乘法的函数，拓扑中的连续映射是保持开集的函数，测度论中的可测函数是保持可测结构的函数。而“等价关系把集合分类”的思想，会在商群、商空间、商拓扑、$L^p$ 空间（把几乎处处相等的函数视为同一个元素）中反复出现。\n\n下一门课数学分析 I 将从实数完备性出发。届时会看到，$\\mathbb Q$ 虽然可数，却有“空隙”；填补这些空隙，才能让单调有界数列收敛、让介值定理成立，也才能让微积分建立在牢固的基础上。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪一个映射是 $(0,1)$ 到 $\\mathbb R$ 的双射？",
          "options": [
            "$f(x)=x^2$",
            "$f(x)=\\dfrac1x$",
            "$f(x)=\\tan\\bigl(\\pi(x-\\tfrac12)\\bigr)$",
            "$f(x)=x$"
          ],
          "answer": 2,
          "explanation": "选项 C 中，当 $x$ 从 $0$ 变到 $1$ 时，$\\pi(x-\\tfrac12)$ 从 $-\\tfrac\\pi2$ 变到 $\\tfrac\\pi2$，$\\tan$ 在这个区间上严格递增且值域为 $\\mathbb R$，所以 C 是双射。A 的值域是 $(0,1)$，不是满射；B 的值域是 $(1,\\infty)$，不是满射；D 的值域是 $(0,1)$，不是满射。",
          "id": "proofs-2--check-1"
        },
        {
          "type": "multiple",
          "question": "以下哪些集合是可数无限集？",
          "options": [
            "$\\mathbb Z$",
            "$\\mathbb Q$",
            "$\\mathbb R$",
            "$\\mathbb N\\times\\mathbb N$",
            "$\\mathcal P(\\mathbb N)$"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "$\\mathbb Z$ 可枚举为 $0,1,-1,2,-2,\\dots$；$\\mathbb Q$ 是可数无限的（见练习）；$\\mathbb N\\times\\mathbb N$ 可按对角线枚举；$\\mathbb R$ 不可数，$\\mathcal P(\\mathbb N)$ 由 Cantor 定理也严格大于 $\\mathbb N$，都不可数。",
          "id": "proofs-2--check-2"
        },
        {
          "type": "single",
          "question": "设 $f:\\mathbb N\\to\\mathbb N$，$f(n)=n+1$。关于 $f$ 判断正确的是：",
          "options": [
            "$f$ 是双射",
            "$f$ 是单射但不是满射",
            "$f$ 是满射但不是单射",
            "$f$ 既不是单射也不是满射"
          ],
          "answer": 1,
          "explanation": "若 $n+1=m+1$ 则 $n=m$，所以 $f$ 是单射；但 $1$ 不在 $f$ 的像中（若 $n+1=1$ 则 $n=0\\notin\\mathbb N$），所以 $f$ 不是满射。注意若把定义域与陪域改为 $\\mathbb Z$，同一个公式 $n\\mapsto n+1$ 就是双射——单射与满射依赖于定义域和陪域的选取。",
          "id": "proofs-2--check-3"
        },
        {
          "type": "input",
          "question": "集合 $A=\\{1,2,3\\}$ 的幂集 $\\mathcal P(A)$ 有多少个元素？",
          "accepted": [
            "8",
            "8个",
            "2^3"
          ],
          "placeholder": "输入一个整数",
          "explanation": "$A$ 的每个子集由“每个元素取或不取”决定，共有 $2^3=8$ 个子集：空集、三个单点集、三个二元子集和 $A$ 本身。",
          "id": "proofs-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $f:\\mathbb R\\to\\mathbb R$，$f(x)=x^2$。\n\n(1) 证明 $f$ 不是单射；\n(2) 求 $f$ 的像；\n(3) $f$ 是否为满射？\n(4) 令 $g:[0,\\infty)\\to[0,\\infty)$，$g(x)=x^2$，证明 $g$ 是双射并写出反函数。",
          "hint": "单射看“不同输入是否可能给出同一输出”；满射看陪域中每个元素是否都有原像；第 (4) 问注意定义域与陪域都限制为非负实数。",
          "solution": "(1) 取 $x_1=-1$，$x_2=1$，则 $x_1\\ne x_2$ 但 $f(x_1)=f(x_2)=1$，所以 $f$ 不是单射。\n\n(2) 对任意 $x\\in\\mathbb R$，$x^2\\ge 0$，所以 $f(\\mathbb R)\\subseteq[0,\\infty)$；反过来，对任意 $y\\ge 0$，取 $x=\\sqrt y$，则 $f(x)=y$。故 $f(\\mathbb R)=[0,\\infty)$。\n\n(3) 陪域是 $\\mathbb R$，而像为 $[0,\\infty)\\ne\\mathbb R$，例如 $-1$ 没有原像，所以 $f$ 不是满射。\n\n(4) 若 $x_1,x_2\\ge 0$ 且 $x_1^2=x_2^2$，则 $(x_1-x_2)(x_1+x_2)=0$。由于 $x_1+x_2\\ge 0$，若 $x_1+x_2=0$ 则 $x_1=x_2=0$；否则 $x_1=x_2$。故 $g$ 是单射。对任意 $y\\ge 0$，取 $x=\\sqrt y\\ge 0$，有 $g(x)=y$，故 $g$ 是满射。因此 $g$ 是双射，且 $g^{-1}(y)=\\sqrt y$，$y\\ge 0$。",
          "id": "proofs-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明 $\\mathbb Z\\times\\mathbb N$ 是可数无限集，并由此证明 $\\mathbb Q$ 是可数无限集。",
          "hint": "先利用 $\\mathbb N\\times\\mathbb N$ 的对角线枚举说明 $\\mathbb Z\\times\\mathbb N$ 可数；再考虑映射 $(p,q)\\mapsto p/q$。注意“可数集在映射下的像”至多可数，而 $\\mathbb Q$ 含有无限子集 $\\mathbb N$。",
          "solution": "(1) $\\mathbb Z$ 可枚举为 $0,1,-1,2,-2,\\dots$，所以存在双射 $\\mathbb N\\to\\mathbb Z$。把它与 $\\mathbb N$ 上的恒等映射取乘积，得到双射 $\\mathbb N\\times\\mathbb N\\to\\mathbb Z\\times\\mathbb N$。而 $\\mathbb N\\times\\mathbb N$ 可数（按 $i+j$ 的对角线枚举），故 $\\mathbb Z\\times\\mathbb N$ 可数；它显然是无限集，因此是可数无限集。\n\n(2) 定义 $\\varphi:\\mathbb Z\\times\\mathbb N\\to\\mathbb Q$，$\\varphi(p,q)=p/q$。由于 $\\mathbb Z\\times\\mathbb N$ 可数，可以把它枚举为 $(p_1,q_1),(p_2,q_2),\\dots$。依次列出 $\\varphi(p_1,q_1),\\varphi(p_2,q_2),\\dots$，并跳过已经出现过的数，就得到 $\\mathbb Q$ 的一个枚举（可能有限，但下面说明它无限）。每个有理数 $r$ 都能写成 $p/q$（$p\\in\\mathbb Z$，$q\\in\\mathbb N$），故 $r=\\varphi(p,q)$ 一定出现在列表中，这说明上述枚举覆盖了 $\\mathbb Q$。另一方面 $\\mathbb Q$ 包含 $\\mathbb N$，所以不是有限集。故 $\\mathbb Q$ 可数无限。\n\n注：对一个可数集作映射，其像至多可数：可以枚举定义域并逐个列出像，删去重复项即可。",
          "id": "proofs-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "构造一个从 $[0,1]$ 到 $(0,1)$ 的双射。（提示：把两个端点与一列点作“错位平移”，其余点保持不变。）",
          "hint": "考虑 $S=\\{0,1\\}\\cup\\{\\frac1n:n\\ge 2\\}$。把 $S$ 排成一列 $s_0=0,\\ s_1=1,\\ s_k=\\frac1k\\ (k\\ge 2)$，令 $s_k$ 映到 $s_{k+2}$，不在 $S$ 中的点保持不动。",
          "solution": "令 $S=\\{0,1\\}\\cup\\{\\tfrac1n:n\\ge 2\\}$，并把 $S$ 中的元素排列为\n$$s_0=0,\\quad s_1=1,\\quad s_k=\\frac1k\\ (k\\ge 2).$$\n定义 $f:[0,1]\\to(0,1)$ 如下：\n$$f(x)=\\begin{cases}s_{k+2},& x=s_k\\in S,\\\\ x,& x\\notin S.\\end{cases}$$\n\n先看像落在哪里。对 $x=s_k\\in S$，$f(x)=s_{k+2}\\in\\{1/n:n\\ge 2\\}\\subset(0,1)$；对 $x\\notin S$，因 $x\\in[0,1]\\setminus S=(0,1)\\setminus\\{1/n:n\\ge 2\\}$，仍有 $f(x)=x\\in(0,1)$。所以 $f$ 确实映入 $(0,1)$。\n\n再证满射。任取 $y\\in(0,1)$。若 $y=\\frac1n$（$n\\ge 2$），则 $y=s_n$；若 $n=2$，则 $y=s_2=f(s_0)$；若 $n\\ge 3$，则 $y=s_n=f(s_{n-2})$。若 $y\\notin\\{1/n:n\\ge 2\\}$，则 $y\\notin S$ 且 $y\\in(0,1)$，于是 $f(y)=y$。故每个 $y\\in(0,1)$ 都被取到。\n\n最后证单射。$S$ 上的部分 $s_k\\mapsto s_{k+2}$ 是单射；不在 $S$ 中的点固定不动，也是单射；两类点的像分别是 $\\{1/n:n\\ge 2\\}$ 与 $(0,1)\\setminus\\{1/n:n\\ge 2\\}$，互不相交。因此 $f$ 是单射。\n\n综上，$f$ 是 $[0,1]$ 到 $(0,1)$ 的双射。这个构造也说明，去掉或添上有限个甚至可数个点，不改变无穷集合的基数。",
          "id": "proofs-2--exercise-3"
        }
      ],
      "takeaways": [
        "集合相等用外延公理：元素法证明通常写成双向逻辑等价。",
        "等价关系把集合划分为互不相交的等价类；等价关系与划分是同一件事的两种说法。",
        "单射、满射、双射都依赖于定义域与陪域的选取；反函数存在当且仅当双射。",
        "双射是基数的比较标准：$\\mathbb Z$、$\\mathbb Q$、$\\mathbb N\\times\\mathbb N$ 可数，而 $\\mathbb R$、$\\mathcal P(\\mathbb N)$ 不可数。",
        "Cantor 对角线法需要处理十进制展开的歧义；Cantor–Schröder–Bernstein 定理可用于避免显式构造双射。"
      ],
      "furtherReading": [
        {
          "title": "Naive Set Theory",
          "author": "Paul R. Halmos",
          "note": "经典的小册子，从外延、有序对到选择公理，叙述精炼；适合在学过本课后系统补集合论语言。"
        },
        {
          "title": "Elements of Set Theory",
          "author": "Herbert B. Enderton",
          "note": "公理化集合论的本科入门教材，关系、函数与基数部分讲得细致，可用于查清“可数并”和选择公理的细节。"
        },
        {
          "title": "How to Prove It: A Structured Approach",
          "author": "Daniel J. Velleman",
          "note": "其中集合、关系、函数与基数章节配有大量证明练习，适合与讲义同步训练。"
        }
      ]
    },
    {
      "id": "linear-algebra-1",
      "courseId": "linear-algebra",
      "order": 1,
      "title": "向量空间、线性映射与矩阵",
      "summary": "从线性方程组解的结构出发，建立向量空间、基与维数、线性映射与矩阵的语言，证明秩–零化度定理，并学会用高斯消元读出核、像与秩。",
      "estimatedMinutes": 55,
      "objectives": [
        "能判断子空间，并用交换引理论证维数与基的选择无关。",
        "能把线性映射在给定基下写成矩阵，并解释矩阵乘法与映射复合的对应。",
        "能计算线性映射的核、像、秩与零化度，并用秩–零化度定理验证结果。"
      ],
      "content": "## 从一个问题开始\n\n解线性方程组时，我们真正关心的是什么？考虑\n$$\nT:\\mathbb R^3\\to\\mathbb R^2,\\qquad T(x,y,z)=(x+2y+z,\\ 2x+4y+3z).\n$$\n把它写成矩阵是\n$$\nA=\\begin{pmatrix}1&2&1\\\\2&4&3\\end{pmatrix}.\n$$\n解 $T(x,y,z)=(1,3)$ 时，消元得到 $z=1$、$x+2y=0$，于是所有解形如 $(-2t,t,1)$。这里有两层信息：一个特解 $(0,0,1)$，以及“齐次解”方向 $(-2,1,0)$。为什么齐次解恰好是一维的？为什么有些不同的输入会被 $T$ 压成同一个输出？\n\n线性代数的回答不是“再算一遍”，而是引入两个对象：向量空间（允许做线性运算的集合）与线性映射（保持这些运算的映射），然后用维数把它们量化。本课的主线是：**矩阵是线性映射在基下的账本；核与像度量一个线性映射“损失了多少信息”。**\n\n## 向量空间、基与维数\n\n设 $F$ 是域（现在可以把 $F$ 想成 $\\mathbb R$ 或 $\\mathbb C$）。$F$ 上的向量空间是一个集合 $V$，带有加法与数乘，满足交换律、结合律、分配律，有零向量，每个向量有负向量，且 $1v=v$。这些公理的作用只有一个：保证“线性组合”有良好的代数规则。\n\n例子远不止 $\\mathbb R^n$：次数不超过 $n$ 的实系数多项式构成空间 $\\mathbb R[x]_{\\le n}$；$m\\times n$ 实矩阵构成空间 $M_{m\\times n}(\\mathbb R)$；闭区间上的连续函数构成空间 $C[0,1]$。判断子集 $W\\subseteq V$ 是否为子空间，只需检查：$0\\in W$；对加法封闭；对数乘封闭——合起来就是“$W$ 非空且对任意线性组合封闭”。\n\n> **定义（基与维数）** 若 $v_1,\\dots,v_n$ 线性无关且张成 $V$，则称它们是 $V$ 的一组基，$n$ 称为 $V$ 的维数，记作 $\\dim V=n$。\n\n这里最值得追问的是：维数为什么与基的选择无关？证明的关键是交换引理：若 $m$ 个向量线性无关，$n$ 个向量张成空间，则 $m\\le n$。于是任意两组基的长度互相不超过对方，只能相等。由此还得到：$\\mathbb R^n$ 中任意 $n+1$ 个向量线性相关；子空间的维数不超过全空间，且等号成立当且仅当两者相同。\n\n**几何直观。** 基就是把空间“拉直”的坐标系。$\\mathbb R^2$ 中两个不共线的向量张成整个平面；$\\mathbb R^3$ 中三个向量若共面，就只能张成一张过原点的平面。维数是空间独立的“自由度”数目。\n\n## 线性映射与矩阵\n\n> **定义（线性映射）** 映射 $T:V\\to W$ 若满足 $T(u+v)=T(u)+T(v)$ 与 $T(\\lambda u)=\\lambda T(u)$，则称为线性映射；当 $V=W$ 时称为线性变换。\n\n**关键事实：线性映射由它在基上的取值完全决定。** 取 $V$ 的基 $v_1,\\dots,v_n$，任取 $u=\\sum x_jv_j$，则 $T(u)=\\sum x_jT(v_j)$。反过来，只要为每个 $T(v_j)$ 指定 $W$ 中的像，上面的公式就定义出一个线性映射。因此选定基之后，线性映射与矩阵一一对应。\n\n具体地，若 $W$ 的基为 $w_1,\\dots,w_m$，把 $T(v_j)=\\sum_i a_{ij}w_i$ 的系数排成矩阵 $A=(a_{ij})$，则 $T$ 在坐标下就是 $x\\mapsto Ax$。**矩阵的第 $j$ 列，就是第 $j$ 个基向量的像的坐标。** 矩阵乘法对应映射的复合：若 $S$ 的矩阵为 $B$，则 $S\\circ T$ 的矩阵为 $BA$（注意顺序）。这解释了矩阵乘法为什么这样定义，也解释了它为什么一般不交换。\n\n例如，开头 $T$ 的矩阵第一列 $(1,2)^T$ 正是 $T(1,0,0)$，即第一个标准基向量的像。\n\n## 核、像与秩–零化度定理\n\n> **定义** $\\ker T=\\{v\\in V:T(v)=0\\}$，$\\operatorname{im}T=\\{T(v):v\\in V\\}$。它们分别是 $V$ 与 $W$ 的子空间。\n\n$T$ 是单射当且仅当 $\\ker T=\\{0\\}$；$T$ 是满射当且仅当 $\\operatorname{im}T=W$。这使“方程解的唯一性与存在性”变成了两个子空间的问题。\n\n> **秩–零化度定理（rank–nullity）** 设 $V$ 有限维，$T:V\\to W$ 线性，则\n> $$\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T.$$\n\n**证明.** 取 $\\ker T$ 的一组基 $u_1,\\dots,u_k$，把它扩充为 $V$ 的基 $u_1,\\dots,u_k,v_1,\\dots,v_r$（交换引理）。只需证明 $T(v_1),\\dots,T(v_r)$ 是 $\\operatorname{im}T$ 的基。\n它们张成 $\\operatorname{im}T$：任意 $T\\bigl(\\sum a_iu_i+\\sum b_jv_j\\bigr)=\\sum b_jT(v_j)$，因为 $T(u_i)=0$。\n它们线性无关：若 $\\sum b_jT(v_j)=0$，则 $\\sum b_jv_j\\in\\ker T$，可写成 $\\sum a_iu_i$；由 $u_1,\\dots,u_k,v_1,\\dots,v_r$ 线性无关，所有 $a_i,b_j$ 都为零。于是 $\\dim\\operatorname{im}T=r$，而 $r=\\dim V-k$，即得结论。\n\n**为什么值得记住？** 这是一个守恒律：定义域的维数 $=$ 被压掉的方向数 $+$ 存活下来的方向数。矩阵的秩 $\\operatorname{rank}A=\\dim\\operatorname{im}T$，零化度 $\\operatorname{nullity}A=\\dim\\ker T$。对 $n$ 阶方阵，可逆、单射、满射、满秩四件事等价。\n\n**用消元法读结构。** 对矩阵做初等行变换得到行最简形：主元个数 $=$ 秩；非主元列对应的变量是自由变量，个数 $=$ 零化度；主元列在原矩阵中的位置给出列空间的一组基。注意，行变换不改变行空间、不改变解集，却会改变列空间本身——所以列空间的基要从**原矩阵**的主元列取，不能取行化简后的矩阵的列。这是常见的错误来源。\n\n## 例题\n\n**例 1.** 对开头的 $T$，求 $\\ker T$、$\\operatorname{im}T$ 以及它们的维数。\n\n解：$T(x,y,z)=0$ 给出 $x+2y+z=0$ 与 $2x+4y+3z=0$。第二式减去第一式的 $2$ 倍得 $z=0$，于是 $x=-2y$，故 $\\ker T=\\operatorname{span}\\{(-2,1,0)\\}$，$\\dim\\ker T=1$。\n像由三列 $(1,2),(2,4),(1,3)$ 张成；其中 $(1,2),(1,3)$ 线性无关，故 $\\operatorname{im}T=\\mathbb R^2$，$\\dim\\operatorname{im}T=2$。验证：$1+2=3=\\dim\\mathbb R^3$。\n\n注意第一、二列共线：$e_2$ 的像恰好是 $e_1$ 的像的 $2$ 倍，这正对应核向量 $(-2,1,0)$，因为 $T(-2,1,0)=-2T(e_1)+T(e_2)=0$；而 $e_3$ 的像与它们不共线，所以像的维数为 $2$。\n\n**例 2.** 设 $T:\\mathbb R^3\\to\\mathbb R^3$ 由 $T(x,y,z)=(x+y,\\ y+z,\\ x+2y+z)$ 给出。求 $\\dim\\ker T$。\n\n解：写出矩阵\n$$\nA=\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&2&1\\end{pmatrix}.\n$$\n第三行等于第一行加第二行，故秩至多为 $2$；而前两行线性无关，所以秩恰为 $2$。由秩–零化度定理，$\\dim\\ker T=3-2=1$。直接解也得到 $\\ker T=\\operatorname{span}\\{(-1,1,-1)\\}$。\n\n## 常见误区与联系\n\n- **“维数就是向量个数”**：维数是基的元素个数，不是空间元素个数。有限域上的空间元素个数是 $|F|^{\\dim V}$。\n- **“矩阵的秩等于非零行数”**：只有对行最简形才可以直接数非零行；一般矩阵的非零行数受行变换影响。秩是行空间或列空间的维数，是相似与等价意义下的不变量。\n- **“线性映射把直线变成直线”**：它还会把整条过原点的直线压成一个点，这正是核的几何意义。\n- 与后续课程的联系：行列式将在第二课回答“方阵何时可逆、体积如何缩放”；特征值回答“哪些方向不被转向”；内积将在第三课回答“如何度量长度与角度”。本课中“基—坐标—矩阵”的三段式会反复出现。",
      "checks": [
        {
          "type": "single",
          "question": "设 $T:V\\to W$ 是有限维向量空间之间的线性映射。下列条件中，与“$T$ 是单射”等价的是？",
          "options": [
            "$\\ker T=\\{0\\}$",
            "$\\operatorname{im}T=W$",
            "$\\dim V=\\dim W$",
            "$T$ 把 $V$ 的一组基映成 $W$ 的一组基"
          ],
          "answer": 0,
          "explanation": "$T$ 是单射当且仅当只有零向量被映成零，即 $\\ker T=\\{0\\}$。$\\operatorname{im}T=W$ 是满射的定义；$\\dim V=\\dim W$ 既不保证单射（如零映射），也不保证满射；“把一组基映成 $W$ 的一组基”是比单射更强的条件，单射 $\\mathbb R\\to\\mathbb R^2$ 就不可能满足。",
          "id": "linear-algebra-1--check-1"
        },
        {
          "type": "input",
          "question": "设 $V$ 是 $5$ 维向量空间，线性映射 $T:V\\to W$ 的秩为 $3$。求 $\\dim\\ker T$。",
          "accepted": [
            "2",
            "二"
          ],
          "placeholder": "输入维数",
          "explanation": "由秩–零化度定理，$\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T$，即 $5=\\dim\\ker T+3$，所以 $\\dim\\ker T=2$。",
          "id": "linear-algebra-1--check-2"
        },
        {
          "type": "single",
          "question": "设 $T:\\mathbb R^3\\to\\mathbb R^3$，$T(x,y,z)=(x+y,\\ y+z,\\ x+2y+z)$。则 $\\dim\\ker T$ 等于？",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$3$"
          ],
          "answer": 1,
          "explanation": "矩阵为 $\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&2&1\\end{pmatrix}$，第三行等于前两行之和，前两行线性无关，故秩为 $2$。由秩–零化度定理，$\\dim\\ker T=3-2=1$；直接解 $x+y=0,\\ y+z=0$ 得核为 $\\operatorname{span}\\{(-1,1,-1)\\}$。",
          "id": "linear-algebra-1--check-3"
        },
        {
          "type": "multiple",
          "question": "设 $A$ 是 $m\\times n$ 实矩阵，$T(x)=Ax$。以下哪些说法正确？",
          "options": [
            "$\\operatorname{rank}A$ 等于 $A$ 的列空间的维数",
            "$\\dim\\ker T=n-\\operatorname{rank}A$",
            "对 $A$ 作初等行变换会改变 $\\ker T$",
            "对 $A$ 作初等行变换可能改变 $A$ 的列空间"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "秩等于像的维数，而像正是列空间，所以第一项正确；由秩–零化度定理第二项正确。初等行变换相当于左乘可逆矩阵，$Ax=0$ 与 $EAx=0$ 同解，故核不变，第三项错误；但列空间可能改变，它会变为 $E(\\operatorname{col}A)$，一般与原来不同，例如 $A=\\begin{pmatrix}1\\\\1\\end{pmatrix}$ 经 $R_2-R_1$ 变为 $\\begin{pmatrix}1\\\\0\\end{pmatrix}$，第四项正确。",
          "id": "linear-algebra-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $W=\\{(x,y,z,w)\\in\\mathbb R^4:x+y=0,\\ z-w=0\\}$。证明 $W$ 是 $\\mathbb R^4$ 的子空间，并求它的一组基与维数。",
          "hint": "把两个约束解成自由变量的组合，再验证非空、对加法和数乘封闭。",
          "solution": "先验证子空间：$0$ 满足两个方程，故 $W$ 非空。若 $u=(x_1,y_1,z_1,w_1)$ 与 $v=(x_2,y_2,z_2,w_2)$ 都在 $W$，则 $(x_1+x_2)+(y_1+y_2)=0$ 且 $(z_1+z_2)-(w_1+w_2)=0$，故 $u+v\\in W$；对任意 $\\lambda\\in\\mathbb R$，$\\lambda x_1+\\lambda y_1=0$、$\\lambda z_1-\\lambda w_1=0$，故 $\\lambda u\\in W$。所以 $W$ 是子空间。\n\n由约束得 $x=-y$、$z=w$，于是任意元素可写成\n$$(x,y,z,w)=(-y,y,w,w)=y(-1,1,0,0)+w(0,0,1,1).$$\n所以 $(-1,1,0,0)$ 与 $(0,0,1,1)$ 张成 $W$。若 $a(-1,1,0,0)+b(0,0,1,1)=0$，比较第 $1$、$3$ 个分量得 $a=0$、$b=0$，故二者线性无关。因此它们是一组基，$\\dim W=2$。",
          "id": "linear-algebra-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $T:\\mathbb R^3\\to\\mathbb R^3$，$T(x,y,z)=(x+2y-z,\\ y+z,\\ x+3y)$。求 $T$ 的矩阵、$\\ker T$、$\\operatorname{im}T$、秩与零化度，并验证秩–零化度定理。",
          "hint": "矩阵的列是三个标准基向量的像；先判断列向量之间是否有线性关系。",
          "solution": "分别计算标准基向量的像：$T(1,0,0)=(1,0,1)$，$T(0,1,0)=(2,1,3)$，$T(0,0,1)=(-1,1,0)$。以它们为列得\n$$A=\\begin{pmatrix}1&2&-1\\\\0&1&1\\\\1&3&0\\end{pmatrix}.$$\n注意第二列 $=(2,1,3)=3(1,0,1)+1(-1,1,0)$，是另外两列的线性组合；而 $(1,0,1)$ 与 $(-1,1,0)$ 不成比例，线性无关，故 $\\operatorname{rank}A=2$，零化度为 $3-2=1$。\n\n求核：解 $x+2y-z=0,\\ y+z=0,\\ x+3y=0$。由第二式 $z=-y$，由第三式 $x=-3y$，代入第一式得 $-3y+2y+y=0$，恒成立。所以 $\\ker T=\\operatorname{span}\\{(-3,1,-1)\\}$，$\\dim\\ker T=1$。\n\n求像：像由三列张成，且第二列是其余两列的线性组合，所以 $\\operatorname{im}T=\\operatorname{span}\\{(1,0,1),(-1,1,0)\\}$，维数为 $2$。验证：$\\dim\\ker T+\\operatorname{rank}T=1+2=3=\\dim\\mathbb R^3$，与秩–零化度定理一致。",
          "id": "linear-algebra-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $V$ 是有限维向量空间，$T:V\\to V$ 是线性映射且 $T^2=0$。证明 $\\operatorname{im}T\\subseteq\\ker T$，并由此证明 $\\operatorname{rank}T\\le \\frac12\\dim V$。",
          "hint": "取 $y\\in\\operatorname{im}T$，写成 $y=T(x)$，再计算 $T(y)$；最后使用秩–零化度定理。",
          "solution": "任取 $y\\in\\operatorname{im}T$，则存在 $x\\in V$ 使 $y=T(x)$。于是\n$$T(y)=T(T(x))=T^2(x)=0,$$\n所以 $y\\in\\ker T$。由于 $y$ 任意，$\\operatorname{im}T\\subseteq\\ker T$，从而 $\\dim\\operatorname{im}T\\le\\dim\\ker T$。\n\n由秩–零化度定理，$\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T\\ge 2\\dim\\operatorname{im}T$，即 $\\operatorname{rank}T=\\dim\\operatorname{im}T\\le\\frac12\\dim V$。\n\n这个界可以取到：在 $\\mathbb R^2$ 上取 $T(x,y)=(y,0)$，则 $T^2=0$ 且 $\\operatorname{rank}T=1=\\frac12\\cdot2$。因此 $\\operatorname{rank}T\\le\\frac12\\dim V$ 是最优的估计，并非所有满足 $T^2=0$ 的映射都取等号（例如零映射的秩为 $0$）。",
          "id": "linear-algebra-1--exercise-3"
        }
      ],
      "takeaways": [
        "向量空间把线性组合公理化；基与维数使不同空间可以按维数比较，而维数与基的选择无关。",
        "线性映射由基上的像决定；选定基后映射就是矩阵，复合就是矩阵乘法。",
        "秩–零化度定理 $\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T$ 是描述信息损失的守恒律。",
        "行变换保持解集与行空间，但会改变列空间；列空间的基应取自原矩阵的主元列。"
      ],
      "furtherReading": [
        {
          "title": "Introduction to Linear Algebra",
          "author": "Gilbert Strang",
          "note": "几何直观与矩阵应用讲得充分，适合配合本课建立图像，再过渡到抽象证明。"
        },
        {
          "title": "Linear Algebra Done Right",
          "author": "Sheldon Axler",
          "note": "以线性映射、特征值与内积空间为主线组织内容，适合在掌握本课后深化抽象视角；注意它把行列式放在较后位置。"
        },
        {
          "title": "Linear Algebra",
          "author": "Stephen H. Friedberg, Arnold J. Insel, Lawrence E. Spence",
          "note": "标准的本科抽象线性代数教材，向量空间与线性映射章节习题丰富，可与本课配套。"
        }
      ]
    },
    {
      "id": "linear-algebra-2",
      "courseId": "linear-algebra",
      "order": 2,
      "title": "行列式、特征值与对角化",
      "summary": "从体积缩放与不变方向两个几何问题出发，讲清行列式的性质与计算、特征值与特征多项式、对角化判据及相似不变量，并用对角化计算矩阵的幂。",
      "estimatedMinutes": 55,
      "objectives": [
        "能解释行列式的体积缩放与定向意义，并用行变换计算行列式、判断可逆性。",
        "能计算特征值、特征向量、代数重数与几何重数，判断矩阵是否可对角化。",
        "能利用对角化计算矩阵的幂，并区分相似不变量与随基改变的量。",
        "能说明特征值问题对基域的依赖，以及可对角化与极小多项式的关系。"
      ],
      "content": "## 从一个问题开始\n\n反复做同一个线性变换 $A$ 时，多数向量会被不断转向，但有些特殊方向只被拉伸或压缩：$Av=\\lambda v$。找到这些方向，就能在合适的基下把 $A$ 写成对角矩阵，从而立刻算出 $A^{100}$、判断迭代是否收敛。例如\n$$\nA=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\n$$\n把 $(1,1)$ 保持方向、放大为 $3$ 倍，把 $(1,-1)$ 保持方向、保持不变；于是 $A^k$ 的每个矩阵元都能直接写出。\n\n本课围绕两个问题：**线性变换怎样缩放体积？它能否被一组特征向量完全“对角化”？** 前者由行列式回答，后者由特征值、特征向量与特征多项式回答。两项工具都建立在一个共同思想上：寻找在变换下不变的结构（体积倍数、不变方向、特征多项式）。\n\n## 行列式：体积、定向与可逆性\n\n对 $n$ 阶矩阵，行列式是满足下面三条的函数 $\\det:M_n(F)\\to F$：对每一行是线性的；交换两行时变号；$\\det I=1$。这三条唯一确定行列式，并给出 Leibniz 展开\n$$\n\\det A=\\sum_{\\sigma\\in S_n}\\operatorname{sgn}(\\sigma)\\prod_{i=1}^n a_{i,\\sigma(i)}.\n$$\n\n**几何意义。** 把 $A$ 的列向量看作平行体的棱，则 $|\\det A|$ 是这个平行体的体积；$\\det A$ 的符号表示定向是否被翻转。因此 $n=2$ 时 $|\\det A|$ 是面积缩放倍数，$n=3$ 时是体积缩放倍数。\n\n由定义（或由 Leibniz 展开）可得一组基本性质：\n\n- $\\det(AB)=\\det A\\det B$，$\\det A^T=\\det A$；\n- $A$ 可逆当且仅当 $\\det A\\ne0$；此时 $\\det(A^{-1})=(\\det A)^{-1}$；\n- 若 $A$ 的某行是其余行的线性组合（列同理），则 $\\det A=0$；$\\det A=0$ 当且仅当列向量线性相关；\n- 上三角或下三角矩阵的行列式等于对角元之积。\n\n这些性质让计算可以“化繁为简”：用行变换把矩阵化成上三角。交换两行乘以 $-1$；把一行的倍数加到另一行不改变行列式；某行乘 $c$ 使行列式乘 $c$。注意，**行列式为 $0$ 的几何含义是变换把空间压到了更低维**：单位立方体被压扁，体积为零。\n\n## 特征值、特征向量与特征多项式\n\n> **定义** 若存在非零向量 $v$ 与标量 $\\lambda$ 使 $Av=\\lambda v$，则称 $\\lambda$ 是 $A$ 的特征值，$v$ 是对应的特征向量。所有属于 $\\lambda$ 的特征向量加上零向量构成特征子空间 $E_\\lambda=\\ker(A-\\lambda I)$。\n\n**几何直观。** 特征向量是变换下方向不变的向量，特征值是沿该方向的伸缩倍数（可以为负，表示反向；可以为复数，表示旋转伸缩）。$(1,1)$ 被 $A$ 放大 $3$ 倍，$(1,-1)$ 被保持，这就是上面 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ 的特征结构。\n\n特征值是特征方程\n$$\n\\chi_A(t)=\\det(tI-A)=0\n$$\n的根。$\\chi_A(t)$ 是首一 $n$ 次多项式，称为特征多项式；$\\lambda$ 作为根的重数称为**代数重数**，$\\dim E_\\lambda$ 称为**几何重数**。对每个特征值，总有\n$$\n1\\le \\text{几何重数}\\le \\text{代数重数},\n$$\n因为特征子空间中的一组基可以扩充为全空间的基，在此基下 $A$ 呈分块上三角，对角线上有相应个数的 $\\lambda$。\n\n> **定理（对角化判据）** 设 $A$ 是 $n$ 阶方阵，其元素在域 $F$ 中。则 $A$ 在 $F$ 上可对角化（即存在可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵）当且仅当以下等价条件之一成立：\n> 1. $F^n$ 有一组由 $A$ 的特征向量组成的基；\n> 2. $\\chi_A$ 在 $F$ 上分裂成一次因子，且每个特征值的几何重数等于代数重数。\n\n若 $A$ 有 $n$ 个互不相同的特征值（都在 $F$ 中），则 $A$ 一定可对角化；但反之不成立：单位矩阵只有一个特征值 $1$，却已经是对角矩阵。可见“特征值互异”是充分条件，不是必要条件；真正的障碍是几何重数不足。\n\n类似的，若 $A=P^{-1}BP$，则称 $A$ 与 $B$ 相似。相似就是“同一个线性变换在不同基下的矩阵”，因此 $\\operatorname{tr}A$、$\\det A$、$\\operatorname{rank}A$、特征多项式、极小多项式都在相似下不变。在代数闭包中，$\\chi_A$ 的 $n$ 个根按重数计之和等于 $\\operatorname{tr}A$，之积等于 $\\det A$。\n\n一个方便的推论：若 $A=PDP^{-1}$，则 $A^k=PD^kP^{-1}$。这把矩阵乘方化成了对角元的乘方。对 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，取 $u=(1,1)$、$v=(1,-1)$，$P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，$D=\\operatorname{diag}(3,1)$，可得\n$$\nA^k=P\\begin{pmatrix}3^k&0\\\\0&1\\end{pmatrix}P^{-1}\n=\\frac12\\begin{pmatrix}3^k+1&3^k-1\\\\3^k-1&3^k+1\\end{pmatrix}.\n$$\n例如 $A^5=\\begin{pmatrix}122&121\\\\121&122\\end{pmatrix}$。\n\n## 例题\n\n**例 1（用消元计算行列式）** 计算\n$$\nA=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&10\\end{pmatrix}\n$$\n的行列式并判断可逆性。\n\n解：作行变换 $R_2\\leftarrow R_2-4R_1$、$R_3\\leftarrow R_3-7R_1$，这些操作不改变行列式：\n$$\n\\det A=\\det\\begin{pmatrix}1&2&3\\\\0&-3&-6\\\\0&-6&-11\\end{pmatrix}.\n$$\n再作 $R_3\\leftarrow R_3-2R_2$，得 $\\det A=\\det\\begin{pmatrix}1&2&3\\\\0&-3&-6\\\\0&0&1\\end{pmatrix}=1\\cdot(-3)\\cdot1=-3$。因为 $\\det A=-3\\ne0$，所以 $A$ 可逆。也可以直接按第一行展开核对：\n$$1(50-48)-2(40-42)+3(32-35)=2+4-9=-3.$$\n\n**例 2（可对角化的计算）** 对 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，求全部特征值与对应的特征向量，并写出对角化。\n\n解：$\\chi_A(t)=\\det\\begin{pmatrix}t-2&-1\\\\-1&t-2\\end{pmatrix}=(t-2)^2-1=t^2-4t+3=(t-1)(t-3)$，特征值为 $1,3$。\n当 $\\lambda=3$ 时，$(A-3I)=\\begin{pmatrix}-1&1\\\\1&-1\\end{pmatrix}$，解 $(A-3I)v=0$ 得 $v=t(1,1)$，特征子空间为 $\\operatorname{span}\\{(1,1)\\}$。\n当 $\\lambda=1$ 时，$(A-I)=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$，解 $(A-I)v=0$ 得 $v=t(1,-1)$，特征子空间为 $\\operatorname{span}\\{(1,-1)\\}$。\n两个特征向量线性无关，故取\n$$\nP=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\qquad P^{-1}=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\qquad P^{-1}AP=\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}.\n$$\n这也验证了上面的 $A^k$ 公式：$A$ 在由 $u,v$ 组成的基下就是对角的。\n\n**例 3（不可对角化的情形）** 设 $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$。则 $\\chi_A(t)=(t-1)^2$，特征值只有 $1$，代数重数为 $2$。但\n$$\nA-I=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\qquad \\ker(A-I)=\\operatorname{span}\\{(1,0)\\},\n$$\n几何重数为 $1$，小于代数重数 $2$，故 $A$ 不可对角化。几何上，这是一个剪切：唯一不变的方向是 $x$ 轴，但整个平面不能被一维的特征空间张成。若它可对角化，就会相似于 $\\operatorname{diag}(1,1)=I$，从而 $A=I$，矛盾。\n\n## 常见误区与联系\n\n- **特征值依赖基域。** 旋转矩阵 $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ 在 $\\mathbb R$ 上没有特征值，在 $\\mathbb C$ 上有特征值 $\\pm i$。讨论“可对角化”时必须说明在哪个域上；在 $\\mathbb C$ 上，特征多项式总是分裂，但几何重数仍可能不足。\n- **“特征值有重根就不可对角化”是错的。** 单位矩阵的特征值 $1$ 重数为 $n$，几何重数也是 $n$。真正要检查的是每个特征值的几何重数是否等于代数重数。\n- **相似不变量不等于“矩阵本身”。** 特征值的次序、特征向量的坐标、对角元的排列都会随基改变；迹、行列式、秩、特征多项式才是不变量。\n- **极小多项式。** 使 $m(A)=0$ 的最低次首一多项式称为 $A$ 的极小多项式。$A$ 可对角化当且仅当极小多项式只有单根（在 $\\mathbb C$ 上即无重根）。同一极小多项式也将在第三课的 Jordan 标准形中再次出现。\n- **Cayley–Hamilton 定理** 说 $\\chi_A(A)=0$，即矩阵满足自己的特征多项式。它把矩阵幂的化简与多项式联系起来，但 $\\chi_A$ 未必是极小多项式：例如单位矩阵的 $\\chi_A(t)=(t-1)^n$，而极小多项式是 $t-1$。\n\n下一课会在内积空间中挑出“最好的”基：对对称矩阵，特征向量可以选成标准正交的；而对一般矩阵，Jordan 标准形给出了即使不能对角化时最接近对角形式的分类。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个量在矩阵的相似变换 $A\\mapsto P^{-1}AP$ 下不一定保持不变？",
          "options": [
            "行列式",
            "迹",
            "秩",
            "特征向量的坐标"
          ],
          "answer": 3,
          "explanation": "相似对应同一线性变换在不同基下的矩阵，所以行列式、迹、秩、特征多项式都是相似不变量。特征向量本身随基改变：例如 $A=\\operatorname{diag}(1,2)$ 的特征向量 $(1,0)$ 在换基后坐标会改变；特征值的具体数值不变，但特征向量的坐标不是不变量。",
          "id": "linear-algebra-2--check-1"
        },
        {
          "type": "input",
          "question": "计算行列式 $\\det\\begin{pmatrix}1&2&0\\\\0&1&3\\\\2&0&1\\end{pmatrix}$。",
          "accepted": [
            "13",
            "+13"
          ],
          "placeholder": "输入一个整数",
          "explanation": "按第一行展开：$1\\cdot(1\\cdot1-3\\cdot0)-2\\cdot(0\\cdot1-3\\cdot2)+0=1-2\\cdot(-6)=13$。也可以作 $R_3\\leftarrow R_3-2R_1$ 后展开，结果相同。",
          "id": "linear-algebra-2--check-2"
        },
        {
          "type": "single",
          "question": "在 $\\mathbb C$ 上，下列哪个矩阵不可对角化？",
          "options": [
            "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$",
            "$\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$",
            "$\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$",
            "$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$"
          ],
          "answer": 0,
          "explanation": "第一项特征值只有 $1$，代数重数为 $2$，但 $\\ker(A-I)=\\operatorname{span}\\{(1,0)\\}$，几何重数为 $1$，故不可对角化。第二项已是对角矩阵；第三项特征值为 $2,0$，互不相同；第四项特征值为 $\\pm i$，互不相同，后三者都可对角化。",
          "id": "linear-algebra-2--check-3"
        },
        {
          "type": "multiple",
          "question": "设 $A$ 为 $n$ 阶复方阵。以下哪些说法正确？",
          "options": [
            "$A$ 可对角化当且仅当它有 $n$ 个线性无关的特征向量",
            "若 $A$ 有 $n$ 个互不相同的特征值，则 $A$ 可对角化",
            "每个特征值的代数重数都等于几何重数",
            "$A$ 的行列式等于其特征值之积（按代数重数计）"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "第一项是对角化的基表述：$A$ 可对角化等价于存在由特征向量组成的基。第二项中互异特征值对应的特征向量自动线性无关，故可对角化。第三项不总成立，例如 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 的代数重数为 $2$、几何重数为 $1$。第四项由特征多项式 $\\chi_A(t)=\\prod(t-\\lambda_i)$ 比较常数项与首项系数可得。",
          "id": "linear-algebra-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "对 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，求特征值与对应的特征向量，求出可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵，并求 $P^{-1}$。",
          "hint": "先解特征方程 $\\det(tI-A)=0$，再分别解齐次方程 $(A-\\lambda I)v=0$。",
          "solution": "特征多项式\n$$\\chi_A(t)=\\det\\begin{pmatrix}t-2&-1\\\\-1&t-2\\end{pmatrix}=(t-2)^2-1=(t-1)(t-3),$$\n故特征值为 $1$ 与 $3$。\n\n对 $\\lambda=3$：$A-3I=\\begin{pmatrix}-1&1\\\\1&-1\\end{pmatrix}$，方程 $-x+y=0$，特征向量为 $t(1,1)$，$t\\ne0$。\n对 $\\lambda=1$：$A-I=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$，方程 $x+y=0$，特征向量为 $t(1,-1)$，$t\\ne0$。\n\n取 $P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，其两列是两个线性无关的特征向量，故\n$$P^{-1}AP=\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}.$$\n因为 $P$ 对称且 $P^2=2I$，所以 $P^{-1}=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。可直接验证 $AP=P\\operatorname{diag}(3,1)$，从而 $P^{-1}AP=\\operatorname{diag}(3,1)$。",
          "id": "linear-algebra-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}$。求 $A$ 的特征值与一组线性无关的特征向量，判断 $A$ 是否可对角化，并求 $\\det A$。",
          "hint": "把 $A$ 写成 $2J-I$，其中 $J$ 是全 $1$ 矩阵；$J$ 在 $(1,1,1)$ 上是 $3$ 倍，在“坐标和为 $0$”的平面上是零。也可以直接计算特征多项式。",
          "solution": "令 $J$ 为全 $1$ 矩阵，则 $A=2J-I$。对向量 $(1,1,1)$，有 $J(1,1,1)=3(1,1,1)$，故 $A(1,1,1)=(6-1)(1,1,1)=5(1,1,1)$，$\\lambda=5$ 是特征值。\n\n对任意满足 $x+y+z=0$ 的向量，$J(x,y,z)=(x+y+z)(1,1,1)=0$，故 $A(x,y,z)=-(x,y,z)$。平面 $x+y+z=0$ 是二维的，取线性无关的 $(1,-1,0)$ 与 $(1,0,-1)$，它们都是特征值 $-1$ 的特征向量。\n\n因此全部特征值为 $5,-1,-1$。对应的三个特征向量 $(1,1,1),(1,-1,0),(1,0,-1)$ 线性无关：以它们为列的矩阵 $P$ 满足 $\\det P=3\\ne0$（按第一行展开即可算出）。所以 $A$ 可对角化，取\n$$P=\\begin{pmatrix}1&1&1\\\\1&-1&0\\\\1&0&-1\\end{pmatrix}$$\n便满足 $P^{-1}AP=\\operatorname{diag}(5,-1,-1)$。\n\n行列式等于特征值之积：$\\det A=5\\cdot(-1)\\cdot(-1)=5$。也可以由 $A=2J-I$ 的特征值 $2\\cdot3-1=5$ 与 $2\\cdot0-1=-1$（二重）得到。",
          "id": "linear-algebra-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $A$ 是 $n$ 阶方阵，$\\lambda_1,\\dots,\\lambda_n$ 是互不相同的特征值，$v_1,\\dots,v_n$ 是对应的特征向量。证明 $v_1,\\dots,v_n$ 线性无关。",
          "hint": "对 $n$ 归纳。假设 $\\sum_{i=1}^n c_iv_i=0$，两边作用 $A$，再减去原式的 $\\lambda_n$ 倍，得到只含前 $n-1$ 个向量的关系式。",
          "solution": "对 $n$ 作归纳。$n=1$ 时特征向量非零，结论成立。设结论对 $n-1$ 成立，考虑 $n$ 个互异特征值的情形。假设\n$$c_1v_1+\\cdots+c_nv_n=0.\\tag{1}$$\n两边作用 $A$，利用 $Av_i=\\lambda_iv_i$ 得\n$$c_1\\lambda_1v_1+\\cdots+c_n\\lambda_nv_n=0.\\tag{2}$$\n用 $(2)-(1)\\cdot\\lambda_n$，得\n$$c_1(\\lambda_1-\\lambda_n)v_1+\\cdots+c_{n-1}(\\lambda_{n-1}-\\lambda_n)v_{n-1}=0.$$\n因为 $\\lambda_i\\ne\\lambda_n$（$i<n$），这是前 $n-1$ 个特征向量的线性关系；由归纳假设它们线性无关，所以 $c_i(\\lambda_i-\\lambda_n)=0$，即 $c_i=0$（$i=1,\\dots,n-1$）。代回 $(1)$ 得 $c_nv_n=0$，而 $v_n\\ne0$，故 $c_n=0$。于是 $v_1,\\dots,v_n$ 线性无关。\n\n推论：有 $n$ 个互异特征值的 $n$ 阶方阵一定可对角化，因为对应的 $n$ 个特征向量构成一组基。",
          "id": "linear-algebra-2--exercise-3"
        }
      ],
      "takeaways": [
        "行列式度量线性变换对体积的缩放与定向的翻转；$\\det A\\ne0$ 当且仅当 $A$ 可逆，且 $\\det(AB)=\\det A\\det B$。",
        "特征向量是被 $A$ 保持方向（或反向）的非零向量，特征值是伸缩倍数；特征多项式编码全部特征值。",
        "可对角化当且仅当存在 $n$ 个线性无关的特征向量，等价于特征多项式分裂且每个特征值的几何重数等于代数重数。",
        "相似不变量包括迹、行列式、秩、特征多项式与极小多项式；对角化把 $A^k$ 化为 $D^k$。",
        "有重特征值不代表不可对角化；真正的障碍是几何重数不足，剪切矩阵 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 是最小反例。"
      ],
      "furtherReading": [
        {
          "title": "Linear Algebra Done Right",
          "author": "Sheldon Axler",
          "note": "以特征值与内积空间为主线，适合配合本课理解对角化、极小多项式与下一课的谱定理。"
        },
        {
          "title": "Introduction to Linear Algebra",
          "author": "Gilbert Strang",
          "note": "行列式与特征值的几何意义和计算讲得清楚，适合作为直观补充。"
        },
        {
          "title": "Linear Algebra",
          "author": "Kenneth Hoffman, Ray Kunze",
          "note": "经典抽象教材，行列式、特征值与对角化的证明严谨，适合希望补全证明细节的自学者。"
        }
      ]
    },
    {
      "id": "linear-algebra-3",
      "courseId": "linear-algebra",
      "order": 3,
      "title": "内积空间、谱定理与 Jordan 标准形",
      "summary": "引入内积、正交投影与伴随，证明实对称矩阵的谱定理并解释其几何意义；再陈述 Jordan 标准形，说明一般矩阵在相似意义下的最简结构。",
      "estimatedMinutes": 60,
      "objectives": [
        "能用 Cauchy–Schwarz、Gram–Schmidt 与正交投影进行内积空间中的计算与论证。",
        "能陈述并解释实对称矩阵的谱定理、谱分解及其几何含义，区分正规、自伴与酉算子。",
        "能把最小二乘问题解释为正交投影并写出正规方程。",
        "能陈述 Jordan 标准形的结构，用代数重数、几何重数与块的大小判断可对角化性。"
      ],
      "content": "## 从一个问题开始\n\n给一组数据点，想找一条直线使误差平方和最小。为什么“正规方程” $X^TX\\beta=X^Ty$ 给出最优解？因为 $X\\beta$ 其实是向量 $y$ 在 $X$ 的列空间上的正交投影，而最近点的误差必须与列空间垂直。这个例子说明：一旦有了长度与角度，线性代数就能回答“最佳逼近”问题。\n\n本课把“长度、角度、垂直”引入向量空间，建立内积空间；然后回答两个结构性问题：**什么样的矩阵可以在标准正交基下对角化？** 答案是正规矩阵，实对称矩阵是其中最重要的情形（谱定理）。**完全不能对角化的矩阵又该怎样分类？** 答案是 Jordan 标准形。\n\n## 内积、范数与正交\n\n设 $V$ 是 $\\mathbb R$ 或 $\\mathbb C$ 上的向量空间。内积 $\\langle\\cdot,\\cdot\\rangle:V\\times V\\to\\mathbb C$ 满足：对第一个变量线性，对第二个变量共轭线性；共轭对称 $\\langle u,v\\rangle=\\overline{\\langle v,u\\rangle}$；正定性 $\\langle v,v\\rangle\\ge0$，且等号仅当 $v=0$。实数情形“共轭”可以忽略，内积就是对两个变量都线性的对称正定双线性型。标准例子是 $\\mathbb C^n$ 上的\n$$\n\\langle u,v\\rangle=\\sum_{i=1}^n u_i\\overline{v_i}.\n$$\n它给出范数 $\\|u\\|=\\sqrt{\\langle u,u\\rangle}$、距离 $\\|u-v\\|$ 与夹角（实空间）$\\cos\\theta=\\frac{\\langle u,v\\rangle}{\\|u\\|\\|v\\|}$。\n\n**Cauchy–Schwarz 不等式** $|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|$ 是全部几何的起点。证明：若 $v\\ne0$，对任意 $t\\in\\mathbb C$ 有 $0\\le\\|u-tv\\|^2=\\|u\\|^2-2\\operatorname{Re}(\\bar t\\langle u,v\\rangle)+|t|^2\\|v\\|^2$；取 $t=\\langle u,v\\rangle/\\|v\\|^2$（注意内积对第二个变量共轭线性）得 $0\\le\\|u\\|^2-|\\langle u,v\\rangle|^2/\\|v\\|^2$，即得。等号成立当且仅当 $u,v$ 线性相关。由它立刻得到三角不等式 $\\|u+v\\|\\le\\|u\\|+\\|v\\|$。\n\n若 $\\langle u,v\\rangle=0$，则称 $u,v$ 正交，此时有勾股定理 $\\|u+v\\|^2=\\|u\\|^2+\\|v\\|^2$。一组两两正交且范数为 $1$ 的向量称为标准正交组；它们自动线性无关。\n\n**Gram–Schmidt 正交化.** 给定一组基 $u_1,\\dots,u_n$，令 $v_1=u_1$，并递归地令\n$$\nv_k=u_k-\\sum_{j=1}^{k-1}\\frac{\\langle u_k,v_j\\rangle}{\\langle v_j,v_j\\rangle}v_j.\n$$\n则每个 $v_k$ 与 $v_1,\\dots,v_{k-1}$ 正交，且 $\\operatorname{span}\\{v_1,\\dots,v_k\\}=\\operatorname{span}\\{u_1,\\dots,u_k\\}$；再单位化 $e_k=v_k/\\|v_k\\|$ 即得标准正交基。矩阵版本就是 QR 分解。这里的每一步都是“减去在已有方向上的投影”，这也是下面投影公式的伏笔。\n\n## 正交投影与最小二乘\n\n设 $W\\subseteq V$ 是有限维子空间。定义正交补\n$$\nW^\\perp=\\{v\\in V:\\langle v,w\\rangle=0\\ \\text{对所有 }w\\in W\\}.\n$$\n则 $V=W\\oplus W^\\perp$。若 $e_1,\\dots,e_k$ 是 $W$ 的一组标准正交基，那么任意 $b\\in V$ 唯一地写成\n$$\nb=\\underbrace{\\sum_{j=1}^k\\langle b,e_j\\rangle e_j}_{P_W(b)}+\\underbrace{(b-P_W(b))}_{b-P_W(b)\\in W^\\perp},\n$$\n其中 $b-P_W(b)\\in W^\\perp$。$P_W$ 称为到 $W$ 的正交投影（算子），满足 $P_W^2=P_W$ 且 $P_W^*=P_W$。\n\n**最优逼近性质。** 对任意 $w\\in W$，$b-w=(b-P_Wb)+(P_Wb-w)$，而 $b-P_Wb\\perp W$，由勾股定理\n$$\n\\|b-w\\|^2=\\|b-P_Wb\\|^2+\\|P_Wb-w\\|^2\\ge\\|b-P_Wb\\|^2.\n$$\n所以 $P_W(b)$ 是 $W$ 中离 $b$ 最近的点。这正是最小二乘的几何本质：把 $y$ 投影到设计矩阵 $X$ 的列空间，误差向量 $y-X\\beta$ 与列空间正交，即 $X^T(y-X\\beta)=0$，展开就是正规方程 $X^TX\\beta=X^Ty$。\n\n## 伴随、谱定理与 Jordan 标准形\n\n**伴随.** 对线性映射 $T:V\\to W$，存在唯一的 $T^*:W\\to V$ 使 $\\langle Tv,w\\rangle=\\langle v,T^*w\\rangle$ 对所有 $v,w$ 成立。在标准正交基下，$T$ 的矩阵为 $A$ 时，$T^*$ 的矩阵为共轭转置 $A^*=\\overline{A}^T$。由此定义：\n\n- $T$ 自伴（实空间称对称）若 $T^*=T$；\n- $T$ 酉（实空间称正交）若 $T$ 可逆且 $T^*=T^{-1}$；\n- $T$ 正规若 $TT^*=T^*T$。\n\n对称矩阵与酉矩阵都是正规的，但正规矩阵不必自伴（旋转矩阵就是例子）。\n\n> **谱定理（复形式）** 设 $V$ 是有限维复内积空间，$T:V\\to V$ 线性。则 $T$ 可被一组标准正交的特征向量对角化，当且仅当 $T$ 是正规的。等价地，存在酉矩阵 $U$ 使 $U^*AU$ 为对角矩阵。\n\n> **谱定理（实形式）** 设 $A$ 是实对称矩阵，则存在正交矩阵 $Q$ 与实对角矩阵 $\\Lambda$ 使 $Q^TAQ=\\Lambda$；特别地，$A$ 的特征值全为实数，不同特征值的特征向量互相正交。\n\n**证明思路（实对称情形）.** 先在 $\\mathbb C$ 上考虑 $A$。若 $Au=\\lambda u$ 且 $u\\ne0$，则\n$$\\lambda\\langle u,u\\rangle=\\langle Au,u\\rangle=\\langle u,Au\\rangle=\\overline{\\lambda}\\langle u,u\\rangle,$$\n故 $\\lambda\\in\\mathbb R$；而 $\\chi_A$ 在 $\\mathbb C$ 上有根，所以 $A$ 的特征值全为实数。于是 $A-\\lambda I$ 是奇异实矩阵，其核中存在非零实向量，单位化后得到实特征向量 $u$。若实向量 $w\\perp u$，则 $\\langle Aw,u\\rangle=\\langle w,Au\\rangle=\\lambda\\langle w,u\\rangle=0$，故 $u^\\perp$ 在 $A$ 下不变，且 $A$ 在 $u^\\perp$ 上仍对称；对维数归纳即可得到标准正交实特征基。不同特征值对应的特征向量正交也来自同样的对称性计算。复正规情形的标准证法是先用 Gram–Schmidt 得到 Schur 三角化 $U^*AU=T$（$T$ 上三角），再由正规性比较 $TT^*=T^*T$ 的元素，推出非对角元全为零。\n\n**谱分解.**\n$$\nA=\\sum_{i=1}^n\\lambda_i u_iu_i^*\\qquad(\\text{实对称时 }u_iu_i^T),\n$$\n其中 $u_1,\\dots,u_n$ 是标准正交特征基。几何上，自伴算子沿一组互相垂直的轴做纯拉伸，没有任何旋转；二次型在此基下成为\n$$\nx^*Ax=\\sum_{i=1}^n\\lambda_i|\\langle u_i,x\\rangle|^2.\n$$\n因此在单位球面上，$x^*Ax$ 的最大值与最小值分别是最大、最小特征值，这给出了对称矩阵特征的“变分”解释，也是奇异值分解的出发点（对 $A^*A$ 应用谱定理）。\n\n**Jordan 标准形（结构陈述）.** 不是所有矩阵都能对角化，但在复数域上，每个 $n$ 阶矩阵都相似于唯一（不计块序）的 Jordan 矩阵\n$$\nJ=\\operatorname{diag}\\bigl(J_{n_1}(\\lambda_1),\\dots,J_{n_k}(\\lambda_k)\\bigr),\\qquad\nJ_m(\\lambda)=\\begin{pmatrix}\\lambda&1&&\\\\&\\ddots&\\ddots&\\\\&&\\ddots&1\\\\&&&\\lambda\\end{pmatrix}.\n$$\n其中 $N_m=J_m(\\lambda)-\\lambda I_m$ 是幂零移位。几个关键事实：\n\n- 每个特征值 $\\lambda$ 的代数重数等于所有以 $\\lambda$ 为特征值的 Jordan 块阶数之和；\n- 属于 $\\lambda$ 的 Jordan 块个数等于 $\\dim\\ker(A-\\lambda I)$，即几何重数；\n- $A$ 可对角化当且仅当所有 Jordan 块都是 $1$ 阶块，当且仅当极小多项式只有单根；\n- 块的阶数由 $\\operatorname{rank}(A-\\lambda I)^r$ 或广义特征空间 $\\ker(A-\\lambda I)^n$ 的分解确定。\n\n在实数域上，实矩阵的实 Jordan 形还包含复特征值 $\\alpha\\pm i\\beta$ 对应的 $2\\times2$ 实块，形如 $\\begin{pmatrix}\\alpha&\\beta\\\\-\\beta&\\alpha\\end{pmatrix}$（具体符号取决于基的排列），它表示旋转与伸缩的复合。存在性与唯一性的完整证明需要广义特征空间分解，本课只陈述结构，细节见教材；这里要抓住的是：**Jordan 形是相似意义下的“最简三角形式”，它把不能对角化的部分收进幂零块。**\n\n## 例题\n\n**例 1（正交投影）** 把 $b=(4,2)$ 正交投影到直线 $W=\\operatorname{span}\\{(1,1)\\}$ 上，并验证误差与 $W$ 正交。\n\n解：$u=(1,1)$，$\\|u\\|^2=2$，故\n$$\nP_W(b)=\\frac{\\langle b,u\\rangle}{\\langle u,u\\rangle}u=\\frac{4+2}{2}(1,1)=(3,3).\n$$\n误差 $b-P_W(b)=(1,-1)$，而 $(1,-1)\\cdot(1,1)=0$，确实与 $W$ 正交。投影矩阵为\n$$P_W=\\frac{1}{2}\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix},$$\n它满足 $P_W^2=P_W$、$P_W^T=P_W$。\n\n**例 2（谱分解）** 对 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，取标准正交特征向量\n$$u=\\frac{1}{\\sqrt2}(1,1),\\qquad v=\\frac{1}{\\sqrt2}(1,-1),$$\n对应特征值 $3,1$。于是\n$$\nA=3uu^T+vv^T\n=\\frac32\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}+\\frac12\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}\n=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}.\n$$\n在基 $(u,v)$ 下，二次型成为 $3x_1^2+x_2^2$：$A$ 把单位圆映成半轴长为 $3$ 和 $1$ 的椭圆，椭圆的长短轴方向正是特征向量方向。这是谱定理最直观的画面。\n\n**例 3（Jordan 块）** 设\n$$\nA=\\begin{pmatrix}1&1&0\\\\0&1&0\\\\0&0&2\\end{pmatrix}.\n$$\n则 $\\chi_A(t)=(t-1)^2(t-2)$。对 $\\lambda=1$，$A-I=\\begin{pmatrix}0&1&0\\\\0&0&0\\\\0&0&1\\end{pmatrix}$，$\\ker(A-I)=\\operatorname{span}\\{(1,0,0)\\}$，几何重数为 $1$，所以对应一个 $2$ 阶 Jordan 块；对 $\\lambda=2$，几何重数为 $1$，对应一个 $1$ 阶块。因此\n$$J=\\operatorname{diag}\\bigl(J_2(1),J_1(2)\\bigr),\\qquad\nJ_2(1)=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\quad J_1(2)=(2).$$\n这里 $A$ 本身已经是这种分块形式。极小多项式是 $(t-1)^2(t-2)$，有重根，与“不可对角化”一致。\n\n## 常见误区与联系\n\n- **“特征值为实数就能正交对角化”**：不够。正规性才是关键；剪切矩阵 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 的特征值为实数，却不能对角化。可逆也不够：正交对角化要求 $A$ 对称（实情形）或正规（复情形）。\n- **“正交投影就是丢掉坐标”**：只有投影到坐标轴时才等于丢掉坐标；一般情形要用标准正交基公式，或解正规方程。公式里的基必须标准正交，否则要先正交化。\n- **谱定理与 Jordan 形解决不同问题**：谱定理在酉相似（保持内积）下给出最优的“正交对角化”；Jordan 形在一般相似下分类所有矩阵，但不保证酉相似，也不保证标准正交。\n- **“伴随与基无关”**：伴随依赖于内积；在标准内积的标准正交基下是共轭转置，换基后矩阵公式会带 Gram 矩阵。\n- 后续联系：奇异值分解 $A=U\\Sigma V^*$ 来自对 $A^*A$ 的谱分解；Jordan 形解释了 $e^{At}$ 中多项式因子 $t^ke^{\\lambda t}$ 的来源；无限维情形下，紧自伴算子的谱定理是本课谱定理的直接推广。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个矩阵是正交矩阵？",
          "options": [
            "$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$",
            "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$",
            "$\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$",
            "$\\begin{pmatrix}2&0\\\\0&1/2\\end{pmatrix}$"
          ],
          "answer": 0,
          "explanation": "正交矩阵满足 $Q^TQ=I$，等价于各列是标准正交组。第一项两列 $(0,1)$、$(-1,0)$ 长度均为 $1$ 且互相正交，故为正交矩阵。第二项两列 $(1,0),(1,1)$ 不正交；第三项两列正交但长度都是 $\\sqrt2$，不是标准正交，$Q^TQ=2I$；第四项两列长度分别为 $2$ 与 $1/2$。",
          "id": "linear-algebra-3--check-1"
        },
        {
          "type": "input",
          "question": "把向量 $(4,2)$ 正交投影到直线 $\\operatorname{span}\\{(1,1)\\}$ 上，所得向量的第一个分量是多少？",
          "accepted": [
            "3",
            "3.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "投影为 $\\frac{\\langle(4,2),(1,1)\\rangle}{\\langle(1,1),(1,1)\\rangle}(1,1)=\\frac{6}{2}(1,1)=(3,3)$，所以第一个分量是 $3$。误差 $(1,-1)$ 与 $(1,1)$ 正交。",
          "id": "linear-algebra-3--check-2"
        },
        {
          "type": "single",
          "question": "设 $A$ 是实 $n$ 阶矩阵。下列哪个条件能保证 $A$ 可以正交对角化（即存在正交矩阵 $Q$ 与对角矩阵 $\\Lambda$ 使 $Q^TAQ=\\Lambda$）？",
          "options": [
            "$A$ 是对称矩阵",
            "$A$ 可逆",
            "$A$ 有 $n$ 个互不相同的实特征值",
            "$A$ 的所有特征值都是实数"
          ],
          "answer": 0,
          "explanation": "实对称矩阵可由谱定理正交对角化。可逆不够：剪切矩阵 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 可逆却不可对角化。有 $n$ 个互异实特征值只保证可对角化，不保证特征向量正交，例如 $\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}$ 不是对称矩阵，不能正交对角化。所有特征值为实数也不够，剪切矩阵即反例。",
          "id": "linear-algebra-3--check-3"
        },
        {
          "type": "single",
          "question": "设 $A$ 是 $3$ 阶复矩阵，特征值 $1$ 的代数重数为 $3$、几何重数为 $1$。关于 $A$ 的 Jordan 标准形中对应特征值 $1$ 的块，下列哪项一定正确？",
          "options": [
            "恰有一个 $3$ 阶 Jordan 块",
            "有三个 $1$ 阶 Jordan 块",
            "有一个 $2$ 阶块和一个 $1$ 阶块",
            "有两个 $2$ 阶块"
          ],
          "answer": 0,
          "explanation": "属于特征值 $\\lambda$ 的 Jordan 块个数等于几何重数 $\\dim\\ker(A-\\lambda I)=1$；而各块阶数之和等于代数重数 $3$，所以唯一的块必为 $3$ 阶，即 $J_3(1)$。其余选项的块数分别为 $3,2,2$，对应的几何重数都不是 $1$。此时 $A$ 不可对角化。",
          "id": "linear-algebra-3--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "在 $\\mathbb R^3$ 中对 $u_1=(1,1,0)$、$u_2=(1,0,1)$ 作 Gram–Schmidt 正交化，并写出单位化的结果。",
          "hint": "令 $v_1=u_1$，再令 $v_2=u_2-\\frac{\\langle u_2,v_1\\rangle}{\\langle v_1,v_1\\rangle}v_1$，最后分别除以范数。",
          "solution": "取 $v_1=u_1=(1,1,0)$。计算 $\\langle u_2,v_1\\rangle=1\\cdot1+0\\cdot1+1\\cdot0=1$，$\\langle v_1,v_1\\rangle=2$，故\n$$v_2=u_2-\\frac12v_1=(1,0,1)-\\left(\\tfrac12,\\tfrac12,0\\right)=\\left(\\tfrac12,-\\tfrac12,1\\right).$$\n于是 $\\langle v_1,v_2\\rangle=\\tfrac12-\\tfrac12+0=0$，且 $\\operatorname{span}\\{v_1,v_2\\}=\\operatorname{span}\\{u_1,u_2\\}$。\n\n单位化：$\\|v_1\\|=\\sqrt2$，故 $e_1=\\frac1{\\sqrt2}(1,1,0)$。又 $\\|v_2\\|^2=\\tfrac14+\\tfrac14+1=\\tfrac32$，$\\|v_2\\|=\\sqrt{3/2}=\\frac{\\sqrt6}{2}$，故\n$$e_2=\\frac{v_2}{\\|v_2\\|}=\\frac{1}{\\sqrt6}(1,-1,2).$$\n检验：$\\|e_1\\|=\\|e_2\\|=1$，$\\langle e_1,e_2\\rangle=\\frac{1-1+0}{\\sqrt{12}}=0$。",
          "id": "linear-algebra-3--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $A=\\begin{pmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{pmatrix}$。求 $A$ 的一组标准正交特征基，并写出谱分解 $A=\\sum_i\\lambda_iu_iu_i^T$。",
          "hint": "把 $A$ 写成 $I+J$，其中 $J$ 为全 $1$ 矩阵；$J$ 的特征值为 $3,0,0$。也可以先猜 $(1,1,1)$ 是特征向量，再在“坐标和为 $0$”的平面上找。",
          "solution": "记 $J$ 为全 $1$ 矩阵，$A=I+J$。令 $u=\\frac1{\\sqrt3}(1,1,1)$，则 $Ju=3u$，故 $Au=u+3u=4u$。对任意满足 $x+y+z=0$ 的向量，$Jx=0$，故 $Ax=x$。\n\n平面 $x+y+z=0$ 的标准正交基可取\n$$v=\\frac1{\\sqrt2}(1,-1,0),\\qquad w=\\frac1{\\sqrt6}(1,1,-2).$$\n直接检验 $v\\cdot w=0$、$v\\cdot u=w\\cdot u=0$，且三者均为单位向量，所以 $\\{u,v,w\\}$ 是一组标准正交特征基，特征值分别为 $4,1,1$。于是\n$$A=4uu^T+vv^T+ww^T.$$\n验证：$uu^T=\\frac13J$，$vv^T+ww^T=I-uu^T=I-\\frac13J$，故右边 $=\\frac43J+I-\\frac13J=I+J=A$。\n\n几何上，$A$ 在 $u$ 方向拉伸 $4$ 倍，在 $u^\\perp$ 上保持不动。",
          "id": "linear-algebra-3--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用最小二乘法求直线 $y=a+bx$，使它到三个点 $(1,1),(2,2),(3,2)$ 的竖直误差平方和最小。写出正规方程、解出 $a,b$，并求最小误差平方和。",
          "hint": "设计矩阵的列分别是 $(1,1,1)^T$ 与 $(1,2,3)^T$；正规方程为 $X^TX\\binom ab=X^Ty$。",
          "solution": "令\n$$X=\\begin{pmatrix}1&1\\\\1&2\\\\1&3\\end{pmatrix},\\qquad y=\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix},\\qquad \\beta=\\binom ab.$$\n要最小化 $\\|X\\beta-y\\|^2$，等价于把 $y$ 正交投影到 $X$ 的列空间；误差 $y-X\\beta$ 必须与两列都正交，即 $X^T(y-X\\beta)=0$，也就是正规方程 $X^TX\\beta=X^Ty$。计算\n$$X^TX=\\begin{pmatrix}3&6\\\\6&14\\end{pmatrix},\\qquad X^Ty=\\begin{pmatrix}1+2+2\\\\1+4+6\\end{pmatrix}=\\begin{pmatrix}5\\\\11\\end{pmatrix}.$$\n解\n$$3a+6b=5,\\qquad 6a+14b=11.$$\n第一式乘 $2$ 得 $6a+12b=10$，与第二式相减得 $2b=1$，即 $b=\\frac12$；代回得 $3a+3=5$，$a=\\frac23$。所以拟合直线为\n$$y=\\frac23+\\frac12x.$$\n预测值依次为 $\\frac76,\\frac53,\\frac{13}6$，残差为 $-\\frac16,\\frac13,-\\frac16$。残差平方和\n$$\\frac1{36}+\\frac19+\\frac1{36}=\\frac{1+4+1}{36}=\\frac16.$$\n检验最优性：残差与 $X$ 的两列分别正交：$-\\frac16+\\frac13-\\frac16=0$，$-\\frac16+\\frac23-\\frac12=0$。因此 $\\beta=(2/3,1/2)$ 确实给出最小二乘解，最小误差平方和为 $\\frac16$。",
          "id": "linear-algebra-3--exercise-3"
        }
      ],
      "takeaways": [
        "内积给出长度、角度与正交；Gram–Schmidt 把任意基化为标准正交基，QR 分解是它的矩阵形式。",
        "正交投影是最小二乘的几何本质：误差向量与投影子空间正交，正规方程由此而来。",
        "谱定理：有限维复内积空间上，正规算子可被标准正交特征基对角化；实对称矩阵可正交对角化，特征值为实数。",
        "谱分解 $A=\\sum\\lambda_iu_iu_i^*$ 把自伴算子解释为沿正交轴的纯拉伸，并给出二次型的最值。",
        "在复数域上每个矩阵都相似于 Jordan 标准形；Jordan 块个数等于几何重数，可对角化当且仅当所有块都是 $1$ 阶。"
      ],
      "furtherReading": [
        {
          "title": "Linear Algebra Done Right",
          "author": "Sheldon Axler",
          "note": "内积空间、伴随、谱定理与算子视角清晰，适合配合本课主线；Jordan 标准形可另参教材后续章节。"
        },
        {
          "title": "Matrix Analysis",
          "author": "Roger A. Horn, Charles R. Johnson",
          "note": "系统讲述 Hermitian 矩阵、正规矩阵、谱分解与 Jordan 标准形，适合进阶查阅相关章节。"
        },
        {
          "title": "Linear Algebra",
          "author": "Stephen H. Friedberg, Arnold J. Insel, Lawrence E. Spence",
          "note": "内积空间、正交投影与 Jordan 标准形章节适合作为本课的系统练习来源。"
        }
      ]
    },
    {
      "id": "real-analysis1-1",
      "courseId": "real-analysis-1",
      "order": 1,
      "title": "实数完备性、数列与极限",
      "summary": "从有理数的空隙出发，用确界原理刻画实数完备性，建立数列极限的 $\\varepsilon$–$N$ 定义与基本性质，并介绍单调有界定理、Bolzano–Weierstrass 定理与 Cauchy 准则，为连续性理论做准备。",
      "estimatedMinutes": 55,
      "objectives": [
        "用上确界与下确界的定义验证具体集合的上下确界，并说明上确界不一定属于集合。",
        "准确写出数列极限的 $\\varepsilon$–$N$ 定义，证明简单数列的极限并判断极限的唯一性。",
        "运用有界性、四则运算、保序性与夹逼定理处理极限计算。",
        "用单调有界定理、Bolzano–Weierstrass 定理与 Cauchy 准则判断数列的收敛性。"
      ],
      "content": "## 有理数的“空隙”\n\n有理数可以任意接近 $\\sqrt2$，却没有任何有理数的平方等于 $2$。考虑集合\n\n$$\nS=\\{q\\in\\mathbb Q:q>0,\\ q^2<2\\}.\n$$\n\n在有理数范围内，$S$ 有上界（例如 $2$），却没有最小上界：任何有理上界 $r$ 都满足 $r^2>2$，于是可以在 $\\sqrt2$ 与 $r$ 之间再取一个有理数，它是更小的上界。这个“空隙”不是算术上的小瑕疵，而是分析学的根本问题：单调有界数列未必收敛、介值定理可能失效、微积分基本定理缺少根基。\n\n实数 $\\mathbb R$ 是对有理数的完备化：它仍然是有序域，并且填补了所有这类空隙。本课从确界原理出发，建立数列极限的严格理论。这是“把极限说清楚”的第一步，也是后续连续性、积分与测度论的共同地基。\n\n## 实数完备性：确界原理\n\n> **定义（上确界）** 设 $S\\subseteq\\mathbb R$ 非空且有上界。称 $M$ 为 $S$ 的上确界（supremum），记作 $M=\\sup S$，如果\n> 1. 对一切 $s\\in S$，$s\\le M$；\n> 2. 对任意 $\\varepsilon>0$，$M-\\varepsilon$ 不是 $S$ 的上界，即存在 $s\\in S$ 使 $s>M-\\varepsilon$。\n\n下确界 $\\inf S$ 对称地定义：它是最大的下界；等价地，对任意 $\\varepsilon>0$，存在 $s\\in S$ 使 $s<\\inf S+\\varepsilon$。上确界是“最小上界”，不一定属于 $S$；当它属于 $S$ 时，它就是 $S$ 的最大元。\n\n**确界原理（least upper bound property）：** $\\mathbb R$ 的每个非空有上界子集都有上确界；对称地，每个非空有下界子集都有下确界。这是实数完备性的核心表述。\n\n几个基本例子：$\\sup(0,1)=1$，但 $1\\notin(0,1)$；$\\sup\\{1-\\tfrac1n:n\\ge 1\\}=1$，也没有最大值；$\\sup\\{q\\in\\mathbb Q:q^2<2\\}=\\sqrt2$（这里把集合看作 $\\mathbb R$ 的子集）。最后这个例子说明，$\\mathbb Q$ 作为自身的有序域并不满足确界原理。\n\n由确界原理可以推出 **Archimedes 性质**：对任意 $x\\in\\mathbb R$，存在 $n\\in\\mathbb N$ 使 $n>x$。否则 $\\mathbb N$ 有上界，设 $\\alpha=\\sup\\mathbb N$；则 $\\alpha-1$ 不是上界，存在 $n\\in\\mathbb N$ 使 $n>\\alpha-1$，于是 $n+1>\\alpha$，与 $\\alpha$ 是上界矛盾。\n\nArchimedes 性质的一个重要推论是 **$\\mathbb Q$ 在 $\\mathbb R$ 中稠密**：对任意实数 $a<b$，存在有理数 $q$ 使 $a<q<b$。证明：先取 $n\\in\\mathbb N$ 使 $\\frac1n<b-a$；令 $m=\\lfloor na\\rfloor+1$，则\n\n$$\nna<m\\le na+1<na+n(b-a)=nb,\n$$\n\n故 $a<\\frac mn<b$。这段小证明同时展示了确界原理（通过 Archimedes 性质）如何把“连续统”和可数的有理数联系起来。\n\n在有序域公理之上，确界原理、单调有界收敛定理、闭区间套定理、Bolzano–Weierstrass 定理、Cauchy 收敛准则彼此等价。本课以确界原理为出发点，其余作为定理或练习。\n\n## 数列极限的 $\\varepsilon$–$N$ 定义\n\n> **定义（数列极限）** 设 $(a_n)$ 是实数列。称 $a_n$ 收敛于 $L$，记作 $\\lim_{n\\to\\infty}a_n=L$，如果\n> $$\n> \\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall n\\ge N:\\ |a_n-L|<\\varepsilon.\n> $$\n\n这里 $N$ 可以依赖于 $\\varepsilon$，但不依赖于 $n$。极限若存在则唯一：若 $a_n\\to L$ 且 $a_n\\to L'$，取 $\\varepsilon=\\frac12|L-L'|$，充分大的 $n$ 同时满足 $|a_n-L|<\\varepsilon$ 与 $|a_n-L'|<\\varepsilon$，于是 $|L-L'|<\\varepsilon+\\varepsilon=|L-L'|$，矛盾（当 $L\\ne L'$ 时）。\n\n**例：** 证明 $\\lim_{n\\to\\infty}\\frac1n=0$。任给 $\\varepsilon>0$，由 Archimedes 性质取 $N\\in\\mathbb N$ 使 $N>1/\\varepsilon$；当 $n\\ge N$ 时 $|1/n-0|=1/n\\le 1/N<\\varepsilon$。\n\n**例：** 证明 $\\lim_{n\\to\\infty}\\frac{2n+1}{n+3}=2$。对 $n\\ge 1$，\n\n$$\n\\left|\\frac{2n+1}{n+3}-2\\right|=\\left|\\frac{2n+1-2n-6}{n+3}\\right|=\\frac{5}{n+3}<\\frac5n.\n$$\n\n任给 $\\varepsilon>0$，取 $N>\\frac5\\varepsilon$，则 $n\\ge N$ 时 $\\frac5n\\le\\frac5N<\\varepsilon$。\n\n收敛数列的性质：\n\n- **有界性：** 若 $a_n\\to L$，取 $\\varepsilon=1$ 得 $N$，则 $n\\ge N$ 时 $|a_n|\\le |a_n-L|+|L|<1+|L|$；取前 $N-1$ 项与 $1+|L|$ 的最大值即得上界。\n- **四则运算：** 若 $a_n\\to a$、$b_n\\to b$，则 $a_n\\pm b_n\\to a\\pm b$，$a_nb_n\\to ab$，且当 $b\\ne 0$ 时 $a_n/b_n\\to a/b$。乘积的证明用\n  $$\n  |a_nb_n-ab|\\le |a_n-a|\\,|b_n|+|a|\\,|b_n-b|,\n  $$\n  其中 $|b_n|$ 有界；商的证明只需再估计 $|1/b_n-1/b|\\le |b_n-b|/(|b||b_n|)$。\n- **保序性：** 若从某项起 $a_n\\le b_n$，则 $\\lim a_n\\le\\lim b_n$（假设两个极限都存在）。注意结论是非严格的：即使 $a_n<b_n$ 对一切 $n$ 成立，极限也可能相等，例如 $a_n=0$、$b_n=1/n$。\n- **夹逼定理：** 若从某项起 $a_n\\le c_n\\le b_n$，且 $a_n\\to L$、$b_n\\to L$，则 $c_n\\to L$。对 $\\varepsilon>0$，取 $N$ 使 $n\\ge N$ 时 $L-\\varepsilon<a_n$ 且 $b_n<L+\\varepsilon$，则 $L-\\varepsilon<c_n<L+\\varepsilon$。\n\n**单调收敛定理：** 单调递增且有上界的实数列收敛，且极限等于其上确界；单调递减且有下界的数列收敛，极限等于其下确界。证明：设 $(a_n)$ 递增且有上界，令 $L=\\sup\\{a_n\\}$。任给 $\\varepsilon>0$，$L-\\varepsilon$ 不是上界，故存在 $N$ 使 $a_N>L-\\varepsilon$；当 $n\\ge N$ 时，由单调性 $L-\\varepsilon<a_N\\le a_n\\le L$，所以 $|a_n-L|<\\varepsilon$。\n\n这个定理把“极限存在”转化为“单调 + 有界”，是证明递推数列收敛最常用的工具。例如 $x_1=1$，$x_{n+1}=\\sqrt{2+x_n}$：由归纳法 $1\\le x_n<2$；又\n\n$$\nx_{n+1}^2-x_n^2=2+x_n-x_n^2=-(x_n-2)(x_n+1)>0,\n$$\n\n故 $(x_n)$ 严格递增且有上界 $2$，从而收敛。设极限为 $L\\ge1$，在 $x_{n+1}^2=2+x_n$ 两边取极限得 $L^2=2+L$，解得 $L=2$ 或 $L=-1$，由 $L\\ge1$ 得 $L=2$。\n\n**Bolzano–Weierstrass 定理：** 有界实数列必有收敛子列。证明思路：把有界区间不断二等分，每次取含有原数列无穷多项的一半，得到闭区间套 $I_1\\supset I_2\\supset\\cdots$，长度趋于 $0$。在每个 $I_k$ 中取一项 $a_{n_k}$ 并保持 $n_1<n_2<\\cdots$。由闭区间套定理存在 $x$ 属于所有 $I_k$，于是 $|a_{n_k}-x|\\le |I_k|\\to0$，子列收敛于 $x$。\n\n**Cauchy 准则：** 实数列 $(a_n)$ 收敛当且仅当它是 Cauchy 数列，即\n\n$$\n\\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall m,n\\ge N:\\ |a_m-a_n|<\\varepsilon.\n$$\n\n必要性的证明直接来自三角不等式；充分性可由有界性与 Bolzano–Weierstrass 定理推出（见练习 3）。Cauchy 准则的价值在于，它不需要事先知道极限是什么；在 $\\mathbb R$ 中它与收敛等价，但在 $\\mathbb Q$ 中不等价——取 $\\sqrt2$ 的十进制截断序列，它在 $\\mathbb Q$ 中是 Cauchy 列却不收敛于任何有理数。这正是完备性的又一种表现。\n\n最后，对任意有界数列可以定义\n\n$$\n\\limsup_{n\\to\\infty}a_n=\\lim_{n\\to\\infty}\\sup_{k\\ge n}a_k,\\qquad\n\\liminf_{n\\to\\infty}a_n=\\lim_{n\\to\\infty}\\inf_{k\\ge n}a_k,\n$$\n\n二者都存在（对有界数列为有限实数；对一般数列可能为 $\\pm\\infty$）。数列收敛当且仅当 $\\limsup=\\liminf$；上极限与下极限分别是最大与最小的子列极限。这个工具在级数判别法与测度论中都很常用。\n\n## 例题\n\n### 例 1：用定义求上下确界\n\n设 $S=\\{1-\\frac1n:n\\ge 1\\}$。求 $\\sup S$、$\\inf S$，并指出最大值与最小值是否存在。\n\n**解。** 对一切 $n$，$1-\\frac1n<1$，所以 $1$ 是上界。任给 $\\varepsilon>0$，取 $n>\\frac1\\varepsilon$，则 $1-\\frac1n>1-\\varepsilon$，说明 $1-\\varepsilon$ 不是上界。因此 $\\sup S=1$。由于 $1\\notin S$，$S$ 没有最大值。\n\n另一方面 $1-\\frac1n\\ge0$，且 $n=1$ 时取到 $0$，所以 $\\inf S=0=\\min S$。最大值不存在、最小值存在，说明上确界与最大值不是一回事。\n\n### 例 2：$\\varepsilon$–$N$ 证明\n\n证明 $\\lim_{n\\to\\infty}\\frac{3n^2+2}{n^2-n+1}=3$。\n\n**分析。** 先估计差的绝对值，把分母放大为更简单的量。对 $n\\ge2$，有 $n^2-n+1=n(n-1)+1\\ge\\frac{n^2}{2}+1>\\frac{n^2}{2}$，于是\n\n$$\n\\left|\\frac{3n^2+2}{n^2-n+1}-3\\right|\n=\\frac{|3n-1|}{n^2-n+1}\n\\le\\frac{3n}{n^2/2}=\\frac6n.\n$$\n\n**证明。** 任给 $\\varepsilon>0$，取 $N=\\max\\{2,\\lceil 6/\\varepsilon\\rceil\\}$。当 $n\\ge N$ 时，上面的估计给出\n\n$$\n\\left|\\frac{3n^2+2}{n^2-n+1}-3\\right|<\\frac6n\\le\\frac6N\\le\\varepsilon.\n$$\n\n故极限为 $3$。这里先放缩再取 $N$，是 $\\varepsilon$–$N$ 证明的常见策略：分母的估计只需在 $n$ 足够大时成立，因此可以直接要求 $n\\ge2$。\n\n### 例 3：单调有界定理与递推数列\n\n设 $x_1=1$，$x_{n+1}=\\sqrt{2+x_n}$。证明 $(x_n)$ 收敛并求极限。\n\n**解。** 先作归纳：$1\\le x_1<2$；若 $1\\le x_n<2$，则 $2+x_n\\ge3$，故 $x_{n+1}\\ge\\sqrt3>1$，且 $x_{n+1}<\\sqrt4=2$。所以对一切 $n$ 有 $1\\le x_n<2$。\n\n单调性：在 $[1,2)$ 上\n\n$$\nx_{n+1}^2-x_n^2=-(x_n-2)(x_n+1)>0,\n$$\n\n而 $x_{n+1},x_n>0$，故 $x_{n+1}>x_n$。于是 $(x_n)$ 单调递增且有上界，由单调收敛定理收敛。设 $x_n\\to L$，则 $1\\le L\\le2$，且在 $x_{n+1}^2=2+x_n$ 中令 $n\\to\\infty$ 得 $L^2=2+L$，即 $(L-2)(L+1)=0$。由 $L\\ge1$ 得 $L=2$。\n\n**为什么这样想：** 递推式里出现平方根，直接求通项几乎不可能；单调有界定理提供了一条“先证明存在，再代回求值”的路线。证明单调时把 $x_{n+1}$ 与 $x_n$ 的大小关系化为 $x_n$ 与 $2$ 的大小关系，是这类题常用的变形技巧。\n\n## 常见误区\n\n- **把 $N$ 与 $n$ 混淆。** $N$ 可以依赖于 $\\varepsilon$，但必须对所有 $n\\ge N$ 同时有效；不是对某个 $n$ 找一个 $\\varepsilon$。\n- **以为“验证了很多项”就是收敛。** 收敛是对所有充分大的 $n$ 的断言；有限项不决定敛散性，也不决定极限。\n- **以为有界就收敛。** $(-1)^n$ 有界但发散；单调有界才保证收敛。反过来，收敛必有界，但有界未必收敛。\n- **在 $\\mathbb Q$ 中套用实数结论。** 单调有界定理、Bolzano–Weierstrass 定理、Cauchy 准则的充分性都依赖完备性；在 $\\mathbb Q$ 中不成立。\n- **把严格不等式取极限。** $a_n<b_n$ 只能推出 $\\lim a_n\\le\\lim b_n$，不能推出严格小于。\n- **上确界就是最大值。** $\\sup S$ 可以不等于任何 $s\\in S$，例如 $S=(0,1)$。\n- **以为子列极限都相同。** 若存在两个子列收敛到不同极限，原数列一定发散；但即使原数列发散，也可能所有子列都有收敛子列（如 $(-1)^n$）。\n\n## 完备性之后\n\n本课建立了实数完备性与数列极限的基本工具。下一课将把这些工具用于函数：用 $\\varepsilon$–$\\delta$ 定义连续性，用开集、闭集与紧致性刻画“闭区间上的连续函数”为何拥有最值定理与介值定理，并区分逐点连续与一致连续。可以说，本课的每一个定义与定理都会在下一课以新的形式再次出现。\n\n自检时不妨回答：确界原理如何推出 Archimedes 性质？为什么单调有界定理在 $\\mathbb Q$ 中失效？$\\varepsilon$–$N$ 定义中量词的顺序若交换会发生什么？如果这些问题能用自己的话讲清楚，你已经迈过了分析学的第一道门槛。",
      "checks": [
        {
          "type": "single",
          "question": "集合 $S=\\left\\{1-\\frac1n:n\\ge 1\\right\\}$ 的上确界是什么？",
          "options": [
            "$0$",
            "$1$",
            "$\\frac12$",
            "不存在"
          ],
          "answer": 1,
          "explanation": "对一切 $n$，$1-\\frac1n<1$，所以 $1$ 是上界。任给 $\\varepsilon>0$，取 $n>\\frac1\\varepsilon$，则 $1-\\frac1n>1-\\varepsilon$，说明 $1-\\varepsilon$ 不是上界。故 $\\sup S=1$。注意 $1\\notin S$，所以 $1$ 不是最大值；$S$ 的最小值为 $0$（在 $n=1$ 处取到）。",
          "id": "real-analysis1-1--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些命题正确？",
          "options": [
            "单调有界实数列必收敛",
            "有界实数列必有收敛子列",
            "每个有界实数列都收敛",
            "收敛实数列的每个子列都收敛于同一极限"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "A 是单调收敛定理（递增有上界或递减有下界）。B 是 Bolzano–Weierstrass 定理。C 错：$(-1)^n$ 有界但不收敛。D 对：若 $a_n\\to L$，任给 $\\varepsilon>0$，取 $N$ 使 $n\\ge N$ 时 $|a_n-L|<\\varepsilon$；子列下标 $n_k\\ge k$，故 $k\\ge N$ 时 $|a_{n_k}-L|<\\varepsilon$。",
          "id": "real-analysis1-1--check-2"
        },
        {
          "type": "single",
          "question": "“数列 $(a_n)$ 不收敛于 $L$”的严格否定是哪一个？",
          "options": [
            "$\\exists\\varepsilon>0\\ \\forall N\\in\\mathbb N\\ \\exists n\\ge N:\\ |a_n-L|\\ge\\varepsilon$",
            "$\\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall n\\ge N:\\ |a_n-L|\\ge\\varepsilon$",
            "$\\exists\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall n\\ge N:\\ |a_n-L|\\ge\\varepsilon$",
            "$\\forall\\varepsilon>0\\ \\forall N\\in\\mathbb N\\ \\exists n\\ge N:\\ |a_n-L|\\ge\\varepsilon$"
          ],
          "answer": 0,
          "explanation": "极限定义是 $\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N:\\ |a_n-L|<\\varepsilon$。否定时依次把 $\\forall$ 换成 $\\exists$、$\\exists$ 换成 $\\forall$，并把 $|a_n-L|<\\varepsilon$ 否定为 $|a_n-L|\\ge\\varepsilon$，得到“存在 $\\varepsilon>0$，使得对每个 $N$，都存在 $n\\ge N$ 满足 $|a_n-L|\\ge\\varepsilon$”。这正是选项 A。",
          "id": "real-analysis1-1--check-3"
        },
        {
          "type": "input",
          "question": "计算极限 $\\lim_{n\\to\\infty}\\dfrac{2n+1}{n+3}$，直接输入结果。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "分子分母同除以 $n$ 得 $\\frac{2+1/n}{1+3/n}\\to\\frac21=2$。也可直接用定义：$\\left|\\frac{2n+1}{n+3}-2\\right|=\\frac5{n+3}<\\frac5n$，任给 $\\varepsilon>0$ 取 $N>5/\\varepsilon$ 即可。",
          "id": "real-analysis1-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用 $\\varepsilon$–$N$ 定义证明 $\\lim_{n\\to\\infty}\\dfrac{n+1}{2n+1}=\\dfrac12$，并明确写出所取的 $N$。",
          "hint": "先计算 $\\left|\\frac{n+1}{2n+1}-\\frac12\\right|$，把它化成简洁的分式；再放大分母，使不等式只含 $n$ 的一次项。",
          "solution": "先化简：\n$$\\left|\\frac{n+1}{2n+1}-\\frac12\\right|=\\left|\\frac{2n+2-(2n+1)}{2(2n+1)}\\right|=\\frac{1}{4n+2}<\\frac1{4n}.$$\n任给 $\\varepsilon>0$，取\n$$N=\\max\\left\\{1,\\left\\lceil\\frac{1}{4\\varepsilon}\\right\\rceil\\right\\}.$$\n当 $n\\ge N$ 时，\n$$\\left|\\frac{n+1}{2n+1}-\\frac12\\right|<\\frac1{4n}\\le\\frac1{4N}\\le\\varepsilon.$$\n所以 $\\lim_{n\\to\\infty}\\frac{n+1}{2n+1}=\\frac12$。这里 $N$ 只依赖于 $\\varepsilon$：当 $\\varepsilon\\ge\\frac14$ 时 $N=1$，而 $\\frac1{4n+2}<\\frac14\\le\\varepsilon$ 对所有 $n\\ge1$ 自动成立；当 $\\varepsilon<\\frac14$ 时 $N=\\lceil1/(4\\varepsilon)\\rceil$，估计给出 $\\frac1{4n}\\le\\frac1{4N}\\le\\varepsilon$。",
          "id": "real-analysis1-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $a_n=\\left(1+\\dfrac1n\\right)^n$。证明 $(a_n)$ 单调递增且有上界，从而收敛（其极限记为 $e$）。",
          "hint": "用二项式定理展开 $a_n$，把第 $k$ 项写成 $\\frac1{k!}\\prod_{j=1}^{k-1}\\left(1-\\frac jn\\right)$；比较 $a_n$ 与 $a_{n+1}$ 的对应项，再用 $\\frac1{k!}\\le\\frac1{2^{k-1}}$ 控制总和。",
          "solution": "由二项式定理，\n$$a_n=\\sum_{k=0}^n\\binom nk\\frac1{n^k}=1+\\sum_{k=1}^n\\frac{1}{k!}\\prod_{j=1}^{k-1}\\left(1-\\frac jn\\right).$$\n（$k=1$ 时乘积理解为 $1$。）\n\n单调性：对每个固定的 $k\\le n$，因 $0<1-\\frac jn<1-\\frac{j}{n+1}$，第 $k$ 项在 $n$ 换为 $n+1$ 时不减；而 $a_{n+1}$ 还多出 $k=n+1$ 这一正项。因此 $a_{n+1}\\ge a_n$，即 $(a_n)$ 递增。\n\n有界性：对 $k\\ge1$，乘积的每个因子小于 $1$，故 $\\frac{1}{k!}\\prod_{j=1}^{k-1}(1-\\frac jn)\\le\\frac1{k!}$。因此\n$$a_n\\le 1+\\sum_{k=1}^n\\frac1{k!}\\le 1+1+\\frac12+\\frac14+\\cdots+\\frac1{2^{n-1}}<3.$$\n这里用了 $k!\\ge 2^{k-1}$（对 $k\\ge1$ 容易归纳验证）。所以 $(a_n)$ 单调递增且有上界 $3$，由单调收敛定理收敛。\n\n说明：这个极限就是自然对数的底 $e$；上述证明只说明它存在，不涉及它的数值。",
          "id": "real-analysis1-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用 Bolzano–Weierstrass 定理证明：每个 Cauchy 实数列都收敛。请写清“Cauchy 列有界”与“整体收敛”两部分的论证。",
          "hint": "先取 $\\varepsilon=1$，用 Cauchy 条件说明从某项起所有项都落在 $a_N$ 附近 $1$ 以内，从而有界；对有界列取收敛子列 $a_{n_k}\\to L$。最后用三角不等式把任意项 $a_n$ 与 $a_{n_k}$ 比较。",
          "solution": "设 $(a_n)$ 是 Cauchy 列。\n\n第一步：有界。取 $\\varepsilon=1$，存在 $N_0$ 使 $m,n\\ge N_0$ 时 $|a_m-a_n|<1$。特别地，$n\\ge N_0$ 时 $|a_n|\\le|a_n-a_{N_0}|+|a_{N_0}|<1+|a_{N_0}|$。令\n$$M=\\max\\{|a_1|,\\dots,|a_{N_0-1}|,\\ 1+|a_{N_0}|\\},$$\n则对一切 $n$ 有 $|a_n|\\le M$，即 $(a_n)$ 有界。\n\n第二步：取收敛子列。由 Bolzano–Weierstrass 定理，存在子列 $a_{n_k}$ 收敛，设 $a_{n_k}\\to L$。\n\n第三步：证明整个数列收敛于 $L$。任给 $\\varepsilon>0$。由 Cauchy 条件，存在 $N_1$ 使 $m,n\\ge N_1$ 时 $|a_m-a_n|<\\varepsilon/2$。由子列收敛，存在 $K$ 使 $k\\ge K$ 时 $|a_{n_k}-L|<\\varepsilon/2$。取 $k\\ge K$ 且使 $n_k\\ge N_1$（这是可能的，因为 $n_k\\ge k$）。则对任意 $n\\ge N_1$，\n$$|a_n-L|\\le|a_n-a_{n_k}|+|a_{n_k}-L|<\\frac\\varepsilon2+\\frac\\varepsilon2=\\varepsilon.$$\n所以 $a_n\\to L$。因此 Cauchy 准则的充分性成立。\n\n注：在 $\\mathbb Q$ 中，Cauchy 列不一定收敛，因为 Bolzano–Weierstrass 定理依赖实数完备性。",
          "id": "real-analysis1-1--exercise-3"
        }
      ],
      "takeaways": [
        "上确界是最小上界，不一定属于集合；确界原理是实数完备性的核心。",
        "数列极限的 $\\varepsilon$–$N$ 定义中，$N$ 可以依赖 $\\varepsilon$，但不能依赖 $n$。",
        "收敛必有界，有界未必收敛；单调有界定理把存在性化为单调性与有界性。",
        "Bolzano–Weierstrass 定理与 Cauchy 准则的充分性都依赖实数完备性，在 $\\mathbb Q$ 中失效。",
        "取极限保持非严格不等式；严格不等式、子列极限与上下极限需要单独判断。"
      ],
      "furtherReading": [
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "实数完备性、数列与极限部分讲得直观而严格，例题和习题丰富，适合作为本阶段的主读教材。"
        },
        {
          "title": "Principles of Mathematical Analysis",
          "author": "Walter Rudin",
          "note": "经典的严格分析教材，数列与极限相关章节可作为本讲义的进阶对照与查阅。"
        },
        {
          "title": "Analysis I",
          "author": "Terence Tao",
          "note": "从构造实数讲起，强调“为什么需要完备性”，适合想弄清基础细节的读者。"
        }
      ]
    },
    {
      "id": "real-analysis1-2",
      "courseId": "real-analysis-1",
      "order": 2,
      "title": "连续函数、紧致性与一致连续",
      "summary": "从 $\\varepsilon$–$\\delta$ 定义与序列判别法出发研究连续函数：证明介值定理与最值定理，用紧致性解释其成立范围，并引入一致连续、Heine–Cantor 定理与 Lipschitz 条件，辨明连续、一致连续与 Lipschitz 的强弱关系。",
      "estimatedMinutes": 55,
      "objectives": [
        "用 $\\varepsilon$–$\\delta$ 定义与序列判别法证明或否定函数在一点及区间上的连续性。",
        "证明并运用介值定理与最值定理，说明区间连通性与紧致性条件的作用。",
        "区分逐点连续与一致连续，证明 Heine–Cantor 定理并判断常见函数的一致连续性。",
        "解释紧集、闭区间与连续函数整体性质之间的联系，并识别常见反例。"
      ],
      "content": "## 局部连续，为什么能推出整体性质\n\n$f(x)=\\frac1x$ 在 $(0,1)$ 上每一点都连续，但它在这个区间上无界，也不一致连续；$f(x)=x^2$ 在 $\\mathbb R$ 上每一点都连续，却无法保证“两个足够接近的输入给出足够接近的输出”有一个统一的尺度。另一方面，$\\sin x$ 在 $\\mathbb R$ 上一致连续，但它的导数 $\\cos x$ 在无穷远处并不趋于 $0$（也不衰减）。\n\n“在每一点连续”是一个局部条件；它之所以能在闭区间 $[a,b]$ 上推出最值定理、介值定理与一致连续，关键在于 $[a,b]$ 是紧致集。本课把连续性的严格定义、整体性质及其成立边界讲清楚。\n\n## 函数极限与连续性\n\n设函数 $f$ 定义在 $D\\subseteq\\mathbb R$ 上，$a$ 是 $D$ 的聚点。称 $f$ 当 $x\\to a$ 时以 $L$ 为极限，记作 $\\lim_{x\\to a}f(x)=L$，如果\n\n$$\n\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in D:\\ 0<|x-a|<\\delta\\Rightarrow |f(x)-L|<\\varepsilon.\n$$\n\n注意 $0<|x-a|$：函数在 $a$ 处的取值不影响极限。$f$ 在 $a$ 处连续，要求 $f(a)$ 有定义，且 $\\lim_{x\\to a}f(x)=f(a)$。把极限定义中的“$0<|x-a|<\\delta$”换成“$|x-a|<\\delta$”并把 $L$ 换成 $f(a)$，就得到连续性的 $\\varepsilon$–$\\delta$ 表述：\n\n$$\n\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in D:\\ |x-a|<\\delta\\Rightarrow |f(x)-f(a)|<\\varepsilon.\n$$\n\n**序列判别法：** $f$ 在 $a$ 处连续，当且仅当对每个满足 $x_n\\to a$、$x_n\\in D$ 的数列，都有 $f(x_n)\\to f(a)$。\n\n证明分两个方向。若 $f$ 在 $a$ 处连续，任给 $\\varepsilon>0$，取对应的 $\\delta$；由 $x_n\\to a$，存在 $N$ 使 $n\\ge N$ 时 $|x_n-a|<\\delta$，于是 $|f(x_n)-f(a)|<\\varepsilon$。反过来，若 $f$ 在 $a$ 处不连续，则存在 $\\varepsilon_0>0$，使得对每个 $n$ 都能找到 $x_n\\in D$ 满足 $|x_n-a|<1/n$ 但 $|f(x_n)-f(a)|\\ge\\varepsilon_0$；此时 $x_n\\to a$ 而 $f(x_n)\\not\\to f(a)$，序列判别法失效。因此序列判别法成立。\n\n序列判别法特别适合用来证明“不连续”。例如令 $f(0)=0$、$f(x)=\\sin\\frac1x$（$x\\ne0$）。取 $x_n=\\frac1{2n\\pi+\\pi/2}$，则 $x_n\\to0$ 而 $f(x_n)=1\\not\\to0=f(0)$，故 $f$ 在 $0$ 处不连续。相反，$g(0)=0$、$g(x)=x\\sin\\frac1x$（$x\\ne0$）满足 $|g(x)-g(0)|=|x\\sin\\frac1x|\\le|x|$，所以 $g$ 在 $0$ 处连续。Dirichlet 函数 $D(x)=1$（$x\\in\\mathbb Q$）、$D(x)=0$（$x\\notin\\mathbb Q$）在每一点都不连续：任何点附近都有有理数与无理数，取有理数列与无理数列逼近同一点，函数值分别趋于 $1$ 与 $0$。一个更有趣的例子是 Thomae 函数：在既约分数 $p/q$ 处取 $1/q$，在无理点取 $0$；它在无理点连续、在有理点不连续，并且是 Riemann 可积的——这个例子会在积分一课再次出现。\n\n连续函数的和、差、积、商（分母非零）与复合仍连续。证明可用 $\\varepsilon$–$\\delta$ 定义或序列判别法；例如复合的序列证明只需把“$x_n\\to a$”代入 $g$ 的连续性，再对 $f$ 用一次序列判别法。由连续性定义还可直接得到：$\\sin x$、$\\cos x$、$e^x$、$\\log x$ 在其定义域内连续，多项式与有理函数在分母不为零处连续。\n\n## 连续函数的整体性质\n\n**介值定理（intermediate value theorem）：** 设 $f$ 在 $[a,b]$ 上连续。对任意介于 $f(a)$ 与 $f(b)$ 之间的 $y$，存在 $c\\in[a,b]$ 使 $f(c)=y$。\n\n下面证明 $f(a)<0<f(b)$ 的情形（一般情形对 $f-y$ 使用同样的论证）。令\n\n$$\nS=\\{x\\in[a,b]:f(x)<0\\}.\n$$\n\n$S$ 非空（含 $a$）且有上界 $b$，由确界原理 $c=\\sup S\\in[a,b]$。我们证明 $f(c)=0$。\n\n若 $f(c)<0$，由连续性存在 $\\delta>0$ 使 $|x-c|<\\delta$ 时 $f(x)<0$。因为 $f(b)>0$ 而 $f(c)<0$，有 $c<b$；取 $x=c+\\min\\{\\delta/2,(b-c)/2\\}$，则 $x\\in[a,b]$、$x>c$ 且 $f(x)<0$，与 $c$ 是 $S$ 的上界矛盾。\n\n若 $f(c)>0$，由连续性存在 $\\delta>0$ 使 $|x-c|<\\delta$ 时 $f(x)>0$。因为 $f(a)<0$，有 $c>a$；令 $x=c-\\min\\{\\delta/2,(c-a)/2\\}$。由 $x<c=\\sup S$，$x$ 不是 $S$ 的上界，故存在 $s\\in S$ 满足 $x<s\\le c$。于是 $|s-c|<\\delta$，连续性给出 $f(s)>0$，与 $s\\in S$ 即 $f(s)<0$ 矛盾。\n\n两种情形都被排除，只能 $f(c)=0$。证毕。这个证明中“$c=\\sup S$”是核心：它把“第一次穿过 $0$ 的点”精确地构造出来。\n\n**最值定理（extreme value theorem）：** 设 $f$ 在 $[a,b]$ 上连续，则 $f$ 在 $[a,b]$ 上有界，并且能取到最大值与最小值。\n\n证明思路：先证有界。若 $f$ 无界，则对每个 $n$ 存在 $x_n\\in[a,b]$ 使 $|f(x_n)|>n$。由 Bolzano–Weierstrass 定理，存在子列 $x_{n_k}\\to x\\in[a,b]$。由连续性 $f(x_{n_k})\\to f(x)$ 有界，与 $|f(x_{n_k})|>n_k\\to\\infty$ 矛盾。再证最大值可达：令 $M=\\sup f([a,b])\\in\\mathbb R$，取 $x_n$ 使 $f(x_n)>M-1/n$；同样取收敛子列 $x_{n_k}\\to x$，则 $f(x)=M$。最小值同理。\n\n**拓扑解释：** 称 $K\\subseteq\\mathbb R$ 紧致（compact），如果 $K$ 的任意开覆盖都有有限子覆盖。Heine–Borel 定理断言：$\\mathbb R$ 的子集紧致当且仅当它是有界闭集。闭区间 $[a,b]$ 因此是紧致的；$(0,1)$、$\\mathbb R$ 都不是。连续函数把紧集映成紧集，于是 $f([a,b])$ 紧致，从而是有界闭集，最大值与最小值自然存在。Heine–Borel 定理的证明可用二分法：若闭区间被开集族覆盖却没有有限子覆盖，不断二分并取仍不能被有限覆盖的一半，得到长度趋于 $0$ 的闭区间套，其公共点落在某个开集内，从而附近一个小区间就能被该开集覆盖，矛盾；再从闭区间推广到有界闭集。这个证明与 Bolzano–Weierstrass 定理的证明如出一辙，背后的确界原理是同一个。\n\n介值定理的推论是：连续函数把区间映成区间（连续像是连通的）；最值定理的推论是闭区间上的连续函数“有界且能取到上下确界”。两者的条件不同：最值定理需要定义域紧致（有界闭区间），而介值定理只要求定义域是区间（连通）并在其上连续，不必有界或闭；例如 $f(x)=x$ 在 $(0,1)$ 上仍满足介值性，只是不一定取到最值。\n\n## 一致连续与 Heine–Cantor 定理\n\n> **定义（一致连续）** 称 $f$ 在 $D$ 上一致连续（uniformly continuous），如果\n> $$\n> \\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x,y\\in D:\\ |x-y|<\\delta\\Rightarrow |f(x)-f(y)|<\\varepsilon.\n> $$\n\n与逐点连续相比，$\\delta$ 必须对所有 $x$ 同时有效。它的否定是\n\n$$\n\\exists\\varepsilon_0>0\\ \\forall\\delta>0\\ \\exists x,y\\in D:\\ |x-y|<\\delta\\ \\text{且}\\ |f(x)-f(y)|\\ge\\varepsilon_0.\n$$\n\n**Heine–Cantor 定理：** 若 $f$ 在紧集 $K$ 上连续（特别地，在闭区间 $[a,b]$ 上连续），则 $f$ 在 $K$ 上一致连续。\n\n证明：反设不一致连续，则存在 $\\varepsilon_0>0$，使得对每个 $n$ 可找到 $x_n,y_n\\in K$ 满足\n\n$$\n|x_n-y_n|<\\frac1n,\\qquad |f(x_n)-f(y_n)|\\ge\\varepsilon_0.\n$$\n\n$K$ 有界，由 Bolzano–Weierstrass 定理，存在子列 $x_{n_k}\\to x$。由 $K$ 闭，$x\\in K$。又 $|y_{n_k}-x|\\le|y_{n_k}-x_{n_k}|+|x_{n_k}-x|\\to0$，所以 $y_{n_k}\\to x$。由 $f$ 在 $x$ 处连续，$f(x_{n_k})\\to f(x)$ 且 $f(y_{n_k})\\to f(x)$，于是 $|f(x_{n_k})-f(y_{n_k})|\\to0$，与它不小于 $\\varepsilon_0$ 矛盾。\n\n**条件不能丢：**\n\n- $f(x)=x^2$ 在 $\\mathbb R$ 上连续，但不一致连续。取 $x_n=\\sqrt{n+1}$、$y_n=\\sqrt n$，则\n  $$\n  |x_n-y_n|=\\frac1{\\sqrt{n+1}+\\sqrt n}\\to0,\\qquad |f(x_n)-f(y_n)|=1.\n  $$\n- $f(x)=\\frac1x$ 在 $(0,1)$ 上连续，但不一致连续。取 $x_n=\\frac1n$、$y_n=\\frac1{n+1}$，则 $|x_n-y_n|\\to0$ 而 $|f(x_n)-f(y_n)|=1$。\n- 反过来，一致连续并不要求定义域紧致：$\\sin x$ 在 $\\mathbb R$ 上一致连续，因为 $|\\sin x-\\sin y|\\le|x-y|$；任何满足 $|f(x)-f(y)|\\le M|x-y|$ 的函数（称为 Lipschitz 连续）都一致连续，取 $\\delta=\\varepsilon/M$ 即可。\n\nLipschitz 条件强于一致连续，但两者不等价：$\\sqrt x$ 在 $[0,\\infty)$ 上一致连续，因为\n\n$$\n|\\sqrt x-\\sqrt y|^2\\le|\\sqrt x-\\sqrt y|\\,(\\sqrt x+\\sqrt y)=|x-y|,\n$$\n\n故 $|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}$，取 $\\delta=\\varepsilon^2$；但 $\\sqrt x$ 在 $0$ 附近不是 Lipschitz 的，因为比值 $\\frac{\\sqrt x-0}{x-0}=\\frac1{\\sqrt x}$ 在 $x\\to0^+$ 时无界。另一方面，在紧区间上连续是比 Lipschitz 更弱的条件：$x\\sin\\frac1x$ 在 $[0,1]$ 上连续，因而一致连续，但它在 $0$ 附近同样不是 Lipschitz 的。由此得到强弱关系：\n\n$$\n\\text{Lipschitz}\\ \\Longrightarrow\\ \\text{一致连续}\\ \\Longrightarrow\\ \\text{逐点连续},\n$$\n\n两个箭头都不可逆；补上“定义域紧致”后，逐点连续可以推出一致连续。\n\n另外一个有用的观察是：若 $f$ 在 $(a,b)$ 上一致连续，则 $\\lim_{x\\to a^+}f(x)$ 与 $\\lim_{x\\to b^-}f(x)$ 都存在，且 $f$ 可以唯一地延拓成 $[a,b]$ 上的连续函数（见练习 3）；反之，若 $f$ 能连续延拓到 $[a,b]$，则由 Heine–Cantor 定理它在 $[a,b]$ 上一致连续，从而在 $(a,b)$ 上一致连续。因此对开区间而言，“一致连续”与“能连续延拓到端点”等价。$(0,1)$ 上的 $\\frac1x$ 不能延拓，故不一致连续。\n\n## 例题\n\n### 例 1：$x^2$ 在 $[0,1]$ 上一致连续而在 $\\mathbb R$ 上不一致连续\n\n**在 $[0,1]$ 上。** 对任意 $x,y\\in[0,1]$，\n\n$$\n|x^2-y^2|=|x+y|\\,|x-y|\\le2|x-y|.\n$$\n\n任给 $\\varepsilon>0$，取 $\\delta=\\varepsilon/2$；若 $|x-y|<\\delta$，则 $|x^2-y^2|<2\\delta=\\varepsilon$。这里 $\\delta$ 只依赖于 $\\varepsilon$，与 $x,y$ 无关，故一致连续。也可以直接引用 Heine–Cantor 定理，因为 $[0,1]$ 紧致且 $x^2$ 连续；上面的估计则给出了显式的 $\\delta$。\n\n**在 $\\mathbb R$ 上。** 取 $x_n=\\sqrt{n+1}$、$y_n=\\sqrt n$，则\n\n$$\n|x_n-y_n|=\\frac{1}{\\sqrt{n+1}+\\sqrt n}<\\frac{1}{2\\sqrt n}\\to0,\n$$\n\n但 $|x_n^2-y_n^2|=(n+1)-n=1$。取 $\\varepsilon_0=1$，则对任意 $\\delta>0$，只要 $n$ 充分大就有 $|x_n-y_n|<\\delta$ 而 $|f(x_n)-f(y_n)|=1\\ge\\varepsilon_0$。所以 $x^2$ 在 $\\mathbb R$ 上不一致连续。\n\n**对比：** 同样的函数，在 $[0,1]$ 上一致连续、在 $\\mathbb R$ 上不一致连续，说明定义域的选择至关重要；在 $\\mathbb R$ 上失败的根源是区间无界，而不是函数不连续。\n\n### 例 2：介值定理与单调性确定根的个数\n\n证明方程 $x^3-x-1=0$ 在 $(1,2)$ 内恰有一个实根。\n\n**解。** 令 $f(x)=x^3-x-1$。$f$ 在 $[1,2]$ 上连续，且\n\n$$\nf(1)=1-1-1=-1<0,\\qquad f(2)=8-2-1=5>0.\n$$\n\n由介值定理，存在 $c\\in(1,2)$ 使 $f(c)=0$。又 $f'(x)=3x^2-1>0$ 对 $x\\in(1,2)$ 成立，$f$ 在 $[1,2]$ 上严格递增，所以至多有一个零点。因此 $(1,2)$ 内恰有一个实根。\n\n**为什么这样想：** 介值定理只保证“至少一个”，要得到“恰好一个”还需要单调性排除其他零点；如果只写下 $f(1)<0<f(2)$ 就断言“唯一”，逻辑上是不完整的。\n\n### 例 3：$x\\sin\\frac1x$ 的连续性与一致连续性\n\n设 $f(0)=0$，$f(x)=x\\sin\\frac1x$（$x\\ne0$）。证明 $f$ 在 $[0,1]$ 上一致连续，而 $h(x)=\\sin\\frac1x$（$h(0)=0$）在 $0$ 处不连续。\n\n**解。** 对 $x\\ne0$，$|f(x)-f(0)|=|x\\sin\\frac1x|\\le|x|$；给定 $\\varepsilon>0$，取 $\\delta=\\varepsilon$，则 $|x-0|<\\delta$ 时 $|f(x)-f(0)|<\\varepsilon$，故 $f$ 在 $0$ 处连续。又 $\\sin\\frac1x$ 在 $x\\ne0$ 处连续，所以 $f$ 在 $[0,1]$ 上连续；由 Heine–Cantor 定理，$f$ 在 $[0,1]$ 上一致连续。注意 $f$ 在 $0$ 附近的导数 $f'(x)=\\sin\\frac1x-\\frac1x\\cos\\frac1x$ 无界，所以一致连续不要求导数有界。\n\n对于 $h$，取 $x_n=\\frac1{2n\\pi+\\pi/2}\\to0$，则 $h(x_n)=1\\to1\\ne0=h(0)$；再取 $y_n=\\frac1{2n\\pi}\\to0$，则 $h(y_n)=0$。同一个点附近函数值趋于不同极限，故 $h$ 在 $0$ 处不连续。\n\n## 常见误区\n\n- **把连续与一致连续混为一谈。** 连续允许 $\\delta$ 依赖于 $x$；一致连续要求存在对所有 $x$ 有效的 $\\delta$。$x^2$ 在 $\\mathbb R$ 上连续但不一致连续。\n- **以为“连续函数一定有界”或“一定取到最值”。** 这需要新的条件：闭区间（或紧集）上的连续函数才有；$1/x$ 在 $(0,1)$ 上、$x$ 在 $[0,\\infty)$ 上都是反例。\n- **以为一致连续一定是 Lipschitz。** $x\\sin\\frac1x$ 在 $[0,1]$ 上一致连续但不是 Lipschitz；$\\sqrt x$ 在 $[0,\\infty)$ 上也是。\n- **以为闭区间上连续函数一定可导。** $|x|$ 在 $[-1,1]$ 上连续但不可导；连续只保证介值与最值，不保证光滑。\n- **介值定理不需要条件？** 函数必须在整个区间上连续，区间必须连通。符号函数在 $[-1,1]$ 上 $f(-1)=-1$、$f(1)=1$，却没有取到 $0$，因为它不连续；$1/x$ 在 $[-1,1]\\setminus\\{0\\}$ 上也没有零点，但定义域不连通。\n- **Heine–Cantor 定理对闭集都成立？** 不。$\\mathbb R$ 是闭集但不紧致；$x^2$ 在 $\\mathbb R$ 上连续却不一致连续。关键是紧致，而不仅是闭。\n- **只验证端点处的符号就断言唯一根。** 介值定理给存在性；唯一性需要单调性或反证等额外论证。\n- **把极限与函数值混为一谈。** $\\lim_{x\\to a}f(x)$ 不依赖 $f(a)$；连续才要求两者相等。$\\sin\\frac1x$ 即使补充定义 $h(0)=0$ 仍不连续。\n\n## 从局部到整体\n\n连续性是分析学中“局部条件推出整体结论”的第一个范例：$\\varepsilon$–$\\delta$ 定义只谈一个点附近的行为，而紧致性把“每一点附近”的局部信息整合成有限个局部信息，从而得到整体性质。这一“局部—紧致—整体”的思路会在拓扑学、微分几何与 PDE 中反复出现。\n\n本课后，你已经能够用 $\\varepsilon$–$\\delta$ 与序列两种语言证明连续性，用紧致性解释最值定理与一致连续，并判断常见的非一致连续例子。下一课（数学分析 II）将转向可导性：连续函数未必可导，而“可导”意味着函数可以被线性函数局部逼近；中值定理把这种局部信息与整体变化连接起来，Taylor 公式则把逼近推到高阶。届时不妨回头比较：连续、一致连续、可导、导数连续，这些条件之间的强弱关系，正是分析学中最常考的分类。",
      "checks": [
        {
          "type": "single",
          "question": "关于 $f(x)=\\frac1x$ 在 $(0,1)$ 上的连续性，下列说法正确的是：",
          "options": [
            "在 $(0,1)$ 上连续且一致连续",
            "在 $(0,1)$ 上连续，但不一致连续",
            "在 $(0,1)$ 上没有定义，因而谈不上连续",
            "在 $(0,1)$ 上不连续，但一致连续"
          ],
          "answer": 1,
          "explanation": "$f$ 在每一点 $x\\in(0,1)$ 连续。取 $x_n=\\frac1n$、$y_n=\\frac1{n+1}$，则 $|x_n-y_n|\\to0$，但 $|f(x_n)-f(y_n)|=|n-(n+1)|=1$，所以不存在对所有点有效的 $\\delta$，即不一致连续。直观上，越靠近 $0$，同样的自变量距离对应越大的函数值差距；$(0,1)$ 不是紧集。",
          "id": "real-analysis1-2--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些函数在指定区间上一致连续？",
          "options": [
            "$\\sin x$ 在 $\\mathbb R$ 上",
            "$x^2$ 在 $(0,1)$ 上",
            "$\\frac1x$ 在 $(0,1)$ 上",
            "$x^2$ 在 $[0,\\infty)$ 上",
            "$\\sqrt x$ 在 $[0,\\infty)$ 上"
          ],
          "answer": [
            0,
            1,
            4
          ],
          "explanation": "A 对：$|\\sin x-\\sin y|\\le|x-y|$，取 $\\delta=\\varepsilon$。B 对：$|x^2-y^2|=|x+y||x-y|\\le2|x-y|$（$x,y\\in(0,1)$），取 $\\delta=\\varepsilon/2$。C 错：取 $x_n=1/n$、$y_n=1/(n+1)$ 即得反例。D 错：取 $x_n=\\sqrt{n+1}$、$y_n=\\sqrt n$，$|x_n-y_n|\\to0$ 而 $|x_n^2-y_n^2|=1$。E 对：$|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}$，取 $\\delta=\\varepsilon^2$。",
          "id": "real-analysis1-2--check-2"
        },
        {
          "type": "single",
          "question": "设 $f$ 在 $[a,b]$ 上连续。下列性质中，哪一项不一定成立？",
          "options": [
            "$f$ 在 $[a,b]$ 上有界",
            "$f$ 在 $[a,b]$ 上取到最大值与最小值",
            "$f$ 在 $[a,b]$ 上一致连续",
            "$f$ 在 $(a,b)$ 内可导"
          ],
          "answer": 3,
          "explanation": "A、B 由最值定理保证，C 由 Heine–Cantor 定理保证。D 不一定：$f(x)=|x|$ 在 $[-1,1]$ 上连续，但在 $0$ 处不可导。连续只保证介值与最值，不保证可导。",
          "id": "real-analysis1-2--check-3"
        },
        {
          "type": "input",
          "question": "取 $x_n=\\sqrt{n+1}$、$y_n=\\sqrt n$，则 $|x_n-y_n|\\to0$，而 $|x_n^2-y_n^2|=$____。这可以用来说明 $x^2$ 在 $\\mathbb R$ 上不一致连续。",
          "accepted": [
            "1",
            "1.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "$x_n^2-y_n^2=(n+1)-n=1$。无论 $n$ 多大，两个自变量的距离趋于 $0$，而函数值的距离恒为 $1$，因此不可能有一个统一的 $\\delta$ 使函数值距离任意小。",
          "id": "real-analysis1-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "判断并证明：\n\n(1) $f(x)=\\dfrac1x$ 在 $[1,\\infty)$ 上一致连续；\n(2) $g(x)=x^2$ 在 $[0,\\infty)$ 上不一致连续。",
          "hint": "(1) 对 $x,y\\ge1$，估计 $\\left|\\frac1x-\\frac1y\\right|$，把分母用 $xy\\ge1$ 控制；(2) 模仿讲义中 $x^2$ 在 $\\mathbb R$ 上的反例，取 $\\sqrt{n+1}$ 与 $\\sqrt n$。",
          "solution": "(1) 对任意 $x,y\\ge1$，\n$$\\left|\\frac1x-\\frac1y\\right|=\\frac{|x-y|}{xy}\\le|x-y|,$$\n因为 $xy\\ge1$。任给 $\\varepsilon>0$，取 $\\delta=\\varepsilon$；当 $|x-y|<\\delta$ 时，\n$$\\left|\\frac1x-\\frac1y\\right|\\le|x-y|<\\delta=\\varepsilon.$$\n故 $f$ 在 $[1,\\infty)$ 上一致连续。注意 $[1,\\infty)$ 不是紧集，所以这里不能直接用 Heine–Cantor 定理，但估计本身很简单。\n\n(2) 取 $x_n=\\sqrt{n+1}$、$y_n=\\sqrt n$，则\n$$|x_n-y_n|=\\frac1{\\sqrt{n+1}+\\sqrt n}\\to0,$$\n而\n$$|g(x_n)-g(y_n)|=|(n+1)-n|=1.$$\n取 $\\varepsilon_0=1$，则对任意 $\\delta>0$，取 $n$ 充分大就有 $|x_n-y_n|<\\delta$ 但 $|g(x_n)-g(y_n)|=1\\ge\\varepsilon_0$。故 $g$ 不一致连续。",
          "id": "real-analysis1-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $f:[0,1]\\to[0,1]$ 连续。证明存在 $c\\in[0,1]$ 使 $f(c)=c$（不动点），并举例说明不动点可以不唯一。",
          "hint": "令 $g(x)=f(x)-x$，计算 $g(0)$ 与 $g(1)$ 的符号；若端点处已经为 $0$ 则结束，否则用介值定理。",
          "solution": "令 $g(x)=f(x)-x$，则 $g$ 在 $[0,1]$ 上连续。因为 $f(0)\\in[0,1]$，所以 $g(0)=f(0)\\ge0$；因为 $f(1)\\in[0,1]$，所以 $g(1)=f(1)-1\\le0$。\n\n若 $g(0)=0$，取 $c=0$；若 $g(1)=0$，取 $c=1$。否则 $g(0)>0>g(1)$，由介值定理存在 $c\\in(0,1)$ 使 $g(c)=0$，即 $f(c)=c$。\n\n不动点可以不唯一：取 $f(x)=x^2$，它把 $[0,1]$ 映入 $[0,1]$ 且连续，$f(0)=0$、$f(1)=1$，不动点 $0$ 与 $1$ 两个。若进一步要求 $f$ 压缩，例如 $|f(x)-f(y)|\\le L|x-y|$（$L<1$），则不动点唯一（压缩映射原理，后续课程会讲）。",
          "id": "real-analysis1-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $f$ 在 $(a,b)$ 上一致连续。证明 $\\lim_{x\\to a^+}f(x)$ 与 $\\lim_{x\\to b^-}f(x)$ 都存在，并说明 $f$ 可以唯一地延拓为 $[a,b]$ 上的连续函数。",
          "hint": "取 $x_n\\to a^+$，用一致连续性证明 $(f(x_n))$ 是 Cauchy 列，再用实数完备性取极限；用交错数列说明极限与 $x_n$ 的选取无关。最后验证延拓后的函数在端点连续。",
          "solution": "先处理左端点 $a$。任取 $x_n\\in(a,b)$，$x_n\\to a$。任给 $\\varepsilon>0$，由一致连续存在 $\\delta>0$，使得 $x,y\\in(a,b)$、$|x-y|<\\delta$ 时 $|f(x)-f(y)|<\\varepsilon$。因为 $(x_n)$ 收敛，它是 Cauchy 列，故存在 $N$ 使 $n,m\\ge N$ 时 $|x_n-x_m|<\\delta$，于是 $|f(x_n)-f(x_m)|<\\varepsilon$。所以 $(f(x_n))$ 是实数的 Cauchy 列，由 Cauchy 准则收敛，记极限为 $L$。\n\n极限与序列选取无关：若另有 $y_n\\to a$，则 $|x_n-y_n|\\to0$，对充分大的 $n$ 有 $|x_n-y_n|<\\delta$，故 $|f(x_n)-f(y_n)|<\\varepsilon$；令 $n\\to\\infty$ 得两个极限相等。因此 $\\lim_{x\\to a^+}f(x)=L$ 存在。同理可证 $\\lim_{x\\to b^-}f(x)=M$ 存在。\n\n定义\n$$F(x)=\\begin{cases}L,&x=a,\\\\ f(x),&a<x<b,\\\\ M,&x=b.\\end{cases}$$\n验证 $F$ 在 $a$ 处连续：由已证的 $\\lim_{x\\to a^+}f(x)=L$，任给 $\\varepsilon>0$，存在 $\\eta>0$ 使 $a<x<a+\\eta$ 时 $|f(x)-L|<\\varepsilon$。又 $F(a)=L$，且 $F$ 在 $(a,b)$ 上就是 $f$，故当 $|x-a|<\\eta$ 时 $|F(x)-F(a)|<\\varepsilon$。端点 $b$ 同理；内部点处的连续性由 $f$ 的连续性直接得到。于是 $F$ 是 $[a,b]$ 上的连续延拓。\n\n唯一性：任何连续延拓 $\\widetilde F$ 在 $a$ 处必须满足 $\\widetilde F(a)=\\lim_{x\\to a^+}\\widetilde F(x)=\\lim_{x\\to a^+}f(x)=L$，在 $b$ 处必须等于 $M$，在 $(a,b)$ 上与 $f$ 相同，所以延拓唯一。\n\n注：反过来，若 $f$ 能连续延拓到 $[a,b]$，则由 Heine–Cantor 定理，$f$ 在 $[a,b]$ 上一致连续，从而在 $(a,b)$ 上一致连续。因此对开区间 $(a,b)$ 而言，一致连续与“能连续延拓到两端”等价。",
          "id": "real-analysis1-2--exercise-3"
        }
      ],
      "takeaways": [
        "连续要求极限等于函数值；$\\varepsilon$–$\\delta$ 定义与序列判别法互相等价，后者常用于证明不连续。",
        "闭区间上连续函数有界、取到最值、满足介值定理；紧致性（有界闭）是这些整体性质的关键。",
        "一致连续要求 $\\delta$ 不依赖于点；紧集上的连续函数一定一致连续（Heine–Cantor），反之不必。",
        "Lipschitz $\\Rightarrow$ 一致连续 $\\Rightarrow$ 逐点连续，两个箭头都不可逆；紧致性可以补上第二个箭头。",
        "开区间上一致连续等价于能连续延拓到两个端点；$1/x$ 在 $(0,1)$ 上不能延拓，故不一致连续。"
      ],
      "furtherReading": [
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "连续性与一致连续相关章节用大量例子解释紧致性的作用，适合与讲义同步阅读。"
        },
        {
          "title": "Principles of Mathematical Analysis",
          "author": "Walter Rudin",
          "note": "连续函数与紧集相关章节是标准的严格处理；可在读完本课后对照其对紧致性与一致连续的证明。"
        },
        {
          "title": "Analysis I",
          "author": "Terence Tao",
          "note": "对连续、一致连续与紧致性的讨论强调逻辑顺序，适合想仔细检查定义与量词的读者。"
        }
      ]
    },
    {
      "id": "real-analysis2-1",
      "courseId": "real-analysis-2",
      "order": 1,
      "title": "微分、中值定理与 Taylor 展开",
      "summary": "从导数的严格定义出发，证明 Fermat 引理、Rolle 定理、Lagrange 中值定理与 Cauchy 中值定理，建立带 Lagrange 余项的 Taylor 公式；并用它们证明不等式、估计误差、判断单调性，同时用反例辨明可导、连续与导数连续之间的区别。",
      "estimatedMinutes": 55,
      "objectives": [
        "用导数定义判断函数在一点的可导性，并说明可导与连续的关系。",
        "陈述并证明 Fermat 引理、Rolle 定理与 Lagrange 中值定理，理解各条件的必要性。",
        "用中值定理证明单调性、常数判定与常见不等式，并作误差估计。",
        "写出带 Lagrange 余项的 Taylor 公式，用它估计近似误差，并区分 Taylor 多项式与 Taylor 级数。"
      ],
      "content": "## 从平均变化率到导数\n\n在微积分入门课里，导数常被理解为“切线斜率”或“瞬时速度”。要把这些直觉变成可以证明的定理，需要抓住一个更精确的想法：**可导意味着函数在一点附近可以被一个线性函数很好地逼近。**\n\n设 $f$ 在点 $a$ 附近有定义。称 $f$ 在 $a$ 处可导，如果极限\n\n$$\nf'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}\n$$\n\n存在（这里 $h\\to0$ 意味着 $h\\ne0$ 且 $h$ 在 $f$ 的定义域内）。等价地，\n\n$$\nf(a+h)=f(a)+f'(a)h+o(h)\\qquad(h\\to0),\n$$\n\n其中 $o(h)$ 表示比 $h$ 高阶的无穷小。后一种写法揭示了导数的本质：$f$ 的增量中，线性部分 $f'(a)h$ 是主部，余项 $o(h)$ 在 $h$ 很小时可以忽略。线性代数和多元微积分中的“微分”“Jacobian 矩阵”都是这个思想的推广。\n\n本课从导数定义出发，证明分析学最重要的两个工具——中值定理与 Taylor 公式，并用它们处理不等式、单调性与近似误差。\n\n## 导数、连续性与求导法则\n\n**可导必连续。** 若 $f$ 在 $a$ 处可导，则当 $h\\to0$ 时\n\n$$\nf(a+h)-f(a)=\\frac{f(a+h)-f(a)}{h}\\cdot h\\to f'(a)\\cdot0=0,\n$$\n\n故 $f$ 在 $a$ 处连续。反过来不成立：$f(x)=|x|$ 在 $0$ 处连续，但 $h>0$ 时差商为 $1$，$h<0$ 时为 $-1$，左右极限不等，故不可导。更一般地，差商在 $a$ 处的左极限与右极限都存在且相等，是可导的充要条件（把 $h\\to0$ 拆成 $h\\to0^+$ 与 $h\\to0^-$）。\n\n求导法则可以用定义与极限的四则运算证明：\n\n- $(f\\pm g)'=f'\\pm g'$，$(cf)'=cf'$；\n- 乘积法则 $(fg)'=f'g+fg'$；\n- 商法则 $\\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2}$（$g\\ne0$）；\n- 链式法则 $(g\\circ f)'(a)=g'(f(a))f'(a)$（$f$ 在 $a$ 可导、$g$ 在 $f(a)$ 可导）。\n\n链式法则的证明要注意 $f(a+h)-f(a)$ 可能为零，不能直接写成“$g$ 的差商乘以 $f$ 的差商”。一个干净的处理是：由 $g$ 在 $f(a)$ 可导，存在函数 $\\eta$ 使 $g(k)=g(f(a))+g'(f(a))(k-f(a))+\\eta(k)(k-f(a))$，且 $k\\to f(a)$ 时 $\\eta(k)\\to0$；令 $k=f(a+h)$，除以 $h$ 并令 $h\\to0$，余项被 $|\\eta(f(a+h))|\\cdot\\left|\\frac{f(a+h)-f(a)}{h}\\right|\\to0$ 控制，即得结论。\n\n**例：** $f(x)=x^2\\sin\\frac1x$（$x\\ne0$），$f(0)=0$。它在 $0$ 处可导，因为\n\n$$\n\\frac{f(0+h)-f(0)}{h}=\\frac{h^2\\sin(1/h)}{h}=h\\sin\\frac1h\\to0,\n$$\n\n所以 $f'(0)=0$。对 $x\\ne0$，求导得 $f'(x)=2x\\sin\\frac1x-\\cos\\frac1x$。当 $x\\to0$ 时第一项趋于 $0$，第二项 $\\cos\\frac1x$ 振荡无极限，所以 $f'$ 在 $0$ 处不连续。这说明**可导函数的导函数不必连续**；数学分析中通常把导函数连续的 $C^1$ 函数与仅仅可导的函数区分开来。\n\n## 中值定理\n\n**Fermat 引理：** 若 $f$ 在 $c$ 的某个邻域内有定义且在该点可导，并在 $c$ 处取得局部极值，则 $f'(c)=0$。\n\n证明：不妨设 $c$ 是局部极大点（极小情形对 $-f$ 使用）。当 $h>0$ 充分小时 $f(c+h)\\le f(c)$，故差商 $\\frac{f(c+h)-f(c)}{h}\\le0$；令 $h\\to0^+$ 得 $f'(c)\\le0$。当 $h<0$ 且充分接近 $0$ 时同样有 $f(c+h)\\le f(c)$，但分母为负，差商 $\\ge0$；令 $h\\to0^-$ 得 $f'(c)\\ge0$。所以 $f'(c)=0$。\n\n注意：$f'(c)=0$ 并不保证 $c$ 是极值点。$f(x)=x^3$ 在 $0$ 处导数为 $0$，但 $f$ 在 $0$ 两侧都递增，$0$ 不是极值点。导数为零只是“一阶必要条件”。\n\n**Rolle 定理：** 设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $f(a)=f(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=0$。\n\n证明：若 $f$ 在 $[a,b]$ 上为常数，则任取 $c\\in(a,b)$ 有 $f'(c)=0$。否则由最值定理，$f$ 在 $[a,b]$ 上取到最大值 $M$ 与最小值 $m$，且 $M>m$。因为 $f(a)=f(b)$，最大值与最小值不可能都只在端点取到；至少有一个在内部点 $c$ 取到。由 Fermat 引理 $f'(c)=0$。\n\n**Lagrange 中值定理：** 设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，则存在 $c\\in(a,b)$ 使\n\n$$\nf'(c)=\\frac{f(b)-f(a)}{b-a}.\n$$\n\n证明：令\n\n$$\ng(x)=f(x)-\\left[f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)\\right].\n$$\n\n则 $g$ 连续、可导，且 $g(a)=g(b)=0$，由 Rolle 定理存在 $c\\in(a,b)$ 使 $g'(c)=0$，即 $f'(c)=\\frac{f(b)-f(a)}{b-a}$。\n\n几何上，中值定理说：闭区间上连续、内部可导的函数，总有一条切线平行于两端点的连线。它的重要性在于把“各点处的局部导数信息”与“区间上的整体变化”联系起来。条件中“闭区间连续、开区间可导”缺一不可：$f(x)=|x|$ 在 $[-1,1]$ 上不满足内部可导，$f(x)=1/x$ 在 $[-1,1]$ 上不满足连续性。\n\n**Cauchy 中值定理：** 设 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $g'(x)\\ne0$ 对 $x\\in(a,b)$ 成立，则存在 $c\\in(a,b)$ 使\n\n$$\n\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}.\n$$\n\n证明与 Lagrange 中值定理类似：对\n\n$$\nh(x)=\\bigl(f(b)-f(a)\\bigr)\\bigl(g(x)-g(a)\\bigr)-\\bigl(g(b)-g(a)\\bigr)\\bigl(f(x)-f(a)\\bigr)\n$$\n\n用 Rolle 定理。由 $g'\\ne0$ 及中值定理，$g(b)-g(a)\\ne0$，所以分母合法。Cauchy 中值定理是 Taylor 公式与 L'Hôpital 法则的基础。\n\n由中值定理立刻得到：\n\n- 若 $f'=0$ 在区间 $I$ 上恒成立，则 $f$ 在 $I$ 上为常数。证明：任取 $x<y$，$f(y)-f(x)=f'(\\xi)(y-x)=0$。这里“$I$ 是区间”不能省：在 $(0,1)\\cup(2,3)$ 上导数恒为零的函数可以在两块上取不同常数值。\n- 若 $f'>0$，则 $f$ 严格递增；若 $f'\\ge0$，则 $f$ 单调不减。反过来，严格递增的函数导数可以处处非负，也可能在某些点为零。\n- 若 $f'\\ge0$ 且在 $I$ 的任意非退化子区间上不恒为零，则 $f$ 严格递增。$f(x)=x^3$ 是 $f'\\ge0$ 但不恒正而仍严格递增的例子。反过来，在 $f'\\ge0$ 的前提下，若 $f$ 严格递增，则 $f'$ 不可能在某个非退化子区间上恒为零（否则 $f$ 在该子区间上为常数，与严格递增矛盾）；所以该条件也是必要的。\n- 导数具有介值性（Darboux 定理）：若 $f$ 在区间上可导，且 $f'(a)<\\lambda<f'(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=\\lambda$。证明见练习 3。这说明导函数虽然未必连续，却不能有“跳跃型”间断。\n\n## Taylor 公式：用多项式逼近函数\n\n**Taylor 多项式。** 设 $f$ 在 $a$ 处 $n$ 阶可导，定义\n\n$$\nP_n(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k.\n$$\n\n它满足 $P_n^{(k)}(a)=f^{(k)}(a)$（$0\\le k\\le n$），是“在 $a$ 处与 $f$ 有相同直到 $n$ 阶导数”的次数不超过 $n$ 的多项式。误差 $R_n(x)=f(x)-P_n(x)$ 有多种形式。\n\n**Taylor 定理（Lagrange 余项）：** 设 $f$ 在包含 $a$ 与 $x$ 的某个开区间上 $n+1$ 阶可导。则存在介于 $a$ 与 $x$ 之间的 $\\xi$，使\n\n$$\nf(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}.\n$$\n\n**证明。** 固定 $x\\ne a$。在 $a$ 与 $x$ 之间的闭区间上定义\n\n$$\nF(t)=f(x)-\\sum_{k=0}^n\\frac{f^{(k)}(t)}{k!}(x-t)^k,\\qquad G(t)=(x-t)^{n+1}.\n$$\n\n$F,G$ 在闭区间上连续、在开区间内可导，且 $F(x)=G(x)=0$，\n\n$$\nF'(t)=-\\frac{f^{(n+1)}(t)}{n!}(x-t)^n,\\qquad G'(t)=-(n+1)(x-t)^n.\n$$\n\n对 $F,G$ 用 Cauchy 中值定理（注意 $G(a)=(x-a)^{n+1}\\ne0$）：存在介于 $a$ 与 $x$ 之间的 $\\xi$ 使\n\n$$\n\\frac{F(a)}{G(a)}=\\frac{F'(\\xi)}{G'(\\xi)}=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}.\n$$\n\n而 $F(a)=f(x)-P_n(x)=R_n(x)$，$G(a)=(x-a)^{n+1}$，移项即得结论。$x=a$ 时等式两边都等于 $f(a)$，结论平凡。\n\n**Peano 余项** 则是另一种形式：若 $f$ 在 $a$ 处 $n$ 阶可导，则\n\n$$\nf(x)=P_n(x)+o\\bigl((x-a)^n\\bigr)\\qquad(x\\to a).\n$$\n\n它只要求 $n$ 阶可导，但误差估计是局部的、定性的；Lagrange 余项给出了精确的误差表达式，但要求 $n+1$ 阶可导。实际估计时常常两者配合：先写 Lagrange 余项，再用导数在区间上的界控制 $\\xi$。\n\n需要强调两个区别。第一，Taylor 多项式是有限和，Taylor 级数是有限和取极限；即使 $f$ 无穷次可导，Taylor 级数也未必收敛到 $f$（例如 $f(x)=e^{-1/x^2}$（$x\\ne0$）、$f(0)=0$ 在 $0$ 处各阶导数全为零，Taylor 级数恒为 $0$，但 $f\\not\\equiv0$）。第二，余项中的 $\\xi$ 依赖于 $x$，不能把它当常数或固定下来。\n\n## 例题\n\n### 例 1：用中值定理证明对数不等式\n\n证明：对任意 $x>0$，\n\n$$\n\\frac{x}{1+x}<\\ln(1+x)<x.\n$$\n\n**解。** 令 $f(t)=\\ln(1+t)$，$t\\ge0$。$f$ 在 $[0,x]$ 上连续、在 $(0,x)$ 内可导，$f'(t)=\\frac1{1+t}$。由中值定理，存在 $\\xi\\in(0,x)$ 使\n\n$$\n\\ln(1+x)-f(0)=f'(\\xi)(x-0)=\\frac{x}{1+\\xi}.\n$$\n\n因为 $0<\\xi<x$，有 $1<1+\\xi<1+x$，取倒数得\n\n$$\n\\frac1{1+x}<\\frac1{1+\\xi}<1.\n$$\n\n两边同乘正数 $x$，即得 $\\frac{x}{1+x}<\\ln(1+x)<x$。两边都是严格不等式，因为 $\\xi$ 严格位于 $0$ 与 $x$ 之间。\n\n**为什么这样想：** 直接比较 $\\ln(1+x)$ 与 $x$ 不容易；中值定理把 $\\ln(1+x)$ 表示成 $x$ 乘以一个“中间点处的导数”。而 $f'(t)=\\frac1{1+t}$ 在 $[0,x]$ 上单调递减，于是最小值与最大值恰好给出下界与上界。这种“把函数值化为导数乘以区间长度”的手法是中值定理最典型的应用。\n\n### 例 2：用 Lagrange 余项估计 $e^{0.1}$\n\n用二阶 Taylor 多项式估计 $e^{0.1}$，并给出误差界。\n\n**解。** 取 $f(x)=e^x$，$a=0$，$n=2$。则 $f^{(k)}(0)=1$，$P_2(x)=1+x+\\frac{x^2}{2}$。由 Taylor 公式，存在 $\\xi\\in(0,0.1)$ 使\n\n$$\ne^{0.1}=P_2(0.1)+\\frac{e^\\xi}{3!}(0.1)^3=1.105+\\frac{e^\\xi}{6000}.\n$$\n\n因为 $0<\\xi<0.1$，$1<e^\\xi<e^{0.1}<e<3$，所以\n\n$$\n0<R_2(0.1)<\\frac{3}{6000}=0.0005.\n$$\n\n于是\n\n$$\n1.105<e^{0.1}<1.1055.\n$$\n\n更精细地，$e^{0.1}\\approx1.1051709$，与上述估计相符。\n\n**说明：** 余项中的 $\\xi$ 不必求出，只需用它在区间上的范围来控制 $e^\\xi$。若用 $n=3$ 或 $n=4$，误差界会进一步缩小，但要注意此时同样需要先验证 $e^x$ 的各阶导数存在且有界。\n\n### 例 3：可导但导函数不连续\n\n设 $f(0)=0$，$f(x)=x^2\\sin\\frac1x$（$x\\ne0$）。证明 $f$ 处处可导，但 $f'$ 在 $0$ 处不连续。\n\n**解。** 在 $0$ 处，\n\n$$\nf'(0)=\\lim_{h\\to0}\\frac{h^2\\sin(1/h)-0}{h}=\\lim_{h\\to0}h\\sin\\frac1h=0,\n$$\n\n因为 $0\\le|h\\sin(1/h)|\\le|h|\\to0$。在 $x\\ne0$ 处，由乘积法则与链式法则，\n\n$$\nf'(x)=2x\\sin\\frac1x+x^2\\left(\\cos\\frac1x\\right)\\left(-\\frac1{x^2}\\right)=2x\\sin\\frac1x-\\cos\\frac1x.\n$$\n\n当 $x\\to0$ 时，$2x\\sin\\frac1x\\to0$，但 $\\cos\\frac1x$ 在 $-1$ 与 $1$ 之间振荡，极限不存在。因此 $f'$ 在 $0$ 处不连续。\n\n**对比：** $f$ 在 $0$ 处可导、$f'(0)=0$，但它不是 $C^1$ 函数；这说明“可导”与“连续可导”是两个不同的条件。另一方面，由 Darboux 定理，$f'$ 仍具有介值性，它在 $0$ 附近取遍 $(-1,1)$ 中的值——连续性失败的方式不是跳跃，而是振荡。\n\n## 常见误区\n\n- **把可导与连续混为一谈。** 可导必连续；连续不一定可导（$|x|$）。在闭区间端点处可导性还要单独理解单侧导数。\n- **忘记中值定理的条件。** Lagrange 中值定理要求 $[a,b]$ 上连续、$(a,b)$ 内可导；$|x|$、$1/x$ 说明两个条件都不能少。Rolle 定理还要求 $f(a)=f(b)$。\n- **把 $f'(c)=0$ 当作极值点。** $x^3$ 在 $0$ 处是反例；反过来，极值点也可能出现在不可导点，例如 $|x|$ 在 $0$ 处。\n- **把 $f'\\ge0$ 直接说成严格递增。** 由 $f'\\ge0$ 只能得到单调不减；严格递增需要 $f'$ 在任意子区间上不恒为零（或直接使用定义判断）。$f(x)=x^3$ 说明 $f'$ 可以在孤立点为零而仍严格递增。\n- **在非区间上使用“$f'=0$ 则常数”。** 在 $(0,1)\\cup(2,3)$ 上导数为零的函数可以在两个区间上取不同常数值；结论依赖定义域的连通性。\n- **把 Taylor 多项式当 Taylor 级数。** 有限和总有定义；级数是否收敛到 $f$ 需要另外判断。$C^\\infty$ 也不保证 Taylor 级数等于函数本身。\n- **把余项中的 $\\xi$ 当成常数。** $\\xi$ 随 $x$ 变化，估计时应写清它的取值范围。\n- **求 $f'(0)$ 时忘记使用 $f(0)$ 的值。** 在分段函数中，差商必须用 $f(0)$；直接把 $x\\ne0$ 时求出的导函数在 $0$ 处取极限是错误做法。\n\n## 从导数到微分方程\n\n中值定理把“导数”与“整体变化”连接起来，由此得到：导数控制函数的增减与形状，导数为零则函数局部为常数。把这一思想推广到“已知变化率求函数”，就是常微分方程；推广到多元函数，则是梯度、方向导数与隐函数定理。在数学分析 II 的下一课，我们会把类似的思想用在积分上：从导数的性质推出积分的性质，并严格处理 Riemann 积分与函数列极限。\n\n自检时请尝试回答：为什么 Rolle 定理要求 $f(a)=f(b)$？$f'(c)=0$ 为什么不能推出极值？Taylor 公式的 Lagrange 余项证明用了哪两个中值定理？如果这些论证都能独立写出，你已经掌握了本课的主干。",
      "checks": [
        {
          "type": "single",
          "question": "设 $f(0)=0$，$f(x)=x^2\\sin\\frac1x$（$x\\ne0$）。关于 $f$ 在 $0$ 处，判断正确的是：",
          "options": [
            "$f$ 在 $0$ 处不连续，因而不可导",
            "$f$ 在 $0$ 处可导，且 $f'(0)=0$",
            "$f$ 在 $0$ 处可导，且 $f'(0)=1$",
            "$f$ 在 $0$ 处可导，且 $f'$ 在 $0$ 处连续"
          ],
          "answer": 1,
          "explanation": "由定义，$f'(0)=\\lim_{h\\to0}\\frac{h^2\\sin(1/h)-0}{h}=\\lim_{h\\to0}h\\sin\\frac1h=0$。对 $x\\ne0$，$f'(x)=2x\\sin\\frac1x-\\cos\\frac1x$；当 $x\\to0$ 时 $\\cos\\frac1x$ 没有极限，所以 $f'$ 在 $0$ 处不连续，D 错。$f$ 可导从而连续，A 错。",
          "id": "real-analysis2-1--check-1"
        },
        {
          "type": "multiple",
          "question": "设 $f$ 在区间 $I$ 上定义。下列哪些命题正确？",
          "options": [
            "若 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导且 $f(a)=f(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=0$",
            "若 $f'=0$ 在区间 $I$ 上恒成立，则 $f$ 在 $I$ 上为常数",
            "若 $f'(c)=0$，则 $f$ 在 $c$ 处取得局部极值",
            "若 $f'\\ge0$ 在区间 $I$ 上恒成立，则 $f$ 在 $I$ 上单调不减"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "A 是 Rolle 定理。B 对：任取 $x<y$，由中值定理 $f(y)-f(x)=f'(\\xi)(y-x)=0$，这里用到 $I$ 是区间。C 错：$f(x)=x^3$ 在 $0$ 处 $f'(0)=0$，但 $0$ 两侧函数都递增，不是极值点。D 对：任取 $x<y$，$f(y)-f(x)=f'(\\xi)(y-x)\\ge0$。",
          "id": "real-analysis2-1--check-2"
        },
        {
          "type": "input",
          "question": "用二阶 Taylor 多项式 $P_2(x)=1+x+\\frac{x^2}{2}$ 估计 $e^{0.1}$，则 $P_2(0.1)=$____。",
          "accepted": [
            "1.105",
            "1.1050"
          ],
          "placeholder": "输入一个小数",
          "explanation": "$P_2(0.1)=1+0.1+\\frac{0.01}{2}=1.105$。由 Lagrange 余项，$e^{0.1}=1.105+\\frac{e^\\xi}{3!}(0.1)^3$，其中 $0<\\xi<0.1$；因为 $e^\\xi<3$，余项小于 $\\frac{3\\cdot0.001}{6}=0.0005$，故 $1.105<e^{0.1}<1.1055$。",
          "id": "real-analysis2-1--check-3"
        },
        {
          "type": "single",
          "question": "设 $f$ 在区间 $I$ 上可导且 $f'\\ge0$。下列哪一项是 $f$ 在 $I$ 上严格递增的充要条件？",
          "options": [
            "$f'$ 在 $I$ 上恒正",
            "$f'$ 在 $I$ 的任意非退化子区间上不恒为零",
            "$I$ 是有界区间",
            "$f'$ 在 $I$ 上连续"
          ],
          "answer": 1,
          "explanation": "若 $f'$ 在任意非退化子区间上不恒为零：对 $x<y$，$f(y)-f(x)=f'(\\xi)(y-x)\\ge0$；若等号成立，则 $f$ 在 $[x,y]$ 上单调不减且两端相等，故在 $[x,y]$ 上为常数，从而 $f'=0$ 于 $(x,y)$，与条件矛盾。因此 $f$ 严格递增。反过来，若 $f$ 严格递增且 $f'\\ge0$，则 $f'$ 不可能在某个非退化子区间上恒为零——否则 $f$ 在该子区间上为常数，与严格递增矛盾。所以 B 是严格递增的充要条件。A 是充分条件但不是必要的：$f(x)=x^3$ 在 $\\mathbb R$ 上严格递增，$f'(0)=0$，$f'$ 不恒正。C、D 与严格递增没有直接关系。",
          "id": "real-analysis2-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用中值定理证明：对任意实数 $x$，都有 $e^x\\ge1+x$，且等号仅当 $x=0$ 时成立。",
          "hint": "对 $f(t)=e^t$ 在 $0$ 与 $x$ 之间用中值定理，分 $x>0$、$x<0$、$x=0$ 三种情况；注意 $e^\\xi$ 与 $1$ 的大小关系。",
          "solution": "令 $f(t)=e^t$。$x=0$ 时 $e^0=1=1+0$，等号成立。\n\n若 $x>0$，在 $[0,x]$ 上用中值定理：存在 $\\xi\\in(0,x)$ 使\n$$e^x-e^0=e^\\xi(x-0)=xe^\\xi.$$\n因为 $\\xi>0$，$e^\\xi>1$，所以 $e^x-1>x$，即 $e^x>1+x$。\n\n若 $x<0$，在 $[x,0]$ 上用中值定理：存在 $\\xi\\in(x,0)$ 使\n$$e^0-e^x=e^\\xi(0-x)=-xe^\\xi.$$\n因为 $\\xi<0$，$0<e^\\xi<1$，又 $-x>0$，所以 $-xe^\\xi<-x$，即 $1-e^x<-x$，整理得 $e^x>1+x$。\n\n综上，对一切实数 $x$ 有 $e^x\\ge1+x$，且等号仅在 $x=0$ 处成立。",
          "id": "real-analysis2-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明：对任意实数 $x$，\n$$\\left|\\sin x-\\left(x-\\frac{x^3}{6}\\right)\\right|\\le\\frac{|x|^5}{120}.$$\n并估计用 $x-\\frac{x^3}{6}$ 近似 $\\sin(0.1)$ 的误差上界。",
          "hint": "对 $\\sin x$ 在 $a=0$ 处写四阶 Taylor 公式；$\\sin$ 的四阶导数是 $\\sin x$，在 $0$ 处为 $0$，所以四阶 Taylor 多项式就是 $x-\\frac{x^3}{6}$；五阶导数为 $\\cos x$，用 $|\\cos\\xi|\\le1$。",
          "solution": "令 $f(x)=\\sin x$，$a=0$，$n=4$。$f$ 各阶导数存在且连续，\n$$f(0)=0,\\quad f'(0)=1,\\quad f''(0)=0,\\quad f'''(0)=-1,\\quad f^{(4)}(0)=0,$$\n所以四阶 Taylor 多项式为\n$$P_4(x)=x-\\frac{x^3}{6}.$$\n由 Lagrange 余项，存在介于 $0$ 与 $x$ 之间的 $\\xi$ 使\n$$\\sin x-\\left(x-\\frac{x^3}{6}\\right)=R_4(x)=\\frac{f^{(5)}(\\xi)}{5!}x^5=\\frac{\\cos\\xi}{120}x^5.$$\n因为 $|\\cos\\xi|\\le1$，所以\n$$\\left|\\sin x-\\left(x-\\frac{x^3}{6}\\right)\\right|\\le\\frac{|x|^5}{120}.$$\n当 $x=0.1$ 时，误差不超过\n$$\\frac{0.1^5}{120}=\\frac{10^{-5}}{120}\\approx8.33\\times10^{-8}.$$\n因此 $\\sin(0.1)\\approx0.1-\\frac{0.001}{6}\\approx0.0998333$，误差小于 $10^{-7}$。",
          "id": "real-analysis2-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明 Darboux 定理：设 $f$ 在包含 $[a,b]$ 的某个开区间上可导，且 $f'(a)<\\lambda<f'(b)$，则存在 $c\\in(a,b)$ 使 $f'(c)=\\lambda$。",
          "hint": "令 $g(x)=f(x)-\\lambda x$，则 $g'(a)<0<g'(b)$。$g$ 在 $[a,b]$ 上连续，由最值定理取到最小值；用 $g'(a)<0$ 与 $g'(b)>0$ 说明最小值点不在端点。",
          "solution": "令 $g(x)=f(x)-\\lambda x$，则 $g$ 在 $[a,b]$ 上可导，从而连续，且\n$$g'(a)=f'(a)-\\lambda<0,\\qquad g'(b)=f'(b)-\\lambda>0.$$\n由最值定理，$g$ 在 $[a,b]$ 上取到最小值，设最小值点为 $c\\in[a,b]$。\n\n因为 $g'(a)<0$，存在 $\\delta_1>0$ 使 $0<h<\\delta_1$ 时\n$$\\frac{g(a+h)-g(a)}{h}<0,$$\n即 $g(a+h)<g(a)$，所以 $c\\ne a$。因为 $g'(b)>0$，存在 $\\delta_2>0$ 使 $0<h<\\delta_2$ 时\n$$\\frac{g(b-h)-g(b)}{-h}>0,$$\n即 $g(b-h)<g(b)$，所以 $c\\ne b$。因此 $c\\in(a,b)$。\n\n$c$ 是 $g$ 的内点极小值点，且 $g$ 在 $c$ 处可导，由 Fermat 引理 $g'(c)=0$，即 $f'(c)=\\lambda$。\n\n注：导数不必连续，但仍具有介值性；若 $f'(a)>\\lambda>f'(b)$，对 $-f$ 或反过来讨论即可。",
          "id": "real-analysis2-1--exercise-3"
        }
      ],
      "takeaways": [
        "导数是差商的极限，等价于 $f(a+h)=f(a)+f'(a)h+o(h)$；可导必有连续，反之不然。",
        "Fermat 引理、Rolle 定理与 Lagrange 中值定理层层相扣；中值定理把局部导数与整体变化连接起来。",
        "$f'>0$ 推出严格递增，$f'\\ge0$ 只推出单调不减；$f'=0$ 在区间上恒成立才保证常数。",
        "带 Lagrange 余项的 Taylor 公式给出精确误差表达式，但使用前要检查 $n+1$ 阶可导性并控制 $\\xi$ 的范围。",
        "可导函数的导函数未必连续；$x^2\\sin\\frac1x$ 是标准反例，而导函数仍具有 Darboux 介值性。"
      ],
      "furtherReading": [
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "微分与中值定理相关章节对定理条件与反例讨论得很充分，适合作为本课主读。"
        },
        {
          "title": "Principles of Mathematical Analysis",
          "author": "Walter Rudin",
          "note": "微分相关章节给出中值定理、Taylor 公式与导函数性质的严格处理，可用于进阶查阅。"
        },
        {
          "title": "Calculus",
          "author": "Michael Spivak",
          "note": "以严格证明方式写成的微积分教材，中值定理与 Taylor 公式部分有大量精细习题，适合训练证明书写。"
        }
      ]
    },
    {
      "id": "real-analysis2-2",
      "courseId": "real-analysis-2",
      "order": 2,
      "title": "Riemann 积分、函数列与一致收敛",
      "summary": "建立 Riemann 积分的严格定义与可积性判别，证明连续与单调函数可积、微积分基本定理的基本形式；再研究函数列与函数项级数，区分逐点收敛与一致收敛，说明一致收敛能保住连续性、积分与逐项求导所需的条件。",
      "estimatedMinutes": 60,
      "objectives": [
        "用上、下和与可积准则判断有界函数的 Riemann 可积性，并解释连续、单调与 Dirichlet 函数的情形。",
        "陈述并证明微积分基本定理的两个基本形式，说明 $F'$ 可积等条件的作用。",
        "区分逐点收敛与一致收敛，证明一致收敛保持连续性与积分，并判断一致收敛性。",
        "陈述逐项求导定理与 Weierstrass 判别法，并用 $x^n$、$nx^n$ 等反例说明条件不可省略。"
      ],
      "content": "## 从面积到可积性\n\n微积分入门课把定积分定义为“分割、求和、取极限”。在严格分析中，这个“极限”必须说清楚：对哪些函数存在？分割要多细？极限是对所有分割还是某种特殊分割？\n\n最直接的反例是 Dirichlet 函数：$D(x)=1$（$x$ 为有理数），$D(x)=0$（$x$ 为无理数）。在 $[0,1]$ 的任意子区间里，既有有理数也有无理数；无论分割多细，用每个子区间右端点或左端点作和，都会因为点的选取不同而得到接近 $1$ 或接近 $0$ 的结果。它应当被排除在“可积函数”之外。另一方面，函数越不连续，积分理论越需要小心；这正是后来 Lebesgue 积分要解决的问题。\n\n本课建立 Riemann 积分的严格定义与可积性判别，证明微积分基本定理的基本形式，然后研究函数列与函数项级数：逐点收敛为什么不够，一致收敛能保住哪些性质，以及“逐项求导”需要什么条件。\n\n## Riemann 积分的定义与可积性\n\n设 $f$ 在 $[a,b]$ 上有界。$[a,b]$ 的一个分割是\n\n$$\nP:a=x_0<x_1<\\cdots<x_n=b,\\qquad \\Delta x_i=x_i-x_{i-1}.\n$$\n\n记 $M_i=\\sup_{x\\in[x_{i-1},x_i]}f(x)$，$m_i=\\inf_{x\\in[x_{i-1},x_i]}f(x)$，定义上、下和\n\n$$\nU(f,P)=\\sum_{i=1}^n M_i\\Delta x_i,\\qquad L(f,P)=\\sum_{i=1}^n m_i\\Delta x_i.\n$$\n\n对每个子区间取 $t_i\\in[x_{i-1},x_i]$ 得 Riemann 和 $S(f,P)=\\sum f(t_i)\\Delta x_i$，它总满足 $L(f,P)\\le S(f,P)\\le U(f,P)$。称 $f$ 在 $[a,b]$ 上 Riemann 可积，如果存在数 $I$，使得对任意 $\\varepsilon>0$，存在 $\\delta>0$，当分割的细度 $\\|P\\|=\\max_i\\Delta x_i<\\delta$ 时，对任意 $t_i$ 都有 $|S(f,P)-I|<\\varepsilon$；此时记 $I=\\int_a^b f(x)\\,dx$。用上、下和的说法，等价条件是\n\n$$\n\\inf_P U(f,P)=\\sup_P L(f,P).\n$$\n\n之所以等价，是因为对给定分割，$S(f,P)$ 随 $t_i$ 的选取介于 $L$ 与 $U$ 之间，而 $U-L$ 可以随分割变细而变小；反过来，$U$ 与 $L$ 分别由一组 $t_i$ 逼近。由此得到最常用的判别准则：\n\n> **可积准则** 有界函数 $f$ 在 $[a,b]$ 上 Riemann 可积，当且仅当对任意 $\\varepsilon>0$，存在分割 $P$ 使\n> $$U(f,P)-L(f,P)<\\varepsilon.$$\n\n必要性：若 $f$ 可积，取 $P$ 足够细，$U$ 与 $L$ 都接近 $I$ 的两侧，差小于 $\\varepsilon$。充分性：若对每个 $\\varepsilon$ 都有这样的 $P$，则 $\\inf U\\le U(f,P)<L(f,P)+\\varepsilon\\le\\sup L+\\varepsilon$，令 $\\varepsilon\\to0$ 得 $\\inf U\\le\\sup L$；反向不等式总成立，故两者相等。\n\n**连续函数可积。** 若 $f$ 在 $[a,b]$ 上连续，则它一致连续（Heine–Cantor 定理）。任给 $\\varepsilon>0$，取 $\\delta>0$ 使 $|x-y|<\\delta$ 时 $|f(x)-f(y)|<\\frac{\\varepsilon}{b-a}$。取分割细度小于 $\\delta$，则每个子区间上的振幅 $M_i-m_i<\\frac{\\varepsilon}{b-a}$，于是\n\n$$\nU(f,P)-L(f,P)=\\sum_{i=1}^n(M_i-m_i)\\Delta x_i<\\frac{\\varepsilon}{b-a}\\sum_{i=1}^n\\Delta x_i=\\varepsilon.\n$$\n\n故 $f$ 可积。\n\n**单调函数可积。** 设 $f$ 递增。取等距分割 $x_i=a+\\frac{i(b-a)}n$，则\n\n$$\nU(f,P)-L(f,P)=\\frac{b-a}{n}\\sum_{i=1}^n\\bigl(f(x_i)-f(x_{i-1})\\bigr)=\\frac{(b-a)(f(b)-f(a))}{n}\\to0.\n$$\n\n故单调函数可积。注意这个证明中的求和恰好“望远镜消去”，这是单调性带来的特殊便利。\n\n**Dirichlet 函数不可积。** 对任意分割，每个子区间内既有有理数又有无理数，所以 $M_i=1$、$m_i=0$，$U(f,P)=b-a$、$L(f,P)=0$，差恒为 $b-a$，不满足可积准则。\n\n**Thomae 函数可积。** 定义 $f(p/q)=1/q$（$p/q$ 为既约分数），$f(x)=0$（$x$ 为无理数）。给定 $\\varepsilon>0$，满足 $f(x)\\ge\\varepsilon$ 的点只有有限多个（因为 $1/q\\ge\\varepsilon$ 限制 $q\\le1/\\varepsilon$，而在 $[0,1]$ 中分母不超过 $1/\\varepsilon$ 的既约分数只有有限多个）。用总长度很小的若干小区间把它们盖住，其余子区间上 $f<\\varepsilon$；于是可取分割使 $U(f,P)<2\\varepsilon$，而 $L(f,P)=0$（无理数稠密），故 $f$ 可积且 $\\int_0^1f=0$。这个例子说明：不连续点可以很多（Thomae 函数在所有有理点不连续，而有理数是可数的、在 $[0,1]$ 中稠密），仍然可以 Riemann 可积。\n\n更深入地，Lebesgue 给出了完整刻画：**有界函数在 $[a,b]$ 上 Riemann 可积，当且仅当其不连续点集是 Lebesgue 零测集。** Dirichlet 函数处处不连续，不满足条件；Thomae 函数只在可数的有理点不连续，满足条件。这个定理将在测度论课程中证明，这里先把它作为“为什么需要测度”的伏笔。\n\n可积函数的基本性质：线性性、区间可加性、单调性（$f\\le g$ 则 $\\int f\\le\\int g$）、$|f|$ 可积且 $\\left|\\int_a^b f\\right|\\le\\int_a^b|f|$；两个可积函数的乘积也可积。**积分中值定理：** 若 $f$ 在 $[a,b]$ 上连续，则存在 $c\\in[a,b]$ 使 $\\int_a^b f=f(c)(b-a)$。证明：设 $m,M$ 为 $f$ 的最小值、最大值（最值定理），则 $m(b-a)\\le\\int f\\le M(b-a)$，所以 $\\frac1{b-a}\\int_a^b f\\in[m,M]$；由介值定理存在 $c$ 使 $f(c)=\\frac1{b-a}\\int_a^b f$。\n\n**微积分基本定理（FTC）。** 分两部分。\n\n*第一部分：* 设 $f$ 在 $[a,b]$ 上 Riemann 可积，令 $F(x)=\\int_a^x f$。则 $F$ 在 $[a,b]$ 上连续；若 $f$ 在 $c\\in(a,b)$ 处连续，则 $F'(c)=f(c)$。\n\n证明：$f$ 可积必有界，设 $|f|\\le M$。对 $x,y\\in[a,b]$，\n\n$$\n|F(y)-F(x)|=\\left|\\int_x^y f\\right|\\le M|y-x|,\n$$\n\n故 $F$ 连续。若 $f$ 在 $c$ 连续，则对充分小的 $h\\ne0$，\n\n$$\n\\left|\\frac{F(c+h)-F(c)}h-f(c)\\right|\n=\\left|\\frac1h\\int_c^{c+h}\\bigl(f(t)-f(c)\\bigr)\\,dt\\right|\n\\le\\sup_{t\\text{ 介于 }c,c+h}|f(t)-f(c)|\\to0\n$$\n\n（$h\\to0$）。所以 $F'(c)=f(c)$。证明中“$c$ 在内部”保证 $c+h$ 仍在 $[a,b]$ 内。\n\n*第二部分：* 设 $F$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $F'$ 在 $[a,b]$ 上 Riemann 可积，则\n\n$$\n\\int_a^b F'(x)\\,dx=F(b)-F(a).\n$$\n\n证明：对任意分割 $P$，在 $[x_{i-1},x_i]$ 上用中值定理，存在 $\\xi_i$ 使 $F(x_i)-F(x_{i-1})=F'(\\xi_i)\\Delta x_i$。求和得\n\n$$\nF(b)-F(a)=\\sum_{i=1}^n F'(\\xi_i)\\Delta x_i,\n$$\n\n这是 $F'$ 的一个 Riemann 和。由于 $F'$ 可积，当分割细度趋于 $0$ 时 Riemann 和趋于 $\\int_a^bF'$，故结论成立。注意 $F'$ 的可积性不能省略；例如 $F(x)=x^2\\sin(1/x^2)$（补充 $F(0)=0$）在 $[0,1]$ 上可导，但 $F'$ 无界，不是 Riemann 可积的。\n\n## 函数列与一致收敛\n\n设 $f_n,f$ 定义在 $D$ 上。称 $f_n$ 在 $D$ 上逐点收敛于 $f$，如果对每个 $x\\in D$，$f_n(x)\\to f(x)$；称 $f_n$ 在 $D$ 上一致收敛于 $f$，如果\n\n$$\n\\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall n\\ge N\\ \\forall x\\in D:\\ |f_n(x)-f(x)|<\\varepsilon.\n$$\n\n一致收敛等价于 $\\sup_{x\\in D}|f_n(x)-f(x)|\\to0$。与逐点收敛的区别仍是量词顺序：逐点收敛中 $N$ 可以依赖于 $x$，一致收敛中 $N$ 只依赖于 $\\varepsilon$。\n\n**例：$f_n(x)=x^n$ 在 $[0,1]$ 上。** 逐点极限为 $f(x)=0$（$0\\le x<1$）、$f(1)=1$。它不一致收敛：若一致收敛，极限函数应连续（见下），但 $f$ 在 $1$ 处不连续。直接看，$\\sup_{[0,1]}|f_n-f|=1\\not\\to0$。在 $[0,r]$（$r<1$）上则一致收敛，因为 $|x^n|\\le r^n\\to0$。这个例子还说明：把定义域缩小到不包含 $1$ 的紧子区间 $[0,r]$（$r<1$）时，一致收敛性可以恢复；可见一致收敛性依赖定义域，而不只依赖函数的表达式。\n\n**一致收敛保连续。** 若每个 $f_n$ 在 $D$ 上连续，且 $f_n$ 在 $D$ 上一致收敛于 $f$，则 $f$ 在 $D$ 上连续。证明：任给 $x_0\\in D$ 与 $\\varepsilon>0$，取 $n$ 使 $\\sup_D|f_n-f|<\\varepsilon/3$；由 $f_n$ 在 $x_0$ 连续，取 $\\delta>0$ 使 $|x-x_0|<\\delta$ 时 $|f_n(x)-f_n(x_0)|<\\varepsilon/3$。于是\n\n$$\n|f(x)-f(x_0)|\\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|<\\varepsilon.\n$$\n\n同样的“$\\varepsilon/3$ 论证”是分析学的基本功。\n\n**一致收敛保积分。** 若每个 $f_n$ 在 $[a,b]$ 上 Riemann 可积，且 $f_n$ 在 $[a,b]$ 上一致收敛于 $f$，则 $f$ 可积且\n\n$$\n\\lim_{n\\to\\infty}\\int_a^b f_n(x)\\,dx=\\int_a^b f(x)\\,dx.\n$$\n\n证明：由 $\\bigl|\\int f_n-\\int f\\bigr|\\le\\int|f_n-f|\\le(b-a)\\sup|f_n-f|\\to0$ 得第二个结论；$f$ 的可积性可由可积准则与一致收敛估计得到（见练习 3）。这里没有要求 $f_n$ 连续，只要求它们可积。\n\n**一致收敛一般不能保证逐项求导。** 例如 $f_n(x)=\\frac{\\sin(nx)}n$ 在 $\\mathbb R$ 上一致收敛于 $0$（因为 $\\sup|f_n|\\le1/n\\to0$），但 $f_n'(x)=\\cos(nx)$ 不收敛于 $0$（例如 $x=0$ 时恒为 $1$）。不过，如果导数也一致收敛，就可以逐项求导：\n\n> **求导定理** 设 $f_n$ 在 $[a,b]$ 上可导，$f_n'$ 连续，$f_n'$ 在 $[a,b]$ 上一致收敛于 $g$，且存在 $x_0\\in[a,b]$ 使 $f_n(x_0)$ 收敛。则 $f_n$ 在 $[a,b]$ 上一致收敛于某个可导函数 $f$，且 $f'=g$。\n\n证明思路：令 $h_{m,n}=f_m-f_n$。由中值定理，$|h_{m,n}(x)-h_{m,n}(x_0)|\\le\\sup|f_m'-f_n'|\\cdot|x-x_0|$，故 $\\sup|h_{m,n}|\\le|h_{m,n}(x_0)|+(b-a)\\sup|f_m'-f_n'|\\to0$，于是 $(f_n)$ 一致收敛于 $f$。令 $F(x)=f(x_0)+\\int_{x_0}^x g(t)\\,dt$；由 $f_n(x)=f_n(x_0)+\\int_{x_0}^x f_n'$ 及一致收敛与积分交换，得 $f=F$；由 FTC 第一部分（$g$ 连续）得 $F'=g$。所以 $f'=g$。\n\n**函数项级数。** 称 $\\sum_{n=1}^\\infty u_n(x)$ 在 $D$ 上一致收敛，如果部分和 $S_N=\\sum_{n=1}^N u_n$ 一致收敛。**Weierstrass 判别法（M 判别法）：** 若 $|u_n(x)|\\le M_n$ 对一切 $x\\in D$ 成立，且 $\\sum M_n<\\infty$，则 $\\sum u_n$ 在 $D$ 上一致收敛。证明：由比较判别法，对任意 $N<M$，$\\sup_x|\\sum_{n=N+1}^M u_n(x)|\\le\\sum_{n=N+1}^M M_n$，右端是收敛级数的尾段，故部分和列在 $\\sup$ 范数下为 Cauchy 列，由实数完备性一致收敛。幂级数在收敛区间内的任意闭子区间上一致收敛，也是这一思想的体现。\n\n此外，Dini 定理给出了一个“逐点收敛升级为一致收敛”的常用情形：若 $f_n$ 在紧集 $K$ 上连续、$f_n$ 逐点收敛于连续函数 $f$，且 $(f_n(x))$ 对每个 $x$ 单调，则收敛是一致的。单调性不可省：$f_n(x)=x^n$ 在 $[0,1]$ 上逐点收敛但不一致，而极限函数不连续；$f_n(x)=nx e^{-nx^2}$ 给出极限连续但收敛不一致的例子（其最大值在 $x=1/\\sqrt{2n}$ 处，约为 $\\sqrt{n/2}e^{-1/2}\\to\\infty$）。\n\n## 例题\n\n### 例 1：用定义计算 $\\int_0^1 x^2\\,dx$\n\n取等距分割 $P_n$：$x_i=i/n$。由于 $x^2$ 递增，\n\n$$\nU(f,P_n)=\\sum_{i=1}^n\\left(\\frac in\\right)^2\\frac1n=\\frac1{n^3}\\cdot\\frac{n(n+1)(2n+1)}6\\to\\frac13,\n$$\n\n$$\nL(f,P_n)=\\sum_{i=1}^n\\left(\\frac{i-1}{n}\\right)^2\\frac1n\\to\\frac13.\n$$\n\n两者之差为 $\\frac1n\\to0$，由可积准则 $x^2$ 可积，且 $\\int_0^1x^2\\,dx=\\frac13$。对一般连续函数，可以直接用一致连续性证明 $U-L<\\varepsilon$；本例则具体展示了上下和的收敛速度。\n\n### 例 2：$x^n$ 与 $n x^n$：逐点收敛不能交换积分与极限\n\n在 $[0,1]$ 上，$f_n(x)=x^n$ 逐点收敛于 $f(x)=0$（$0\\le x<1$）、$f(1)=1$。虽然 $\\int_0^1f_n=\\frac1{n+1}\\to0=\\int_0^1f$，但极限函数不连续，且收敛不是一致的。\n\n再取 $g_n(x)=nx^n$。对每个 $x\\in[0,1)$，$n x^n\\to0$；$g_n(1)=n$。所以 $g_n$ 逐点收敛于 $0$（$0\\le x<1$）。但\n\n$$\n\\int_0^1g_n(x)\\,dx=\\frac{n}{n+1}\\to1\\ne0=\\int_0^10\\,dx.\n$$\n\n这说明没有一致收敛（也没有控制收敛等其他条件）时，“$\\lim\\int=\\int\\lim$”一般不对。$\\sup g_n=n$ 在 $x=1$ 处取得；即便只看 $(0,1)$，$g_n$ 也随 $x\\to1^-$ 任意接近 $n$，所以 $\\sup_{(0,1)}g_n=n$，仍不一致收敛。\n\n### 例 3：M 判别法与逐项求导的边界\n\n考虑 $\\sum_{n=1}^\\infty\\frac{\\sin(nx)}{n^2}$。因为 $\\left|\\frac{\\sin(nx)}{n^2}\\right|\\le\\frac1{n^2}$，且 $\\sum\\frac1{n^2}<\\infty$，由 M 判别法，该级数在 $\\mathbb R$ 上一致收敛，其和函数连续。逐项求导得到 $\\sum\\cos(nx)/n$，它在 $x=0$ 处是调和级数 $\\sum1/n$，不收敛，更不一致收敛。因此“和函数存在、连续”并不意味着可以逐项求导；求导定理的条件在这里不满足。另一方面，由一致收敛，这个级数可以在任意有界区间上逐项积分。\n\n## 常见误区\n\n- **Riemann 可积函数一定有界。** 无界函数在通常的 Riemann 积分定义下不可积；例如 $1/\\sqrt x$ 在 $(0,1]$ 上虽然有反常积分 $\\int_0^1x^{-1/2}dx=2$，但它不是 $[0,1]$ 上的 Riemann 可积函数。无界函数的积分需要反常积分或 Lebesgue 积分另行处理。\n- **连续函数才可积。** 连续函数可积、单调函数可积；Thomae 函数不连续点稠密却可积。判断可积性要用准则或 Lebesgue 判别法，而不是只看连续性。\n- **（几乎处处）逐点收敛足以交换极限与积分。** $g_n=nx^n$ 在 $[0,1]$ 上几乎处处趋于 $0$，但 $\\int_0^1g_n\\to1$，是反例；$x^n$ 的不连续极限说明连续性也可能丢失。一致收敛足以保连续与积分，但不是必要条件（Dini 定理等给出其他情形）。\n- **$f_n\\to f$ 一致且 $f_n$ 可导，就能推出 $f_n'\\to f'$。** $\\sin(nx)/n$ 是反例；必须假设导数也一致收敛，或使用其他条件。\n- **M 判别法是必要条件。** 它只是充分条件；$\\sum(-1)^n/n$ 一致收敛但不能用 $M_n=1/n$ 直接通过 M 判别法（虽然绝对收敛也不成立）。\n- **$|f|$ 可积就推出 $f$ 可积。** 取 $f=1$（$x$ 为有理数）、$f=-1$（$x$ 为无理数），则 $|f|\\equiv1$ 可积，但 $f$ 不可积。\n- **非负可积函数积分为零就处处为零。** 若没有连续性，结论不成立：只在有限多个点取正值、其余为 $0$ 的函数可积且积分为零。若 $f$ 连续且 $f\\ge0$、$\\int f=0$，则由连续性可推出 $f\\equiv0$。\n- **微积分基本定理的第二部分可以随便用。** 它要求 $F$ 可导且 $F'$ 可积；$F(x)=x^2\\sin(1/x^2)$ 的导数无界，不能套用。\n\n## 从 Riemann 到 Lebesgue\n\nRiemann 积分已经足以支撑单变量微积分的大部分计算，但它在两处令人不满：一是可积函数必须“足够连续”，二是极限与积分交换的条件（一致收敛）太强。$n x^n$ 的积分趋于 $1$ 而几乎处处极限的积分是 $0$，说明逐点（几乎处处）收敛时交换会失败；而在概率论与量子力学中，极限与积分交换是家常便饭。\n\nLebesgue 积分通过“先对简单函数积分，再对非负可测函数取上确界”的方式绕过这些困难，并给出单调收敛定理、Fatou 引理与控制收敛定理。下一门核心课程实分析/测度论会把本课的可积准则推广为“不连续点集是零测集”，并严格证明 $L^p$ 空间的完备性。回看本课，一致收敛的 $\\varepsilon/3$ 论证、Riemann 和的上下夹逼、以及 $x^n$ 与 $n x^n$ 这两个反例，是进入测度论之前最值得熟练掌握的基本功。",
      "checks": [
        {
          "type": "single",
          "question": "下列函数中，在 $[0,1]$ 上（通常意义下）Riemann 可积的是哪一个？",
          "options": [
            "Dirichlet 函数：有理点取 $1$，无理点取 $0$",
            "$f(x)=\\frac1x$（$x\\in(0,1]$），$f(0)=0$",
            "$f(x)=\\frac1{\\sqrt x}$（$x\\in(0,1]$），$f(0)=0$",
            "Thomae 函数：在既约分数 $p/q$ 处取 $1/q$，在无理点取 $0$"
          ],
          "answer": 3,
          "explanation": "D 是 Thomae 函数：对任意 $\\varepsilon>0$，只有有限多个点满足 $f\\ge\\varepsilon$，用总长度很小的小区间盖住这些点后，可取分割使上、下和之差任意小，故它 Riemann 可积且积分为 $0$。A 的每个子区间都有有理点与无理点，上、下和之差恒为 $1$，不可积。B、C 在 $0$ 附近无界，而通常的 Riemann 积分只对有界函数定义；C 有反常积分 $\\int_0^1x^{-1/2}dx=2$，但这与 Riemann 可积性不是同一概念。",
          "id": "real-analysis2-2--check-1"
        },
        {
          "type": "multiple",
          "question": "在 $[0,1]$ 上设 $f_n(x)=x^n$，$f(x)=0$（$0\\le x<1$），$f(1)=1$。下列哪些命题正确？",
          "options": [
            "$f_n$ 在 $[0,1]$ 上逐点收敛于 $f$",
            "$f_n$ 在 $[0,1]$ 上一致收敛于 $f$",
            "$f_n$ 在 $[0,\\frac12]$ 上一致收敛于 $f$",
            "$\\int_0^1f_n(x)\\,dx\\to0$",
            "极限函数 $f$ 在 $[0,1]$ 上连续"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "A 对：$0\\le x<1$ 时 $x^n\\to0$，$x=1$ 时恒为 $1$。B 错：取 $x_n=(1/2)^{1/n}\\in[0,1)$，则 $x_n\\to1$，$f_n(x_n)=\\frac12$ 而 $f(x_n)=0$，所以 $\\sup_{[0,1]}|f_n-f|\\ge\\frac12$，不趋于 $0$；也可由“一致收敛的连续函数列极限应连续”与 $f$ 在 $1$ 处不连续推出。C 对：$\\sup_{[0,1/2]}|x^n|=(1/2)^n\\to0$。D 对：$\\int_0^1x^n\\,dx=\\frac1{n+1}\\to0$。E 错：$f$ 在 $1$ 处不连续。",
          "id": "real-analysis2-2--check-2"
        },
        {
          "type": "input",
          "question": "计算下面这个积分的极限：$\\lim_{n\\to\\infty}\\int_0^1 n x^n\\,dx=$____。",
          "accepted": [
            "1",
            "1.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "$\\int_0^1 nx^n\\,dx=\\frac{n}{n+1}\\to1$。对每个 $x\\in[0,1)$，$nx^n\\to0$；而 $x=1$ 时 $nx^n=n\\to\\infty$。所以 $nx^n\\to0$ 在 $[0,1]$ 上几乎处处成立（在 $[0,1)$ 上逐点成立），其几乎处处极限函数为 $0$，积分为 $0$。两者不相等，说明逐点（或几乎处处）收敛时不能随意交换极限与积分；这里 $\\sup_{[0,1]}nx^n=n\\to\\infty$，不一致收敛，也不存在可积控制函数。",
          "id": "real-analysis2-2--check-3"
        },
        {
          "type": "single",
          "question": "设 $f_n$ 在 $[a,b]$ 上连续且一致收敛于 $f$。下列哪一项一定成立？",
          "options": [
            "$f$ 在 $[a,b]$ 上连续",
            "$f$ 在 $(a,b)$ 内可导",
            "$f_n'$ 在 $[a,b]$ 上一致收敛",
            "$\\int_a^b f_n$ 不收敛于 $\\int_a^b f$"
          ],
          "answer": 0,
          "explanation": "一致收敛保持连续性：任给 $\\varepsilon>0$，取 $n$ 使 $\\sup|f_n-f|<\\varepsilon/3$，再用 $f_n$ 的连续性作 $\\varepsilon/3$ 估计，即得 $f$ 连续。B 错：一致极限只保证连续，$f_n$ 可导而极限不可导的例子很容易构造：例如在 $[-1,1]$ 上 $f_n(x)=\\sqrt{x^2+1/n}$ 一致收敛于 $|x|$，每个 $f_n$ 可导，但 $|x|$ 在 $0$ 处不可导。C 错：$f_n(x)=\\sin(nx)/n$ 一致收敛于 $0$，但 $f_n'(x)=\\cos(nx)$ 不一致收敛。D 错：一致收敛保证 $\\int f_n\\to\\int f$。",
          "id": "real-analysis2-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $f$ 在 $[a,b]$ 上单调递增。用等距分割与可积准则证明 $f$ 在 $[a,b]$ 上 Riemann 可积。",
          "hint": "取 $x_i=a+\\frac{i(b-a)}n$，计算 $U(f,P)-L(f,P)$；利用单调性把 $M_i=f(x_i)$、$m_i=f(x_{i-1})$，再让求和“望远镜消去”。",
          "solution": "在闭区间上单调递增的函数有界：$f(a)\\le f(x)\\le f(b)$。对每个正整数 $n$，取等距分割\n$$P_n:\\quad x_i=a+\\frac{i(b-a)}n\\quad(i=0,1,\\dots,n),\\qquad \\Delta x_i=\\frac{b-a}{n}.$$\n由单调性，$M_i=f(x_i)$，$m_i=f(x_{i-1})$。于是\n$$U(f,P_n)-L(f,P_n)=\\sum_{i=1}^n\\bigl(f(x_i)-f(x_{i-1})\\bigr)\\frac{b-a}{n}=\\frac{b-a}{n}\\bigl(f(b)-f(a)\\bigr).$$\n最后一个等号是因为求和 telescopes：中间项全部抵消。给定 $\\varepsilon>0$，取 $n>\\frac{(b-a)(f(b)-f(a))}{\\varepsilon}$，则\n$$U(f,P_n)-L(f,P_n)<\\varepsilon.$$\n由可积准则，$f$ Riemann 可积。\n\n注：若 $f$ 单调递减，同理（或对 $-f$ 使用）可得可积；单调性不是可积的必要条件，连续函数也可积。",
          "id": "real-analysis2-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $f_n(x)=x^n(1-x)$，$x\\in[0,1]$。\n\n(1) 求 $f_n$ 的逐点极限；\n(2) 证明 $f_n$ 在 $[0,1]$ 上一致收敛；\n(3) 计算 $\\lim_{n\\to\\infty}\\int_0^1f_n(x)\\,dx$。",
          "hint": "求 $f_n$ 的最大值：$f_n'=x^{n-1}\\bigl(n-(n+1)x\\bigr)$，最大值在 $x=\\frac{n}{n+1}$ 处；再用 $\\sup|f_n-0|\\to0$ 判断一致收敛。积分可直接用幂函数积分公式。",
          "solution": "(1) 对每个 $x\\in[0,1)$，$x^n\\to0$，故 $f_n(x)\\to0$；$x=1$ 时 $f_n(1)=0$。所以逐点极限为 $f\\equiv0$。\n\n(2) 对 $x\\in(0,1)$，\n$$f_n'(x)=nx^{n-1}-(n+1)x^n=x^{n-1}\\bigl(n-(n+1)x\\bigr).$$\n当 $0<x<\\frac{n}{n+1}$ 时 $f_n'>0$，当 $\\frac{n}{n+1}<x<1$ 时 $f_n'<0$，所以最大值在 $x=\\frac{n}{n+1}$ 取得：\n$$0\\le f_n(x)\\le f_n\\left(\\frac{n}{n+1}\\right)=\\left(\\frac{n}{n+1}\\right)^n\\cdot\\frac1{n+1}\\le\\frac1{n+1}.$$\n因此 $\\sup_{[0,1]}|f_n-0|\\le\\frac1{n+1}\\to0$，$f_n$ 在 $[0,1]$ 上一致收敛于 $0$。\n\n(3) 由 (2) 与一致收敛保积分，$\\int_0^1f_n\\to\\int_0^10=0$。直接计算也给出\n$$\\int_0^1x^n(1-x)\\,dx=\\frac1{n+1}-\\frac1{n+2}=\\frac1{(n+1)(n+2)}\\to0.$$\n与一致收敛的结论一致。这个例子与 $f_n(x)=x^n$ 形成对照：$x^n$ 的逐点极限不连续，而乘上 $1-x$ 后在端点强制为 $0$，使得收敛变成一致的。",
          "id": "real-analysis2-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $f_n$ 在 $[a,b]$ 上 Riemann 可积，且 $f_n$ 在 $[a,b]$ 上一致收敛于 $f$。证明：$f$ 在 $[a,b]$ 上 Riemann 可积，且\n$$\\lim_{n\\to\\infty}\\int_a^b f_n(x)\\,dx=\\int_a^b f(x)\\,dx.$$",
          "hint": "先证可积：任给 $\\varepsilon>0$，取 $N$ 使 $\\sup|f_N-f|<\\frac{\\varepsilon}{4(b-a)}$；对 $f_N$ 取分割使 $U(f_N,P)-L(f_N,P)<\\frac{\\varepsilon}{2}$，再比较 $f$ 与 $f_N$ 的上下和。积分收敛用 $\\left|\\int f_n-\\int f\\right|\\le(b-a)\\sup|f_n-f|$。",
          "solution": "第一步：$f$ 有界。每个 $f_n$ 可积从而有界；由一致收敛，存在 $N$ 使 $n\\ge N$ 时 $\\sup|f_n-f|<1$。于是 $f$ 有界，且 $f$ 与各 $f_n$ 的上下和、积分都有意义。\n\n第二步：证明 $f$ 可积。任给 $\\varepsilon>0$。由一致收敛，取 $n\\ge N$ 使\n$$\\sup_{[a,b]}|f_n-f|<\\frac{\\varepsilon}{4(b-a)}=:\\eta.$$\n因为 $f_n$ 可积，存在分割 $P$ 使\n$$U(f_n,P)-L(f_n,P)<\\frac{\\varepsilon}{2}.$$\n在 $P$ 的每个子区间 $I_i$ 上，$\\sup_{I_i}f\\le\\sup_{I_i}f_n+\\eta$，$\\inf_{I_i}f\\ge\\inf_{I_i}f_n-\\eta$。因此\n$$U(f,P)\\le U(f_n,P)+\\eta(b-a),\\qquad L(f,P)\\ge L(f_n,P)-\\eta(b-a).$$\n相减得\n$$U(f,P)-L(f,P)<\\frac{\\varepsilon}{2}+2\\eta(b-a)=\\frac{\\varepsilon}{2}+\\frac{\\varepsilon}{2}=\\varepsilon.$$\n由可积准则，$f$ 在 $[a,b]$ 上 Riemann 可积。\n\n第三步：积分收敛。对每个 $n$，\n$$\\left|\\int_a^bf_n-\\int_a^bf\\right|=\\left|\\int_a^b(f_n-f)\\right|\\le\\int_a^b|f_n-f|\\le(b-a)\\sup_{[a,b]}|f_n-f|\\to0.$$\n这里用到了 $f$ 可积（第二步）以及可积函数的绝对值不等式。故 $\\lim_{n\\to\\infty}\\int_a^bf_n=\\int_a^bf$。",
          "id": "real-analysis2-2--exercise-3"
        }
      ],
      "takeaways": [
        "有界函数 Riemann 可积当且仅当对任意 $\\varepsilon>0$ 存在分割使 $U-L<\\varepsilon$；连续函数与单调函数都可积，Dirichlet 函数不可积。",
        "Riemann 积分具有线性、可加、单调与绝对值不等式；连续函数的积分中值定理由最值定理与介值定理推出。",
        "FTC 第一部分说明变上限积分的连续性与求导公式；第二部分要求 $F$ 可导且 $F'$ 可积。",
        "逐点收敛不能保连续、保积分或逐项求导；一致收敛保连续与积分，逐项求导还需要导数一致收敛。",
        "$x^n$ 在 $[0,1]$ 上逐点但不一致收敛，$nx^n$ 的积分不趋于极限函数的积分；这两个例子是检验相关定理条件的标准反例。"
      ],
      "furtherReading": [
        {
          "title": "Understanding Analysis",
          "author": "Stephen Abbott",
          "note": "Riemann 积分与函数列一致收敛相关章节例子丰富；$x^n$ 与 $nx^n$ 等反例的讨论可与讲义对照。"
        },
        {
          "title": "Principles of Mathematical Analysis",
          "author": "Walter Rudin",
          "note": "Riemann 积分与函数序列、函数项级数相关章节是标准的严格处理，适合进阶查阅。"
        },
        {
          "title": "Measure, Integration & Real Analysis",
          "author": "Sheldon Axler",
          "note": "从 Riemann 积分过渡到 Lebesgue 积分的现代入门教材，适合学完本课后衔接测度论。"
        }
      ]
    },
    {
      "id": "abstract-algebra1-1",
      "courseId": "abstract-algebra-1",
      "order": 1,
      "title": "群、子群与同态",
      "summary": "从对称与可撤销运算出发引入群，讲清子群判别法与拉格朗日定理，用同态、核与像比较群结构，并计算循环群的子群与同态。",
      "estimatedMinutes": 55,
      "objectives": [
        "能验证一个集合与运算构成群，并解释交换律为什么不是群公理的一部分。",
        "能判断子群，证明拉格朗日定理并用它推出元素阶与群阶的关系。",
        "能验证同态、计算核与像，并用核平凡判据判断单射。",
        "能分类循环群的子群并计算到给定群的同态个数。"
      ],
      "content": "## 从一个问题开始\n\n一个正方形有多少种对称？旋转 $0^\\circ,90^\\circ,180^\\circ,270^\\circ$，以及关于四条对称轴的翻折，共 $8$ 种。把两种对称连续做，结果还是这 $8$ 种之一；每种对称都可以撤销；恒等变换相当于“什么都不做”。于是这 $8$ 种对称在“复合”运算下构成一个整体。类似的结构还出现在整数的加法、模 $n$ 的乘法、矩阵的乘法里。\n\n群论就是把这些共同结构提炼出来：**一个集合，带一个可复合、可撤销的运算。** 本课建立群、子群、同态三个基本概念；核心定理是拉格朗日定理：有限群的子群阶数整除群阶数。同态则让我们比较不同群的结构，并为下一课的商群与第一同构定理铺路。\n\n## 群的定义与第一批例子\n\n> **定义（群）** 群是一个集合 $G$ 连同运算 $\\cdot:G\\times G\\to G$，满足：结合律 $(ab)c=a(bc)$；存在单位元 $e$ 使 $ea=ae=a$；每个 $a\\in G$ 有逆元 $a^{-1}$ 使 $aa^{-1}=a^{-1}a=e$。若还对任意 $a,b$ 有 $ab=ba$，则称 $G$ 为交换群（阿贝尔群）。\n\n群 $G$ 的元素个数记作 $|G|$，称为群的阶。元素 $a$ 的阶是使 $a^n=e$ 的最小正整数 $n$，记作 $\\operatorname{ord}(a)$；若不存在则称 $a$ 为无限阶。由结合律，$(a^m)^n=a^{mn}$，$(ab)^{-1}=b^{-1}a^{-1}$（注意顺序反转）。\n\n由公理可以推出一些常用事实：单位元唯一；逆元唯一；消去律成立（$ab=ac\\Rightarrow b=c$，$ba=ca\\Rightarrow b=c$）。例如 $ab=e$ 时，$ba=b(ab)b^{-1}=beb^{-1}=e$，所以 $b$ 也是 $a$ 的左逆，逆元唯一。证明中反复使用“乘以逆元”和结合律，这是群论计算的基本功。\n\n**例子。**\n\n- $(\\mathbb Z,+)$、$(\\mathbb Q,+)$：交换群，元素 $1$ 的阶无限。\n- $(\\mathbb Z/n\\mathbb Z,+)$：$n$ 阶循环群；$k$ 的阶为 $n/\\gcd(n,k)$。\n- $(\\mathbb Z/n\\mathbb Z)^\\times=\\{a\\bmod n:\\gcd(a,n)=1\\}$：在模 $n$ 乘法下构成 $\\varphi(n)$ 阶交换群。例如 $(\\mathbb Z/7\\mathbb Z)^\\times$ 有 $6$ 阶，$3$ 的幂依次为 $3,2,6,4,5,1$，阶为 $6$。\n- $S_n$：$n$ 个元素的置换在复合下构成的对称群，阶为 $n!$；$n\\ge3$ 时非交换。\n- $D_n$（$n\\ge3$）：正 $n$ 边形的对称群，阶为 $2n$。若 $r$ 是旋转、$s$ 是翻折，则 $r^n=s^2=e$，$srs=r^{-1}$。\n- $GL_n(F)$：域 $F$ 上可逆 $n$ 阶方阵在乘法下构成的群，$n\\ge2$ 时非交换。\n- 四元数群 $Q_8=\\{\\pm1,\\pm i,\\pm j,\\pm k\\}$：$i^2=j^2=k^2=-1$，$ij=k$，$ji=-k$。它有 $8$ 个元素，除 $\\pm1$ 外每个元素的阶都是 $4$，是有限非交换群的一个基本例子。\n\n有一点要强调：在抽象群中“乘法”只是一个记号，不一定是数的乘法；像 $(\\mathbb Z,+)$ 这样的交换群，为了统一常把运算写成加法、单位元写成 $0$。\n\n## 子群与拉格朗日定理\n\n> **定义（子群）** 若 $H\\subseteq G$ 在 $G$ 的运算下自身构成群，则称 $H$ 为 $G$ 的子群，记作 $H\\le G$。\n\n判断子群不必逐条验证群公理：**$H\\le G$ 当且仅当 $H\\ne\\varnothing$ 且对任意 $a,b\\in H$ 有 $ab^{-1}\\in H$**。确实，取 $a=b$ 得 $e\\in H$；取 $a=e$ 得 $b^{-1}\\in H$；于是 $a(b^{-1})^{-1}=ab\\in H$。若 $H$ 是有限非空子集且对乘法封闭，它自动是子群：$a$ 的正幂在 $H$ 中，必有两个相等，于是可推出 $a^{-1}\\in H$。\n\n子群的例子：$n\\mathbb Z\\le(\\mathbb Z,+)$；任意 $g\\in G$ 生成的循环子群 $\\langle g\\rangle=\\{g^k:k\\in\\mathbb Z\\}$；群的中心 $Z(G)=\\{z\\in G:zg=gz\\ \\forall g\\in G\\}$；两个子群的交。注意两个子群的并一般不是子群。\n\n> **拉格朗日定理** 设 $G$ 有限，$H\\le G$，则 $|H|$ 整除 $|G|$，且不交并\n> $$G=\\bigcup_{g\\in G}gH$$\n> 中每个左陪集 $gH$ 都与 $H$ 等势，因此 $G$ 被分成 $[G:H]=|G|/|H|$ 个左陪集。\n\n**证明.** 定义左陪集 $gH=\\{gh:h\\in H\\}$。映射 $h\\mapsto gh$ 是 $H$ 到 $gH$ 的双射，所以所有左陪集大小都是 $|H|$。若 $gH\\cap g'H\\ne\\varnothing$，取 $x=gh=g'h'$，则 $g'=gh(h')^{-1}\\in gH$，从而 $g'H=gH$；所以不同左陪集不交。它们覆盖 $G$，因为 $g=ge\\in gH$。于是 $|G|=[G:H]|H|$。$\\square$\n\n$[G:H]=|G|/|H|$ 称为 $H$ 在 $G$ 中的指数。几个常用推论：\n\n- 对任意 $a\\in G$，$\\operatorname{ord}(a)=|\\langle a\\rangle|$ 整除 $|G|$，因此 $a^{|G|}=e$。\n- 若 $|G|=p$ 为素数，则 $G$ 中任意非单位元的阶整除 $p$ 且大于 $1$，故为 $p$，于是 $G=\\langle a\\rangle$ 为 $p$ 阶循环群。\n- 取 $G=(\\mathbb Z/p\\mathbb Z)^\\times$、$H=\\langle a\\rangle$（$a\\in G$）。拉格朗日定理给出 $\\operatorname{ord}(a)=|H|\\mid p-1$，故 $a^{p-1}\\equiv1\\pmod p$（$p\\nmid a$）。这显示群论能统一零散的同余结论。\n\n但**拉格朗日定理的逆命题不成立**：$|H|$ 整除 $|G|$ 并不保证 $H$ 存在。下一课会用 Sylow 定理证明 $A_4$（阶 $12$）没有 $6$ 阶子群。\n\n## 同态：比较两个群\n\n> **定义（同态）** 映射 $\\varphi:G\\to H$ 若满足 $\\varphi(ab)=\\varphi(a)\\varphi(b)$ 对所有 $a,b\\in G$ 成立，则称为群同态。\n\n同态立即保持单位元与逆元：$\\varphi(e_G)=\\varphi(e_Ge_G)=\\varphi(e_G)^2$，两边乘 $\\varphi(e_G)^{-1}$ 得 $\\varphi(e_G)=e_H$；又 $\\varphi(a)\\varphi(a^{-1})=\\varphi(e)=e_H$，故 $\\varphi(a^{-1})=\\varphi(a)^{-1}$；归纳得 $\\varphi(a^n)=\\varphi(a)^n$。\n\n- **核** $\\ker\\varphi=\\{g\\in G:\\varphi(g)=e_H\\}$ 是 $G$ 的子群；**像** $\\operatorname{im}\\varphi$ 是 $H$ 的子群。\n- $\\varphi$ 是单射当且仅当 $\\ker\\varphi=\\{e\\}$。若 $\\varphi(a)=\\varphi(b)$，则 $\\varphi(ab^{-1})=e$，故 $ab^{-1}\\in\\ker\\varphi$；核平凡时 $a=b$。反向显然。\n- 若 $\\varphi$ 是双射，则称为同构，记作 $G\\cong H$。同构保持群的阶、元素的阶、交换性、子群个数等结构信息；因此这些量可用来证明两个群不同构。\n\n**例子。** 约化映射 $\\pi:\\mathbb Z\\to\\mathbb Z/n\\mathbb Z$，$k\\mapsto k\\bmod n$，是同态，核为 $n\\mathbb Z$，像为整个 $\\mathbb Z/n\\mathbb Z$。符号映射 $\\operatorname{sgn}:S_n\\to\\{1,-1\\}$ 是同态，核为交错群 $A_n$（偶置换组成的群）。行列式 $\\det:GL_n(F)\\to F^\\times$ 是同态。共轭 $\\varphi_g(x)=gxg^{-1}$ 是群 $G$ 到自身的同构（内自同构）。\n\n另一个有用的视角：从循环群 $\\mathbb Z/n\\mathbb Z$ 到 $H$ 的同态由 $\\varphi(1)$ 决定；设 $\\varphi(1)=h$，则必须 $h^n=e$，反之任何满足 $h^n=e$ 的 $h$ 都给出一个同态。因此 $\\operatorname{Hom}(\\mathbb Z/n\\mathbb Z,H)$ 与 $H$ 中阶整除 $n$ 的元素一一对应。\n\n更一般地，第一同构定理将告诉我们 $G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$；这需要下一课的商群语言。\n\n## 例题\n\n**例 1（$\\mathbb Z/12\\mathbb Z$ 的子群）** 找出 $(\\mathbb Z/12\\mathbb Z,+)$ 的全部子群。\n\n解：子群是若干加法循环子群：$\\langle 0\\rangle=\\{0\\}$（阶 $1$）；$\\langle 6\\rangle=\\{0,6\\}$（阶 $2$）；$\\langle 4\\rangle=\\{0,4,8\\}$（阶 $3$）；$\\langle 3\\rangle=\\{0,3,6,9\\}$（阶 $4$）；$\\langle 2\\rangle=\\{0,2,4,6,8,10\\}$（阶 $6$）；$\\langle 1\\rangle=\\mathbb Z/12\\mathbb Z$（阶 $12$）。这些是全部子群，因为每个 $d\\mid12$ 给出一个 $d\\mathbb Z/12\\mathbb Z$，且不同的 $d$ 给出不同的子群。它们的阶 $1,2,3,4,6,12$ 都整除 $12$，与拉格朗日定理一致；这里每个整除 $12$ 的数恰好对应一个子群，是循环群特有的现象，一般群并非如此。\n\n**例 2（计算同态的个数）** 求 $\\operatorname{Hom}(\\mathbb Z/6\\mathbb Z,\\mathbb Z/4\\mathbb Z)$，并写出每个同态的核与像。\n\n解：设 $\\varphi(1)=a\\in\\mathbb Z/4\\mathbb Z$。条件 $6a\\equiv0\\pmod4$ 等价于 $2a\\equiv0\\pmod4$，故 $a=0$ 或 $a=2$。\n- $a=0$：零同态，$\\ker\\varphi=\\mathbb Z/6\\mathbb Z$，$\\operatorname{im}\\varphi=\\{0\\}$。\n- $a=2$：$\\varphi(k)=2k\\bmod4$；$\\operatorname{im}\\varphi=\\{0,2\\}\\cong\\mathbb Z/2\\mathbb Z$；$\\varphi(k)=0\\iff 2k\\equiv0\\pmod4\\iff k$ 为偶数，故 $\\ker\\varphi=\\{0,2,4\\}\\cong\\mathbb Z/3\\mathbb Z$。这里 $|\\mathbb Z/6\\mathbb Z|=6=2\\cdot3=|\\ker\\varphi|\\cdot|\\operatorname{im}\\varphi|$，正是第一同构定理中“定义域大小 $=$ 核大小 $\\times$ 像大小”的雏形。\n\n**例 3（同构并非恒等）** 映射 $\\varphi:\\mathbb Z/6\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/3\\mathbb Z$，$k\\bmod6\\mapsto(k\\bmod2,k\\bmod3)$ 是同态。若 $k$ 在核中，则 $k$ 同时被 $2$ 和 $3$ 整除，故 $6\\mid k$，核平凡；两边都有 $6$ 个元素，所以 $\\varphi$ 是双射，从而 $\\mathbb Z/6\\mathbb Z\\cong\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/3\\mathbb Z$。这说明一个 $6$ 阶循环群可以“拆成”两个较小循环群的直积；$(\\mathbb Z/6\\mathbb Z)^\\times\\cong\\mathbb Z/2\\mathbb Z$ 则只有 $2$ 个元素。\n\n## 常见误区与联系\n\n- **“群必须交换”**：不是。$S_3$、$GL_2(\\mathbb R)$、$Q_8$ 都是非交换群。交换性是需要额外验证的性质，不能默认。\n- **“阶整除就一定存在子群”**：错，下一课的 $A_4$ 是经典反例。拉格朗日定理只给出必要条件。\n- **“同态保持元素阶”**：只能推出 $\\operatorname{ord}(\\varphi(a))$ 整除 $\\operatorname{ord}(a)$，可能严格变小（如约化映射把阶 $6$ 的元素映成阶 $2$ 的元素）。\n- **“同态是单射当且仅当核是平凡”**：这是最常用的判据，务必与“像是什么”区分开。核平凡只保证单射；满射需要另外证明。\n- **联系**：$GL_n(F)$ 是线性代数中可逆矩阵的群；$(\\mathbb Z/n\\mathbb Z)^\\times$ 是数论中欧拉定理的舞台；域扩张的自同构群将在 Galois 理论中成为主角。群同态与核的思想会在商群、环的理想、Galois 对应中反复出现。",
      "checks": [
        {
          "type": "single",
          "question": "下列集合与运算中，哪一个是群？",
          "options": [
            "$(\\mathbb Z,\\times)$",
            "$(\\mathbb Q,\\times)$",
            "$(\\mathbb Z/6\\mathbb Z,\\times)$",
            "$(\\mathbb Z/7\\mathbb Z\\setminus\\{0\\},\\times)$"
          ],
          "answer": 3,
          "explanation": "$(\\mathbb Z,\\times)$ 中 $2$ 没有乘法逆元；$(\\mathbb Q,\\times)$ 中 $0$ 没有逆元；$(\\mathbb Z/6\\mathbb Z,\\times)$ 中 $0$ 没有逆元，且 $2\\cdot3=0$ 显示非零元也不一定可逆。$(\\mathbb Z/7\\mathbb Z\\setminus\\{0\\},\\times)$ 中任意两个非零元之积仍非零，且对每个 $a\\ne0$ 存在 $b$ 使 $ab\\equiv1\\pmod7$（因 $7$ 为素数），所以它是群。",
          "id": "abstract-algebra1-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $G$ 是有限群，$|G|=12$，$H\\le G$。下列哪个数不可能是 $|H|$？",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$5$"
          ],
          "answer": 3,
          "explanation": "由拉格朗日定理，$|H|$ 必须整除 $|G|=12$。$2,3,4$ 都整除 $12$，而 $5$ 不整除 $12$，所以 $5$ 不可能。注意拉格朗日定理只给出必要条件：$6$ 也整除 $12$，但 $A_4$（阶 $12$）并没有 $6$ 阶子群，这将在下一课证明。",
          "id": "abstract-algebra1-1--check-2"
        },
        {
          "type": "input",
          "question": "在加法群 $\\mathbb Z/12\\mathbb Z$ 中，元素 $4$ 的阶是多少？",
          "accepted": [
            "3"
          ],
          "placeholder": "输入一个正整数",
          "explanation": "计算 $4$ 的倍数：$4\\ne0$，$4+4=8\\ne0$，$4+4+4=12\\equiv0\\pmod{12}$，所以阶为 $3$。一般地，$k$ 在 $\\mathbb Z/n\\mathbb Z$ 中的阶为 $n/\\gcd(n,k)$，这里 $12/\\gcd(12,4)=12/4=3$。",
          "id": "abstract-algebra1-1--check-3"
        },
        {
          "type": "single",
          "question": "设 $\\varphi:G\\to H$ 是群同态。下列哪项正确？",
          "options": [
            "$\\varphi$ 一定是单射",
            "$\\varphi$ 是单射当且仅当 $\\ker\\varphi=\\{e\\}$",
            "若 $G$ 是交换群，则 $H$ 也是交换群",
            "若 $|G|=|H|$，则 $\\varphi$ 是双射"
          ],
          "answer": 1,
          "explanation": "第一项错误：到非平凡群的平凡同态就不是单射。第二项是核判据：$\\varphi(a)=\\varphi(b)\\iff \\varphi(ab^{-1})=e\\iff ab^{-1}\\in\\ker\\varphi$，故单射等价于核只含 $e$。第三项错误：$G=\\mathbb Z/2\\mathbb Z$ 交换，$H=S_3$ 非交换，映射 $1\\mapsto(12)$ 是同态（像是交换的），但 $H$ 本身不必交换。第四项错误：$G=H=\\mathbb Z/2\\mathbb Z$ 时平凡同态不是双射。",
          "id": "abstract-algebra1-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $H,K$ 是群 $G$ 的子群。证明 $H\\cap K$ 也是 $G$ 的子群，并举例说明 $H\\cup K$ 一般不是子群。",
          "hint": "用子群判别法 $ab^{-1}\\in H$；反例可在加法群 $\\mathbb Z/6\\mathbb Z$ 的两个子群中寻找。",
          "solution": "先证交：$e\\in H$ 且 $e\\in K$，故 $H\\cap K\\ne\\varnothing$。任取 $a,b\\in H\\cap K$，则 $a,b\\in H$，由 $H$ 是子群得 $ab^{-1}\\in H$；同理 $ab^{-1}\\in K$。所以 $ab^{-1}\\in H\\cap K$，由子群判别法 $H\\cap K\\le G$。\n\n反例：取 $G=(\\mathbb Z/6\\mathbb Z,+)$，$H=\\langle2\\rangle=\\{0,2,4\\}$，$K=\\langle3\\rangle=\\{0,3\\}$，二者都是子群（阶分别为 $3$ 与 $2$）。但 $H\\cup K=\\{0,2,3,4\\}$。元素 $2,3$ 都在并中，而 $2+3=5\\notin H\\cup K$，所以并不对加法封闭，不是子群。",
          "id": "abstract-algebra1-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明 $(\\mathbb Z/n\\mathbb Z,+)$ 的每个子群都形如 $d\\mathbb Z/n\\mathbb Z$，其中 $d\\mid n$；并列出 $\\mathbb Z/12\\mathbb Z$ 的全部子群。",
          "hint": "考虑自然同态 $\\pi:\\mathbb Z\\to\\mathbb Z/n\\mathbb Z$。子群的逆像是 $\\mathbb Z$ 的包含 $n\\mathbb Z$ 的子群；$\\mathbb Z$ 的子群都是 $d\\mathbb Z$。",
          "solution": "设 $H\\le\\mathbb Z/n\\mathbb Z$，令 $\\widetilde H=\\pi^{-1}(H)=\\{k\\in\\mathbb Z:k\\bmod n\\in H\\}$。$\\widetilde H$ 是 $\\mathbb Z$ 的包含 $n\\mathbb Z$ 的子群。$\\mathbb Z$ 的每个子群都是 $d\\mathbb Z$（$d\\ge0$），且 $n\\mathbb Z\\subseteq d\\mathbb Z$ 当且仅当 $d\\mid n$。因此 $H=\\{dk\\bmod n:k\\in\\mathbb Z\\}=d\\mathbb Z/n\\mathbb Z$，其中 $d\\mid n$。反之，对每个 $d\\mid n$，$d\\mathbb Z/n\\mathbb Z$ 显然是子群。不同的 $d$ 给出不同的子群，因为它的阶为 $n/d$（也可由最小正元素还原 $d$）。\n\n$n=12$ 时，因子 $d=1,2,3,4,6,12$ 给出全部子群：\n- $d=1$：$\\{0,1,\\dots,11\\}$，阶 $12$；\n- $d=2$：$\\{0,2,4,6,8,10\\}$，阶 $6$；\n- $d=3$：$\\{0,3,6,9\\}$，阶 $4$；\n- $d=4$：$\\{0,4,8\\}$，阶 $3$；\n- $d=6$：$\\{0,6\\}$，阶 $2$；\n- $d=12$：$\\{0\\}$，阶 $1$。\n这些阶恰好是 $12$ 的全部正因子，与拉格朗日定理一致。",
          "id": "abstract-algebra1-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明：阶为 $4$ 的群 $G$ 要么同构于 $\\mathbb Z/4\\mathbb Z$，要么同构于 $\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/2\\mathbb Z$。",
          "hint": "若 $G$ 有 $4$ 阶元素，它是循环群。否则每个非单位元的阶都是 $2$；任取两个不同的非单位元 $a,b$，考察 $ab$ 并证明它与 $e,a,b$ 都不同。",
          "solution": "由拉格朗日定理，$G$ 中非单位元的阶只能是 $2$ 或 $4$。\n\n情形一：存在 $4$ 阶元素 $g$。则 $\\langle g\\rangle=\\{e,g,g^2,g^3\\}$ 已有 $4$ 个元素，等于 $G$，映射 $k\\bmod4\\mapsto g^k$ 是群同构，故 $G\\cong\\mathbb Z/4\\mathbb Z$。\n\n情形二：每个非单位元的阶都是 $2$。取 $a\\ne e$，再取 $b\\notin\\{e,a\\}$。考虑 $ab$：若 $ab=e$，则 $b=a^{-1}=a$（因 $a^2=e$），矛盾；若 $ab=a$，则 $b=e$，矛盾；若 $ab=b$，则 $a=e$，矛盾。所以 $e,a,b,ab$ 是 $G$ 的四个不同元素，$G=\\{e,a,b,ab\\}$。$ab$ 是非单位元，故 $(ab)^2=e$，于是\n$$ab=(ab)^{-1}=b^{-1}a^{-1}=ba.$$\n因此 $a,b$ 交换。定义 $\\varphi:\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/2\\mathbb Z\\to G$，$\\varphi(i,j)=a^ib^j$。由 $a,b$ 交换，$\\varphi$ 是群同态；它把 $(0,0),(1,0),(0,1),(1,1)$ 分别映到 $e,a,b,ab$，是双射，故 $G\\cong\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/2\\mathbb Z$。\n\n最后，这两个群不同构：$\\mathbb Z/4\\mathbb Z$ 有 $4$ 阶元素，而 $\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/2\\mathbb Z$ 的每个非单位元阶都是 $2$。",
          "id": "abstract-algebra1-1--exercise-3"
        }
      ],
      "takeaways": [
        "群是带结合律、单位元与逆元的集合；交换性是可额外添加的性质，不是群公理的一部分。",
        "拉格朗日定理：$|H|$ 整除 $|G|$，从而 $\\operatorname{ord}(a)\\mid|G|$、$a^{|G|}=e$；但逆命题一般不成立。",
        "同态保持乘法、单位元与逆元；核与像是子群，且同态单射当且仅当核只含单位元。",
        "循环群 $\\mathbb Z/n\\mathbb Z$ 的子群由 $n$ 的因子完全分类；同态 $\\mathbb Z/n\\mathbb Z\\to H$ 由满足 $h^n=e$ 的像 $h$ 决定。",
        "群同态与核的语言将在商群、环的理想与 Galois 理论中反复出现。"
      ],
      "furtherReading": [
        {
          "title": "Abstract Algebra",
          "author": "David S. Dummit, Richard M. Foote",
          "note": "群论前几章从公理、拉格朗日定理到同态与商群讲得系统，习题分级，适合配套本课。"
        },
        {
          "title": "A First Course in Abstract Algebra",
          "author": "John B. Fraleigh",
          "note": "入门友好，例子与练习丰富，适合第一次接触抽象代数的自学者。"
        },
        {
          "title": "Algebra",
          "author": "Michael Artin",
          "note": "强调对称、群作用与几何例子，适合作为建立直观的第二视角。"
        }
      ]
    },
    {
      "id": "abstract-algebra1-2",
      "courseId": "abstract-algebra-1",
      "order": 2,
      "title": "商群、群作用与 Sylow 定理",
      "summary": "引入正规子群与商群、证明第一同构定理；用群作用、轨道–稳定子与类方程计数；陈述 Sylow 定理并用于证明 15 阶群循环、A_4 没有 6 阶子群。",
      "estimatedMinutes": 60,
      "objectives": [
        "能判断正规子群、构造商群，并用第一同构定理识别商群。",
        "能计算轨道与稳定子、运用轨道–稳定子公式、类方程与 Burnside 引理。",
        "能准确陈述 Sylow 定理的条件与结论，并用它计算 Sylow 子群个数、判断正规性。",
        "能用 Sylow 定理证明小阶群的结构结论，并解释拉格朗日定理逆命题的失败。"
      ],
      "content": "## 从一个问题开始\n\n上一课以拉格朗日定理收尾：子群的阶整除群的阶。但知道阶的约束还不够：一个 $12$ 阶群是否一定有 $6$ 阶子群？交错群 $A_4$ 给出否定答案。要看出这一点，需要两套更精细的工具：把正规子群“商掉”得到商群，让群作用在集合上计数；再用 Sylow 定理控制 $p$-子群。这两套工具也把一个具体问题提升为一般方法：**轨道–稳定子把“数集合元素”变成“数群元素”，Sylow 定理把“找子群”变成“数共轭子群”。**\n\n## 正规子群与商群\n\n设 $N\\le G$。我们希望在左陪集集合 $G/N$ 上定义 $(aN)(bN)=abN$，使它成为群，并让投影 $\\pi:G\\to G/N$ 是同态。问题在于代表元：若 $aN=a'N$、$bN=b'N$，必须有 $abN=a'b'N$。两边同乘 $(ab)^{-1}$ 并整理，这个要求等价于 $aNa^{-1}=N$ 对所有 $a\\in G$ 成立。\n\n> **定义（正规子群）** 若 $N\\le G$ 且 $gNg^{-1}=N$ 对所有 $g\\in G$ 成立，则称 $N$ 为 $G$ 的正规子群，记作 $N\\trianglelefteq G$。等价地，$gN=Ng$ 对所有 $g$ 成立（左陪集等于右陪集）。\n\n**例子与判别。**\n\n- 交换群的每个子群都正规。群的中心 $Z(G)$ 正规。\n- **指数为 $2$ 的子群一定正规。** 因为此时左陪集只有 $H$ 与 $gH=G\\setminus H$，右陪集也只有 $H$ 与 $Hg=G\\setminus H$，故 $gH=Hg$。\n- 同态的核总是正规子群：$K=\\ker\\varphi$ 时 $\\varphi(gkg^{-1})=\\varphi(g)e\\varphi(g)^{-1}=e$。\n- $A_n\\trianglelefteq S_n$（它是符号同态的核），$V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}\\trianglelefteq S_4$、$V_4\\trianglelefteq A_4$。\n- 反例：$H=\\langle(12)\\rangle\\le S_3$ 不正规，因为 $(13)(12)(13)^{-1}=(23)\\notin H$。\n\n若 $N\\trianglelefteq G$，则 $G/N$ 在 $(aN)(bN)=abN$ 下构成群，称为商群；单位元是 $N$，逆元是 $a^{-1}N$，阶为 $[G:N]$。规范投影 $\\pi(g)=gN$ 是满同态，核恰为 $N$。\n\n> **第一同构定理** 设 $\\varphi:G\\to H$ 是群同态，$K=\\ker\\varphi$。则 $G/K\\cong\\operatorname{im}\\varphi$。\n\n**证明.** 定义 $\\bar\\varphi:G/K\\to\\operatorname{im}\\varphi$，$\\bar\\varphi(gK)=\\varphi(g)$。若 $gK=g'K$，则 $g^{-1}g'\\in K$，故 $\\varphi(g^{-1}g')=e$，即 $\\varphi(g)=\\varphi(g')$，所以 $\\bar\\varphi$ 良定义。它是同态：$\\bar\\varphi(gKg'K)=\\bar\\varphi(gg'K)=\\varphi(gg')=\\varphi(g)\\varphi(g')$。若 $\\bar\\varphi(gK)=e$，则 $g\\in K$，故 $gK=K$，因此单射；满射是定义。$\\square$\n\n第一同构定理说明：**同态的核记录了被“商掉”的信息，而像记录了保留的信息。** 例如 $\\mathbb Z/6\\mathbb Z\\to\\mathbb Z/2\\mathbb Z$，$k\\mapsto k\\bmod2$ 是满同态，核为 $\\{0,2,4\\}\\cong\\mathbb Z/3\\mathbb Z$，故 $(\\mathbb Z/6\\mathbb Z)/\\{0,2,4\\}\\cong\\mathbb Z/2\\mathbb Z$；又如符号同态 $\\operatorname{sgn}:S_n\\to\\{\\pm1\\}$ 的核为 $A_n$，故 $S_n/A_n\\cong\\mathbb Z/2\\mathbb Z$。\n\n## 群作用与轨道–稳定子\n\n> **定义（群作用）** 群 $G$ 在集合 $X$ 上的作用是一个映射 $G\\times X\\to X$，$(g,x)\\mapsto g\\cdot x$，满足 $e\\cdot x=x$ 与 $(gh)\\cdot x=g\\cdot(h\\cdot x)$。等价地，它是群同态 $\\rho:G\\to S_X$。\n\n常见作用：$D_4$ 作用在正方形的顶点或边上；$G$ 作用在自身上（左乘 $g\\cdot x=gx$）；$G$ 作用在自身上（共轭 $g\\cdot x=gxg^{-1}$）；$G$ 作用在左陪集 $G/H$ 上；$GL_n(F)$ 作用在 $F^n$ 上。\n\n对 $x\\in X$，轨道 $\\operatorname{Orb}(x)=\\{g\\cdot x:g\\in G\\}$，稳定子 $\\operatorname{Stab}(x)=\\{g\\in G:g\\cdot x=x\\}$。稳定子是子群；轨道构成 $X$ 的一个划分。\n\n> **轨道–稳定子定理** 存在双射 $G/\\operatorname{Stab}(x)\\to\\operatorname{Orb}(x)$，$g\\operatorname{Stab}(x)\\mapsto g\\cdot x$。因此 $|\\operatorname{Orb}(x)|=[G:\\operatorname{Stab}(x)]$；当 $G$ 有限时 $|G|=|\\operatorname{Orb}(x)|\\cdot|\\operatorname{Stab}(x)|$。\n\n证明只需检查良定义与单射：$g\\cdot x=g'\\cdot x\\iff g'^{-1}g\\in\\operatorname{Stab}(x)\\iff g\\operatorname{Stab}(x)=g'\\operatorname{Stab}(x)$。由此每个轨道大小都整除 $|G|$。\n\n**轨道计数（Burnside 引理）.** 记 $\\operatorname{Fix}(g)=\\{x\\in X:g\\cdot x=x\\}$，则轨道数等于\n$$\n\\frac1{|G|}\\sum_{g\\in G}|\\operatorname{Fix}(g)|.\n$$\n证明是双计数：考虑集合 $\\{(g,x):g\\cdot x=x\\}$。按 $g$ 数得到 $\\sum_g|\\operatorname{Fix}(g)|$；按 $x$ 数得到 $\\sum_x|\\operatorname{Stab}(x)|=\\sum_{\\text{轨道}\\ \\mathcal O}|\\mathcal O|\\cdot|\\operatorname{Stab}(x)|=\\sum_{\\mathcal O}|G|=|G|\\cdot(\\text{轨道数})$。这个技巧在计数染色、项链等问题时非常有力。\n\n**共轭作用与类方程.** 令 $G$ 共轭作用在自身上，$g\\cdot x=gxg^{-1}$。不动点恰为 $Z(G)$；$x$ 的轨道是共轭类，稳定子是中心化子 $C_G(x)=\\{g:gx=xg\\}$。于是\n$$\n|G|=|Z(G)|+\\sum_i[G:C_G(x_i)],\n$$\n其中 $x_i$ 取遍非中心共轭类的代表元。这就是类方程。\n\n若 $|G|=p^n$（$p$-群），非中心共轭类的大小 $[G:C_G(x_i)]$ 是 $p$ 的幂且大于 $1$，所以都被 $p$ 整除；而 $p\\mid|G|$，故 $p\\mid|Z(G)|$，从而 $Z(G)\\ne\\{e\\}$。这给出 $p$-群结构的第一条定理：**每个非平凡有限 $p$-群都有非平凡中心。** 由此可推出阶为 $p^2$ 的群交换（见练习）；这是用“不变量与计数”证明结构定理的典型例子。\n\n## Sylow 定理\n\n设 $|G|=p^am$，其中 $p$ 为素数、$p\\nmid m$。阶为 $p^a$ 的子群称为 Sylow $p$-子群；记 Sylow $p$-子群的个数为 $n_p$。\n\n> **Sylow 定理** 设 $|G|=p^am$，$p\\nmid m$。则：\n> 1. （存在性）$G$ 有 Sylow $p$-子群；\n> 2. （共轭性）任意两个 Sylow $p$-子群共轭；\n> 3. （计数）$n_p\\equiv1\\pmod p$，且 $n_p\\mid m$。更精确地，$n_p=[G:N_G(P)]$，其中 $P$ 是任一 Sylow $p$-子群。\n\n存在性通常用 Cauchy 定理或对 $|G|$ 归纳证明，这里从略。共轭性与计数可以用群作用给出简洁证明：\n\n- **共轭性**：取 Sylow $p$-子群 $P$，令 $Q$ 为任一 Sylow $p$-子群，$Q$ 左乘作用在 $G/P$ 上。轨道大小是 $p$ 的幂，而 $|G/P|=m$ 不被 $p$ 整除，所以至少有一个大小为 $1$ 的轨道 $gP$。这意味着 $QgP=gP$，即 $g^{-1}Qg\\subseteq P$。两边阶都是 $p^a$，故 $Q=gPg^{-1}$。\n- **计数公式**：由共轭性，$G$ 在 Sylow 子群集合上的共轭作用是传递的，稳定子是 $N_G(P)$，所以 $n_p=[G:N_G(P)]$。又 $P\\le N_G(P)$，故 $|N_G(P)|\\ge p^a$，从而 $n_p$ 整除 $|G|/p^a=m$。\n- **同余**：令 $P$ 共轭作用在所有 Sylow $p$-子群组成的集合 $X$ 上。不动点只有 $P$：若 $P$ 正规化 $Q$，则 $PQ$ 是 $p$-子群且包含阶为 $p^a$ 的 $Q$，由极大性 $PQ=Q$，于是 $P\\le Q$，从而 $P=Q$。其余轨道大小被 $p$ 整除，故 $n_p=|X|\\equiv1\\pmod p$。\n\n**应用 1：$15$ 阶群循环。** 设 $|G|=15=3\\cdot5$。由 Sylow，$n_5\\equiv1\\pmod5$、$n_5\\mid3$，故 $n_5=1$。设 $P_5$ 为唯一的 Sylow $5$-子群，它是正规的；取 Sylow $3$-子群 $P_3$。因为 $P_5\\trianglelefteq G$，乘积 $P_3P_5$ 是阶为 $3\\cdot5=15$ 的子群，等于 $G$。考虑 $P_3$ 对 $P_5$ 的共轭作用：$P_3\\to\\operatorname{Aut}(P_5)\\cong\\mathbb Z/4$，而 $3\\nmid4$，故作用平凡，即 $P_3$ 中心化 $P_5$。又 $P_3$ 与 $P_5$ 都是循环群，且 $G=P_3P_5$，所以 $P_3$ 与 $P_5$ 的元素两两交换，$G$ 是交换群，$G\\cong P_3\\times P_5\\cong\\mathbb Z/3\\mathbb Z\\times\\mathbb Z/5\\mathbb Z\\cong\\mathbb Z/15\\mathbb Z$。这里用到了 $|\\operatorname{Aut}(\\mathbb Z/p\\mathbb Z)|=p-1$。\n\n**应用 2：$A_4$ 没有 $6$ 阶子群。** $|A_4|=12$，$n_3\\equiv1\\pmod3$ 且 $n_3\\mid4$，故 $n_3=1$ 或 $4$。若 $n_3=1$，则 $P=\\langle(123)\\rangle$ 正规；但 $(124)(123)(124)^{-1}=(243)\\notin P$，而 $(124)\\in A_4$，矛盾。所以 $n_3=4$。若 $H\\le A_4$ 且 $|H|=6$，则 $[A_4:H]=2$，故 $H\\trianglelefteq A_4$。$H$ 有 Sylow $3$-子群 $P$，它也是 $A_4$ 的 Sylow $3$-子群；由 $H$ 正规，$P$ 的所有共轭都落在 $H$ 中，而由共轭性这些共轭穷尽了 $A_4$ 的全部 $4$ 个 Sylow $3$-子群。于是 $H$ 至少含有 $4\\cdot2=8$ 个 $3$ 阶元，与 $|H|=6$ 矛盾。所以 $A_4$ 没有 $6$ 阶子群，拉格朗日定理的逆命题确实不成立。\n\n## 例题\n\n**例 1（轨道–稳定子计数）** 正方形对称群 $D_4$（$8$ 个元素）作用在 $4$ 个顶点上。求顶点 $v$ 的稳定子与轨道，并验证轨道–稳定子公式。\n\n解：轨道是全部 $4$ 个顶点（旋转已把 $v$ 送到任意顶点），故 $|\\operatorname{Orb}(v)|=4$。稳定子是保持 $v$ 不动的对称：恒等与关于过 $v$ 的对角线的翻折，共 $2$ 个，即 $|\\operatorname{Stab}(v)|=2$。验证：$|G|=8=4\\cdot2$。轨道大小 $4$ 也整除 $8$。\n\n**例 2（用 Burnside 引理数染色）** 用红、蓝两色给正方形的四个顶点染色，若经过旋转或翻折后相同的染色视为同一种，有多少种本质不同的染色？\n\n解：顶点有标号，共有 $2^4=16$ 种染色。$D_4$（$8$ 个元素）作用在顶点标号上，诱导出在染色上的作用。旋转 $0^\\circ,90^\\circ,180^\\circ,270^\\circ$：不动染色数分别为 $16,2,4,2$（旋转 $90^\\circ/270^\\circ$ 时四个顶点颜色必须相同；旋转 $180^\\circ$ 时对顶点同色）。四种翻折：过对边中点的翻折各有 $2$ 对顶点互换，不动染色数为 $2^2=4$，共 $2$ 个；过对角线的翻折固定 $2$ 个顶点、交换另 $2$ 个顶点，不动染色数为 $2^3=8$，共 $2$ 个。由 Burnside 引理，轨道数为\n$$\\frac{16+2+4+2+4+4+8+8}{8}=\\frac{48}{8}=6.$$\n所以共有 $6$ 种本质不同的染色。这里“旋转或翻折后相同视为同一种”正是取 $D_4$ 的轨道；计算时群元必须恰好遍历 $D_4$ 的 $8$ 个元素，既不能漏掉翻折，也不能重复计数。\n\n## 常见误区与联系\n\n- **“正规就是封闭”**：正规性不是对乘法封闭（子群本来就对乘法封闭），而是“对共轭不变”。判断正规性应检查 $gNg^{-1}\\subseteq N$ 或左、右陪集相等，而不是只看乘法表。\n- **“商群的元素是子群中的元素”**：$G/N$ 的元素是陪集；$G/N$ 的阶是 $[G:N]$，不是 $|G|$。\n- **“$|G|=|\\operatorname{Orb}||\\operatorname{Stab}|$ 总是用乘法”**：对无限群要写成指数 $[G:\\operatorname{Stab}]$；对有限群才可写成乘法，且轨道大小必然整除 $|G|$。\n- **“Sylow 条件只需检查一个”**：$n_p$ 要同时满足 $n_p\\equiv1\\pmod p$ 与 $n_p\\mid m$；只检验一个会得到过宽的结论。\n- **联系**：第一同构定理是计算有限群、环的单位群、域的自同构群的基本工具；Sylow 定理是有限群结构理论的起点；群作用与 Burnside 引理是组合计数与表示论的入口。下一课将转向环与域，Sylow 定理在本课程后续的 Galois 理论中也会用于分析群的结构。",
      "checks": [
        {
          "type": "single",
          "question": "在 $S_3$ 中，下列子群中既是正规子群又是真子群的是？",
          "options": [
            "$\\langle(12)\\rangle$",
            "$\\langle(123)\\rangle$",
            "$\\langle(13)\\rangle$",
            "$\\langle(12),(13)\\rangle$"
          ],
          "answer": 1,
          "explanation": "$\\langle(123)\\rangle=A_3$ 的阶为 $3$，在 $S_3$ 中指数为 $2$，故正规且是真子群。$\\langle(12)\\rangle$ 不正规，因为 $(13)(12)(13)=(23)\\notin\\langle(12)\\rangle$；$\\langle(13)\\rangle$ 同理不正规；$\\langle(12),(13)\\rangle$ 生成整个 $S_3$，不是真子群。",
          "id": "abstract-algebra1-2--check-1"
        },
        {
          "type": "input",
          "question": "正方形对称群 $D_4$（$8$ 个元素）作用在 $4$ 个顶点上。一个顶点的稳定子的阶是多少？",
          "accepted": [
            "2"
          ],
          "placeholder": "输入一个正整数",
          "explanation": "旋转可以把一个顶点送到任意顶点，所以轨道大小为 $4$。由轨道–稳定子定理，$|G|=|\\operatorname{Orb}(v)|\\cdot|\\operatorname{Stab}(v)|$，即 $8=4\\cdot|\\operatorname{Stab}(v)|$，故稳定子的阶为 $2$（恒等与关于过该顶点的对角线的翻折）。",
          "id": "abstract-algebra1-2--check-2"
        },
        {
          "type": "single",
          "question": "设 $|G|=12$。由 Sylow 定理，Sylow $3$-子群的个数 $n_3$ 可能的取值是？",
          "options": [
            "只有 $1$",
            "$1$ 或 $4$",
            "$1$ 或 $2$",
            "$1$、$2$ 或 $4$"
          ],
          "answer": 1,
          "explanation": "Sylow 第三定理给出 $n_3\\equiv1\\pmod3$ 且 $n_3\\mid 4$。$4$ 的因子为 $1,2,4$，其中 $1\\equiv1\\pmod3$、$2\\equiv2\\pmod3$、$4\\equiv1\\pmod3$，故 $n_3=1$ 或 $4$。$A_4$ 的情形恰好取 $n_3=4$。",
          "id": "abstract-algebra1-2--check-3"
        },
        {
          "type": "multiple",
          "question": "设群 $G$ 有限，作用在集合 $X$ 上。以下哪些说法正确？",
          "options": [
            "每个轨道的大小都整除 $|G|$",
            "稳定子 $\\operatorname{Stab}(x)$ 是 $G$ 的子群",
            "每个轨道的大小都等于 $|G|$",
            "轨道–稳定子公式给出 $|\\operatorname{Orb}(x)|=[G:\\operatorname{Stab}(x)]$"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "稳定子对乘法、逆元封闭，是子群。由 $G/\\operatorname{Stab}(x)$ 到 $\\operatorname{Orb}(x)$ 的双射得轨道–稳定子公式，从而轨道大小是指数，整除 $|G|$。轨道大小不一定等于 $|G|$：若 $x$ 是不动点，轨道大小为 $1$，此时稳定子为整个 $G$。",
          "id": "abstract-algebra1-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $H$ 是群 $G$ 的子群。证明：若 $[G:H]=2$，则 $H$ 是 $G$ 的正规子群，即 $H\\trianglelefteq G$。",
          "hint": "比较左、右陪集。若 $g\\notin H$，左陪集 $gH$ 与右陪集 $Hg$ 都等于 $G\\setminus H$。",
          "solution": "由 $[G:H]=2$，$G$ 被分成 $2$ 个左陪集；因为 $H$ 本身是一个左陪集，另一个左陪集就是 $gH=G\\setminus H$（任取 $g\\notin H$）。同理，$H$ 也是右陪集，另一个右陪集为 $Hg=G\\setminus H$。\n\n现在验证 $gHg^{-1}=H$ 对所有 $g\\in G$ 成立。若 $g\\in H$，则 $gHg^{-1}=H$。若 $g\\notin H$，由上面 $gH=Hg=G\\setminus H$；两边右乘 $g^{-1}$ 得 $gHg^{-1}=H$。因此 $H$ 对共轭不变，$H\\trianglelefteq G$。\n\n等价地，也可直接验证左、右陪集相等：$g\\in H$ 时 $gH=H=Hg$；$g\\notin H$ 时 $gH$ 与 $Hg$ 都是不在 $H$ 中的元素全体，故相等。",
          "id": "abstract-algebra1-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明阶为 $30$ 的群不是单群（即它一定有非平凡的真正规子群）。",
          "hint": "假设 $G$ 是单群，则每个 Sylow 子群都不能唯一（否则就正规）。由 Sylow 定理列出 $n_5,n_3,n_2$ 的可能值，再数 $5$ 阶元与 $3$ 阶元的个数。",
          "solution": "设 $|G|=30=2\\cdot3\\cdot5$，反设 $G$ 是单群。由 Sylow 定理：\n- $n_5\\equiv1\\pmod5$，$n_5\\mid6$，故 $n_5=1$ 或 $6$；\n- $n_3\\equiv1\\pmod3$，$n_3\\mid10$，故 $n_3=1$ 或 $10$；\n- $n_2\\equiv1\\pmod2$，$n_2\\mid15$，故 $n_2\\in\\{1,3,5,15\\}$。\n\n若 $n_5=1$、$n_3=1$ 或 $n_2=1$，相应的 Sylow 子群唯一，因而正规且非平凡、非整个群，$G$ 不是单群，矛盾。因此只能有 $n_5=6$ 且 $n_3=10$（$n_2$ 是什么已不重要）。\n\n不同的 Sylow $5$-子群交集为 $\\{e\\}$（因为 $5$ 阶群的非单位元都是 $5$ 阶元，两个不同的 $5$ 阶子群不可能共享非单位元），所以 $G$ 中 $5$ 阶元的个数为 $n_5(5-1)=6\\cdot4=24$。同理，不同 Sylow $3$-子群交集为 $\\{e\\}$，$3$ 阶元个数为 $n_3(3-1)=10\\cdot2=20$。这两类元素阶不同，必不相交；再加上单位元，$G$ 至少已有 $24+20+1=45$ 个元素，与 $|G|=30$ 矛盾。\n\n所以 $30$ 阶群必有非平凡的真正规子群，不是单群。",
          "id": "abstract-algebra1-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $G$ 是阶为 $p^2$ 的群（$p$ 为素数）。用类方程证明 $G$ 是交换群。",
          "hint": "类方程中非中心共轭类的大小都是 $p$；由此先证 $p\\mid|Z(G)|$。若 $|Z(G)|=p$，则 $G/Z(G)$ 是 $p$ 阶循环群，从而 $G$ 交换，导出矛盾。",
          "solution": "由类方程\n$$|G|=|Z(G)|+\\sum_i[G:C_G(x_i)],$$\n其中 $x_i$ 取遍非中心共轭类的代表元。对每个非中心 $x_i$，$C_G(x_i)$ 是真子群（否则 $x_i$ 属于中心），且 $C_G(x_i)$ 包含 $x_i$，而 $x_i$ 的阶为 $p$ 或 $p^2$。若 $x_i$ 的阶为 $p^2$，则 $G=\\langle x_i\\rangle$ 交换，与 $x_i$ 非中心矛盾。故 $x_i$ 的阶为 $p$，于是 $|C_G(x_i)|\\ge p$，指数 $[G:C_G(x_i)]\\le p$。另一方面指数大于 $1$ 且整除 $p^2$，所以指数恰为 $p$。因此\n$$p^2=|Z(G)|+kp$$\n对某个整数 $k$ 成立，于是 $p\\mid|Z(G)|$。又 $\\{e\\}\\subseteq Z(G)$，故 $|Z(G)|\\in\\{p,p^2\\}$。\n\n若 $|Z(G)|=p^2$，则 $Z(G)=G$，$G$ 交换，结论成立。反设 $|Z(G)|=p$，则 $|G/Z(G)|=p$，故 $G/Z(G)$ 是 $p$ 阶群，从而是循环群。取 $x\\in G$ 使 $xZ(G)$ 生成 $G/Z(G)$。对任意 $g\\in G$，存在 $k\\in\\mathbb Z$ 与 $z\\in Z(G)$ 使 $g=x^kz$。由于 $z$ 与所有元素交换，任意 $g_1=x^{k_1}z_1$、$g_2=x^{k_2}z_2$ 满足\n$$g_1g_2=x^{k_1+k_2}z_1z_2=g_2g_1,$$\n故 $G$ 交换，于是 $Z(G)=G$，$|Z(G)|=p^2$，与 $|Z(G)|=p$ 矛盾。因此只能有 $|Z(G)|=p^2$，$G$ 是交换群。\n\n（这也说明了为什么阶为 $p^2$ 的群只有 $\\mathbb Z/p^2\\mathbb Z$ 与 $\\mathbb Z/p\\mathbb Z\\times\\mathbb Z/p\\mathbb Z$ 两种。）",
          "id": "abstract-algebra1-2--exercise-3"
        }
      ],
      "takeaways": [
        "正规子群是对共轭不变的子群，也是同态的核；商群 $G/N$ 的阶为 $[G:N]$，第一同构定理 $G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$ 是基本工具。",
        "群作用给出轨道–稳定子公式 $|\\operatorname{Orb}(x)|=[G:\\operatorname{Stab}(x)]$；Burnside 引理把轨道计数化为不动点计数。",
        "类方程把群阶分成中心与共轭类大小；非平凡有限 $p$-群的 center 非平凡，阶为 $p^2$ 的群交换。",
        "Sylow 定理：存在 $p^a$ 阶子群、彼此共轭、$n_p\\equiv1\\pmod p$ 且 $n_p\\mid m$，且 $n_p=[G:N_G(P)]$。",
        "Sylow 定理用于结构证明：$15$ 阶群必循环；$A_4$ 没有 $6$ 阶子群，说明拉格朗日定理的逆命题不成立。"
      ],
      "furtherReading": [
        {
          "title": "Abstract Algebra",
          "author": "David S. Dummit, Richard M. Foote",
          "note": "群作用、Sylow 定理与类方程章节系统且习题丰富，适合作为本课主教材。"
        },
        {
          "title": "Abstract Algebra: Theory and Applications",
          "author": "Thomas W. Judson",
          "note": "开放获取的本科抽象代数教材，Sylow 定理与群作用例子充分，适合补充练习与查阅。"
        },
        {
          "title": "Contemporary Abstract Algebra",
          "author": "Joseph A. Gallian",
          "note": "Sylow 定理与群作用的应用例子多，叙述较易读，适合自学时配合本课。"
        }
      ]
    },
    {
      "id": "abstract-algebra1-3",
      "courseId": "abstract-algebra-1",
      "order": 3,
      "title": "环、理想、多项式与域",
      "summary": "从整数与多项式的类比出发，建立环、整环、单位与零因子的语言；用理想与商环刻画素理想与极大理想，证明 F[x]/(f) 为域当且仅当 f 不可约，并用 Z[√-5] 展示唯一分解的失败。",
      "estimatedMinutes": 60,
      "objectives": [
        "能识别整环、域、单位与零因子，并判断 Z/nZ 何时为域。",
        "能验证理想、构造商环，用第一同构定理识别商环，并区分素理想与极大理想。",
        "能证明 F[x] 是主理想整环，并证明 F[x]/(f) 是域当且仅当 f 不可约。",
        "能用范数等不变量证明 Z[√-5] 不是唯一分解整环，并分清整环、UFD、PID 与域的关系。"
      ],
      "content": "## 从一个问题开始\n\n整数里我们熟悉“素因子分解唯一”：$12=2^2\\cdot3$，不计次序只有这一种分解。多项式能否类似地分解？在 $\\mathbb Z[\\sqrt{-5}]$ 中，\n$$\n6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5}),\n$$\n而四个因子都是不可约的，且彼此不相伴。唯一分解并不是“整环”的自动结论。本课引入环、理想、商环与多项式环的语言，回答三个问题：**什么环可以像整数一样做带余除法？什么样的理想能让商环成为域？$\\mathbb F[x]/(f)$ 什么时候是域？** 这些也是 Galois 理论中构造域扩张的基本工具。\n\n## 环、整环与域\n\n> **定义（环）** 环是一个集合 $R$ 带有加法与乘法：$(R,+)$ 是交换群，乘法满足结合律，且乘法对加法满足分配律。若乘法交换，称交换环；若存在乘法单位元 $1\\ne0$，称为含单位元的环。本课约定环都含单位元 $1\\ne0$，且此后主要讨论交换环。\n\n**例子。** $\\mathbb Z$、$\\mathbb Q$、$\\mathbb R$、$\\mathbb C$、$\\mathbb Z/n\\mathbb Z$、域 $F$ 上的多项式环 $F[x]$、高斯整数环 $\\mathbb Z[i]$、$\\mathbb Z[\\sqrt{-5}]=\\{a+b\\sqrt{-5}:a,b\\in\\mathbb Z\\}$ 都是交换环；矩阵环 $M_n(\\mathbb R)$ 一般非交换。\n\n**零因子与单位。** 若 $a,b\\ne0$ 但 $ab=0$，称 $a,b$ 为零因子。若 $u\\in R$ 有乘法逆元，称 $u$ 为单位，所有单位构成群 $R^\\times$。\n\n- **整环**：交换环，$1\\ne0$，且没有零因子。\n- **域**：交换环，$1\\ne0$，且每个非零元都是单位。\n\n例如 $\\mathbb Z$ 是整环但不是域；$\\mathbb Q,\\mathbb R,\\mathbb C,\\mathbb F_p$ 是域；$\\mathbb Z/6\\mathbb Z$ 不是整环（$2\\cdot3=0$）；$M_n(\\mathbb R)$（$n\\ge2$）有零因子。$\\mathbb Z/n\\mathbb Z$ 中，$a\\bmod n$ 是单位当且仅当 $\\gcd(a,n)=1$；对 $a\\not\\equiv0$，它是零因子当且仅当 $\\gcd(a,n)>1$。因此 $\\mathbb Z/n\\mathbb Z$ 是域当且仅当 $n$ 为素数。\n\n一个常用引理：**有限整环一定是域。** 对 $a\\ne0$，映射 $x\\mapsto ax$ 是单射（$ax=ay\\Rightarrow a(x-y)=0\\Rightarrow x=y$）；有限集合上的单射是满射，故存在 $x$ 使 $ax=1$。特别地，$\\mathbb F_p$ 是域，因为 $\\mathbb Z/p\\mathbb Z$ 是有限整环。\n\n## 理想与商环\n\n> **定义（理想）** 交换环 $R$ 的子集 $I$ 若满足：对加法封闭、包含 $0$、对加法取逆，并且对任意 $r\\in R$、$x\\in I$ 有 $rx\\in I$，则称 $I$ 为 $R$ 的理想。\n\n理想是“吸收乘法”的子集。例子：$n\\mathbb Z\\subseteq\\mathbb Z$；$(f)=\\{fg:g\\in F[x]\\}\\subseteq F[x]$；$(2,x)=\\{2g+xh:g,h\\in\\mathbb Z[x]\\}\\subseteq\\mathbb Z[x]$。理想正是环同态的核：若 $\\varphi:R\\to S$ 是环同态，则 $\\ker\\varphi$ 是理想；反之，理想 $I$ 给出商环 $R/I$，其元素是加法陪集 $r+I$，乘法 $(r+I)(s+I)=rs+I$ 良定义，当且仅当 $I$ 是理想。投影 $\\pi:R\\to R/I$ 是核为 $I$ 的满同态。\n\n> **第一同构定理（环）** 若 $\\varphi:R\\to S$ 是环同态，则 $R/\\ker\\varphi\\cong\\operatorname{im}\\varphi$。\n\n证明与群的情形完全相同：$\\bar\\varphi(r+\\ker\\varphi)=\\varphi(r)$ 良定义、是同态、核平凡且满射到像。\n\n在交换环中，理想与商环的性质有漂亮的对应：\n\n- $I$ 是**素理想**，若 $I\\ne R$ 且 $R/I$ 是整环；\n- $I$ 是**极大理想**，若 $I\\ne R$ 且 $R/I$ 是域。\n\n因为域一定是整环，极大理想一定是素理想，反之不然。例如在 $\\mathbb Z[x]$ 中，$(x)$ 是素理想但非极大：$\\mathbb Z[x]/(x)\\cong\\mathbb Z$ 是整环却不是域。而在 $\\mathbb Z$ 中，$(p)$（$p$ 为素数）既是素理想也是极大理想；$(6)$ 既不是素理想也不是极大理想。$\\mathbb Z[x]$ 中的 $(2,x)$ 是极大理想：映射 $\\mathbb Z[x]\\to\\mathbb F_2$，$f(x)\\mapsto f(0)\\bmod2$ 是满同态，核恰为 $(2,x)$，所以 $\\mathbb Z[x]/(2,x)\\cong\\mathbb F_2$ 是域。\n\n**$(2,x)$ 不是主理想。** 假设 $(2,x)=(f)$。由 $2\\in(f)$ 得 $f\\mid2$，故 $f\\in\\{\\pm1,\\pm2\\}$；由 $x\\in(f)$ 得 $f\\mid x$，故 $f\\in\\{\\pm1,\\pm x\\}$。两者同时成立只能是 $f=\\pm1$，于是 $(f)=\\mathbb Z[x]$；但 $1\\notin(2,x)$（因为 $\\mathbb Z[x]/(2,x)\\cong\\mathbb F_2\\ne0$），矛盾。所以 $(2,x)$ 不是主理想。这个例子说明：**唯一分解整环 $\\mathbb Z[x]$ 并不是主理想整环。**\n\n## 多项式环与域扩张的雏形\n\n设 $F$ 是域。对 $F[x]$ 有带余除法：对 $f,g\\in F[x]$、$g\\ne0$，存在唯一 $q,r\\in F[x]$ 使\n$$\nf=qg+r,\\qquad \\deg r<\\deg g.\n$$\n由此可得：$F[x]$ 的每个理想都是主理想（取 $I$ 中次数最低的非零元 $f$，再对任意 $g\\in I$ 作带余除法，余式仍在 $I$ 中而次数更低，故为零）。因此 $F[x]$ 是主理想整环（PID），从而是唯一分解整环（UFD）；同时可用辗转相除法求最大公因式并得到 Bézout 等式 $uf+vg=\\gcd(f,g)$。\n\n**根与因式。** $a\\in F$ 是 $f$ 的根（即 $f(a)=0$）当且仅当 $(x-a)\\mid f$；因此 $n$ 次非零多项式在域中至多有 $n$ 个根。对次数 $2$ 或 $3$ 的多项式，没有根就不可约；次数更高时这不再成立（例如 $x^4+1$ 在 $\\mathbb R$ 上无实根，却分解为 $(x^2+\\sqrt2x+1)(x^2-\\sqrt2x+1)$）。\n\n> **定理（商环作域）** 设 $F$ 是域，$f\\in F[x]$ 是非常数多项式。则 $F[x]/(f)$ 是域当且仅当 $f$ 在 $F[x]$ 中不可约。\n\n**证明.** 若 $f=gh$ 且 $\\deg g,\\deg h\\ge1$，则 $[g],[h]$ 在商环中都非零，但 $[g][h]=[f]=0$，商环有零因子，不是域。\n反之设 $f$ 不可约，$[g]\\ne0$。则 $f\\nmid g$。因为 $f$ 不可约，$\\gcd(f,g)$ 是 $f$ 的首一因式；它不可能是 $f$（否则 $f\\mid g$），故 $\\gcd(f,g)=1$。由 Bézout 等式存在 $u,v\\in F[x]$ 使 $uf+vg=1$；在商环中 $[v][g]=[1]$，所以每个非零元可逆。商环是交换环且 $1\\ne0$（因 $\\deg f\\ge1$），故为域。$\\square$\n\n当 $f$ 不可约时，$F$ 通过常数嵌入 $F[x]/(f)$，且 $[F[x]/(f):F]=\\deg f$；若 $\\alpha$ 是 $x$ 的像，则 $f(\\alpha)=0$ 且 $F[x]/(f)=F(\\alpha)$。这给出了构造域扩张的标准方法：\n\n- $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$：$x\\mapsto i$，核为 $(x^2+1)$，而 $x^2+1$ 在 $\\mathbb R$ 上不可约。\n- $\\mathbb F_2[x]/(x^2+x+1)\\cong\\mathbb F_4$：$x^2+x+1$ 在 $\\mathbb F_2$ 中无根（$0$ 与 $1$ 都不是根），故不可约；商环有 $4$ 个元素，是域。\n- $\\mathbb F_2[x]/(x^3+x+1)\\cong\\mathbb F_8$：$x^3+x+1$ 在 $\\mathbb F_2$ 中无根，次数为 $3$ 故不可约；商环有 $2^3=8$ 个元素。\n- $\\mathbb Q[x]/(x^2-2)\\cong\\mathbb Q(\\sqrt2)$：$x\\mapsto\\sqrt2$。\n\n**不可约性的一个实用判据（Eisenstein）.** 设 $f=a_nx^n+\\cdots+a_0\\in\\mathbb Z[x]$ 是本原多项式（系数最大公因数为 $1$）。若存在素数 $p$ 使 $p\\nmid a_n$、$p\\mid a_i$（$0\\le i<n$）且 $p^2\\nmid a_0$，则 $f$ 在 $\\mathbb Q[x]$ 中不可约。例如 $x^3-2$、$x^4-2$ 在 $p=2$ 时满足条件，故在 $\\mathbb Q$ 上不可约；$x^4+x^3+x^2+x+1$ 经代换 $x\\mapsto x+1$ 得 $x^4+5x^3+10x^2+10x+5$，在 $p=5$ 时适用，故它在 $\\mathbb Q$ 上也不可约。Eisenstein 判据只给出充分条件，不是必要条件。\n\n**环的层级.** 域 $\\subset$ 欧几里得整环 $\\subset$ 主理想整环 $\\subset$ 唯一分解整环 $\\subset$ 整环，这些包含关系都是严格的：$\\mathbb Z$ 是欧几里得整环、PID，却不是域；$\\mathbb Z[x]$ 是 UFD 不是 PID（见 $(2,x)$）；$\\mathbb Z[\\sqrt{-5}]$ 是整环但不是 UFD（见下面的例题）；而 $\\mathbb Z\\bigl[\\frac{1+\\sqrt{-19}}2\\bigr]$ 是 PID 却不是欧几里得整环（一个进阶的经典例子）。这里“欧几里得整环”指存在带余除法的整环，$F[x]$ 与 $\\mathbb Z[i]$ 都是欧几里得整环。\n\n## 例题\n\n**例 1（$\\mathbb Z/12\\mathbb Z$ 中的单位与零因子）** 求 $\\mathbb Z/12\\mathbb Z$ 的全部单位，并指出哪些非零元是零因子。\n\n解：$a$ 是单位当且仅当 $\\gcd(a,12)=1$，故单位为 $\\{1,5,7,11\\}$，共 $4$ 个（$=\\varphi(12)$）。非零非单位元 $2,3,4,6,8,9,10$ 都是零因子：$2\\cdot6=0$、$3\\cdot4=0$、$8\\cdot3=0$、$9\\cdot4=0$、$10\\cdot6=0$（在模 $12$ 意义下）。注意 $a$ 是单位与 $a$ 是零因子互斥；对 $\\mathbb Z/n\\mathbb Z$ 的非零元而言，两者恰好穷尽全部情形。\n\n**例 2（三个商环）** 说明 $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$ 与 $\\mathbb F_2[x]/(x^2+x+1)\\cong\\mathbb F_4$，并解释为什么 $\\mathbb F_4$ 的乘法群是 $3$ 阶循环群。\n\n解：映射 $\\mathbb R[x]\\to\\mathbb C$，$f\\mapsto f(i)$ 是满同态（$a+bi$ 是常数多项式的像），核为 $(x^2+1)$（因 $x^2+1$ 是 $i$ 在 $\\mathbb R$ 上的极小多项式，或直接做除法：$f=(x^2+1)q+r$ 且 $\\deg r\\le1$，$f(i)=0\\iff r=0$），故由第一同构定理 $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$。\n对第二式，由上面的定理，$K=\\mathbb F_2[x]/(x^2+x+1)$ 是域，且只有 $4$ 个元素（陪集由次数小于 $2$ 的多项式 $0,1,x,x+1$ 代表），记作 $\\mathbb F_4$。设 $\\alpha=[x]$，则 $\\alpha^2=\\alpha+1$，从而 $\\alpha^3=\\alpha(\\alpha+1)=\\alpha^2+\\alpha=(\\alpha+1)+\\alpha=1$；$\\alpha\\ne1$，故 $\\alpha$ 的阶为 $3$。$\\mathbb F_4^\\times=\\{1,\\alpha,\\alpha^2\\}$ 由 $\\alpha$ 生成，是 $3$ 阶循环群。\n\n**例 3（唯一分解的失败：$\\mathbb Z[\\sqrt{-5}]$）** 证明 $\\mathbb Z[\\sqrt{-5}]$ 不是唯一分解整环。\n\n解：对 $x=a+b\\sqrt{-5}$ 定义范数 $N(x)=a^2+5b^2$。它满足 $N(xy)=N(x)N(y)$，且 $N(x)=1$ 当且仅当 $x=\\pm1$，所以单位只有 $\\pm1$。考虑\n$$6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5}).$$\n逐项验证不可约性：\n- $N(2)=4$。若 $2=xy$ 且 $x,y$ 都非单位，则 $N(x),N(y)>1$ 且乘积为 $4$，只能都为 $2$；但 $a^2+5b^2=2$ 无整数解（$b=0$ 时 $a^2=2$；$|b|\\ge1$ 时 $a^2+5b^2\\ge5$）。故 $2$ 不可约。\n- $N(3)=9$。非平凡分解只能给出范数 $3$ 与 $3$ 两个因子，而 $a^2+5b^2=3$ 无整数解，故 $3$ 不可约。\n- $N(1\\pm\\sqrt{-5})=6$。非平凡分解只能给出范数 $2$ 与 $3$ 的因子，而这两种范数都没有元素，故 $1\\pm\\sqrt{-5}$ 都不可约。\n\n再验证两两不相伴：相伴即相差一个单位 $\\pm1$。$2$ 的相伴元是 $\\pm2$，$3$ 的相伴元是 $\\pm3$，而 $1\\pm\\sqrt{-5}$ 既不是 $\\pm2$ 也不是 $\\pm3$；又 $1+\\sqrt{-5}$ 与 $1-\\sqrt{-5}$ 不是相反数。因此 $6$ 有两种本质不同的不可约分解，$\\mathbb Z[\\sqrt{-5}]$ 不是 UFD。\n\n顺带可见 $2$ 是不可约元却不是素元：$2\\mid(1+\\sqrt{-5})(1-\\sqrt{-5})=6$，但 $(1\\pm\\sqrt{-5})/2$ 的系数不是整数，故 $2$ 不整除其中任何一个因子。在 UFD 中“不可约”与“素”等价，这里的失败正是唯一分解失效的根源。\n\n## 常见误区与联系\n\n- **“整环就是交换环”**：错。整环还要求 $1\\ne0$ 且无零因子。$\\mathbb Z/6\\mathbb Z$ 是含单位元的交换环，却不是整环。\n- **“$F[x]$ 中不可约等价于无根”**：只对次数 $2,3$ 成立；$x^4+1$ 在 $\\mathbb R[x]$ 中无根但可约。\n- **“$R/I$ 是域与 $R/I$ 是整环是一回事”**：前者要求 $I$ 极大，后者要求 $I$ 素；极大一定素，素未必极大（如 $\\mathbb Z[x]$ 中的 $(x)$）。\n- **“UFD 一定是 PID”**：错，$\\mathbb Z[x]$ 是反例。**“PID 一定是域”**也错，$\\mathbb Z$ 是反例。\n- **联系**：理想是同态的核，商环是“把 $I$ 变成零”的构造；$F[x]/(f)$ 给出简单域扩张，是 Galois 理论中分裂域与有限域构造的起点。数论中 $(p)$ 的分解、代数数论中整数环的理想分解，都是这里理想语言的延伸。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个环是整环但不是域？",
          "options": [
            "$\\mathbb Z/6\\mathbb Z$",
            "$\\mathbb Z$",
            "$\\mathbb Z/5\\mathbb Z$",
            "$\\mathbb F_2[x]/(x^2+x+1)$"
          ],
          "answer": 1,
          "explanation": "$\\mathbb Z$ 是交换含单位元环，$ab=0$ 在整数中推出 $a=0$ 或 $b=0$，故无零因子，是整环；但 $2$ 没有整数乘法逆元，所以不是域。$\\mathbb Z/6\\mathbb Z$ 有零因子 $2,3$（$2\\cdot3=0$）；$\\mathbb Z/5\\mathbb Z$ 是域；$\\mathbb F_2[x]/(x^2+x+1)$ 是 $4$ 元域 $\\mathbb F_4$。",
          "id": "abstract-algebra1-3--check-1"
        },
        {
          "type": "multiple",
          "question": "关于 $\\mathbb Z/12\\mathbb Z$，下列说法正确的有？",
          "options": [
            "它是整环",
            "它有零因子",
            "它的单位群有 $4$ 个元素",
            "每个非零元素都可逆"
          ],
          "answer": [
            1,
            2
          ],
          "explanation": "$12$ 不是素数，$\\mathbb Z/12\\mathbb Z$ 不是域也不是整环：$2\\cdot6=0$ 而 $2,6$ 都非零，所以它有零因子。单位恰为与 $12$ 互素的剩余类 $1,5,7,11$，共 $4$ 个。非零元 $2$ 不可逆，故第四项错误。",
          "id": "abstract-algebra1-3--check-2"
        },
        {
          "type": "single",
          "question": "在 $\\mathbb Z[x]$ 中，理想 $(2,x)$ 是？",
          "options": [
            "主理想但非极大理想",
            "极大理想，但不是主理想",
            "素理想但非极大理想",
            "既非素理想也非极大理想"
          ],
          "answer": 1,
          "explanation": "映射 $\\mathbb Z[x]\\to\\mathbb F_2$，$f\\mapsto f(0)\\bmod2$ 的核为 $(2,x)$，所以 $\\mathbb Z[x]/(2,x)\\cong\\mathbb F_2$ 是域，$(2,x)$ 是极大理想，从而是素理想。若 $(2,x)=(f)$，则由 $2\\in(f)$ 得 $f\\mid2$，故 $f\\in\\{\\pm1,\\pm2\\}$；由 $x\\in(f)$ 得 $f\\mid x$，故 $f\\in\\{\\pm1,\\pm x\\}$。两者同时成立只能是 $f=\\pm1$，于是 $(f)=\\mathbb Z[x]$，但 $1\\notin(2,x)$，矛盾。所以它不是主理想。",
          "id": "abstract-algebra1-3--check-3"
        },
        {
          "type": "input",
          "question": "$\\mathbb F_2[x]/(x^3+x+1)$ 有多少个元素？",
          "accepted": [
            "8",
            "八"
          ],
          "placeholder": "输入一个整数",
          "explanation": "$x^3+x+1$ 在 $\\mathbb F_2$ 中没有根（$x=0$ 与 $x=1$ 代入都非零），次数为 $3$，故不可约，商环是域。其余式为次数小于 $3$ 的多项式 $a+bx+cx^2$（$a,b,c\\in\\mathbb F_2$），共 $2^3=8$ 个。",
          "id": "abstract-algebra1-3--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求 $\\mathbb Z/12\\mathbb Z$ 的全部理想，并指出其中哪些是素理想、哪些是极大理想。",
          "hint": "理想是加法子群，而 $\\mathbb Z/12\\mathbb Z$ 的加法子群由 $12$ 的因子给出；再看各商环是否为整环或域。",
          "solution": "$\\mathbb Z/12\\mathbb Z$ 作为加法群是循环群，其子群为 $d\\mathbb Z/12\\mathbb Z$（$d\\mid12$），它们自动吸收乘法，所以就是全部理想：\n- $(1)=\\mathbb Z/12\\mathbb Z$；\n- $(2)=\\{0,2,4,6,8,10\\}$；\n- $(3)=\\{0,3,6,9\\}$；\n- $(4)=\\{0,4,8\\}$；\n- $(6)=\\{0,6\\}$；\n- $(0)$。\n\n分别看商环：$\\mathbb Z/12\\mathbb Z/(2)\\cong\\mathbb Z/2\\mathbb Z$ 是域；$(3)$ 的商为 $\\mathbb Z/3\\mathbb Z$，是域；$(4)$ 的商阶为 $4$，同构于 $\\mathbb Z/4\\mathbb Z$，有零因子；$(6)$ 的商同构于 $\\mathbb Z/6\\mathbb Z$，有零因子；$(0)$ 的商是 $\\mathbb Z/12\\mathbb Z$，不是整环；$(1)$ 的商是零环，按定义不是域也不是整环。\n\n所以素理想为 $(2)$ 与 $(3)$，极大理想也为 $(2)$ 与 $(3)$。在 $\\mathbb Z/12\\mathbb Z$ 中二者恰好重合；一般环中极大理想总是素理想，但素理想未必极大，例如 $\\mathbb Z[x]$ 中的 $(x)$。",
          "id": "abstract-algebra1-3--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $F$ 是域。证明 $F[x]$ 的每个理想都是主理想，即 $F[x]$ 是主理想整环。",
          "hint": "若 $I\\ne(0)$，取 $I$ 中次数最低的非零元 $f$。对任意 $g\\in I$ 作带余除法 $g=qf+r$，说明 $r=0$。",
          "solution": "设 $I\\subseteq F[x]$ 是理想。若 $I=(0)$，它由 $0$ 生成，是主理想。以下设 $I\\ne(0)$。选取 $I$ 中一个次数最低的非零多项式 $f$。\n\n首先 $(f)\\subseteq I$，因为 $f\\in I$ 且 $I$ 是理想。反过来，任取 $g\\in I$。由 $F[x]$ 中的带余除法，存在 $q,r\\in F[x]$ 使\n$$g=qf+r,\\qquad \\deg r<\\deg f.$$\n由于 $g\\in I$、$qf\\in I$，有 $r=g-qf\\in I$。若 $r\\ne0$，则 $r$ 是 $I$ 中次数比 $f$ 更低的非零多项式，与 $f$ 的选取矛盾。因此 $r=0$，即 $g=qf\\in(f)$。所以 $I\\subseteq(f)$，结合 $(f)\\subseteq I$ 得 $I=(f)$。\n\n因此每个理想都是主理想。这里用到了域 $F$ 上多项式环的带余除法；若换成正整数环 $\\mathbb Z$，同样论证也成立（$\\mathbb Z$ 是欧几里得整环）。注意这一结论不能推广到所有 UFD：$\\mathbb Z[x]$ 是 UFD，但 $(2,x)$ 不是主理想。",
          "id": "abstract-algebra1-3--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $R=\\mathbb Z[\\sqrt{-2}]=\\{a+b\\sqrt{-2}:a,b\\in\\mathbb Z\\}$，范数 $N(a+b\\sqrt{-2})=a^2+2b^2$。证明 $R$ 是欧几里得整环，从而是主理想整环与唯一分解整环。",
          "hint": "对 $\\alpha,\\beta\\in R$（$\\beta\\ne0$），写 $\\alpha/\\beta=u+v\\sqrt{-2}$，其中 $u,v\\in\\mathbb Q$；分别取最接近 $u,v$ 的整数 $m,n$，令 $q=m+n\\sqrt{-2}$。估计 $N(\\alpha-q\\beta)=N(\\beta)N(\\alpha/\\beta-q)$，其中 $(u-m)^2\\le 1/4$、$2(v-n)^2\\le 1/2$。",
          "solution": "先说明范数满足乘法性：对 $x=a+b\\sqrt{-2}$、$y=c+d\\sqrt{-2}$，直接展开得 $N(xy)=N(x)N(y)$。\n\n任取 $\\alpha,\\beta\\in R$ 且 $\\beta\\ne0$。在 $\\mathbb Q(\\sqrt{-2})$ 中写 $\\alpha/\\beta=u+v\\sqrt{-2}$（$u,v\\in\\mathbb Q$），取整数 $m,n$ 使 $|u-m|\\le\\tfrac12$、$|v-n|\\le\\tfrac12$，令 $q=m+n\\sqrt{-2}\\in R$。则\n$$N(\\alpha/\\beta-q)=(u-m)^2+2(v-n)^2\\le\\tfrac14+2\\cdot\\tfrac14=\\tfrac34<1.$$\n由范数的乘法性，\n$$N(\\alpha-q\\beta)=N(\\beta)N(\\alpha/\\beta-q)<N(\\beta).$$\n于是可写 $\\alpha=q\\beta+r$，其中 $r=\\alpha-q\\beta\\in R$，且 $r=0$ 或 $N(r)<N(\\beta)$。这正是 $R$ 上的带余除法，故 $R$ 是欧几里得整环。\n\n由欧几里得整环是主理想整环：若 $I\\ne(0)$ 是理想，取 $I$ 中范数最小的非零元 $d$；对任意 $a\\in I$ 作带余除法 $a=qd+r$，则 $r\\in I$ 且 $N(r)<N(d)$，故 $r=0$，即 $a\\in(d)$。于是 $I=(d)$。主理想整环是唯一分解整环，故 $R$ 是唯一分解整环。\n\n与 $\\mathbb Z[\\sqrt{-5}]$（不是唯一分解整环）对比：范数 $a^2+2b^2$ 允许上述舍入估计 $N(\\alpha/\\beta-q)\\le\\tfrac34<1$，而 $a^2+5b^2$ 在 $b=\\pm1$ 时至少为 $5$，无法用同样方式把任意商逼近到范数小于 $1$ 的整点。",
          "id": "abstract-algebra1-3--exercise-3"
        }
      ],
      "takeaways": [
        "整环是无零因子的交换含单位元环，域中每个非零元可逆；$\\mathbb Z/n\\mathbb Z$ 是域当且仅当 $n$ 为素数。",
        "理想是环同态的核；商环 $R/I$ 是整环当且仅当 $I$ 素，是域当且仅当 $I$ 极大（交换环）。",
        "$F[x]$ 是欧几里得整环，因而是主理想整环；$F[x]/(f)$ 是域当且仅当 $f$ 不可约，这是构造域扩张的基本方法。",
        "环的层级严格：$\\mathbb Z$ 是 PID 非域，$\\mathbb Z[x]$ 是 UFD 非 PID，$\\mathbb Z[\\sqrt{-5}]$ 是整环非 UFD。",
        "范数等不变量可以证明不可约性，并揭示唯一分解的失败；不可约元不一定是素元。"
      ],
      "furtherReading": [
        {
          "title": "Abstract Algebra",
          "author": "David S. Dummit, Richard M. Foote",
          "note": "环、理想、多项式与 UFD/PID 章节系统完整，适合作为本课主教材。"
        },
        {
          "title": "Algebra",
          "author": "Michael Artin",
          "note": "对环、多项式与域的动机讲解出色，适合作为第二视角。"
        },
        {
          "title": "A First Course in Abstract Algebra",
          "author": "John B. Fraleigh",
          "note": "入门友好，环与域的例题较多，适合先读相关章节再回到本课。"
        }
      ]
    },
    {
      "id": "number-theory-1",
      "courseId": "number-theory",
      "order": 1,
      "title": "整除、同余与模算术",
      "summary": "从整除与带余除法出发，讲清辗转相除、Bézout 等式、Euclid 引理与算术基本定理；系统讲解一次同余方程的解法、模逆与中国剩余定理，并配完整计算例题。",
      "estimatedMinutes": 55,
      "objectives": [
        "能使用欧几里得算法求最大公因数与 Bézout 系数，并判断线性不定方程的可解性。",
        "能计算模逆、解一次同余方程，并确定解数。",
        "能陈述并使用中国剩余定理，判断同余方程组的可解性与唯一性。",
        "能证明素数无穷多、Euclid 引理与算术基本定理等基本结论。"
      ],
      "content": "## 从一个问题开始\n\n如何求 $1234$ 与 $567$ 的最大公因数，而不把它们的所有因数逐一列出？如何判断 $12x\\equiv8\\pmod{20}$ 有没有解、有多少个解？给定“除以 $3$ 余 $2$、除以 $5$ 余 $3$、除以 $7$ 余 $2$”，能否唯一确定一个数？这些问题的共同结构是整除与余数。本课把它们组织成两套工具：**辗转相除法与 Bézout 等式**处理最大公因数；**同余与模算术**把无限整数折叠成有限环 $\\mathbb Z/n\\mathbb Z$，并在其上解一次同余方程、用中国剩余定理拼接条件。\n\n## 整除、最大公因数与欧几里得算法\n\n设 $a,b\\in\\mathbb Z$。若存在整数 $q$ 使 $b=aq$，称 $a$ 整除 $b$，记作 $a\\mid b$。整除有传递性；若 $a\\mid b$ 且 $a\\mid c$，则 $a\\mid(mb+nc)$ 对任意整数 $m,n$ 成立。\n\n**带余除法。** 对任意整数 $a$ 与正整数 $b$，存在唯一整数 $q,r$ 使\n$$a=bq+r,\\qquad 0\\le r<b.$$\n这是全部数论推理的算术基础：它把“除法”变成了“余数”范围内的有限问题。\n\n最大公因数 $d=\\gcd(a,b)$ 是同时整除 $a,b$ 的最大正整数。**Bézout 等式**断言存在整数 $x,y$ 使\n$$ax+by=\\gcd(a,b).$$\n它的证明与求法就是欧几里得算法：用带余除法写\n$$a=bq_0+r_1,\\quad b=r_1q_1+r_2,\\quad \\dots,\\quad r_{k-2}=r_{k-1}q_{k-1}+r_k,\\quad r_{k-1}=r_kq_k,$$\n则最后一个非零余数 $r_k=\\gcd(a,b)$；把等式逐层回代，就得到 $x,y$。$r_k$ 整除前两个余数并一路整除 $a,b$，而任何公因数都整除每个余数，所以它确实是最大公因数。\n\n由 Bézout 等式可推出 **Euclid 引理**：若素数 $p\\mid ab$，则 $p\\mid a$ 或 $p\\mid b$。若 $p\\nmid a$，则 $\\gcd(p,a)=1$，取 $px+ay=1$，乘 $b$ 得 $pbx+aby=b$，左边两项都被 $p$ 整除，故 $p\\mid b$。反复使用它，得到**算术基本定理**：每个 $n>1$ 可唯一地写成素数之积（不计次序）。存在性由归纳与“合数有素因子”得到；唯一性通过比较两个分解、用 Euclid 引理消去公共素因子完成。\n\n素数有无穷多个。若 $p_1,\\dots,p_k$ 是全部素数，令 $N=p_1\\cdots p_k+1$。$N>1$ 有素因子 $q$，但 $N\\equiv1\\pmod{p_i}$，所以 $q$ 不在列表中，矛盾。注意这个证明并不需要知道 $N$ 本身是否为素数，只用到“每个大于 $1$ 的整数有素因子”。\n\n线性不定方程 $ax+by=c$ 有整数解当且仅当 $\\gcd(a,b)\\mid c$。若 $(x_0,y_0)$ 是一个解，全部解为\n$$x=x_0+\\frac{b}{d}t,\\qquad y=y_0-\\frac{a}{d}t,\\qquad t\\in\\mathbb Z,$$\n其中 $d=\\gcd(a,b)$。这是因为通解与齐次方程 $a\\Delta x+b\\Delta y=0$ 的解相加，而齐次解由 $\\Delta x=(b/d)t$、$\\Delta y=-(a/d)t$ 给出。\n\n## 同余与模算术\n\n若 $n\\mid(a-b)$，称 $a$ 与 $b$ 模 $n$ 同余，记作 $a\\equiv b\\pmod n$。同余是等价关系；模 $n$ 的剩余类组成环 $\\mathbb Z/n\\mathbb Z$，加法与乘法都良定义。$a\\bmod n$ 可逆当且仅当 $\\gcd(a,n)=1$，可逆元的个数为 $\\varphi(n)$。\n\n> **定理（一次同余方程）** 设 $n>0$，$d=\\gcd(a,n)$。方程 $ax\\equiv b\\pmod n$ 有解当且仅当 $d\\mid b$；若有解，则模 $n$ 下恰有 $d$ 个解。\n\n**证明.** 若 $x_0$ 是解，则 $ax_0-b=kn$，故 $d\\mid ax_0$ 且 $d\\mid kn$，于是 $d\\mid b$。反之设 $d\\mid b$，令 $a=da'$、$b=db'$、$n=dn'$，则 $ax\\equiv b\\pmod n$ 等价于 $a'x\\equiv b'\\pmod{n'}$。由 $\\gcd(a',n')=1$，$a'$ 在模 $n'$ 下可逆，故 $x\\equiv(a')^{-1}b'\\pmod{n'}$ 有唯一的模 $n'$ 解类 $x_0$。把它写成模 $n$ 的剩余类，得到 $x_0,x_0+n',\\dots,x_0+(d-1)n'$，共 $d$ 个，且恰为全部解。$\\square$\n\n例如 $4x\\equiv2\\pmod6$：$d=2\\mid2$，两边除以 $2$ 得 $2x\\equiv1\\pmod3$，即 $x\\equiv2\\pmod3$，在模 $6$ 下有 $x\\equiv2,5$ 两个解。\n\n**中国剩余定理（CRT）.** 若 $n_1,\\dots,n_r$ 两两互素，则对任意整数 $a_1,\\dots,a_r$，同余方程组\n$$x\\equiv a_i\\pmod{n_i}\\quad(i=1,\\dots,r)$$\n在模 $N=n_1\\cdots n_r$ 下有唯一解。构造如下：令 $M_i=N/n_i$，则 $\\gcd(M_i,n_i)=1$；取 $y_i$ 使 $M_iy_i\\equiv1\\pmod{n_i}$，则\n$$x\\equiv\\sum_{i=1}^r a_iM_iy_i\\pmod N$$\n是解。事实上对模 $n_i$，当 $j\\ne i$ 时 $n_i\\mid M_j$，故只有第 $i$ 项留下，而 $a_iM_iy_i\\equiv a_i$。唯一性：若 $x,x'$ 都是解，则每个 $n_i$ 整除 $x-x'$，两两互素推出 $N\\mid(x-x')$。\n\n若 $n_i$ 不两两互素，CRT 不能直接使用：方程组有解当且仅当 $a_i\\equiv a_j\\pmod{\\gcd(n_i,n_j)}$ 对所有 $i,j$ 成立，此时解在模 $\\operatorname{lcm}(n_1,\\dots,n_r)$ 下唯一。例如 $x\\equiv1\\pmod2$、$x\\equiv0\\pmod4$ 不相容（奇偶性矛盾）；$x\\equiv1\\pmod2$、$x\\equiv1\\pmod4$ 则给出 $x\\equiv1\\pmod4$。\n\n## 例题\n\n**例 1（辗转相除与 Bézout 等式）** 求 $\\gcd(1071,462)$，并求整数 $x,y$ 使 $1071x+462y=\\gcd(1071,462)$。\n\n解：作辗转相除：\n$$1071=2\\cdot462+147,\\qquad 462=3\\cdot147+21,\\qquad 147=7\\cdot21+0.$$\n最后一个非零余数是 $21$，故 $\\gcd(1071,462)=21$。回代：\n$$21=462-3\\cdot147=462-3(1071-2\\cdot462)=7\\cdot462-3\\cdot1071.$$\n所以可取 $x=-3$、$y=7$，验证 $1071\\cdot(-3)+462\\cdot7=-3213+3234=21$。\n\n**例 2（模逆与一次同余方程）** 求 $17^{-1}\\pmod{43}$，并解 $12x\\equiv8\\pmod{20}$。\n\n解：对 $43$ 与 $17$ 作辗转相除：\n$$43=2\\cdot17+9,\\quad 17=1\\cdot9+8,\\quad 9=1\\cdot8+1.$$\n回代得\n$$1=9-8=9-(17-9)=2\\cdot9-17=2(43-2\\cdot17)-17=2\\cdot43-5\\cdot17.$$\n故 $-5\\cdot17\\equiv1\\pmod{43}$，即 $17^{-1}\\equiv-5\\equiv38\\pmod{43}$，验证 $17\\cdot38=646=15\\cdot43+1$。\n\n对 $12x\\equiv8\\pmod{20}$：$d=\\gcd(12,20)=4\\mid8$，故有解。两边除以 $4$ 得 $3x\\equiv2\\pmod5$。$3$ 模 $5$ 的逆为 $2$（$3\\cdot2=6\\equiv1$），故 $x\\equiv4\\pmod5$。在模 $20$ 下解为 $x\\equiv4,9,14,19\\pmod{20}$，恰好 $4=\\gcd(12,20)$ 个。代回验证：$12\\cdot4=48\\equiv8$，$12\\cdot9=108\\equiv8$，$12\\cdot14=168\\equiv8$，$12\\cdot19=228\\equiv8$。\n\n**例 3（中国剩余定理）** 解同余方程组\n$$x\\equiv2\\pmod3,\\qquad x\\equiv3\\pmod5,\\qquad x\\equiv2\\pmod7.$$\n\n解：$3,5,7$ 两两互素，$N=105$。分别计算 $M_1=35$、$M_2=21$、$M_3=15$。\n模 $3$：$35\\equiv2$，$2^{-1}\\equiv2$，取 $y_1=2$；\n模 $5$：$21\\equiv1$，取 $y_2=1$；\n模 $7$：$15\\equiv1$，取 $y_3=1$。\n于是\n$$x\\equiv2\\cdot35\\cdot2+3\\cdot21\\cdot1+2\\cdot15\\cdot1=140+63+30=233\\equiv23\\pmod{105}.$$\n验证：$23\\equiv2\\pmod3$，$23\\equiv3\\pmod5$，$23\\equiv2\\pmod7$。所以唯一解为 $x\\equiv23\\pmod{105}$。\n\n## 常见误区与联系\n\n- **同余式不能随意约去因子。** 由 $ac\\equiv bc\\pmod n$ 推出 $a\\equiv b\\pmod n$ 需要 $\\gcd(c,n)=1$。例如 $2\\cdot3\\equiv2\\cdot0\\pmod6$，但 $3\\not\\equiv0\\pmod6$。一般地，若 $d=\\gcd(c,n)$，只能推出 $a\\equiv b\\pmod{n/d}$。\n- **“$ax\\equiv b\\pmod n$ 要么无解要么唯一”**：错。有解时有 $\\gcd(a,n)$ 个解，不是唯一一个。\n- **CRT 的互素条件是本质的。** 丢掉它可能无解，也可能有多个解；一般情形的判据是两两相容条件 $a_i\\equiv a_j\\pmod{\\gcd(n_i,n_j)}$。\n- **整除的符号与零**：$\\gcd$ 取正值；$a\\mid0$ 对一切 $a$ 成立，但 $0\\mid b$ 只在 $b=0$ 时成立。\n- **联系**：$\\mathbb Z/n\\mathbb Z$ 是抽象代数中商环的原型；欧拉定理与费马小定理将在下一课用单位群和拉格朗日定理重新解释；Bézout 等式与模逆是 RSA 等公钥密码算法的计算基础。这里学到的“带余除法—最大公因数—互素—同余”链条，会在多项式环 $F[x]$ 中几乎原样重现。",
      "checks": [
        {
          "type": "single",
          "question": "设 $a,b,n$ 为正整数，$d=\\gcd(a,n)$。同余方程 $ax\\equiv b\\pmod n$ 有解，当且仅当？",
          "options": [
            "$d\\mid b$",
            "$a\\mid b$",
            "$n\\mid b$",
            "$\\gcd(a,b)=1$"
          ],
          "answer": 0,
          "explanation": "若 $ax\\equiv b\\pmod n$，则 $d\\mid ax$ 且 $d\\mid n$，所以 $d\\mid b$。反之若 $d\\mid b$，两边除以 $d$ 得到模 $n/d$ 下系数与模数互素的同余方程，可用模逆求解。例如 $4x\\equiv2\\pmod6$ 中 $d=2\\mid2$，有解；$4x\\equiv1\\pmod6$ 中 $d=2\\nmid1$，无解。$a\\mid b$、$n\\mid b$、$\\gcd(a,b)=1$ 都不是必要条件或不是正确判据。",
          "id": "number-theory-1--check-1"
        },
        {
          "type": "input",
          "question": "求 $7x\\equiv1\\pmod{17}$ 在模 $17$ 下的解 $x$。",
          "accepted": [
            "5",
            "+5"
          ],
          "placeholder": "输入 $0$ 到 $16$ 之间的整数",
          "explanation": "$7\\cdot5=35=2\\cdot17+1$，所以 $7\\cdot5\\equiv1\\pmod{17}$，即 $x\\equiv5\\pmod{17}$。也可用扩展欧几里得算法求逆：$17=2\\cdot7+3$，$7=2\\cdot3+1$，回代得 $1=7-2(17-2\\cdot7)=5\\cdot7-2\\cdot17$。",
          "id": "number-theory-1--check-2"
        },
        {
          "type": "input",
          "question": "解同余方程组 $x\\equiv1\\pmod3$，$x\\equiv2\\pmod5$，$x\\equiv3\\pmod7$，求 $0\\le x<105$ 内的解 $x$。",
          "accepted": [
            "52"
          ],
          "placeholder": "输入一个整数",
          "explanation": "先用前两式：$x\\equiv1\\pmod3$ 且 $x\\equiv2\\pmod5$ 给出 $x\\equiv7\\pmod{15}$。设 $x=7+15k$，代入 $x\\equiv3\\pmod7$ 得 $k\\equiv3\\pmod7$，故 $x\\equiv7+15\\cdot3=52\\pmod{105}$。验证：$52\\equiv1\\pmod3$，$52\\equiv2\\pmod5$，$52\\equiv3\\pmod7$。",
          "id": "number-theory-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于模算术，以下说法正确的有？",
          "options": [
            "若 $ac\\equiv bc\\pmod n$ 且 $\\gcd(c,n)=1$，则 $a\\equiv b\\pmod n$",
            "若 $ac\\equiv bc\\pmod n$，则总有 $a\\equiv b\\pmod n$",
            "同余关系是等价关系",
            "若 $ax\\equiv b\\pmod n$ 有解，则模 $n$ 下恰有 $\\gcd(a,n)$ 个解",
            "若 $p$ 为素数，则 $\\mathbb Z/p\\mathbb Z$ 的每个非零元都可逆"
          ],
          "answer": [
            0,
            2,
            3,
            4
          ],
          "explanation": "第一项中 $c$ 在模 $n$ 下可逆，两边乘 $c^{-1}$ 即得；第二项错误，例如 $2\\cdot3\\equiv2\\cdot0\\pmod6$ 而 $3\\not\\equiv0\\pmod6$。同余的定义 $n\\mid(a-b)$ 直接给出自反、对称、传递。一次同余方程在可解时恰有 $\\gcd(a,n)$ 个解。模素数的非零剩余类与 $p$ 互素，故都可逆。",
          "id": "number-theory-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用辗转相除法求 $\\gcd(1234,567)$，并求整数 $x,y$ 使 $1234x+567y=1$。",
          "hint": "依次作带余除法，记录每一步的余数；再从最后一个非零余数 $1$ 向上回代。",
          "solution": "作辗转相除：\n$$1234=2\\cdot567+100,$$\n$$567=5\\cdot100+67,$$\n$$100=1\\cdot67+33,$$\n$$67=2\\cdot33+1,$$\n$$33=33\\cdot1+0.$$\n最后一个非零余数是 $1$，故 $\\gcd(1234,567)=1$，即 $1234$ 与 $567$ 互素。\n\n回代：\n$$1=67-2\\cdot33=67-2(100-67)=3\\cdot67-2\\cdot100$$\n$$=3(567-5\\cdot100)-2\\cdot100=3\\cdot567-17\\cdot100$$\n$$=3\\cdot567-17(1234-2\\cdot567)=37\\cdot567-17\\cdot1234.$$\n所以可取 $x=-17$、$y=37$。验证：$37\\cdot567-17\\cdot1234=20979-20978=1$。",
          "id": "number-theory-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "解同余方程组 $x\\equiv1\\pmod4$，$x\\equiv2\\pmod5$，$3x\\equiv5\\pmod7$，并求模 $140$ 下的唯一解。",
          "hint": "先把第三式化为 $x\\equiv\\cdots\\pmod7$；前两式模 $4,5$ 互素，可先合并为模 $20$ 的一个条件，再与模 $7$ 的条件合并。",
          "solution": "先化简第三式：$3$ 在模 $7$ 下的逆为 $5$（$3\\cdot5=15\\equiv1$），故 $3x\\equiv5\\pmod7$ 等价于 $x\\equiv5\\cdot5=25\\equiv4\\pmod7$。\n\n合并前两式：$x\\equiv1\\pmod4$、$x\\equiv2\\pmod5$。模 $20$ 下检验 $1,5,9,13,17$ 中满足 $x\\equiv2\\pmod5$ 的是 $17$，故 $x\\equiv17\\pmod{20}$。\n\n令 $x=17+20k$，代入 $x\\equiv4\\pmod7$：因为 $17\\equiv3$、$20\\equiv6\\equiv-1\\pmod7$，得\n$$3-k\\equiv4\\pmod7\\iff k\\equiv-1\\equiv6\\pmod7.$$\n故 $k=6+7t$，$x=17+20(6+7t)=137+140t$，即\n$$x\\equiv137\\pmod{140}.$$\n检验：$137=4\\cdot34+1$，$137=5\\cdot27+2$，$137=7\\cdot19+4$，且 $3\\cdot137=411=7\\cdot58+5\\equiv5\\pmod7$。因此最小非负解为 $137$，模 $140$ 唯一；由 $4,5,7$ 两两互素及 CRT，这也在意料之中。",
          "id": "number-theory-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明：形如 $4k+3$ 的素数有无穷多个。",
          "hint": "反设这样的素数只有有限个 $p_1,\\dots,p_k$，构造 $N=4p_1\\cdots p_k-1$。证明 $N$ 至少有一个模 $4$ 余 $3$ 的素因子，且它不在列表中。",
          "solution": "反设形如 $4k+3$ 的素数只有有限个，记为 $p_1,\\dots,p_k$。令\n$$N=4p_1p_2\\cdots p_k-1.$$\n则 $N>1$ 且 $N\\equiv-1\\equiv3\\pmod4$。由算术基本定理，$N$ 可分解为素数之积；$N$ 是奇数，故其素因子都是奇素数，即都模 $4$ 余 $1$ 或 $3$。\n\n若 $N$ 的所有素因子都模 $4$ 余 $1$，则它们的乘积也模 $4$ 余 $1$，与 $N\\equiv3\\pmod4$ 矛盾。因此 $N$ 至少有一个素因子 $q\\equiv3\\pmod4$。由假设，$q$ 必等于某个 $p_i$。但 $N=4p_1\\cdots p_k-1\\equiv-1\\pmod{p_i}$，所以 $p_i\\nmid N$，与 $p_i=q\\mid N$ 矛盾。\n\n因此假设不成立，模 $4$ 余 $3$ 的素数有无穷多个。这个证明与 Euclid 关于素数无穷多的证明结构相同：先假设有限，再构造一个不被列表中任何素数整除的新数，用素因子分解得到矛盾。",
          "id": "number-theory-1--exercise-3"
        }
      ],
      "takeaways": [
        "带余除法是数论的算术基础；欧几里得算法同时给出最大公因数与 Bézout 系数。",
        "Euclid 引理推出算术基本定理；素数无穷多可用“构造新数 $p_1\\cdots p_k+1$”证明。",
        "一次同余方程 $ax\\equiv b\\pmod n$ 有解当且仅当 $\\gcd(a,n)\\mid b$，有解时恰有 $\\gcd(a,n)$ 个解。",
        "同余式约去因子需要该因子与模数互素；这是最常见的代数错误来源。",
        "中国剩余定理在模数两两互素时给出模乘积唯一的解；一般情形的判据是两两相容条件。"
      ],
      "furtherReading": [
        {
          "title": "Elementary Number Theory",
          "author": "David M. Burton",
          "note": "初等数论的标准入门教材，整除、同余与 CRT 章节例子丰富，适合配合本课。"
        },
        {
          "title": "Elementary Number Theory and Its Applications",
          "author": "Kenneth H. Rosen",
          "note": "强调计算与应用，同余、模逆与 CRT 的算法和习题多，适合自学者练习。"
        },
        {
          "title": "An Introduction to the Theory of Numbers",
          "author": "Ivan Niven, Herbert S. Zuckerman, Hugh L. Montgomery",
          "note": "经典教材，证明严谨，适合在完成本课后补强整除与同余的理论细节。"
        }
      ]
    },
    {
      "id": "number-theory-2",
      "courseId": "number-theory",
      "order": 2,
      "title": "费马–欧拉、二次剩余与数论函数",
      "summary": "讲清 Fermat 小定理、Euler 定理与 Wilson 定理及其证明，引入乘法阶、原根、Legendre 符号与二次互反律；系统处理 Euler、除数、因数和函数与 Möbius 反演，并配降幂、互反律与计数例题。",
      "estimatedMinutes": 60,
      "objectives": [
        "能陈述并证明 Fermat 小定理、Euler 定理，并用它们计算大指数模幂。",
        "能判断原根是否存在、计算乘法阶，并用 Euler 判别法与二次互反律计算 Legendre 符号。",
        "能计算 φ、τ、σ 等积性函数，并运用 Möbius 反演推导与验证恒等式。",
        "能识别同余、互反律与积性函数计算中的常见错误条件。"
      ],
      "content": "## 从一个问题开始\n\n如何快速算出 $7^{2026}$ 的末两位？如何判断 $x^2\\equiv17\\pmod{23}$ 是否有解？如何精确计算不超过 $n$ 且与 $n$ 互素的整数个数？三个问题分别通向 Fermat–Euler 定理、二次剩余理论和数论函数。它们的共同主题是：**模 $n$ 的乘法结构比加法结构微妙得多**；而且一旦用群的语言看，许多结论都变成“群阶”与“生成元”的问题。\n\n## Fermat 小定理与 Euler 定理\n\n> **Fermat 小定理** 设 $p$ 为素数，$a$ 为整数且 $p\\nmid a$，则 $a^{p-1}\\equiv1\\pmod p$。对任意整数 $a$，有 $a^p\\equiv a\\pmod p$。\n\n**证明.** 把 $a$ 乘以 $1,2,\\dots,p-1$，得到的剩余类仍是 $1,2,\\dots,p-1$ 的一个排列（若 $ar\\equiv ar'\\pmod p$，因 $a$ 可逆得 $r\\equiv r'$）。设 $P=(p-1)!$，则\n$$a^{p-1}P\\equiv P\\pmod p.$$\n$P$ 与 $p$ 互素，两边约去得 $a^{p-1}\\equiv1$。最后一句由 $p\\mid a$ 时显然、$p\\nmid a$ 时两边乘 $a$ 得到。群论的语言更简洁：$(\\mathbb Z/p\\mathbb Z)^\\times$ 是 $p-1$ 阶群，由拉格朗日定理，每个元素的阶都整除 $p-1$。\n\n> **Euler 定理** 设 $n>0$，$\\gcd(a,n)=1$，则 $a^{\\varphi(n)}\\equiv1\\pmod n$。\n\n证明只需对单位群 $(\\mathbb Z/n\\mathbb Z)^\\times$ 用拉格朗日定理：它的阶是 $\\varphi(n)$。Fermat 小定理是 $n=p$ 的特例。\n\n**Euler 函数的计算。** 若 $n=\\prod p_i^{e_i}$，则\n$$\\varphi(n)=n\\prod_i\\left(1-\\frac1{p_i}\\right)=\\prod_i p_i^{e_i-1}(p_i-1).$$\n理由：由中国剩余定理，$\\mathbb Z/n\\mathbb Z\\cong\\prod_i\\mathbb Z/p_i^{e_i}\\mathbb Z$，单位群也相应地分解，所以 $\\varphi$ 是积性函数；对 $p^e$，$1$ 到 $p^e$ 中与 $p^e$ 不互素的恰是 $p$ 的倍数，共 $p^{e-1}$ 个，故 $\\varphi(p^e)=p^e-p^{e-1}=p^{e-1}(p-1)$。\n\n**例：** $7^{2026}\\pmod{100}$。因为 $\\gcd(7,100)=1$ 且 $\\varphi(100)=40$，由 Euler 定理 $7^{40}\\equiv1\\pmod{100}$。又 $2026=40\\cdot50+26$，所以\n$$7^{2026}\\equiv7^{26}=7^2(7^4)^6\\pmod{100}.$$\n而 $7^4=2401\\equiv1\\pmod{100}$，故 $7^{2026}\\equiv49\\pmod{100}$。\n\n**Wilson 定理.** 若 $p$ 为素数，则 $(p-1)!\\equiv-1\\pmod p$。证明：把 $1,\\dots,p-1$ 中每个数 $a$ 与它的逆 $a^{-1}$ 配对。$a=a^{-1}$ 当且仅当 $a^2\\equiv1\\pmod p$，即 $a\\equiv\\pm1$；其余元素成对出现，每对之积为 $1$。所以 $(p-1)!\\equiv1\\cdot(p-1)\\equiv-1\\pmod p$。反过来，若 $n>4$ 为合数，则 $n\\mid(n-1)!$：写 $n=ab$ 且 $1<a\\le b<n$；若 $a<b$，则 $a,b$ 都出现在 $(n-1)!$ 的因子中；若 $a=b>2$，则 $a$ 与 $2a<n$ 都出现在 $(n-1)!$ 中。于是不可能有 $(n-1)!\\equiv-1\\pmod n$；$n=4$ 时 $3!=6\\equiv2\\not\\equiv-1$。因此 Wilson 定理的逆命题也给出素数的刻画（$n>1$ 时）。\n\n## 乘法阶、原根与二次剩余\n\n设 $\\gcd(a,n)=1$。使 $a^k\\equiv1\\pmod n$ 的最小正整数 $k$ 称为 $a$ 模 $n$ 的阶，记作 $\\operatorname{ord}_n(a)$。由拉格朗日定理，$\\operatorname{ord}_n(a)\\mid\\varphi(n)$。若 $\\operatorname{ord}_n(a)=\\varphi(n)$，称 $a$ 为模 $n$ 的原根；等价地，$(\\mathbb Z/n\\mathbb Z)^\\times$ 由 $a$ 生成，是循环群。\n\n原根并不总是存在：$(\\mathbb Z/n\\mathbb Z)^\\times$ 循环当且仅当 $n=1,2,4,p^k,2p^k$，其中 $p$ 为奇素数。例如模 $7$ 时 $3$ 是原根（$3^1,3^2,\\dots,3^6\\equiv3,2,6,4,5,1$）；模 $8$ 的单位只有 $1,3,5,7$，每个的平方都是 $1$，没有 $4$ 阶元，故无原根。这个存在性定理的完整证明需要一些群论与数论工具，本课只陈述并会用；这里要记住的是：**“有原根”不是普遍现象。**\n\n**二次剩余。** 设 $p$ 为奇素数，$a$ 与 $p$ 互素。若存在 $x$ 使 $x^2\\equiv a\\pmod p$，称 $a$ 为模 $p$ 的二次剩余，否则称为二次非剩余。Legendre 符号定义为\n$$\\left(\\frac ap\\right)=\\begin{cases}1,&a\\text{ 是二次剩余},\\\\-1,&a\\text{ 是二次非剩余},\\\\0,&p\\mid a.\\end{cases}$$\n**Euler 判别法**：$a^{(p-1)/2}\\equiv\\left(\\frac ap\\right)\\pmod p$。若 $a\\equiv x^2$，则 $a^{(p-1)/2}=x^{p-1}\\equiv1$；若 $a$ 是非剩余，取模 $p$ 的原根 $g$ 并写 $a\\equiv g^k$（$k$ 为奇数），则 $a^{(p-1)/2}\\equiv g^{k(p-1)/2}\\equiv-1$。于是模 $p$ 的非零剩余类中恰有 $(p-1)/2$ 个二次剩余（$x^2$ 与 $(-x)^2$ 相同）。\n\nLegendre 符号对分子是积性的，且 $\\left(\\frac{a^2}{p}\\right)=1$。**二次互反律**（Gauss）断言：对不同的奇素数 $p,q$，\n$$\\left(\\frac pq\\right)\\left(\\frac qp\\right)=(-1)^{\\frac{(p-1)(q-1)}4}.$$\n补充公式为\n$$\\left(\\frac{-1}{p}\\right)=(-1)^{(p-1)/2},\\qquad \\left(\\frac 2p\\right)=(-1)^{(p^2-1)/8}.$$\n互反律把“模大素数是否为平方”化为“模小素数是否为平方”，是二次剩余计算的核心。例如\n$$\\left(\\frac{17}{23}\\right)=\\left(\\frac{23}{17}\\right)=\\left(\\frac6{17}\\right)=\\left(\\frac2{17}\\right)\\left(\\frac3{17}\\right)=1\\cdot\\left(\\frac{17}{3}\\right)=\\left(\\frac23\\right)=-1,$$\n其中 $\\left(\\frac{23}{17}\\right)=\\left(\\frac6{17}\\right)$、$\\left(\\frac{17}{3}\\right)=\\left(\\frac23\\right)$ 分别用了“分子可模分母约化”与互反律（$17\\equiv1\\pmod4$ 时无需变号；$3$ 与 $17$ 互反时也无需变号，因为 $17\\equiv1\\pmod4$）。这里用到了 $\\left(\\frac2{17}\\right)=1$（$17\\equiv1\\pmod8$）。也可用 Euler 判别法直接验证：$17^{11}\\equiv-1\\pmod{23}$（$17^2\\equiv13$，$17^4\\equiv8$，$17^8\\equiv18$，故 $17^{11}\\equiv18\\cdot13\\cdot17\\equiv4\\cdot17\\equiv-1$）。\n\n## 数论函数与 Möbius 反演\n\n一个函数 $f:\\mathbb Z_{>0}\\to\\mathbb C$ 若满足 $f(1)=1$ 且对 $\\gcd(m,n)=1$ 有 $f(mn)=f(m)f(n)$，称为积性函数。Euler 函数 $\\varphi$、除数函数 $\\tau(n)$（正因数个数）、因数和函数 $\\sigma(n)$ 都是积性的。若 $n=\\prod p_i^{e_i}$，则\n$$\\tau(n)=\\prod_i(e_i+1),\\qquad \\sigma(n)=\\prod_i\\frac{p_i^{e_i+1}-1}{p_i-1}.$$\n注意积性只对互素的因子成立：$\\tau(4)=3$，而 $\\tau(2)\\tau(2)=4$。\n\n**Dirichlet 卷积**定义为\n$$(f*g)(n)=\\sum_{d\\mid n}f(d)g(n/d).$$\n它有交换律、结合律，以 $\\varepsilon$（$\\varepsilon(1)=1$，其余为 $0$）为单位元；若 $f,g$ 积性，则 $f*g$ 也积性。取 $1(n)=1$，则 $\\sigma=\\operatorname{id}*1$，$\\tau=1*1$。\n\n**Möbius 函数**定义为 $\\mu(1)=1$；若 $n$ 含平方因子则 $\\mu(n)=0$；若 $n=p_1\\cdots p_r$ 为 $r$ 个不同素数之积，则 $\\mu(n)=(-1)^r$。关键恒等式是\n$$\\mu*1=\\varepsilon,\\qquad\\text{即}\\quad\\sum_{d\\mid n}\\mu(d)=\\begin{cases}1,&n=1,\\\\0,&n>1.\\end{cases}$$\n验证：$n>1$ 时只有无平方因子的因子贡献，设 $n$ 有 $r$ 个不同素因子，则\n$$\\sum_{d\\mid n}\\mu(d)=\\sum_{S\\subseteq\\{p_1,\\dots,p_r\\}}(-1)^{|S|}=(1-1)^r=0.$$\n\n> **Möbius 反演** 若 $F(n)=\\sum_{d\\mid n}f(d)$ 对所有 $n$ 成立，则 $f(n)=\\sum_{d\\mid n}\\mu(d)F(n/d)$。\n\n用卷积写就是 $F=f*1$，两边卷积 $\\mu$ 得 $\\mu*F=f*(\\mu*1)=f$。\n\n**应用：Euler 函数公式.** 把 $1,2,\\dots,n$ 按 $\\gcd(k,n)$ 分类可得恒等式 $\\sum_{d\\mid n}\\varphi(d)=n$，即 $\\operatorname{id}=\\varphi*1$。两边卷积 $\\mu$ 得\n$$\\varphi(n)=n\\sum_{d\\mid n}\\frac{\\mu(d)}{d}.$$\n例如 $n=12$ 时，$d=1,2,3,4,6,12$ 的 $\\mu$ 值为 $1,-1,-1,0,1,0$，故 $\\varphi(12)=12-6-4+0+2+0=4$。\n\n**计数应用：非周期二进制项链.** 长度 $n$ 的二进制串若不能写成更短串的重复，称为非周期的。设 $P(n)$ 是非周期串数，则 $2^n=\\sum_{d\\mid n}P(d)$（按最小周期分类），反演得 $P(n)=\\sum_{d\\mid n}\\mu(d)2^{n/d}$。每个非周期串在循环移位下有 $n$ 个不同的像，故非周期项链数为 $P(n)/n$。$n=6$ 时 $P(6)=2^6-2^3-2^2+2^1=54$，项链数为 $9$。这是 Möbius 反演的典型用法：先按“周期”分解，再用 $\\mu$ 解出“最小周期”的计数。\n\n## 例题\n\n**例 1（幂的末两位）** 计算 $7^{2026}\\bmod100$。\n\n解：$\\varphi(100)=\\varphi(2^2)\\varphi(5^2)=2\\cdot20=40$，且 $\\gcd(7,100)=1$。由 Euler 定理 $7^{40}\\equiv1\\pmod{100}$。因为 $2026=40\\cdot50+26$，\n$$7^{2026}\\equiv7^{26}=7^2(7^4)^6\\pmod{100}.$$\n$7^4=2401\\equiv1\\pmod{100}$，所以 $7^{26}\\equiv7^2=49\\pmod{100}$。这里还可以用更小的阶：$7^4\\equiv1$，故 $2026\\equiv2\\pmod4$，同样得 $49$。Euler 定理保证“可以用 $\\varphi(n)$ 降幂”，但真正的最小周期（阶）可能更小。\n\n**例 2（互反律与 Euler 判别法）** 计算 $\\left(\\frac{17}{23}\\right)$，并判断 $x^2\\equiv17\\pmod{23}$ 是否有解。\n\n解：$17$ 与 $23$ 都是奇素数，$17\\equiv1\\pmod4$、$23\\equiv3\\pmod4$，故\n$$\\left(\\frac{17}{23}\\right)=\\left(\\frac{23}{17}\\right)=\\left(\\frac6{17}\\right)=\\left(\\frac2{17}\\right)\\left(\\frac3{17}\\right).$$\n$\\left(\\frac2{17}\\right)=1$（$17\\equiv1\\pmod8$）。又 $3\\equiv3\\pmod4$、$17\\equiv1\\pmod4$，故 $\\left(\\frac3{17}\\right)=\\left(\\frac{17}{3}\\right)=\\left(\\frac23\\right)=-1$。因此 $\\left(\\frac{17}{23}\\right)=-1$，$17$ 是模 $23$ 的二次非剩余，$x^2\\equiv17\\pmod{23}$ 无解。用 Euler 判别法：$17^{11}\\equiv-1\\pmod{23}$，与 $\\left(\\frac{17}{23}\\right)=-1$ 一致。\n\n**例 3（数论函数的计算）** 计算 $\\varphi(360)$、$\\tau(360)$、$\\sigma(360)$。\n\n解：$360=2^3\\cdot3^2\\cdot5$。由公式：\n$$\\varphi(360)=360\\left(1-\\frac12\\right)\\left(1-\\frac13\\right)\\left(1-\\frac15\\right)=360\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45=96,$$\n$$\\tau(360)=(3+1)(2+1)(1+1)=24,\\qquad \\sigma(360)=(1+2+4+8)(1+3+9)(1+5)=15\\cdot13\\cdot6=1170.$$\n$24$ 个正因数是 $1,2,3,4,5,6,8,9,10,12,15,18,20,24,30,36,40,45,60,72,90,120,180,360$，与 $\\tau$ 一致；$\\varphi(360)=96$ 可由 Möbius 公式核对：$\\varphi(360)=360(1-\\frac12)(1-\\frac13)(1-\\frac15)$。\n\n## 常见误区与联系\n\n- **Euler 定理要求 $\\gcd(a,n)=1$，Fermat 小定理要求 $p\\nmid a$。** 例如 $2^2=4\\not\\equiv1\\pmod6$，尽管 $\\varphi(6)=2$；这里 $\\gcd(2,6)\\ne1$。\n- **$a^{\\varphi(n)}\\equiv1$ 不表示阶等于 $\\varphi(n)$。** 阶只是 $\\varphi(n)$ 的因数；例如 $4^2\\equiv1\\pmod5$，$4$ 的阶是 $2$，而 $\\varphi(5)=4$。求最小周期要看阶，而不是盲目用 $\\varphi$。\n- **原根不总存在。** 模 $8,12,15,16$ 的单位群都不循环；只有 $n=1,2,4,p^k,2p^k$ 时存在原根。\n- **Legendre 符号的互反律有符号因子** $(-1)^{(p-1)(q-1)/4}$，并且还有 $\\left(\\frac2p\\right)$、$\\left(\\frac{-1}p\\right)$ 两个补充公式；漏掉符号是常见错误。$\\left(\\frac ap\\right)$ 只对奇素数 $p$ 定义，且 $p\\mid a$ 时为 $0$。\n- **积性函数只在互素时拆开**：$\\tau(6)=\\tau(2)\\tau(3)$，但 $\\tau(4)\\ne\\tau(2)\\tau(2)$。Möbius 反演的前提是 $F=\\sum_{d\\mid n}f(d)$ 这种“因数求和”形式。\n- **联系**：Euler 定理就是单位群的拉格朗日定理；$\\varphi$ 公式来自 CRT 与积性；二次剩余与互反律是代数数论与二次型的入口；Möbius 反演在组合计数、有限域上的计数与解析数论中反复出现。下一阶段的抽象代数会把 $\\mathbb Z/n\\mathbb Z$ 看作环、把 $(\\mathbb Z/n\\mathbb Z)^\\times$ 看作单位群，本课的很多结论因此获得统一解释。",
      "checks": [
        {
          "type": "single",
          "question": "设 $p$ 为素数，$a$ 为整数且 $p\\nmid a$。下列哪项一定成立？",
          "options": [
            "$a^{p-1}\\equiv1\\pmod p$",
            "$a^{p-1}\\equiv1\\pmod{p^2}$",
            "$a^p\\equiv1\\pmod p$",
            "$a^{p-1}\\equiv-1\\pmod p$"
          ],
          "answer": 0,
          "explanation": "第一项就是 Fermat 小定理。第二项错误：$p=3,a=2$ 时 $2^2=4\\not\\equiv1\\pmod9$。第三项错误：Fermat 小定理给的是 $a^p\\equiv a\\pmod p$，一般不等于 $1$，如 $p=3,a=2$ 时 $2^3=8\\equiv2\\pmod3$。第四项错误：$p=3,a=2$ 时 $2^2=4\\equiv1\\pmod3$，并不等于 $-1\\equiv2$。",
          "id": "number-theory-2--check-1"
        },
        {
          "type": "input",
          "question": "求 $3^{2024}$ 除以 $7$ 的余数。",
          "accepted": [
            "2"
          ],
          "placeholder": "输入 $0$ 到 $6$ 之间的整数",
          "explanation": "由 Fermat 小定理 $3^6\\equiv1\\pmod7$。$2024=6\\cdot337+2$，故 $3^{2024}\\equiv3^2=9\\equiv2\\pmod7$。",
          "id": "number-theory-2--check-2"
        },
        {
          "type": "single",
          "question": "下列哪个模数存在原根？",
          "options": [
            "$8$",
            "$12$",
            "$14$",
            "$16$"
          ],
          "answer": 2,
          "explanation": "存在原根的模数恰为 $1,2,4,p^k,2p^k$（$p$ 为奇素数）。$14=2\\cdot7$ 属于 $2p$ 情形，原根 $3$ 的阶为 $6=\\varphi(14)$。模 $8$ 的单位群所有元素阶不超过 $2$；模 $12$ 的单位 $1,5,7,11$ 阶都不超过 $2$；模 $16$ 的单位群指数为 $4$，均不是 $\\varphi$ 阶循环群。",
          "id": "number-theory-2--check-3"
        },
        {
          "type": "single",
          "question": "计算 Legendre 符号 $\\left(\\frac{17}{23}\\right)$。",
          "options": [
            "$0$",
            "$1$",
            "$-1$",
            "$2$"
          ],
          "answer": 2,
          "explanation": "由二次互反律，$\\left(\\frac{17}{23}\\right)=\\left(\\frac{23}{17}\\right)=\\left(\\frac6{17}\\right)=\\left(\\frac2{17}\\right)\\left(\\frac3{17}\\right)$。$17\\equiv1\\pmod8$ 给 $\\left(\\frac2{17}\\right)=1$；$\\left(\\frac3{17}\\right)=\\left(\\frac{17}{3}\\right)=\\left(\\frac23\\right)=-1$。故结果为 $-1$，即 $17$ 是模 $23$ 的二次非剩余。Legendre 符号只取 $0,\\pm1$，不可能等于 $2$。",
          "id": "number-theory-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "计算 $\\varphi(720)$、$\\tau(720)$、$\\sigma(720)$，并列出 $\\tau(720)$ 的依据。",
          "hint": "先把 $720$ 分解为素因数幂的乘积，再用积性函数的公式。",
          "solution": "$720=2^4\\cdot3^2\\cdot5$。由公式\n$$\\varphi(720)=720\\left(1-\\frac12\\right)\\left(1-\\frac13\\right)\\left(1-\\frac15\\right)=720\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45=192,$$\n$$\\tau(720)=(4+1)(2+1)(1+1)=30,$$\n$$\\sigma(720)=(1+2+4+8+16)(1+3+9)(1+5)=31\\cdot13\\cdot6=2418.$$\n$\\tau(720)=30$ 的依据是：正因数形如 $2^a3^b5^c$，其中 $a\\in\\{0,1,2,3,4\\}$、$b\\in\\{0,1,2\\}$、$c\\in\\{0,1\\}$，选择数分别为 $5,3,2$，相乘得 $30$。这里能用乘积公式是因为 $2^4,3^2,5$ 两两互素，积性函数在互素因子处才可拆开。",
          "id": "number-theory-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "求 $2^{2026}$ 除以 $17$ 的余数。",
          "hint": "先找 $2$ 模 $17$ 的阶；直接计算 $2^8$ 会发现 $2^8\\equiv1\\pmod{17}$。也可以先用 Euler 定理把指数对 $\\varphi(17)=16$ 降幂。",
          "solution": "计算 $2$ 的幂模 $17$：$2^4=16\\equiv-1\\pmod{17}$，所以 $2^8\\equiv1\\pmod{17}$，$2$ 的阶为 $8$（小于 $16$）。由 $2026=8\\cdot253+2$，得\n$$2^{2026}\\equiv(2^8)^{253}\\cdot2^2\\equiv1\\cdot4=4\\pmod{17}.$$\n用 Euler 定理核对：$\\varphi(17)=16$，$2026=16\\cdot126+10$，$2^{10}=1024=17\\cdot60+4\\equiv4$，结果一致。注意这里 $\\varphi(17)=16$ 不是最小周期；直接用阶 $8$ 只需算 $2026\\bmod8=2$。",
          "id": "number-theory-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明对 $n>1$ 有 $\\sum_{d\\mid n}\\mu(d)=0$；并利用 $\\sum_{d\\mid n}\\varphi(d)=n$ 与 Möbius 反演证明 $\\varphi(n)=n\\sum_{d\\mid n}\\frac{\\mu(d)}{d}$。",
          "hint": "设 $n$ 有 $r$ 个不同素因子，只有平方自由因子贡献，求和化为 $(1-1)^r$。第二问用 Dirichlet 卷积：$\\operatorname{id}=\\varphi*1$，再两边卷积 $\\mu$。",
          "solution": "第一问：设 $n>1$ 的互异素因子为 $p_1,\\dots,p_r$（$r\\ge1$）。在 $\\sum_{d\\mid n}\\mu(d)$ 中，含平方因子的 $d$ 贡献为 $0$；平方自由因子恰为 $d=p_S=\\prod_{i\\in S}p_i$（$S\\subseteq\\{1,\\dots,r\\}$），此时 $\\mu(d)=(-1)^{|S|}$。所以\n$$\\sum_{d\\mid n}\\mu(d)=\\sum_{S\\subseteq\\{1,\\dots,r\\}}(-1)^{|S|}=\\sum_{k=0}^r\\binom rk(-1)^k=(1-1)^r=0.$$\n（$n=1$ 时求和只有 $\\mu(1)=1$。）这也就是卷积恒等式 $\\mu*1=\\varepsilon$，其中 $\\varepsilon(1)=1$、其余为 $0$。\n\n第二问：恒等式 $\\sum_{d\\mid n}\\varphi(d)=n$ 可这样看：把 $1,2,\\dots,n$ 按 $\\gcd(k,n)=d$ 分类，每一类有 $\\varphi(n/d)$ 个元素，对 $d\\mid n$ 求和并换元即得。用卷积记号就是 $\\operatorname{id}=\\varphi*1$（其中 $\\operatorname{id}(n)=n$）。两边与 $\\mu$ 卷积，利用结合律与 $\\mu*1=\\varepsilon$：\n$$\\mu*\\operatorname{id}=\\mu*(\\varphi*1)=(\\mu*1)*\\varphi=\\varepsilon*\\varphi=\\varphi.$$\n写回整除求和即\n$$\\varphi(n)=\\sum_{d\\mid n}\\mu(d)\\operatorname{id}(n/d)=\\sum_{d\\mid n}\\mu(d)\\frac nd=n\\sum_{d\\mid n}\\frac{\\mu(d)}{d}.$$\n例如 $n=12$：$\\mu(1)=1$、$\\mu(2)=-1$、$\\mu(3)=-1$、$\\mu(4)=0$、$\\mu(6)=1$、$\\mu(12)=0$，故 $\\varphi(12)=12-6-4+0+2+0=4$，与直接计算一致。",
          "id": "number-theory-2--exercise-3"
        }
      ],
      "takeaways": [
        "Fermat 小定理与 Euler 定理分别是 $p-1$ 阶群与 $\\varphi(n)$ 阶单位群上的拉格朗日定理；降幂时应优先考虑元素的阶。",
        "Wilson 定理给出素数的刻画；Euler 判别法与二次互反律把 Legendre 符号的计算化为小素数情形，但符号因子与补充公式不能漏。",
        "原根只在 $n=1,2,4,p^k,2p^k$ 时存在；模 $n$ 单位群不总是循环群。",
        "$\\varphi,\\tau,\\sigma$ 都是积性函数，但只在互素因子处可拆开；$\\tau(n)=\\prod(e_i+1)$、$\\sigma(n)=\\prod(p_i^{e_i+1}-1)/(p_i-1)$。",
        "Möbius 反演是 $\\mu*1=\\varepsilon$ 的卷积形式；它把“因数求和”反解为“最小周期计数”，并给出 $\\varphi(n)=n\\sum_{d\\mid n}\\mu(d)/d$。"
      ],
      "furtherReading": [
        {
          "title": "An Introduction to the Theory of Numbers",
          "author": "Ivan Niven, Herbert S. Zuckerman, Hugh L. Montgomery",
          "note": "经典数论教材，同余、二次剩余与数论函数章节证明严谨，适合系统学习。"
        },
        {
          "title": "Elementary Number Theory",
          "author": "David M. Burton",
          "note": "Euler 定理、原根、二次互反律与数论函数处理清晰，例子和习题适合自学者。"
        },
        {
          "title": "A Classical Introduction to Modern Number Theory",
          "author": "Kenneth Ireland, Michael Rosen",
          "note": "从初等数论过渡到代数数论的经典，适合在掌握本课后深入二次剩余与有限域上的计数。"
        }
      ]
    },
    {
      "id": "discrete-1",
      "courseId": "discrete-mathematics",
      "order": 1,
      "title": "组合计数、递推与生成函数",
      "summary": "以双计数、容斥、递推与生成函数为主线系统讲解组合计数：从满射计数与错排到 Fibonacci、Catalan 的生成函数，并介绍指数生成函数的基本用法与常见误区。",
      "estimatedMinutes": 55,
      "objectives": [
        "能用双计数与容斥原理计算排列组合、满射与错排等问题。",
        "能解常系数线性齐次递推，并用生成函数推导 Fibonacci、Catalan 数列的通项。",
        "能进行形式幂级数的基本运算、系数提取与部分分式分解。",
        "能区分普通生成函数与指数生成函数，并解释它们在计数中的不同用途。"
      ],
      "content": "## 从一个问题开始\n\n$n$ 个人排队有 $n!$ 种；从 $n$ 个元素中选 $k$ 个有 $\\binom nk$ 种；把 $n$ 写成有序正整数之和有 $2^{n-1}$ 种。这些问题的答案不同，方法却可以归到三种基本工具：**双计数与容斥**处理“重叠”和“至少一个”；**递推**把大问题化小；**生成函数**把数列变成形式幂级数，把卷积变成乘法。本课用这三件工具，把“数数”变成可证明、可计算的代数操作。\n\n## 基本计数：双计数与容斥\n\n加法原理（不交分类求和）与乘法原理（分步相乘）是一切计数的起点；排列数 $n!$ 与组合数 $\\binom nk=\\frac{n!}{k!(n-k)!}$ 由此得到。二项式定理\n$$\n(x+y)^n=\\sum_{k=0}^n\\binom nk x^ky^{n-k}\n$$\n在 $x=y=1$ 时给出 $\\sum_k\\binom nk=2^n$：左边是“每个元素选或不选”的方案数，右边是按选了 $k$ 个分类；这是最简单的双计数。\n\n**Vandermonde 恒等式.** 从 $n$ 个男生与 $n$ 个女生中选 $n$ 人，共有 $\\binom{2n}{n}$ 种；按选出的男生数 $k$ 分类，有 $\\binom nk\\binom n{n-k}$ 种。因此\n$$\n\\sum_{k=0}^n\\binom nk^2=\\binom{2n}{n}.\n$$\n同一个量按两种方式数，得到恒等式——这就是双计数（double counting）的方法论：不需要代数变形，只需要把两边解释成同一件事。\n\n**容斥原理.** 对有限集合 $A_1,\\dots,A_m$，\n$$\n\\left|\\bigcup_{i=1}^mA_i\\right|\n=\\sum_{\\varnothing\\ne S\\subseteq\\{1,\\dots,m\\}}(-1)^{|S|-1}\\left|\\bigcap_{i\\in S}A_i\\right|.\n$$\n即“奇交加、偶交减”。证明可用指示函数：对每个元素 $x$，设它属于 $r$ 个集合，则右边对它贡献 $\\sum_{j=1}^r(-1)^{j-1}\\binom rj=1$（$r\\ge1$）；不属于任何集合的元素贡献 $0$。左右两边对每个元素计数一致，所以等式成立。\n\n**例（满射计数）.** 从 $4$ 元集到 $3$ 元集的满射有多少个？总共有 $3^4=81$ 个映射。设 $A_i$ 为没有取到第 $i$ 个值的映射，$|A_i|=2^4$；$|A_i\\cap A_j|=1^4$；三个都不取到则只有空映射，不存在，为 $0$。由容斥，满射数为\n$$3^4-\\binom31 2^4+\\binom32 1^4-\\binom33 0^4=81-48+3=36.$$\n注意“恰好取到 $3$ 个值”才叫满射，容斥正是在处理“至少漏掉一个值”的并集。\n\n**错排**是另一个典型：$n$ 个元素的排列中没有一个元素留在原位的排列数记为 $D_n$，则\n$$D_n=n!\\sum_{k=0}^n\\frac{(-1)^k}{k!}.$$\n例如 $D_4=9$、$D_5=44$（见练习）。此外，抽屉原理（$n+1$ 个物件放入 $n$ 个盒子，必有一盒至少两个）在最值的存在性论证中经常出现。\n\n## 递推与特征方程\n\n递推用初始条件和“由前项求后项”的规则定义数列。最重要的例子是 Fibonacci 数列 $F_0=0,F_1=1,F_n=F_{n-1}+F_{n-2}$，以及 Catalan 数列 $C_0=1$、$C_n=\\sum_{i=0}^{n-1}C_iC_{n-1-i}$。\n\n**常系数线性齐次递推.** 设\n$$a_n=c_1a_{n-1}+\\cdots+c_ka_{n-k},\\qquad c_k\\ne0.$$\n把 $a_n=r^n$ 代入得到特征方程\n$$r^k-c_1r^{k-1}-\\cdots-c_k=0.$$\n若特征根 $r_1,\\dots,r_k$ 互不相同，则通解为\n$$a_n=A_1r_1^n+\\cdots+A_kr_k^n,$$\n常数 $A_i$ 由 $k$ 个初始条件唯一确定；若 $r$ 是 $m$ 重根，则要加入 $n^jr^n$（$j=0,\\dots,m-1$）型的项。为什么？常系数线性递推的解空间是 $k$ 维的；不同 $r_i^n$ 线性无关（比较相邻差或使用 Vandermonde 行列式），恰好给出 $k$ 个线性无关解。至于重根，对参数求导会产生 $n^jr^n$ 型的解。这个结论对初学者不必深究，但用的时候必须检查特征根是否互异、初始条件是否给足。\n\n**例.** $a_n=3a_{n-1}-2a_{n-2}$，$a_0=1,a_1=3$。特征方程 $r^2-3r+2=(r-1)(r-2)$，通解 $a_n=A+B2^n$。由 $A+B=1$、$A+2B=3$ 得 $B=2,A=-1$，故 $a_n=2^{n+1}-1$。验证：$a_2=7=2^3-1$，$a_3=15=2^4-1$。\n\n特征方程只适用于常系数线性齐次递推。像 Catalan 那样的卷积型非线性递推，就要借助生成函数。\n\n## 生成函数\n\n数列 $(a_n)_{n\\ge0}$ 的**普通生成函数**是形式幂级数\n$$A(x)=\\sum_{n\\ge0}a_nx^n.$$\n“形式”意味着我们不讨论收敛性：序列与形式幂级数一一对应，所有运算在系数层面进行。基本操作：\n\n- 加法：系数逐项相加；\n- 乘法：$(AB)_n=\\sum_{k=0}^n a_kb_{n-k}$，即系数序列的卷积；\n- 平移：$xA(x)=\\sum_{n\\ge1}a_{n-1}x^n$；求导与积分对应 $na_n$ 与 $a_n/(n+1)$；\n- 几何级数：$\\frac1{1-x}=\\sum_{n\\ge0}x^n$，$\\frac1{(1-x)^k}=\\sum_{n\\ge0}\\binom{n+k-1}{k-1}x^n$；\n- 部分分式分解：有理生成函数可拆成 $\\frac{c}{(1-rx)^j}$ 之和，从而读出通项。\n\n**Fibonacci 的生成函数.** 设 $F(x)=\\sum_{n\\ge0}F_nx^n$。对 $n\\ge2$ 的递推求和：\n$$F(x)-x=xF(x)+x^2F(x),$$\n故 $F(x)=\\frac{x}{1-x-x^2}$。分母 $1-x-x^2=(1-\\varphi x)(1-\\psi x)$，其中 $\\varphi,\\psi=\\frac{1\\pm\\sqrt5}{2}$；部分分式或特征方程给出 Binet 公式\n$$F_n=\\frac{\\varphi^n-\\psi^n}{\\sqrt5}.$$\n\n**Catalan 的生成函数.** 设 $C(x)=\\sum_{n\\ge0}C_nx^n$，$C_0=1$。卷积递推 $C_n=\\sum_{i=0}^{n-1}C_iC_{n-1-i}$ 等价于\n$$C(x)=1+xC(x)^2.$$\n解这个二次方程，并取满足 $C(0)=1$ 的根：\n$$C(x)=\\frac{1-\\sqrt{1-4x}}{2x}.$$\n用广义二项式定理展开 $\\sqrt{1-4x}$ 并逐项比较系数，得到\n$$C_n=\\frac1{n+1}\\binom{2n}{n},\\qquad C_0,C_1,C_2,C_3,C_4=1,1,2,5,14.$$\nCatalan 数有丰富的组合解释：凸 $(n+2)$ 边形的三角剖分数、从 $(0,0)$ 到 $(n,n)$ 且不越过对角线的格路径数、$n$ 个内部结点的满二叉树个数、$n$ 对括号的正确匹配数。这些对象之间的双射本身就是组合学的重要课题。\n\n**指数生成函数（EGF）.** 对有标号对象，更常用\n$$\\widehat A(x)=\\sum_{n\\ge0}a_n\\frac{x^n}{n!}.$$\n它的乘积对应二项卷积：若 $c_n=\\sum_k\\binom nka_kb_{n-k}$，则 $\\widehat C=\\widehat A\\widehat B$。例如从 $n$ 元集到 $k$ 元集的满射数为 $k!S(n,k)$（$S(n,k)$ 为第二类 Stirling 数），其 EGF 为 $(e^x-1)^k$。这解释了为什么有标号计数常把普通幂级数换成指数生成函数。\n\n## 例题\n\n**例 1（容斥：满射）** 用容斥原理计算从 $4$ 元集到 $3$ 元集的满射数，并指出每一阶项的含义。\n\n解：设 $A_i$ 是漏掉第 $i$ 个像的映射。$|A_i|=2^4$（每个元素在剩下 $2$ 个值中选）；$|A_i\\cap A_j|=1^4$（只能取剩下 $1$ 个值）；$|A_1\\cap A_2\\cap A_3|=0$。由容斥，\n$$|A_1\\cup A_2\\cup A_3|=\\binom31 2^4-\\binom32 1^4+\\binom33 0^4=48-3+0=45,$$\n故满射数为 $3^4-45=36$。一般地，第 $j$ 阶项 $\\bigcap_{i\\in S}A_i$（$|S|=j$）数的是漏掉指定 $j$ 个值的映射，即这些值全部不在像中；符号交替正是为了抵消重复计数。\n\n**例 2（特征方程解递推）** 解 $a_n=3a_{n-1}-2a_{n-2}$，$a_0=1$，$a_1=3$，并验证前几项。\n\n解：特征方程 $r^2-3r+2=0$ 的根为 $1,2$（互异），故通解 $a_n=A+B2^n$。代入初值：\n$$a_0=A+B=1,\\qquad a_1=A+2B=3,$$\n解得 $A=-1$、$B=2$，故 $a_n=2^{n+1}-1$。与递推核对：$a_2=3\\cdot3-2\\cdot1=7$，公式给 $2^3-1=7$；$a_3=3\\cdot7-2\\cdot3=15$，公式给 $2^4-1=15$。两项都吻合，说明初值确实确定了这个解。\n\n**例 3（Catalan 生成函数）** 设 $C_0=1$，$C_n=\\sum_{i=0}^{n-1}C_iC_{n-1-i}$（$n\\ge1$）。求 $C(x)$ 与 $C_n$ 的公式，并解释 $C_3=5$ 的组合意义。\n\n解：递推的卷积形式意味着 $C(x)-1=xC(x)^2$，即 $C=1+xC^2$。整理为 $xC^2-C+1=0$，解得\n$$C(x)=\\frac{1\\pm\\sqrt{1-4x}}{2x}.$$\n因为 $C(x)$ 在 $x=0$ 处应等于 $C_0=1$，取分子为 $1-\\sqrt{1-4x}$ 的根：若取加号，$x\\to0$ 时发散。展开得 $C_n=\\frac1{n+1}\\binom{2n}{n}$，于是 $C_0=1,C_1=1,C_2=2,C_3=5,C_4=14$，与递推一致：$C_2=C_0C_1+C_1C_0=2$，$C_3=C_0C_2+C_1C_1+C_2C_0=2+1+2=5$。\n\n$C_3=5$ 可以对应到 $3$ 个内部结点的满二叉树（$5$ 棵），或凸五边形的 $5$ 种三角剖分，或 $3$ 对括号的 $5$ 种正确匹配。这些解释都通过同一个递推相连：选出一个根或多个结构之间的对应，把问题拆成两个独立的同类子问题。\n\n## 常见误区与联系\n\n- **容斥的符号与“至少/恰好”**：基本容斥计算的是并集大小（“至少属于一个”）。若要“恰好属于 $r$ 个”，权重会变成 $\\binom{j}{r}$ 型的组合系数，不能直接沿用奇偶交替。\n- **生成函数不讨论收敛性**：$A(x)$ 是形式对象；不需要收敛半径，也不要求 $x$ 是数。求导、乘法、部分分式都按系数运算规则进行。\n- **特征方程只适用于常系数线性齐次递推**：Catalan 的卷积递推不能直接用特征方程；变系数递推（如 $a_n=na_{n-1}$）也不适用同一套公式。\n- **初值决定特解**：只写出“通项形式”而忘记由初值定常数，是常见失分点。另外，特征根重数为 $m$ 时通解要加 $n^jr^n$ 项，不能只用 $r^n$。\n- **双计数要保证同一量被数两次**：按两种方式数同一个集合，结果才相等；如果一边数的是“有序”对象、另一边数的是“无序”对象，就会差一个排列因子。\n- **联系**：生成函数是组合计数、概率母函数、解析组合与算法分析的共同入口；指数生成函数与有标号结构、Stirling 数、置换分解相关；下一课的图论计数（如生成树、染色）也会用到容斥与双计数。",
      "checks": [
        {
          "type": "single",
          "question": "从 $4$ 元集到 $3$ 元集的满射共有多少个？",
          "options": [
            "$81$",
            "$54$",
            "$36$",
            "$24$"
          ],
          "answer": 2,
          "explanation": "总映射数为 $3^4=81$。用容斥排除“漏掉某些值”的映射：漏掉至少一个指定值有 $\\binom31 2^4=48$ 个，漏掉至少两个指定值有 $\\binom32 1^4=3$ 个，三个值都漏掉不可能。由容斥，满射数为 $81-48+3=36$。$24$ 是 $4!$，$54$ 与本题无直接对应，$81$ 是没有限制的总数。",
          "id": "discrete-1--check-1"
        },
        {
          "type": "input",
          "question": "求 $\\frac1{(1-x)^3}$ 的展开式中 $x^5$ 的系数。",
          "accepted": [
            "21"
          ],
          "placeholder": "输入一个整数",
          "explanation": "由 $\\frac1{(1-x)^k}=\\sum_{n\\ge0}\\binom{n+k-1}{k-1}x^n$，取 $k=3,n=5$ 得系数 $\\binom{5+2}{2}=\\binom72=21$。组合解释：$x^5$ 的系数是方程 $a+b+c=5$ 的非负整数解个数，即 $\\binom{5+2}{2}=21$。",
          "id": "discrete-1--check-2"
        },
        {
          "type": "single",
          "question": "数列 $(a_n)$ 满足 $a_n=2a_{n-1}+1$（$n\\ge1$），$a_0=0$。它的普通生成函数 $A(x)=\\sum_{n\\ge0}a_nx^n$ 是？",
          "options": [
            "$\\frac{x}{(1-x)(1-2x)}$",
            "$\\frac{1}{(1-x)(1-2x)}$",
            "$\\frac{x}{1-2x}$",
            "$\\frac{1}{1-2x}$"
          ],
          "answer": 0,
          "explanation": "由递推与初值可得 $a_n=2^n-1$（也可由 $a_n+1=2(a_{n-1}+1)$ 看出）。于是 $A(x)=\\sum(2^n-1)x^n=\\frac1{1-2x}-\\frac1{1-x}=\\frac{(1-x)-(1-2x)}{(1-x)(1-2x)}=\\frac{x}{(1-x)(1-2x)}$。也可由 $A-0=x\\cdot2A+\\frac{x}{1-x}$ 解得同一结果。",
          "id": "discrete-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于生成函数与递推，以下哪些说法正确？",
          "options": [
            "两个普通生成函数的乘积对应系数序列的卷积",
            "形式幂级数运算不需要考虑收敛半径",
            "每个递推数列的普通生成函数都是有理函数",
            "指数生成函数的乘积对应二项卷积"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "乘积的 $x^n$ 系数为 $\\sum_{k=0}^n a_kb_{n-k}$，即卷积，所以第一项正确。形式幂级数按系数运算，乘法、求导、部分分式都不以解析收敛为前提，第二项正确。第三项错误：Catalan 数列的生成函数 $\\frac{1-\\sqrt{1-4x}}{2x}$ 是代数函数而非有理函数；$a_n=n!$ 的生成函数也不是有理函数。指数生成函数的乘积给出二项卷积，第四项正确。",
          "id": "discrete-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用容斥原理计算 $4$ 个元素的错排数 $D_4$ 与 $5$ 个元素的错排数 $D_5$。",
          "hint": "设 $A_i$ 为第 $i$ 个元素留在原位的排列集合。$|A_{i_1}\\cap\\cdots\\cap A_{i_j}|=(n-j)!$，共有 $\\binom nj$ 种选法。",
          "solution": "设 $A_i$ 是第 $i$ 个元素固定不动的排列集合，则 $|A_i|=(n-1)!$；对 $j$ 个指定元素，$|A_{i_1}\\cap\\cdots\\cap A_{i_j}|=(n-j)!$，这样的交共有 $\\binom nj$ 个。由容斥，\n$$D_n=n!-\\binom n1(n-1)!+\\binom n2(n-2)!-\\cdots+(-1)^n\\binom nn0! =n!\\sum_{k=0}^n\\frac{(-1)^k}{k!}.$$\n对 $n=4$：\n$$D_4=24-4\\cdot6+6\\cdot2-4\\cdot1+1=24-24+12-4+1=9.$$\n对 $n=5$：\n$$D_5=120-5\\cdot24+10\\cdot6-10\\cdot2+5\\cdot1-1=120-120+60-20+5-1=44.$$\n所以 $D_4=9$，$D_5=44$。也可用递推核对：$D_n=(n-1)(D_{n-1}+D_{n-2})$，$D_5=4(D_4+D_3)=4(9+2)=44$。",
          "id": "discrete-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设数列满足 $a_n=a_{n-1}+2a_{n-2}$（$n\\ge2$），$a_0=1$，$a_1=3$。求通项公式，并用生成函数验证。",
          "hint": "特征方程为 $r^2=r+2$。生成函数方面，由 $A(x)-1-3x=x(A(x)-1)+2x^2A(x)$ 解出 $A(x)$，再作部分分式分解。",
          "solution": "特征方程 $r^2-r-2=0$，即 $(r-2)(r+1)=0$，根为 $2,-1$。通解 $a_n=A2^n+B(-1)^n$。由初值：\n$$A+B=1,\\qquad 2A-B=3,$$\n相加得 $3A=4$，$A=\\frac43$，$B=-\\frac13$。故\n$$a_n=\\frac{4\\cdot2^n-(-1)^n}{3}.$$\n验证：$a_0=\\frac{4-1}{3}=1$，$a_1=\\frac{8+1}{3}=3$；而 $a_2=a_1+2a_0=5$，公式给 $\\frac{16-1}{3}=5$。\n\n生成函数验证：设 $A(x)=\\sum_{n\\ge0}a_nx^n$。由递推，对 $n\\ge2$ 求和得\n$$A(x)-1-3x=x(A(x)-1)+2x^2A(x),$$\n故 $A(x)(1-x-2x^2)=1+2x$，即\n$$A(x)=\\frac{1+2x}{(1-2x)(1+x)}=\\frac{4/3}{1-2x}-\\frac{1/3}{1+x}.$$\n这里用了部分分式分解：$1+2x=\\frac43(1+x)-\\frac13(1-2x)$。于是 $x^n$ 的系数为 $\\frac43\\cdot2^n-\\frac13(-1)^n$，与通项一致。",
          "id": "discrete-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用 $1\\times1$ 与 $1\\times2$ 两种骨牌铺满 $1\\times n$ 的棋盘，设方法数为 $a_n$（并约定 $a_0=1$）。求 $a_n$ 的递推与生成函数，并证明 $a_n=F_{n+1}$，其中 $F_0=0,F_1=1,F_{n+1}=F_n+F_{n-1}$。",
          "hint": "看最右边一块骨牌：竖放的 $1\\times1$ 占一格，横放的 $1\\times2$ 占两格。生成函数可由 $A(x)-1-x=x(A(x)-1)+x^2A(x)$ 解出。",
          "solution": "考虑最右边的骨牌：若它是 $1\\times1$，左边剩下 $1\\times(n-1)$ 的棋盘，有 $a_{n-1}$ 种铺法；若它是 $1\\times2$，左边剩下 $1\\times(n-2)$ 的棋盘，有 $a_{n-2}$ 种铺法。每种铺法恰好属于这两类之一，所以\n$$a_n=a_{n-1}+a_{n-2}\\quad(n\\ge2),\\qquad a_0=1,\\ a_1=1.$$\n\n设 $A(x)=\\sum_{n\\ge0}a_nx^n$。由递推求和：\n$$A(x)-1-x=x(A(x)-1)+x^2A(x),$$\n整理得 $A(x)(1-x-x^2)=1$，即\n$$A(x)=\\frac1{1-x-x^2}.$$\n而 Fibonacci 数列 $F_0=0,F_1=1,F_{n+1}=F_n+F_{n-1}$ 的生成函数为 $F(x)=\\sum_{n\\ge0}F_nx^n=\\frac{x}{1-x-x^2}$，所以\n$$\\sum_{n\\ge0}F_{n+1}x^n=\\frac{F(x)}x=\\frac1{1-x-x^2}=A(x).$$\n两个生成函数相同，故对一切 $n\\ge0$ 有 $a_n=F_{n+1}$。核对：$a_0=1=F_1$，$a_1=1=F_2$，$a_2=2=F_3$，$a_3=3=F_4$，$a_4=5=F_5$，与递推一致。",
          "id": "discrete-1--exercise-3"
        }
      ],
      "takeaways": [
        "双计数把同一个量按两种方式数，容斥用奇交加、偶交减处理并集；满射与错排是标准应用。",
        "常系数线性齐次递推由特征方程求解；互异特征根给 $r_i^n$ 的组合，重根要加 $n^jr^n$ 项，初值决定常数。",
        "普通生成函数把卷积变成乘法；Fibonacci 的生成函数是有理函数，Catalan 的生成函数是代数函数。",
        "形式幂级数不讨论收敛性；系数提取、部分分式分解与递推翻译是核心技能。",
        "指数生成函数适合有标号对象，其乘积对应二项卷积；满射的 EGF 为 $(e^x-1)^k$。"
      ],
      "furtherReading": [
        {
          "title": "Concrete Mathematics",
          "author": "Ronald L. Graham, Donald E. Knuth, Oren Patashnik",
          "note": "组合和、递推与生成函数讲得深入且实用，相关章节适合配合本课并作为长期参考。"
        },
        {
          "title": "Introductory Combinatorics",
          "author": "Richard A. Brualdi",
          "note": "标准组合计数教材，容斥、递推、生成函数与 Catalan 数例子丰富，适合系统练习。"
        },
        {
          "title": "generatingfunctionology",
          "author": "Herbert S. Wilf",
          "note": "生成函数专题的经典入门，作者提供免费电子版；适合想深入生成函数方法与组合应用的读者。"
        }
      ]
    },
    {
      "id": "discrete-2",
      "courseId": "discrete-mathematics",
      "order": 2,
      "title": "图论、偏序与组合结构",
      "summary": "系统梳理图论的基本不变量：握手引理、树、欧拉迹与哈密顿圈、Hall 匹配与着色；再进入偏序、格、布尔代数与拟阵，用 Dilworth、因子格与贪心算法展示结构如何决定计数与优化。",
      "estimatedMinutes": 55,
      "objectives": [
        "能运用握手引理、树的等价刻画与欧拉迹判定解决图的基本问题。",
        "能区分欧拉迹与哈密顿圈，使用 Hall 定理判断匹配，并计算简单图的色数。",
        "能判断偏序、格与布尔代数，分析因子格的 join、meet 与补元。",
        "能陈述拟阵的独立集公理，并解释为何贪心算法对拟阵有效。"
      ],
      "content": "## 从一个问题开始\n\nEuler 的七桥问题问：能否一次走过每座桥恰好一次？把陆地看成顶点、桥看成边，问题就变成“图中是否存在经过每条边恰好一次的迹”。图论把交通、网络、依赖关系与匹配问题编码成顶点和边，再用度数、连通性、圈等不变量回答结构性问题。本课分两部分：**图论**（欧拉迹、哈密顿圈、树、匹配与着色）与**偏序结构**（偏序、格、布尔代数与拟阵）。它们共同训练一种能力：把“关系”抽象成公理，再用不变量分类。\n\n## 图的基本概念与不变量\n\n无向图 $G=(V,E)$ 由顶点集与边集组成；本课主要讨论简单图（无重边、无自环）。顶点 $v$ 的度数 $\\deg(v)$ 是与它相连的边数。**握手引理**是第一个不变量：\n$$\n\\sum_{v\\in V}\\deg(v)=2|E|.\n$$\n因为每条边被它的两个端点各数一次。由此立刻得到：奇度顶点的个数是偶数。\n\n**连通与树.** 图连通指任意两点之间有路径。树是连通且无圈的图。关于树，有等价刻画：$G$ 是 $n$ 个顶点的树，当且仅当 $G$ 连通且恰有 $n-1$ 条边，当且仅当任意两点之间有唯一路径。树必有叶子（度数 $1$ 的顶点），且 $n\\ge2$ 时至少有两个叶子（取一条最长路径，两端必为叶子）。每个连通图都有生成树：不断删去圈上的边直到无圈。标号树有 $n^{n-2}$ 棵，这是 Cayley 公式；本课不证明，但它展示了“树”也可以被精确计数。\n\n## 欧拉迹、哈密顿圈与匹配\n\n**欧拉迹.** 经过每条边恰好一次的迹称为欧拉迹；起点与终点相同的欧拉迹称为欧拉回路。判定很简单：\n\n> **定理** 设 $G$ 的非孤立顶点在同一个连通分支中，则：$G$ 有欧拉回路当且仅当所有顶点度数为偶数；$G$ 有欧拉迹（不要求闭合）当且仅当奇度顶点恰有 $0$ 个或 $2$ 个。若有 $2$ 个奇度顶点，欧拉迹必以它们为端点。\n\n必要性来自度数：经过一个内部顶点时，“进”与“出”成对出现；只有作为起点或终点的奇度顶点才可能“多出”一次。充分性用 Hierholzer 算法：从适当顶点出发沿未用边一直走，直到不能走；欧拉回路情形会回到起点并得到闭迹，欧拉迹情形会在另一个奇度顶点停下。若还有未用边，由连通性可在当前迹的某个顶点处插入一段新的闭迹，重复直到用完所有边。这个定理说明：**“能否一笔画”完全由奇度顶点个数决定**，与图的大小无关。\n\n**哈密顿圈.** 经过每个顶点恰好一次的圈称为哈密顿圈。它看起来与欧拉回路相似，但难度截然不同：欧拉性只看度数，而判定哈密顿圈（一般情形）是 NP 完全的，没有简单的充要判据。我们有两个经典充分条件：\n\n- **Dirac 定理**：若 $n\\ge3$ 且每个顶点度数 $\\ge n/2$，则 $G$ 有哈密顿圈。\n- **Ore 定理**：若 $n\\ge3$ 且对任意不相邻的顶点 $u,v$ 有 $\\deg u+\\deg v\\ge n$，则 $G$ 有哈密顿圈。\n\n它们只是充分条件：圈 $C_n$（$n\\ge5$）是哈密顿图，但每个顶点度数只有 $2<n/2$。反之，二分图 $K_{2,4}$（两部分顶点数不等）没有哈密顿圈，因为二分图上的圈必须交替经过两部分，圈长必须为偶数且两部分顶点数相等。著名的 Petersen 图（$10$ 个顶点、$3$-正则）也没有哈密顿圈，说明“看起来连通、度数不低”并不够。\n\n三点注意：欧拉迹“走遍边”，哈密顿圈“走遍点”；欧拉性有刻画、易判定，哈密顿性一般很难判定；Dirac/Ore 都要求 $n\\ge3$，且只给充分条件。\n\n**匹配与 Hall 定理.** 匹配是一组两两不共端点的边。设二分图的两部分为 $A,B$，若 $M$ 中每条边都覆盖 $A$ 中某个顶点，称 $M$ 饱和 $A$。记 $N(S)$ 为与 $S\\subseteq A$ 中某点相邻的顶点集合。\n\n> **Hall 婚配定理** 二分图 $G=(A\\cup B,E)$ 存在饱和 $A$ 的匹配，当且仅当对所有 $S\\subseteq A$ 有 $|N(S)|\\ge|S|$。\n\n必要性显然：$S$ 中每个顶点都要匹配到 $N(S)$ 中不同的顶点。充分性可用增广路归纳证明：若当前匹配未饱和 $A$，从未饱和顶点出发寻找一条以未饱和顶点为终点的交错路径，沿它翻转即可增大匹配；若找不到这样的路径，取在交替搜索中可达的 $A$ 侧顶点集 $S$，则 $|N(S)|<|S|$，与条件矛盾。Hall 条件要检查所有子集，而不是只检查 $|A|\\le|B|$。\n\n**例子。** 三位申请人都只符合岗位 $\\{1,2\\}$，取 $S=A$ 得 $|N(S)|=2<3$，故不存在匹配。若 $N(a)=\\{1,2\\}$、$N(b)=\\{1,2\\}$、$N(c)=\\{3,4\\}$，则所有子集都满足 Hall 条件，存在匹配，如 $a\\mapsto1,b\\mapsto2,c\\mapsto3$。Hall 定理的等价表述是“集合族存在不同代表元（SDR）”，它在组合设计、调度与网络流中反复出现。\n\n## 着色\n\n给顶点分配颜色，使相邻顶点颜色不同，称为正常着色；所需的最少颜色数称为色数 $\\chi(G)$。几个基本事实：\n\n- $\\chi(G)=1$ 当且仅当 $G$ 没有边；$\\chi(G)\\le2$ 当且仅当 $G$ 是二分图（$G$ 有边时等于 $2$）。\n- $\\chi(K_n)=n$；$\\chi(G)\\ge\\omega(G)$，其中 $\\omega(G)$ 是最大团大小。\n- 贪心着色给出 $\\chi(G)\\le\\Delta(G)+1$，其中 $\\Delta$ 是最大度数（按任意顺序着色，每个顶点至多避开至多 $\\Delta$ 种颜色）。\n- 奇圈 $C_{2k+1}$ 不是二分图，故 $\\chi(C_{2k+1})\\ge3$，且三色可染，所以 $\\chi(C_{2k+1})=3$；偶圈 $\\chi(C_{2k})=2$。\n- 四色定理：每个平面图都可 $4$-着色。它的证明是著名而困难的，这里只作陈述；它说明“着色数”可以与图的结构（平面性）有深刻联系。\n\n二分图的等价刻画很实用：$G$ 是二分图当且仅当 $G$ 不含奇圈。若 $G$ 二分，从任一顶点出发两色交替着色即可；反之，二分图中沿圈走颜色交替，圈长必为偶数。这也是判断 $\\chi(G)=2$ 的有效方法。\n\n## 偏序、格与拟阵\n\n**偏序.** 集合 $P$ 上的二元关系 $\\le$ 若满足自反性（$x\\le x$）、反对称性（$x\\le y$ 且 $y\\le x\\Rightarrow x=y$）、传递性，则称偏序，$(P,\\le)$ 为偏序集。例子：实数的大小；正整数上的整除；幂集上的包含；$\\mathbb R^n$ 上的坐标逐分量比较。注意整除在正整数上是偏序，但若把负整数和 $0$ 加入，反对称性会在 $2$ 与 $-2$ 处失效。\n\n若 $x\\le y$ 或 $y\\le x$，称 $x,y$ 可比；否则不可比。两两可比的子集称为链，两两不可比的子集称为反链。有限偏序可用 Hasse 图表示：只画出“覆盖关系”，即 $x<y$ 且中间没有 $z$ 的边。**Dilworth 定理**断言：有限偏序集的最小链覆盖数（把 $P$ 分成若干条链）等于最大反链的大小。这把“宽度”这个不变量与“覆盖”这个构造联系起来；证明可用二分图匹配或归纳，属于组合学的经典结果。\n\n**格.** 若偏序集 $L$ 中任意两个元素 $x,y$ 都有最小上界 $x\\vee y$（join）与最大下界 $x\\wedge y$（meet），则称 $L$ 为格。例子：$(P(S),\\subseteq)$ 中 join 是并、meet 是交；正整数在整除下，join 是 $\\operatorname{lcm}$、meet 是 $\\gcd$；全序集都是格。格的底部 $0$ 与顶部 $1$ 若存在，称为有界格（非空有限格自动有界）。若还满足分配律 $x\\wedge(y\\vee z)=(x\\wedge y)\\vee(x\\wedge z)$，称为分配格；若每个元素都有补元，则称为布尔代数。\n\n**例子：$12$ 的因数格与 $30$ 的因数格.** $12=2^2\\cdot3$ 的正因数 $1,2,3,4,6,12$ 在整除下构成格，join 为 $\\operatorname{lcm}$、meet 为 $\\gcd$。它的覆盖关系为 $1\\prec2,1\\prec3,2\\prec4,2\\prec6,3\\prec6,4\\prec12,6\\prec12$（$x\\prec y$ 表示 $x$ 被 $y$ 覆盖，即 $x<y$ 且中间没有元素）。反链 $\\{4,6\\}$ 大小为 $2$，可以验证不存在 $3$ 元反链，故宽度为 $2$；用两条链 $\\{1,2,4,12\\}$ 与 $\\{3,6\\}$ 即可覆盖全部元素，与 Dilworth 定理一致。这个格不是布尔代数：$2$ 没有补元——若 $x\\vee2=12$ 且 $x\\wedge2=1$，则 $x$ 必须是 $3$ 的倍数且 $2\\nmid x$，但 $\\operatorname{lcm}(x,2)=12$ 迫使 $4\\mid x$，于是 $x=12$，此时 $\\gcd(2,12)=2\\ne1$。\n相比之下，$30=2\\cdot3\\cdot5$ 的 $8$ 个因数构成布尔代数 $B_3$：每个 $d$ 的补元是 $30/d$，且 $d\\mapsto$（$d$ 的素因子集合）给出与 $(P(\\{2,3,5\\}),\\subseteq)$ 的同构。一般地，$n$ 的因数格是布尔代数当且仅当 $n$ 是平方自由的正整数。\n\n**拟阵（简要导览）.** 拟阵 $(E,\\mathcal I)$ 由有限集 $E$ 与独立集族 $\\mathcal I$ 组成，满足：空集独立；独立集的子集独立（遗传性）；若 $A,B\\in\\mathcal I$ 且 $|A|<|B|$，则存在 $e\\in B\\setminus A$ 使 $A\\cup\\{e\\}\\in\\mathcal I$（交换公理）。极大独立集称为基，所有基大小相同，称为秩。例子：\n\n- 向量拟阵：$E$ 是一组向量，独立集是线性无关组；\n- 图拟阵：$E$ 是图的边，独立集是森林（不含圈），基是生成森林；\n- 均匀拟阵 $U_{r,n}$：独立集是大小不超过 $r$ 的子集。\n\n拟阵的交换公理恰好保证贪心算法有效：按权重从大到小考虑元素，若加入后仍独立就加入，最终得到最大权基。对图拟阵，这就是最大权生成森林；取相反符号或按权重从小到大排序，就是 Kruskal 最小生成树算法。拟阵把“线性无关”与“无圈”这两件事抽象成同一套公理，是组合优化与代数组合的桥梁。\n\n## 例题\n\n**例 1（欧拉迹）** 设 $G$ 是由完全图 $K_4$ 删去边 $34$ 得到的图，顶点为 $1,2,3,4$。判断它是否有欧拉回路或欧拉迹，并构造一条。\n\n解：$K_4$ 每个顶点度数为 $3$，删去 $34$ 后 $\\deg(3)=\\deg(4)=2$，$\\deg(1)=\\deg(2)=3$。恰有两个奇度顶点 $1,2$，且图连通，故有欧拉迹，起点终点为 $1,2$，但没有欧拉回路。一条欧拉迹是\n$$1-3-2-4-1-2.$$\n它依次经过边 $13,32,24,41,12$，恰好是删去 $34$ 后的全部 $5$ 条边，起点 $1$、终点 $2$。\n\n**例 2（圈的着色）** 求 $C_5$ 的色数，并推广到 $C_n$。\n\n解：$C_5$ 是奇圈，不是二分图，所以不能用两色；故 $\\chi(C_5)\\ge3$。另一方面，依次把顶点 $v_1,\\dots,v_5$ 染成 $1,2,1,2,3$：边 $v_1v_2,v_2v_3,v_3v_4,v_4v_5$ 都是 $1/2$ 交替，而 $v_5v_1$ 是 $3/1$，均正常。故 $\\chi(C_5)\\le3$，从而 $\\chi(C_5)=3$。\n一般地，偶圈 $C_{2k}$ 可交替染 $1,2$，且含边，所以 $\\chi=2$；奇圈 $C_{2k+1}$ 不是二分图，且用同样的三色方案（$v_{2k+1}$ 染 $3$）可染，所以 $\\chi=3$。\n\n**例 3（偏序与格）** 在 $12$ 的因数格中，求 $4$ 与 $6$ 的 join、meet；判断该格是否为分配格、是否有补元。\n\n解：$4\\vee6=\\operatorname{lcm}(4,6)=12$，$4\\wedge6=\\gcd(4,6)=2$。该格是分配格（可以验证它同构于链 $C_3$ 与链 $C_2$ 的乘积，而链的乘积是分配的），但不是布尔代数：$2$ 没有补元。验证：$2$ 的补元 $x$ 必须满足 $\\operatorname{lcm}(2,x)=12$ 且 $\\gcd(2,x)=1$。由第一式 $x$ 含因子 $4$ 与 $3$，故 $x=12$；但 $\\gcd(2,12)=2$，矛盾。若只看反链，$\\{4,6\\}$ 是最大反链，所以格宽为 $2$。\n\n## 常见误区与联系\n\n- **欧拉迹与哈密顿圈混淆**：欧拉走遍边，哈密顿走遍点；前者由奇度顶点个数完全判定，后者一般困难，Dirac/Ore 只是充分条件。\n- **“连通 + 偶度”漏掉条件**：欧拉回路要求所有非孤立顶点连通且度数为偶；若图有孤立的边分量则不连通，定理不适用。\n- **Hall 条件只检查大集合不够**：必须对所有子集 $S\\subseteq A$ 验证，哪怕 $|A|\\le|B|$ 且每个顶点至少有一个邻居，也可能在某个小子集处失败。\n- **着色中用团数或度数作等号**：$\\omega(G)\\le\\chi(G)\\le\\Delta+1$ 只是界，不总取等；例如 $C_5$ 的团数为 $2$、最大度数为 $2$，而色数为 $3$。\n- **偏序的反对称性与格的补元**：整除在正整数上是偏序，加入负数则不是；有界分配格也不一定有补元，$12$ 的因数格就是例子。\n- **联系**：图论为算法、网络流、概率（随机游走）与代数拓扑（基本群、同调）提供语言；偏序与格出现在拓扑（开集格）、逻辑（布尔代数）与组合（Dilworth、拟阵）中；拟阵是线性代数与图论的共同推广，在优化中给出贪心算法正确性的统一解释。",
      "checks": [
        {
          "type": "single",
          "question": "设 $G$ 是连通无向图。$G$ 存在经过每条边恰好一次的迹（起点与终点可以相同）当且仅当？",
          "options": [
            "奇度顶点的个数为 $0$ 或 $2$",
            "所有顶点的度数都是偶数",
            "恰有两个奇度顶点",
            "每个顶点的度数至少为 $2$"
          ],
          "answer": 0,
          "explanation": "欧拉迹的判定：奇度顶点为 $0$ 个时存在欧拉回路，为 $2$ 个时存在以这两个奇度顶点为端点的欧拉迹。第二项只覆盖回路情形，漏掉了恰有两个奇度顶点的情况；第三项只覆盖非闭合情形；第四项与判定无关。注意题目已假设图连通。",
          "id": "discrete-2--check-1"
        },
        {
          "type": "input",
          "question": "一个 $8$ 个顶点的 $3$-正则无向图有多少条边？",
          "accepted": [
            "12"
          ],
          "placeholder": "输入一个整数",
          "explanation": "由握手引理 $2|E|=\\sum_v\\deg(v)=8\\cdot3=24$，故 $|E|=12$。",
          "id": "discrete-2--check-2"
        },
        {
          "type": "single",
          "question": "设 $G$ 是以 $A,B$ 为两部分的二分图。关于存在饱和 $A$ 的匹配的判定，下列正确的是？",
          "options": [
            "对任意 $S\\subseteq A$ 都有 $|N(S)|\\ge|S|$",
            "$|A|\\le|B|$",
            "对任意 $S\\subseteq A$ 都有 $|N(S)|\\le|S|$",
            "$G$ 是正则二分图"
          ],
          "answer": 0,
          "explanation": "这正是 Hall 婚配定理。$|A|\\le|B|$ 是必要条件但不是充分条件：例如 $A=\\{a,b\\}$、$B=\\{1,2,3\\}$，且 $N(a)=N(b)=\\{1\\}$，则 $|A|=2\\le3=|B|$，但取 $S=A$ 时 $|N(S)|=1<2$，不存在饱和 $A$ 的匹配。第三项方向错误。正则二分图只是 Hall 条件的一个充分情形，不是必要条件。",
          "id": "discrete-2--check-3"
        },
        {
          "type": "single",
          "question": "在正整数关于整除的偏序中，$12$ 与 $18$ 的最小上界（join）是？",
          "options": [
            "$6$",
            "$36$",
            "$72$",
            "$216$"
          ],
          "answer": 1,
          "explanation": "整除偏序下的 join 是最小公倍数：$\\operatorname{lcm}(12,18)=36$。$6$ 是最大下界（$\\gcd$）。上界是 $12$ 与 $18$ 的公倍数，最小的正是 $36$；$72$ 与 $216$ 也是上界但不是最小上界。",
          "id": "discrete-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $T$ 是一棵有 $n\\ge2$ 个顶点的树。证明 $T$ 至少有两个叶子，并且 $T$ 有 $n-1$ 条边。",
          "hint": "取一条最长路径，证明两个端点度数为 $1$；对边数用归纳，删去一个叶子后仍为树。",
          "solution": "先证叶子：取 $T$ 的一条最长路径 $v_0v_1\\cdots v_k$（$k\\ge1$，因 $n\\ge2$ 且连通）。若 $\\deg(v_0)\\ge2$，取 $v_0$ 的另一个邻点 $w\\ne v_1$。若 $w$ 在这条路径上，则 $w=v_i$（$i\\ge2$），于是 $v_0-v_1-\\cdots-v_i-v_0$ 构成圈，与树无圈矛盾；若 $w$ 不在路径上，则 $w,v_0,v_1,\\dots,v_k$ 是更长的路径，与最长性矛盾。因此 $\\deg(v_0)=1$；同理 $\\deg(v_k)=1$。所以至少有两个叶子。\n\n再对 $n$ 归纳证明边数。$n=2$ 时树就是一条边，$|E|=1=n-1$。设 $n>2$，取一个叶子 $v$，令 $T'=T-v$。删去叶子后 $T'$ 仍连通：任取 $T'$ 中两点，它们在 $T$ 中的简单路径不会以叶子 $v$ 为内部顶点，故完全落在 $T'$ 中；$T'$ 也无圈，故是 $n-1$ 个顶点的树。由归纳假设 $|E(T')|=n-2$。$T$ 比 $T'$ 只多出 $v$ 及其唯一关联的一条边，所以 $|E(T)|=|E(T')|+1=n-1$。",
          "id": "discrete-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $C_n$ 是 $n$ 个顶点的圈（$n\\ge3$）。证明：当 $n$ 为偶数时 $\\chi(C_n)=2$，当 $n$ 为奇数时 $\\chi(C_n)=3$。",
          "hint": "偶圈交替染两色。奇圈不是二分图（二分图的圈长必为偶数），故至少需三色；再给出一个三染色。",
          "solution": "先设 $n=2k$ 为偶数，顶点依次为 $v_1,\\dots,v_{2k}$。把奇数下标染成颜色 $1$、偶数下标染成颜色 $2$，则每条边的两端一奇一偶、颜色不同，故 $\\chi(C_n)\\le2$。因为圈有边，不能只用一种颜色，所以 $\\chi(C_n)=2$。\n\n再设 $n=2k+1$ 为奇数。若 $C_n$ 可二染色，则沿圈行走颜色必须交替；从 $v_1$ 出发，$v_i$ 的颜色在 $i$ 为奇数时与 $v_1$ 相同、$i$ 为偶数时不同。于是 $v_{2k+1}$ 与 $v_1$ 同色，但 $v_{2k+1}$ 与 $v_1$ 相邻，矛盾。故 $\\chi(C_n)\\ge3$。\n\n三色方案：令 $c(v_i)=1$（$i$ 为奇数且 $i\\le2k-1$），$c(v_i)=2$（$i$ 为偶数），$c(v_{2k+1})=3$。前 $2k$ 个顶点构成一条交替染色的路径，边 $v_{2k}v_{2k+1}$ 两端颜色为 $2,3$，边 $v_{2k+1}v_1$ 两端为 $3,1$，都合法。所以 $\\chi(C_n)\\le3$，结合下界得 $\\chi(C_n)=3$。",
          "id": "discrete-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $k\\ge1$，$G$ 是 $k$-正则二分图，两部分为 $A,B$。证明 $G$ 有完美匹配。",
          "hint": "先由握手引理证明 $|A|=|B|$；再对任意 $S\\subseteq A$ 数从 $S$ 到 $N(S)$ 的边，证明 $k|S|\\le k|N(S)|$，最后用 Hall 定理。",
          "solution": "因为 $G$ 是 $k$-正则的，每条边有一个端点在 $A$、一个端点在 $B$。对 $A$ 侧数边得 $|E|=k|A|$，对 $B$ 侧数边得 $|E|=k|B|$，所以 $|A|=|B|$。\n\n任取 $S\\subseteq A$，记 $N(S)\\subseteq B$ 为 $S$ 的邻点集。从 $S$ 中的顶点出发的边一共有 $k|S|$ 条，这些边的另一端都在 $N(S)$ 中；而 $N(S)$ 中每个顶点至多接收 $k$ 条来自 $S$ 的边，所以\n$$k|S|\\le k|N(S)|.$$\n因为 $k\\ge1$，消去 $k$ 得 $|N(S)|\\ge|S|$。这对所有 $S\\subseteq A$ 成立，由 Hall 定理，存在饱和 $A$ 的匹配。该匹配覆盖 $A$ 的全部 $|A|$ 个顶点，而 $|B|=|A|$，所以它也覆盖 $B$ 的全部顶点，是完美匹配。\n\n这个结论有直观例子：$C_{2n}$ 是 $2$-正则二分图，它的两个完美匹配就是交替选取的两组边；一般 $k$-正则二分图可以分解为 $k$ 个完美匹配（这需要更强的边染色定理，本课不展开）。",
          "id": "discrete-2--exercise-3"
        }
      ],
      "takeaways": [
        "握手引理给出度数和的约束；$n$ 个顶点的树有 $n-1$ 条边且至少两个叶子；连通图有生成树。",
        "欧拉迹由奇度顶点个数（$0$ 或 $2$）判定；哈密顿圈没有简单充要条件，Dirac 与 Ore 定理只是充分条件；二分图等价于不含奇圈，$\\chi(C_n)$ 在 $n$ 为偶数时为 $2$、奇数时为 $3$。",
        "Hall 定理：存在饱和 $A$ 的匹配当且仅当对所有 $S\\subseteq A$ 有 $|N(S)|\\ge|S|$；正则二分图有完美匹配。",
        "偏序的链、反链与 Dilworth 定理；格的 join/meet 与布尔代数；$12$ 的因数格分配但无补元，$30$ 的因数格是布尔代数。",
        "拟阵以遗传性与交换公理统一线性无关与无圈；贪心算法对拟阵有效，图拟阵情形即 Kruskal 算法。"
      ],
      "furtherReading": [
        {
          "title": "Introduction to Graph Theory",
          "author": "Douglas B. West",
          "note": "图论标准入门教材，欧拉与哈密顿、匹配、着色章节系统，适合配合本课深入。"
        },
        {
          "title": "Discrete Mathematics and Its Applications",
          "author": "Kenneth H. Rosen",
          "note": "覆盖图论、偏序、格与布尔代数，例子多、层次清晰，适合自学与查阅。"
        },
        {
          "title": "Matroid Theory",
          "author": "James Oxley",
          "note": "拟阵理论的经典系统教材；本课只需读引言与图拟阵、贪心算法的相关章节，适合进阶。"
        }
      ]
    },
    {
      "id": "complex-analysis-1",
      "courseId": "complex-analysis",
      "order": 1,
      "title": "复变函数、Cauchy–Riemann 与复积分",
      "summary": "从复可导的极限定义与 Cauchy–Riemann 方程出发，辨析解析性的充分条件与反例；引入复积分、ML 不等式、Cauchy–Goursat 定理与 Cauchy 积分公式，并推出解析函数无穷次可导及实部虚部的调和性。",
      "estimatedMinutes": 60,
      "objectives": [
        "判断复变函数的可导性与解析性，验证 Cauchy–Riemann 方程并识别“一点满足 CR”等反例。",
        "计算沿分段光滑曲线的复积分，运用 ML 不等式、原函数与路径变形。",
        "陈述 Cauchy–Goursat 定理与 Cauchy 积分公式，说明单连通或绕数为零条件的作用。",
        "由 Cauchy 积分公式推出解析函数无穷次可导，并解释实部、虚部的调和性。"
      ],
      "content": "## 复可导为什么更强\n\n实数域上的可导只要求差商沿实轴左右逼近；复数域上的差商分母 $h$ 可以从任意方向趋于 $0$。因此条件\n\n$$\nf'(z_0)=\\lim_{h\\to0}\\frac{f(z_0+h)-f(z_0)}{h}\n$$\n\n比“把实部、虚部分别看作二元函数后可导”强得多。以 $f(z)=\\bar z$ 为例，取 $h$ 沿实轴趋于 $0$ 时差商为 $1$，沿虚轴趋于 $0$ 时为 $-1$，极限不存在。相反，$f(z)=z^2$ 的差商是 $2z+h\\to2z$，处处可导。\n\n这种“方向无关”的要求会带来惊人的刚性：复可导一次就自动无穷次可导，闭路上的积分只需看围道内部，解析函数的实部与虚部都是调和函数。本课建立复可导、Cauchy–Riemann 方程与复积分的基本理论，是理解后续留数、共形映射与 Riemann 面的入口。\n\n## 复数与复变函数\n\n复数 $z=x+iy$ 与平面点 $(x,y)$ 一一对应。记 $\\bar z=x-iy$，$|z|=\\sqrt{x^2+y^2}$，$z\\bar z=|z|^2$。非零复数可写成极坐标形式\n\n$$\nz=re^{i\\theta},\\qquad r=|z|>0,\\quad \\theta=\\arg z,\n$$\n\n其中 $\\arg z$ 只在模 $2\\pi$ 意义下确定，是多值函数。由此得到 Euler 公式 $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$，以及 $e^z=e^x(\\cos y+i\\sin y)$、$\\sin z=\\frac{e^{iz}-e^{-iz}}{2i}$、$\\cos z=\\frac{e^{iz}+e^{-iz}}{2}$。$e^z$ 以 $2\\pi i$ 为周期且永远不为零；$\\log z=\\ln|z|+i\\arg z$ 是多值的，取定 $\\arg z\\in(-\\pi,\\pi)$ 得主值支，它在去掉负实轴的平面上解析。\n\n称集合 $D\\subseteq\\mathbb C$ 为区域，如果 $D$ 非空、开、且连通。若 $D$ 内任意闭曲线都能在 $D$ 内连续收缩为一点，称 $D$ 单连通（simply connected）；直观上就是“没有洞”。圆盘、上半平面是单连通的，去心圆盘 $\\{0<|z|<1\\}$ 与圆环不是。这些概念在复积分中起决定作用。\n\n$f$ 在点 $z_0$ 复可导（或全纯，holomorphic）指上述极限存在；在开集 $D$ 上每点复可导，称 $f$ 在 $D$ 上解析。若 $D=\\mathbb C$，称 $f$ 为整函数（entire）。多项式、$e^z$、$\\sin z$、$\\cos z$ 是整函数；$1/z$ 在 $\\mathbb C\\setminus\\{0\\}$ 上解析；$\\bar z$、$|z|^2$ 在任何开集上都不解析。复可导的四则运算法则与实函数相同，链式法则也成立；注意 $\\bar z$ 是“反全纯”的，对它不能用实变量求导的直觉。例如 $\\frac{\\partial}{\\partial z}\\bar z=0$、$\\frac{\\partial}{\\partial\\bar z}\\bar z=1$（形式记法），这正是它不可导的根源。\n\n## Cauchy–Riemann 方程\n\n设 $f(z)=u(x,y)+iv(x,y)$ 在 $z_0=x_0+iy_0$ 复可导，记 $f'(z_0)=\\alpha+i\\beta$。令 $h$ 沿实轴趋于 $0$，得 $f'(z_0)=u_x+iv_x$；令 $h=i\\Delta y$ 沿虚轴趋于 $0$，得 $f'(z_0)=\\frac{u_y+iv_y}{i}=v_y-iu_y$。比较实部与虚部，得到 Cauchy–Riemann（CR）方程\n\n$$\nu_x=v_y,\\qquad u_y=-v_x.\n$$\n\n并且 $f'(z)=u_x+iv_x=v_y-iu_y$。CR 方程是复可导的必要条件；它还可写成 $\\frac{\\partial f}{\\partial\\bar z}=0$。\n\n**充分条件：** 若 $u,v$ 在 $D$ 内有连续偏导数且满足 CR 方程，则 $f=u+iv$ 在 $D$ 上解析。证明：由实可微性，\n\n$$\n\\Delta u=u_x\\Delta x+u_y\\Delta y+o(|h|),\\qquad\n\\Delta v=v_x\\Delta x+v_y\\Delta y+o(|h|).\n$$\n\n用 CR 方程 $u_y=-v_x$、$v_y=u_x$，则\n\n$$\n\\Delta f=\\Delta u+i\\Delta v=(u_x+iv_x)(\\Delta x+i\\Delta y)+o(|h|).\n$$\n\n除以 $h=\\Delta x+i\\Delta y$ 并令 $h\\to0$，得 $f'(z)=u_x+iv_x$。所以 $f$ 复可导；由于这样得到的导数在 $D$ 上连续，$f$ 在 $D$ 上解析。更一般地，只要 $u,v$ 在一点实可微且满足 CR 方程，$f$ 就在该点复可导；连续偏导是常用的充分条件。\n\n**在一点满足 CR 方程并不够。** 例如定义 $f(0)=0$，$f(z)=z^5/|z|^4$（$z\\ne0$）。在 $0$ 处，沿实轴 $f(t)=t$，沿虚轴 $f(it)=it$，所以 $u_x=v_y=1$、$u_y=v_x=0$，CR 方程成立；但对 $h\\ne0$，\n\n$$\n\\frac{f(h)-f(0)}{h}=\\frac{h^5/|h|^4}{h}=\\left(\\frac{h}{|h|}\\right)^4,\n$$\n\n其模恒为 $1$，不趋于 $0$，故 $f'(0)$ 不存在。这里的偏导数在 $0$ 处不连续，说明“一点满足 CR”不能替代“在邻域内满足 CR 并且 $u,v$ 实可微”。反过来，实可微性也不能省：仅有偏导数存在（即使 CR 成立）并不足以保证复可导。\n\n**解析函数的实部与虚部是调和函数。** 若 $f=u+iv$ 在区域上解析，则 $f$ 无穷次可导（下一节由 Cauchy 积分公式推出），从而 $u,v$ 有连续二阶偏导。由 CR 方程与混合偏导相等，\n\n$$\nu_{xx}+u_{yy}=(v_y)_x+(-v_x)_y=v_{yx}-v_{xy}=0,\n$$\n\n所以 $\\Delta u=0$；同理 $\\Delta v=0$。若 $u$ 与 $v$ 满足 CR 方程，则称 $v$ 是 $u$ 的调和共轭（harmonic conjugate），$f=u+iv$ 解析。在单连通区域上，每个调和函数都有局部甚至整体的调和共轭（差一个常数）。不过在非单连通区域上，整体共轭可能不存在：$\\log|z|$ 在 $\\mathbb C\\setminus\\{0\\}$ 上调和，但它的“共轭”$\\arg z$ 不能在整个 $\\mathbb C\\setminus\\{0\\}$ 上单值连续地定义；沿单位圆绕一圈，$\\arg z$ 增加 $2\\pi$。\n\n在极坐标下，CR 方程变成\n\n$$\nu_r=\\frac1r v_\\theta,\\qquad v_r=-\\frac1r u_\\theta,\n$$\n\n且 $f'(z)=e^{-i\\theta}(u_r+iv_r)$（$z=re^{i\\theta}$）。计算 $f(z)=z^n$ 的导数、验证 $e^z$ 的实部与虚部满足 CR 方程，都是很好的练习。\n\n## 复积分\n\n设 $\\gamma$ 是 $\\mathbb C$ 中的分段 $C^1$ 曲线，$z(t)=x(t)+iy(t)$（$a\\le t\\le b$）。定义\n\n$$\n\\int_\\gamma f(z)\\,dz=\\int_a^b f(z(t))\\,z'(t)\\,dt.\n$$\n\n积分对参数化不变（保持方向），反向则变号。若 $\\gamma$ 是闭曲线，常记 $\\oint_\\gamma f(z)\\,dz$。基本性质：线性性、路径可加性，以及 **ML 不等式**\n\n$$\n\\left|\\int_\\gamma f(z)\\,dz\\right|\\le \\max_{z\\in\\gamma}|f(z)|\\cdot L(\\gamma),\n$$\n\n其中 $L(\\gamma)$ 是曲线长度。这个估计在证明 Cauchy 定理的余项、Cauchy 公式的极限时反复使用。若 $f$ 在区域 $D$ 上有原函数 $F$（即 $F'=f$），则对任意从 $z_1$ 到 $z_2$ 的路径，\n\n$$\n\\int_\\gamma f(z)\\,dz=F(z_2)-F(z_1),\n$$\n\n积分只依赖端点。例如 $\\int_\\gamma z^n\\,dz=\\frac{z_2^{n+1}-z_1^{n+1}}{n+1}$（$n\\ge0$）。\n\n**基本计算：** 沿单位圆正向 $z=e^{it}$（$0\\le t\\le2\\pi$），\n\n$$\n\\oint_{|z|=1}z^n\\,dz=\\int_0^{2\\pi}e^{int}\\,i e^{it}\\,dt=i\\int_0^{2\\pi}e^{i(n+1)t}\\,dt\n=\\begin{cases}2\\pi i,&n=-1,\\\\ 0,&n\\in\\mathbb Z,\\ n\\ne-1.\\end{cases}\n$$\n\n这个计算是所有留数计算的原型：$1/z$ 在绕原点一圈的闭路上的积分不为零，因为它没有单值原函数；其他幂次在闭路上的积分为零。\n\n**Cauchy–Goursat 定理：** 设 $f$ 在单连通区域 $D$ 上解析，$\\gamma$ 是 $D$ 内分段 $C^1$ 的闭曲线，则\n\n$$\n\\oint_\\gamma f(z)\\,dz=0.\n$$\n\n更一般的绕数形式是：若 $f$ 在开集 $\\Omega$ 上解析，$\\gamma$ 是 $\\Omega$ 内的闭曲线，且对每个 $a\\notin\\Omega$，$\\gamma$ 关于 $a$ 的绕数 $\\operatorname{Ind}_\\gamma(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{dz}{z-a}$ 为零，则 $\\oint_\\gamma f=0$。单连通区域中任何闭曲线都满足这一条件，所以第一个版本是第二个的特例。\n\n**三角形的证明思路（Goursat）。** 先证 $D$ 为圆盘、$\\gamma$ 为三角形的情形。把三角形四等分，则原积分等于四个小三角形积分之和（内部边方向相反、相互抵消）；于是至少有一个小三角形 $T_1$ 满足 $|\\int_{T_1}f|\\ge\\frac14|\\int_Tf|$。对 $T_1$ 重复此步骤，得到直径趋于 $0$ 的三角形序列 $T_n$，且\n\n$$\n\\left|\\int_{T_n}f\\right|\\ge\\frac{1}{4^n}\\left|\\int_Tf\\right|.\n$$\n\n设 $z_*$ 是这些三角形的公共点（直径趋于零、闭集套）。由 $f$ 在 $z_*$ 可导，对任意 $\\varepsilon>0$，当 $n$ 充分大时 $T_n$ 落在 $z_*$ 的某个邻域内，使得对 $z\\in T_n$ 有\n\n$$\n\\bigl|f(z)-f(z_*)-f'(z_*)(z-z_*)\\bigr|\\le\\varepsilon|z-z_*|.\n$$\n\n仿射函数的闭路积分为零，于是\n\n$$\n\\left|\\int_{T_n}f\\right|\\le\\varepsilon\\,\\operatorname{diam}(T_n)\\cdot L(T_n)\\le C\\varepsilon\\,4^{-n}.\n$$\n\n与下界比较得 $|\\int_Tf|\\le C\\varepsilon$，令 $\\varepsilon\\to0$ 即得 $\\int_Tf=0$。对一般闭曲线，可在单连通区域内把它分割成有限个三角形（或利用同伦不变性），三角形的结果相加即得。这个证明只需 $f$ 可导，不需要 $f'$ 连续——这正是 Goursat 对 Cauchy 原始证明的改进之处。\n\n单连通条件不能省。$f(z)=1/z$ 在 $\\mathbb C\\setminus\\{0\\}$ 上解析，但沿单位圆 $\\oint dz/z=2\\pi i\\ne0$；去心圆盘不是单连通的，“洞”里的奇点破坏了 Cauchy 定理。\n\n**Cauchy 积分公式：** 设 $f$ 在区域 $D$ 上解析，$\\gamma$ 是 $D$ 内正向的简单闭曲线，其内部也包含在 $D$ 中，$a$ 位于 $\\gamma$ 内部。则\n\n$$\nf(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{z-a}\\,dz.\n$$\n\n证明思路：取以 $a$ 为圆心、半径 $r$ 的小圆 $C_r$，使它与 $\\gamma$ 都落在 $D$ 内。函数 $f(z)/(z-a)$ 在 $\\gamma$ 与 $C_r$ 之间的环形区域内解析；用一条割线把环形区域化为单连通区域（或直接用绕数版本的 Cauchy 定理），可得 $\\oint_\\gamma=\\oint_{C_r}$。把被积函数写成\n\n$$\n\\frac{f(z)}{z-a}=\\frac{f(a)}{z-a}+\\frac{f(z)-f(a)}{z-a}.\n$$\n\n第一项的积分为 $f(a)\\cdot2\\pi i$。第二项：由 $f$ 在 $a$ 连续，任给 $\\varepsilon>0$，当 $r$ 充分小时 $|f(z)-f(a)|<\\varepsilon$ 对 $|z-a|=r$ 成立，故由 ML 不等式，\n\n$$\n\\left|\\oint_{C_r}\\frac{f(z)-f(a)}{z-a}\\,dz\\right|\n\\le\\frac{\\varepsilon}{r}\\cdot2\\pi r=2\\pi\\varepsilon\\to0.\n$$\n\n令 $r\\to0$ 即得公式。\n\n**由积分公式推出无穷次可导。** 对上式关于 $a$ 形式求导（或对 $f(a+h)-f(a)$ 作差并用 ML 估计）可得\n\n$$\nf'(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a)^2}\\,dz,\n$$\n\n更一般地，对 $n\\ge0$，\n\n$$\nf^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a)^{n+1}}\\,dz.\n$$\n\n以 $n=1$ 为例：对 $a\\ne a+h$（$h$ 充分小），\n\n$$\n\\frac{f(a+h)-f(a)}{h}=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a-h)(z-a)}\\,dz,\n$$\n\n而 $\\frac1{(z-a-h)(z-a)}-\\frac1{(z-a)^2}=\\frac{h}{(z-a-h)(z-a)^2}$；在 $\\gamma$ 上 $|z-a|$ 有正的下界，当 $|h|$ 很小时 $|z-a-h|$ 也有正的下界，故被积函数的一致估计给出 $|f'(a)-\\cdots|\\le C|h|$，令 $h\\to0$ 即得 $f'$ 的公式。对 $n$ 归纳，每次同样的估计把 $n$ 提高到 $n+1$。因此：\n\n- 解析函数无穷次复可导，且各阶导数仍解析；\n- 由 $f'=u_x+iv_x$ 等可知 $f^{(n)}$ 的表达式只依赖于圆盘内的 $f$，这体现了解析函数的“刚性”；\n- 若 $f$ 在区域上解析且 $f'\\equiv0$，则 $u_x=u_y=v_x=v_y=0$，$u,v$ 在连通区域上为常数，故 $f$ 为常数。\n\nCauchy 公式的逆命题也成立：**Morera 定理**——若 $f$ 在区域 $D$ 上连续，且对 $D$ 内每个三角形的边界有 $\\oint_{\\partial T}f=0$，则 $f$ 在 $D$ 上解析。证明思路：在单连通区域上可定义 $F(z)=\\int_{z_0}^zf$，由三角形的条件可验证 $F'=f$，于是 $f=F'$ 解析；一般区域可局部化。这个定理把“积分条件”转化为“解析性”，在证明级数收敛、参数积分解析性时很常用。\n\n## 例题\n\n### 例 1：$\\bar z$ 处处不可导\n\n对任意 $z_0$ 与 $h\\ne0$，\n\n$$\n\\frac{\\overline{z_0+h}-\\overline{z_0}}{h}=\\frac{\\bar h}{h}.\n$$\n\n令 $h=r>0$ 沿实轴趋于 $0$，比值为 $1$；令 $h=is$（$s>0$）沿虚轴趋于 $0$，比值为 $\\frac{-is}{is}=-1$。两条路径给出不同极限，所以差商极限不存在，$\\bar z$ 在任意点都不可导，更不解析。也可以从 CR 方程看出：$u=x$，$v=-y$，$u_x=1\\ne-1=v_y$。\n\n### 例 2：$\\int\\bar z\\,dz$ 依赖路径\n\n从 $0$ 到 $1+i$ 取两条路径。\n\n**路径 $\\gamma_1$：** 先沿实轴从 $0$ 到 $1$，再竖直从 $1$ 到 $1+i$。第一段 $z=t$（$0\\le t\\le1$），$\\bar z=t$，$dz=dt$，积分为 $\\frac12$；第二段 $z=1+it$（$0\\le t\\le1$），$\\bar z=1-it$，$dz=i\\,dt$，积分为\n\n$$\n\\int_0^1(1-it)i\\,dt=\\int_0^1(i+t)\\,dt=i+\\frac12.\n$$\n\n故 $\\int_{\\gamma_1}\\bar z\\,dz=1+i$。\n\n**路径 $\\gamma_2$：** 沿直线 $z=(1+i)t$（$0\\le t\\le1$），$\\bar z=(1-i)t$，$dz=(1+i)\\,dt$，积分为\n\n$$\n\\int_0^1(1-i)(1+i)t\\,dt=\\int_0^1 2t\\,dt=1.\n$$\n\n两个积分分别为 $1+i$ 与 $1$，不相等。原因在于 $\\bar z$ 不解析，没有原函数；若 $f$ 解析且有原函数，积分只依赖端点。这也说明“积分与路径无关”不是复积分的普遍性质，而是解析性的深刻后果。\n\n### 例 3：用 Cauchy 积分公式计算 $\\oint_{|z|=2}\\frac{e^z}{z^2+1}\\,dz$\n\n被积函数在 $|z|=2$ 内部有奇点 $z=\\pm i$，不能直接用 Cauchy 定理。把分母分解：\n\n$$\n\\frac{e^z}{z^2+1}=\\frac{1}{2i}\\left(\\frac{e^z}{z-i}-\\frac{e^z}{z+i}\\right).\n$$\n\n$e^z$ 是整函数，两个奇点 $\\pm i$ 都在围道内部，分别对 $z=i$ 与 $z=-i$ 用 Cauchy 积分公式：\n\n$$\n\\oint_{|z|=2}\\frac{e^z}{z-i}\\,dz=2\\pi i e^i,\\qquad\n\\oint_{|z|=2}\\frac{e^z}{z+i}\\,dz=2\\pi i e^{-i}.\n$$\n\n所以\n\n$$\n\\oint_{|z|=2}\\frac{e^z}{z^2+1}\\,dz=\\frac1{2i}\\bigl(2\\pi ie^i-2\\pi ie^{-i}\\bigr)=\\pi(e^i-e^{-i})=2\\pi i\\sin1.\n$$\n\n检查：结果与留数计算一致（$i$ 与 $-i$ 处的留数之和为 $\\frac{e^i}{2i}+\\frac{e^{-i}}{-2i}=\\sin1$，乘以 $2\\pi i$）。可见 Cauchy 公式在这里本质上就是“在每个奇点处取留数再相加”的雏形。\n\n## 常见误区\n\n- **以为 CR 方程成立就可导。** 还需要 $u,v$ 实可微（常用条件是偏导连续）。$z^5/|z|^4$ 在 $0$ 处满足 CR 但不可导。\n- **把“在一点可导”当作“在该点解析”。** 解析要求在某个开邻域内处处可导。$|z|^2$ 只在 $0$ 处可导，不解析；$\\bar z$ 处处不可导。\n- **以为 $u,v$ 调和就能拼成解析函数。** 还需要 CR 方程；取 $u=x$、$v=-y$，二者都调和，但 $f=u+iv=\\bar z$ 不解析。\n- **把调和共轭当成整体的。** 在非单连通区域上，调和函数未必有整体单值的调和共轭；$\\log|z|$ 与 $\\arg z$ 是标准例子。\n- **滥用 Cauchy 定理。** $1/z$ 在 $\\mathbb C\\setminus\\{0\\}$ 上解析，但沿单位圆的积分为 $2\\pi i$；必须检查区域单连通或绕数为零。被积函数在曲线内部有奇点时，也不能直接用 Cauchy 定理或公式。\n- **忽略方向与围道内部。** Cauchy 积分公式要求 $\\gamma$ 正向（逆时针）；若顺时针，结果变号。简单闭曲线的内部必须包含 $a$，且整个内部都要在解析区域内。\n- **忘记 ML 不等式取上界而非等式。** $|\\int_\\gamma f|\\le\\max|f|\\cdot L(\\gamma)$，等号一般不成立；估计时还要确保 $\\max$ 是在曲线上取到。\n- **求导公式漏掉 $n!$。** $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}dz$；$n=0$ 时就是 Cauchy 公式。\n- **把 $e^z$ 的单射性当真。** $e^{z+2\\pi i}=e^z$，所以 $e^z$ 是周期整函数；$\\log z$ 的多值性正是这种周期性的反函数表现。\n\n## 从积分公式到级数\n\n本课的主线是：复可导 $\\Rightarrow$ CR 与调和性 $\\Rightarrow$ Cauchy 定理 $\\Rightarrow$ Cauchy 公式 $\\Rightarrow$ 无穷次可导。下一课将把 Cauchy 公式中的核 $\\frac1{z-a}$ 展开成几何级数，得到 Taylor 级数与 Laurent 级数，从而对孤立奇点分类，并发展出留数定理这一计算实积分的强大工具。到那时，本课中 $\\oint dz/z=2\\pi i$ 的基本计算会以“留数”的形式反复出现；而 $\\bar z$、$1/z$ 与 $|z|^2$ 这些反例，则帮助我们记住每一条定理的边界在哪里。\n\n自检时请尝试回答：CR 方程的充分条件中“偏导连续”能否减弱？为什么 $1/z$ 在去心圆盘上解析却不能让单位圆上的积分为零？Cauchy 积分公式的证明中 ML 不等式用在什么地方？如果这些都能说清楚，你已经掌握了复变函数最核心的入口。",
      "checks": [
        {
          "type": "single",
          "question": "下列函数中，在 $\\mathbb C$ 上处处解析（即为整函数）的是哪一个？",
          "options": [
            "$f(z)=\\bar z$",
            "$f(z)=|z|^2$",
            "$f(z)=e^z$",
            "$f(z)=\\bar z^2$"
          ],
          "answer": 2,
          "explanation": "$e^z=e^x(\\cos y+i\\sin y)$ 的实部、虚部满足 $u_x=v_y$、$u_y=-v_x$，且偏导连续，故处处解析。$\\bar z$ 的差商沿实轴与虚轴趋于不同值，处处不可导；$|z|^2$ 只在 $0$ 处可导，在任何开邻域内都不解析；$\\bar z^2$ 的 CR 方程只在 $0$ 处成立，也不解析。",
          "id": "complex-analysis-1--check-1"
        },
        {
          "type": "multiple",
          "question": "设 $f=u+iv$ 定义在区域 $D$ 上。下列哪些命题正确？",
          "options": [
            "若 $f$ 在 $D$ 上解析，则 $u,v$ 在 $D$ 上满足 Cauchy–Riemann 方程",
            "若 $u,v$ 在 $D$ 上都是调和函数，则 $f=u+iv$ 在 $D$ 上解析",
            "若 $f$ 在 $D$ 上解析，则 $f$ 在 $D$ 上无穷次复可导",
            "若 $f$ 在 $D$ 上解析且 $f'\\equiv0$，则 $f$ 在 $D$ 上为常数",
            "$f(z)=|z|^2$ 在 $0$ 处复可导，并且在 $0$ 的某个邻域内解析"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "A 是复可导的必要条件。B 错：还需 CR 方程，例如 $u=x$、$v=-y$ 都调和，但 $f=\\bar z$ 不解析。C 对：由 Cauchy 积分公式及其求导形式，解析函数无穷次可导。D 对：$f'=0$ 时 $u_x=u_y=v_x=v_y=0$，由 $D$ 连通得 $u,v$ 为常数（也可用 CR 与中值定理）。E 错：$|z|^2$ 在 $0$ 处复可导（差商为 $\\bar h\\to0$），但 CR 方程只在 $0$ 成立，故在 $0$ 的任何邻域内都不解析。",
          "id": "complex-analysis-1--check-2"
        },
        {
          "type": "input",
          "question": "沿单位圆逆时针方向积分，$\\oint_{|z|=1}\\dfrac{dz}{z}=$____$\\,\\pi i$。请填入系数。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入系数",
          "explanation": "令 $z=e^{it}$，$t$ 从 $0$ 到 $2\\pi$，则 $dz=ie^{it}dt$，$\\frac{dz}{z}=i\\,dt$，积分等于 $\\int_0^{2\\pi}i\\,dt=2\\pi i$，故系数为 $2$。$1/z$ 在 $\\mathbb C\\setminus\\{0\\}$ 上解析但该区域不是单连通的，所以 Cauchy 定理不适用；这个非零积分正是“洞”的体现。",
          "id": "complex-analysis-1--check-3"
        },
        {
          "type": "single",
          "question": "沿单位圆 $|z|=1$ 逆时针方向，$\\oint_{|z|=1}\\bar z\\,dz$ 等于：",
          "options": [
            "$0$",
            "$2\\pi i$",
            "$\\pi i$",
            "$-2\\pi i$"
          ],
          "answer": 1,
          "explanation": "令 $z=e^{it}$，则 $\\bar z=e^{-it}$，$dz=ie^{it}dt$，所以 $\\bar z\\,dz=i\\,dt$，积分等于 $\\int_0^{2\\pi}i\\,dt=2\\pi i$。$\\bar z$ 不解析，因此不能套用 Cauchy 定理；事实上 $\\bar z\\,dz$ 沿闭路的积分不为零，正说明它没有原函数。",
          "id": "complex-analysis-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "(1) 用导数定义证明 $f(z)=\\bar z$ 在任意点都不可导；\n(2) 确定 $g(z)=|z|^2$ 在哪些点复可导，在哪些点解析，并求可导点处的导数。",
          "hint": "第 (1) 问令 $h=re^{i\\theta}$，观察 $\\bar h/h$ 依赖 $\\theta$；第 (2) 问写 $g=x^2+y^2$，用 CR 方程定位可导点，再直接用定义验证该点确实可导。",
          "solution": "(1) 对任意 $z_0$ 与 $h\\ne0$，\n$$\\frac{f(z_0+h)-f(z_0)}{h}=\\frac{\\overline{z_0+h}-\\overline{z_0}}{h}=\\frac{\\bar h}{h}.$$\n取 $h=r>0$（沿实轴），比值等于 $1$；取 $h=is$（$s>0$，沿虚轴），比值等于 $\\frac{-is}{is}=-1$。沿两条路径的极限不相等，所以差商极限不存在，$f$ 在任意点都不可导，从而处处不解析。\n\n(2) 记 $g=u+iv$，则 $u=x^2+y^2$，$v=0$。CR 方程为\n$$u_x=v_y:\\ 2x=0,\\qquad u_y=-v_x:\\ 2y=0.$$\n所以 CR 方程只在 $(0,0)$ 成立，$g$ 只可能在 $z=0$ 处可导。在 $0$ 处，\n$$\\frac{g(h)-g(0)}{h}=\\frac{|h|^2}{h}=\\bar h\\to0,$$\n故 $g'(0)=0$。但在 $0$ 的任何开邻域内都有其他点不满足 CR 方程，所以 $g$ 在任何开集上都不解析，即处处不解析。这个例子说明“一点可导”与“在该点解析”有本质区别。",
          "id": "complex-analysis-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "计算积分\n$$\\oint_{|z|=1}\\frac{e^z}{z^2}\\,dz$$\n并说明为什么不能因为 $e^z$ 是整函数就断言该积分为零。",
          "hint": "被积函数在 $z=0$ 有孤立奇点；用 Cauchy 积分公式的求导形式 $f'(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a)^2}dz$（$f$ 在围道及其内部解析），或直接展开 $e^z$ 找 $z^{-1}$ 的系数。",
          "solution": "令 $f(z)=e^z$，$a=0$。$f$ 在 $\\mathbb C$ 上解析，$f'(z)=e^z$，$f'(0)=1$。由 Cauchy 积分公式的求导形式（$n=1$），\n$$\\oint_{|z|=1}\\frac{e^z}{z^2}\\,dz=\\frac{2\\pi i}{1!}f'(0)=2\\pi i.$$\n也可以展开：$\\frac{e^z}{z^2}=\\sum_{n=0}^\\infty\\frac{z^{n-2}}{n!}=\\frac1{z^2}+\\frac1z+\\frac12+\\frac z6+\\cdots$，沿单位圆只有 $\\frac1z$ 项积分非零，$\\oint\\frac{dz}{z}=2\\pi i$，其余项 $z^k$（$k\\ne-1$）的积分为零，故结果为 $2\\pi i$。\n\n不能直接断言为零的原因：$e^z$ 虽然是整函数，但被积函数 $e^z/z^2$ 在围道内部有奇点 $z=0$（二阶极点），它不解析于围道内部，Cauchy 定理和“整函数沿闭路积分为零”的结论都不适用于它。必须写成整函数 $e^z$ 除以 $(z-0)^2$ 的形式并用积分公式，或计算留数。",
          "id": "complex-analysis-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $f$ 在包含闭单位圆盘 $\\{|z|\\le1\\}$ 的某个开集上解析，且 $|f(z)|\\le1$ 对 $|z|\\le1$ 成立，$f(0)=0$。用 Cauchy 积分公式证明\n$$|f'(0)|\\le1.$$",
          "hint": "对 $0<r<1$，在圆周 $|z|=r$ 上使用 $f'(0)=\\frac1{2\\pi i}\\oint_{|z|=r}\\frac{f(z)}{z^2}dz$，再用 ML 不等式。",
          "solution": "任取 $0<r<1$。函数 $f$ 在圆周 $|z|=r$ 及其内部解析，由 Cauchy 积分公式的求导形式，\n$$f'(0)=\\frac1{2\\pi i}\\oint_{|z|=r}\\frac{f(z)}{(z-0)^2}\\,dz=\\frac1{2\\pi i}\\oint_{|z|=r}\\frac{f(z)}{z^2}\\,dz.$$\n在 $|z|=r$ 上，$|f(z)|\\le1$，$|z^2|=r^2$，曲线长度为 $2\\pi r$。由 ML 不等式，\n$$|f'(0)|\\le\\frac1{2\\pi}\\cdot\\frac{1}{r^2}\\cdot2\\pi r=\\frac1r.$$\n因为上式对每个 $r\\in(0,1)$ 都成立，令 $r\\to1^-$ 得 $|f'(0)|\\le1$。\n\n说明：这个估计是 Schwarz 引理的雏形。事实上，同样由最大模原理可以进一步证明 $|f(z)|\\le|z|$（$|z|<1$）；本课只要求导数估计，下一课在最大模原理与 Taylor 展开之后可以完整证明 Schwarz 引理。",
          "id": "complex-analysis-1--exercise-3"
        }
      ],
      "takeaways": [
        "复可导要求差商极限与 $h$ 的方向无关；Cauchy–Riemann 方程是必要条件，偏导连续时是充分条件。",
        "在一点满足 CR 方程或可导都不等于解析；解析是开集上的性质，$|z|^2$ 与 $\\bar z$ 是标准反例。",
        "解析函数的实部与虚部调和；在单连通区域上调和函数有整体的调和共轭（差常数），非单连通时可能失效。",
        "Cauchy–Goursat 定理要求区域单连通或绕数为零；$1/z$ 在去心圆盘上的单位圆积分为 $2\\pi i$ 说明条件不可省。",
        "Cauchy 积分公式及其求导形式给出 $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a)^{n+1}}dz$，由此解析函数无穷次可导。"
      ],
      "furtherReading": [
        {
          "title": "Complex Analysis",
          "author": "Lars V. Ahlfors",
          "note": "经典的复分析教材，Cauchy 定理、积分公式与解析函数的性质讲得凝练，适合作为系统学习的主教材。"
        },
        {
          "title": "Complex Analysis",
          "author": "Elias M. Stein, Rami Shakarchi",
          "note": "Princeton Lectures in Analysis 系列中的复分析卷，强调动机与结构，积分理论部分与本讲义互补。"
        },
        {
          "title": "Visual Complex Analysis",
          "author": "Tristan Needham",
          "note": "侧重几何直观，对复可导、CR 方程与复积分的几何意义有大量图解，适合与严格教材并行阅读。"
        }
      ]
    },
    {
      "id": "complex-analysis-2",
      "courseId": "complex-analysis",
      "order": 2,
      "title": "级数、留数、共形映射与 Riemann 面初识",
      "summary": "从 Cauchy 积分公式推出 Taylor 与 Laurent 展开，分类孤立奇点；建立留数定理并用它计算实积分、用 Rouché 定理数零点；再介绍最大模原理、Liouville 定理、Schwarz 引理、共形映射与 Riemann 映射定理，并对 Riemann 面作导览式介绍。",
      "estimatedMinutes": 70,
      "objectives": [
        "求解析函数的 Taylor 展开与圆环上的 Laurent 展开，判断收敛范围并区分不同圆环上的展开。",
        "分类孤立奇点并计算留数，陈述并用留数定理计算围道积分与典型实积分。",
        "用辐角原理与 Rouché 定理判断零点个数，并证明代数基本定理。",
        "陈述最大模原理、Liouville 定理与 Schwarz 引理；解释共形映射、Riemann 映射定理与 Riemann 面的基本思想。"
      ],
      "content": "## 从积分公式到级数\n\n上一课我们证明了 Cauchy 积分公式\n\n$$\nf(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{z-a}\\,dz.\n$$\n\n把核 $\\frac1{z-a}$ 在 $|z-a|$ 较大的圆周上展开成几何级数，就能得到 $f$ 在 $a$ 附近的 Taylor 展开；把外圆与内圆之间的环形区域分别展开，则得到 Laurent 展开。级数展开把解析函数的局部信息编码成一列系数，使孤立奇点可以被完全分类，也使“围道积分只依赖留数”成为可能。\n\n本课的主线是：Taylor 与 Laurent 展开 $\\to$ 孤立奇点分类 $\\to$ 留数定理及其应用 $\\to$ 最大模原理与 Liouville 定理 $\\to$ 共形映射与 Riemann 面初步。其中 Riemann 面与单值化定理只作导览，完整的证明需要专门的教材。\n\n## Taylor 级数与收敛半径\n\n幂级数 $\\sum_{n=0}^\\infty a_n(z-a)^n$ 的收敛半径由 Cauchy–Hadamard 公式给出：\n\n$$\nR=\\frac1{\\limsup_{n\\to\\infty}|a_n|^{1/n}}\\in[0,\\infty],\n$$\n\n（约定分母为 $0$ 时 $R=\\infty$，分母为 $\\infty$ 时 $R=0$）。在 $|z-a|<R$ 内幂级数绝对收敛，在 $|z-a|>R$ 内发散；在任何闭子圆盘 $|z-a|\\le r<R$ 上一致收敛，因此可以逐项求导与逐项积分任意多次，和函数在收敛圆内解析。\n\n**Taylor 定理：** 设 $f$ 在圆盘 $D(a,R)$ 上解析，则对 $|z-a|<R$，\n\n$$\nf(z)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(a)}{n!}(z-a)^n,\n$$\n\n且收敛半径至少为 $R$。\n\n证明思路：取 $r$ 使 $|z-a|<r<R$，在圆 $|w-a|=r$ 上用 Cauchy 积分公式，\n\n$$\nf(z)=\\frac1{2\\pi i}\\oint_{|w-a|=r}\\frac{f(w)}{w-z}\\,dw.\n$$\n\n在圆周上 $\\left|\\frac{z-a}{w-a}\\right|=\\frac{|z-a|}{r}<1$，于是\n\n$$\n\\frac1{w-z}=\\frac1{w-a}\\cdot\\frac1{1-\\frac{z-a}{w-a}}\n=\\sum_{n=0}^\\infty\\frac{(z-a)^n}{(w-a)^{n+1}},\n$$\n\n级数关于 $w$ 在圆周上一致收敛（几何级数的尾项由 $\\left(\\frac{|z-a|}{r}\\right)^N$ 控制），可以和积分交换；逐项积分并用上一课的一般化 Cauchy 公式得 $\\frac1{2\\pi i}\\oint\\frac{f(w)}{(w-a)^{n+1}}dw=\\frac{f^{(n)}(a)}{n!}$，即得结论。由于 $r<R$ 任意，收敛半径至少为 $R$。\n\n重要推论：复可导（解析）等价于局部可以展开成收敛的幂级数，因此解析函数也常被称为全纯函数或解析函数。由系数公式 $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint\\frac{f(w)}{(w-a)^{n+1}}dw$ 还可得到 Cauchy 估计：\n\n$$\n|f^{(n)}(a)|\\le\\frac{n!\\,M(r)}{r^n},\\qquad M(r)=\\max_{|w-a|=r}|f(w)|.\n$$\n\n例：$e^z=\\sum_{n=0}^\\infty z^n/n!$（$R=\\infty$）；$\\frac1{1-z}=\\sum_{n=0}^\\infty z^n$（$|z|<1$）；$\\log(1+z)=\\sum_{n=1}^\\infty(-1)^{n-1}z^n/n$（$|z|<1$，在 $z=-1$ 处有奇点）；$\\frac1{1+z^2}=\\sum_{n=0}^\\infty(-1)^n z^{2n}$（$|z|<1$）。收敛半径由“最近的奇点”决定，这是 Taylor 定理与解析延拓的一个基本现象。\n\n## Laurent 级数与孤立奇点\n\n设 $f$ 在圆环 $A=\\{z:r<|z-a|<R\\}$ 内解析（允许 $r=0$，此时 $a$ 是孤立奇点）。则 $f$ 在 $A$ 内可以展开为双边级数\n\n$$\nf(z)=\\sum_{n=-\\infty}^{\\infty}c_n(z-a)^n,\\qquad\nc_n=\\frac1{2\\pi i}\\oint_{|z-a|=\\rho}\\frac{f(z)}{(z-a)^{n+1}}\\,dz\\quad(r<\\rho<R),\n$$\n\n且级数在 $A$ 的任意紧子集上一致收敛。证明与 Taylor 定理类似：在环形区域边界上用 Cauchy 积分公式，把核分别按 $|w-a|>|z-a|$ 与 $|w-a|<|z-a|$ 展开成几何级数。注意系数 $c_n$ 依赖于所取的圆环；同一个函数在不同圆环上的 Laurent 展开可以完全不同。\n\n**例：** $f(z)=\\frac1{z(z-1)}=-\\frac1z+\\frac1{z-1}$。在 $0<|z|<1$ 上，\n\n$$\nf(z)=-\\frac1z-\\frac1{1-z}=-\\frac1z-\\sum_{n=0}^\\infty z^n,\n$$\n\n故 $c_{-1}=-1$，$\\operatorname{Res}(f,0)=-1$。在 $|z|>1$ 上，\n\n$$\nf(z)=-\\frac1z+\\frac1z\\cdot\\frac1{1-1/z}=-\\frac1z+\\sum_{n=1}^\\infty z^{-n}=\\sum_{n=2}^\\infty z^{-n},\n$$\n\n这个展开中 $z^{-1}$ 的系数是 $0$，但它**不是** $0$ 处的留数：该展开的圆环为 $|z|>1$，并不是以 $0$ 的任意小去心邻域为定义域。留数是奇点 $a$ 的**去心邻域** $0<|z-a|<R$ 上 Laurent 展开中 $(z-a)^{-1}$ 的系数。这个例子提醒我们：Laurent 系数与所取圆环有关，而留数只与奇点本身有关。\n\n**孤立奇点的分类。** 设 $a$ 是 $f$ 的孤立奇点，$f$ 在 $0<|z-a|<R$ 上解析，Laurent 展开为\n\n$$\nf(z)=\\sum_{n=-\\infty}^\\infty c_n(z-a)^n.\n$$\n\n- 若 $c_n=0$ 对所有 $n<0$ 成立（主要部分为零），称 $a$ 为可去奇点（removable singularity）。此时 $f$ 在 $a$ 有界，并可通过令 $f(a)=c_0$ 在 $a$ 处解析延拓；等价地，$\\lim_{z\\to a}f(z)$ 存在。例如 $\\frac{\\sin z}{z}$ 在 $0$ 处可去，延拓值为 $1$。\n- 若存在正整数 $m$ 使 $c_{-m}\\ne0$ 而对 $n<-m$ 有 $c_n=0$，称 $a$ 为 $m$ 阶极点（pole of order $m$）。此时 $|f(z)|\\to\\infty$（$z\\to a$），且 $f(z)=\\frac{g(z)}{(z-a)^m}$，其中 $g$ 在 $a$ 附近解析且 $g(a)\\ne0$。例如 $\\frac1{z^2}$ 在 $0$ 处为二阶极点，$\\frac1z$ 为一阶极点（简单极点）。\n- 若主要部分有无穷多个非零项，称 $a$ 为本性奇点（essential singularity）。此时 $f$ 在 $a$ 附近无界且极限不存在；更强地，Casorati–Weierstrass 定理说 $f$ 在 $a$ 的任意去心邻域内取到的值在 $\\mathbb C$ 中稠密，Picard 定理则说它至多漏掉一个值。例如 $e^{1/z}=1+\\frac1z+\\frac1{2!z^2}+\\cdots$ 在 $0$ 处为本性奇点。\n\n**可去奇点的判定：** 若 $f$ 在 $0<|z-a|<R$ 上解析且有界，则 $a$ 是可去奇点。证明思路：令 $h(z)=(z-a)f(z)$（$z\\ne a$），$h(a)=0$；$h$ 在去心圆盘上解析，且由 $f$ 有界知 $h$ 在 $a$ 连续，由 Morera 定理（或 Cauchy 积分公式的直接估计）$h$ 在圆盘上解析；于是 $h(z)=(z-a)g(z)$，其中 $g$ 在 $a$ 解析，且 $z\\ne a$ 时 $g(z)=f(z)$，这就给出了延拓。这个“乘上 $(z-a)$ 消去奇点”的技巧在证明中很常用。\n\n非孤立奇点不在上述分类之内。例如 $\\sqrt z$ 与 $\\log z$ 在 $0$ 处是分支点（多值函数的支点），$0$ 的任意去心邻域内都有无穷多个“分支”或奇点，不存在单值的 Laurent 展开；$\\frac1{\\sin(1/z)}$ 的奇点 $\\frac1{n\\pi}$ 在 $0$ 处聚集，所以 $0$ 是非孤立奇点。Riemann 面的思想正是为了处理这些多值结构。\n\n## 留数定理\n\n设 $a$ 是 $f$ 的孤立奇点，定义留数\n\n$$\n\\operatorname{Res}(f,a)=c_{-1},\n$$\n\n即 $f$ 在 $a$ 的去心邻域上 Laurent 展开中 $(z-a)^{-1}$ 的系数。由 Cauchy 积分公式，若 $\\gamma$ 是 $a$ 附近的小圆，则 $\\oint_\\gamma f=2\\pi i\\operatorname{Res}(f,a)$。\n\n**留数的计算。** 若 $a$ 是简单极点，则\n\n$$\n\\operatorname{Res}(f,a)=\\lim_{z\\to a}(z-a)f(z).\n$$\n\n若 $a$ 是 $m$ 阶极点，则\n\n$$\n\\operatorname{Res}(f,a)=\\frac1{(m-1)!}\\lim_{z\\to a}\\frac{d^{m-1}}{dz^{m-1}}\\bigl((z-a)^mf(z)\\bigr).\n$$\n\n例如 $f(z)=e^z/(z^2+1)$ 在 $i$ 处的留数为 $\\frac{e^i}{2i}$；$f(z)=1/z^2$ 在 $0$ 处留数为 $0$（尽管它是极点）。若 $f=g/h$，$h(a)=0$、$h'(a)\\ne0$、$g(a)\\ne0$，则 $a$ 是简单极点，且 $\\operatorname{Res}(f,a)=\\frac{g(a)}{h'(a)}$。\n\n**留数定理：** 设 $f$ 在区域 $D$ 内除有限个孤立奇点 $a_1,\\dots,a_n$ 外解析，$\\gamma$ 是 $D$ 内正向的简单闭曲线，其内部包含全部 $a_k$ 且不含其他奇点，则\n\n$$\n\\oint_\\gamma f(z)\\,dz=2\\pi i\\sum_{k=1}^n\\operatorname{Res}(f,a_k).\n$$\n\n证明思路：在每个 $a_k$ 周围取充分小的圆 $C_k$，用割线把 $\\gamma$ 与各 $C_k$ 之间的区域化为单连通区域，由 Cauchy 定理，$\\oint_\\gamma f=\\sum_k\\oint_{C_k}f$；每个小圆积分由 Laurent 展开逐项积分（只有 $(z-a_k)^{-1}$ 项非零）等于 $2\\pi i\\operatorname{Res}(f,a_k)$。故结论成立。这个定理把复杂的围道积分化成了有限个局部系数的计算，是复分析最有力的计算工具之一。\n\n### 用留数计算实积分\n\n**例：** 计算 $\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^2}$。取上半圆围道 $\\Gamma_R$：实轴段 $[-R,R]$ 加上上半圆弧 $C_R$（$|z|=R$，$\\operatorname{Im}z\\ge0$）。$f(z)=\\frac1{1+z^2}$ 在 $\\Gamma_R$ 内有奇点 $i$。由留数定理，\n\n$$\n\\oint_{\\Gamma_R}\\frac{dz}{1+z^2}=2\\pi i\\operatorname{Res}(f,i)=2\\pi i\\cdot\\frac1{2i}=\\pi.\n$$\n\n在 $C_R$ 上，$|1+z^2|\\ge R^2-1$，所以\n\n$$\n\\left|\\int_{C_R}\\frac{dz}{1+z^2}\\right|\\le\\frac{\\pi R}{R^2-1}\\to0\\qquad(R\\to\\infty).\n$$\n\n因此 $\\int_{-R}^R\\frac{dx}{1+x^2}\\to\\pi$，从而 $\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}=\\pi$。\n\n这个论证包含了用留数算实积分的三个步骤：把实积分补成闭路积分；用留数定理算闭路积分；证明补上的弧段积分趋于 $0$。第三步必须单独估计，不能省略。弧段估计常用 $|f(z)|\\le M_R$ 与长度 $\\pi R$ 的 ML 不等式；对于含 $e^{iaz}$ 的积分，则常常需要 Jordan 引理。并非所有“把被积函数延拓到复平面”的尝试都可行：选择围道时要避开奇点，并保证补上的部分确实趋于 $0$。\n\n**辐角原理与 Rouché 定理。** 设 $f$ 在围道 $\\gamma$ 内除极点外解析，在 $\\gamma$ 上无零点与极点。则\n\n$$\n\\frac1{2\\pi i}\\oint_\\gamma\\frac{f'(z)}{f(z)}\\,dz=Z-P,\n$$\n\n其中 $Z,P$ 分别是 $\\gamma$ 内零点与极点的个数（按重数计）。证明：若 $a$ 是 $m$ 阶零点，则 $f'/f$ 在 $a$ 处有简单极点，留数为 $m$；若 $a$ 是 $m$ 阶极点，留数为 $-m$；再用留数定理。由此得到 **Rouché 定理**：若 $f,g$ 在 $\\gamma$ 内及 $\\gamma$ 上解析，且 $|g(z)|<|f(z)|$ 在 $\\gamma$ 上成立，则 $f$ 与 $f+g$ 在 $\\gamma$ 内零点个数相同（按重数计）。证明思路：考虑 $f_t=f+tg$（$0\\le t\\le1$）。由 $|tg|<|f|$ 知 $f_t$ 在 $\\gamma$ 上无零点，辐角原理给出的零点个数 $\\frac1{2\\pi i}\\oint f_t'/f_t$ 关于 $t$ 连续且取整数值，故为常数；$t=0$ 与 $t=1$ 的零点数相同。\n\n**代数基本定理：** 每个 $n\\ge1$ 次复系数多项式 $p(z)=z^n+a_{n-1}z^{n-1}+\\cdots+a_0$ 在 $\\mathbb C$ 中恰有 $n$ 个零点（按重数计）。证明：取 $R>\\max\\{1,\\sum_{k=0}^{n-1}|a_k|\\}$。在 $|z|=R$ 上，\n\n$$\n\\left|\\sum_{k=0}^{n-1}a_kz^k\\right|\\le\\sum_{k=0}^{n-1}|a_k|R^k\\le\\left(\\sum_{k=0}^{n-1}|a_k|\\right)R^{n-1}<R^n=|z^n|.\n$$\n\n对 $f(z)=z^n$ 与 $g(z)=\\sum_{k=0}^{n-1}a_kz^k$ 用 Rouché 定理：$p=f+g$ 在 $|z|<R$ 内的零点个数等于 $z^n$ 的零点个数，即 $n$。由于 $R$ 以外的点的模大于 $R$ 时 $|z^n|$ 严格占优，可类似说明 $|z|>R$ 处没有零点（或直接对 $1/z$ 讨论）；更简单地，$|z|>R$ 时 $|z^n|>|\\sum a_kz^k|$，故 $p\\ne0$。于是全部 $n$ 个零点都在 $|z|<R$ 内。这个证明的美妙之处在于：完全不求根，只用边界上的模长比较。\n\n## 最大模原理、Liouville 定理与 Schwarz 引理\n\n**最大模原理（maximum modulus principle）：** 设 $f$ 在区域 $D$ 上解析。若 $|f|$ 在某点 $a\\in D$ 取得最大值，则 $f$ 在 $D$ 上为常数。等价地，非常数解析函数的模不能在区域内部取得最大值；在有界区域上连续到边界的非常数函数，最大模只能在边界取得。\n\n证明思路：由 Cauchy 积分公式，$f(a)$ 等于 $f$ 在以 $a$ 为圆心的小圆周上的平均值：\n\n$$\nf(a)=\\frac1{2\\pi}\\int_0^{2\\pi}f(a+re^{it})\\,dt.\n$$\n\n若 $|f(a)|=M$ 且 $M$ 是最大值，则\n\n$$\nM=|f(a)|\\le\\frac1{2\\pi}\\int_0^{2\\pi}|f(a+re^{it})|\\,dt\\le M,\n$$\n\n所以圆周上 $|f|=M$；由 $r>0$ 任意小，$|f|\\equiv M$ 在 $a$ 的某个邻域内成立。在这个邻域内写 $|f|^2=u^2+v^2=M^2$，对 $x,y$ 求导并用 CR 方程，可得 $u_x=u_y=v_x=v_y=0$（因为系数行列式为 $M^2>0$），所以 $f$ 局部为常数。再由解析函数的唯一性定理（或开映射定理）沿连通区域延拓，$f$ 在整个 $D$ 上为常数。最小值情形对 $1/f$（当 $f$ 无零点时）或对 $-f$ 类似讨论。\n\n**Liouville 定理：** 有界整函数必为常数。证明：设 $|f(z)|\\le M$ 对一切 $z\\in\\mathbb C$ 成立。由 Cauchy 估计（取 $n=1$），对任意 $a\\in\\mathbb C$ 与任意 $r>0$，\n\n$$\n|f'(a)|\\le\\frac{M( r)}r\\le\\frac Mr.\n$$\n\n令 $r\\to\\infty$ 得 $f'(a)=0$。$a$ 任意，且 $\\mathbb C$ 连通，故 $f$ 为常数。Liouville 定理的一个经典推论是代数基本定理：若 $p$ 是非常数多项式且处处不为零，则 $1/p$ 是有界整函数，从而是常数，与 $p$ 非常数矛盾。这个证明与上一节的 Rouché 证明形成有趣对比：一个用“没有零点”导出矛盾，一个用“边界上幂函数占优”数零点。\n\n**Schwarz 引理：** 设 $f$ 把单位圆盘 $\\mathbb D=\\{z:|z|<1\\}$ 映入自身，$f$ 在 $\\mathbb D$ 上解析且 $f(0)=0$。则\n\n$$\n|f(z)|\\le|z|\\quad(z\\in\\mathbb D),\\qquad |f'(0)|\\le1.\n$$\n\n等号成立的情形：若存在 $z_0\\ne0$ 使 $|f(z_0)|=|z_0|$，或 $|f'(0)|=1$，则 $f(z)=cz$，其中 $|c|=1$。\n\n证明思路：$g(z)=f(z)/z$ 在 $0<|z|<1$ 上解析；由 $f(0)=0$ 与 $f$ 有界，$0$ 是 $g$ 的可去奇点，可令 $g(0)=f'(0)$。对任意 $0<r<1$，在 $|z|=r$ 上 $|g(z)|\\le1/r$；由最大模原理，对 $|z|\\le r$ 有 $|g(z)|\\le1/r$。令 $r\\to1$ 得 $|g(z)|\\le1$，即 $|f(z)|\\le|z|$，且 $|f'(0)|=|g(0)|\\le1$。若等号成立，则 $|g|$ 在内部达到最大值 $1$，由最大模原理 $g$ 为常数，$|g|\\equiv1$，于是 $f(z)=cz$，$|c|=1$。Schwarz 引理是单位圆盘双全纯自映射分类、双曲几何与复动力系统的起点之一。\n\n## 共形映射与 Riemann 面初识\n\n**共形映射。** 若 $f$ 在区域 $D$ 上解析且 $f'(z)\\ne0$ 对一切 $z\\in D$ 成立，则 $f$ 局部是双全纯的，且保持曲线夹角的大小与方向，称为共形映射（conformal map）。例如 $z\\mapsto z^2$ 在 $\\mathbb C\\setminus\\{0\\}$ 上共形，但在 $0$ 处 $f'(0)=0$，不保角（它把角放大为两倍）；$e^z$ 是整函数且导数处处非零，因而是共形映射，但它不是单射（周期 $2\\pi i$）。若只要求 $f'$ 在某点非零，则只能得到局部的双全纯性（反函数定理的复版本）。\n\n**Möbius 变换：** 形如\n\n$$\nT(z)=\\frac{az+b}{cz+d},\\qquad ad-bc\\ne0\n$$\n\n的映射称为 Möbius 变换（分式线性变换）。它在 Riemann 球面 $\\widehat{\\mathbb C}=\\mathbb C\\cup\\{\\infty\\}$ 上是双全纯的，并把广义圆（圆与直线）映成广义圆。Riemann 球面的双全纯自同构恰为全体 Möbius 变换；复平面 $\\mathbb C$ 的双全纯自同构恰为仿射变换 $z\\mapsto az+b$（$a\\ne0$），即 Möbius 变换中 $c=0$ 的情形；单位圆盘的双全纯自同构则为 $z\\mapsto e^{i\\theta}\\frac{z-\\alpha}{1-\\bar\\alpha z}$（$|\\alpha|<1$）。例如\n\n$$\nz\\mapsto i\\,\\frac{1-z}{1+z}\n$$\n\n把单位圆盘映到上半平面：对 $|z|<1$，$\\operatorname{Re}\\frac{1-z}{1+z}=\\frac{1-|z|^2}{|1+z|^2}>0$，故 $i\\frac{1-z}{1+z}$ 的虚部为正。这个映射与它的逆映射在把圆盘上的问题化为半平面上的问题时非常常用。\n\n**Riemann 映射定理：** 每个单连通的真子区域 $D\\subsetneq\\mathbb C$（即 $D$ 单连通且 $D\\ne\\mathbb C$）都存在双全纯映射 $f:D\\to\\mathbb D$ 到单位圆盘。若给定 $z_0\\in D$，还可以要求 $f(z_0)=0$、$f'(z_0)>0$，此时 $f$ 唯一。这个定理是复分析中最深刻的结果之一，其证明需要正规族与 Montel 定理等工具，本课不展开。它说明“单连通区域在共形意义下只有一种”，但一般区域（如圆环）就不一样：圆环 $\\{1<|z|<R\\}$ 与单位圆盘不双全纯，因为圆环上的全纯函数行为受“洞”的约束；两个圆环双全纯当且仅当它们的半径比相同。边界对应方面，若 $D$ 的边界是 Jordan 曲线，则双全纯映射可连续延拓到闭包上成为同胚（Carathéodory 定理），这为用共形映射求解 Laplace 方程的边值问题提供了理论基础。\n\n**应用举例。** 平面静电场的势函数、理想流体的势流、稳态热传导的温度分布都满足 Laplace 方程；共形映射把一区域上的 Laplace 边值问题拉回到另一个区域（例如圆盘或上半平面）。在圆盘上，调和函数可以用 Poisson 公式或 Fourier 级数显式表示；于是复杂区域的边值问题就化为求共形映射与展开级数的问题。这是复分析与 PDE 的重要交汇。\n\n**Riemann 面初识。** 多值函数如 $\\log z$ 与 $\\sqrt z$ 不能在 $\\mathbb C\\setminus\\{0\\}$ 上单值解析地定义。Riemann 的想法是：取多张复平面，沿适当的割线把它们粘起来，得到一个“覆盖”原区域的曲面，使多值函数在其上变成单值解析函数。例如 $\\sqrt z$：取两张沿正实轴割开的复平面，把第一张割线的上边缘与第二张割线的下边缘、第一张的下边缘与第二张的上边缘分别粘合，得到一张连通的曲面；在它上面 $\\sqrt z$ 是单值的，绕原点两圈回到原处。$\\log z$ 则需要无穷多张平面（螺旋面）。这些曲面就是最简单的 Riemann 面（一维复流形）：局部看起来像复平面，且坐标变换是全纯的。\n\nRiemann 球面 $\\widehat{\\mathbb C}$ 是最简单的紧 Riemann 面；其上的亚纯函数恰为有理函数。一般的紧 Riemann 面上亚纯函数构成一个有限扩大的域（函数域），其超越次数为 $1$，这是代数几何与复分析的深刻联系。单值化定理（uniformization theorem）断言：每个单连通的 Riemann 面都双全纯于以下三者之一：Riemann 球面、复平面、单位圆盘。这一分类定理把复几何、双曲几何与拓扑联系起来，也是本课程之后可以继续深入的方向。这里只作导览，严格定义与证明需要专门的 Riemann 面教材。\n\n## 例题\n\n### 例 1：两个圆环上的 Laurent 展开\n\n设 $f(z)=\\frac1{z(z-1)}$。求它在 $0<|z|<1$ 与 $|z|>1$ 上的 Laurent 展开，并求 $\\operatorname{Res}(f,0)$。\n\n**解。** 部分分式分解为 $f(z)=-\\frac1z+\\frac1{z-1}$。\n\n当 $0<|z|<1$ 时，$\\frac1{z-1}=-\\frac1{1-z}=-\\sum_{n=0}^\\infty z^n$，所以\n\n$$\nf(z)=-\\frac1z-\\sum_{n=0}^\\infty z^n,\\qquad 0<|z|<1,\n$$\n\n故 $\\operatorname{Res}(f,0)=-1$。\n\n当 $|z|>1$ 时，$\\frac1{z-1}=\\frac1z\\cdot\\frac1{1-1/z}=\\sum_{n=1}^\\infty z^{-n}$，所以\n\n$$\nf(z)=\\sum_{n=2}^\\infty z^{-n},\\qquad |z|>1.\n$$\n\n这个展开中 $z^{-1}$ 的系数是 $0$，但 $\\operatorname{Res}(f,0)$ 仍然是 $-1$。原因在于：留数取的是 $0<|z|<1$ 这一“贴近奇点”的圆环上的 $c_{-1}$；$|z|>1$ 的展开并没有定义在 $0$ 的任意小去心邻域上。若用残数公式 $\\lim_{z\\to0}zf(z)=\\lim_{z\\to0}\\frac1{z-1}=-1$ 直接计算，也能验证这一点。\n\n### 例 2：用上半圆围道计算 $\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}$\n\n取 $\\Gamma_R=[-R,R]\\cup C_R$，$C_R$ 为上半圆周。$R>1$ 时 $i$ 在 $\\Gamma_R$ 内，由留数定理\n\n$$\n\\oint_{\\Gamma_R}\\frac{dz}{1+z^2}=2\\pi i\\operatorname{Res}\\Bigl(\\frac1{1+z^2},i\\Bigr)=2\\pi i\\cdot\\frac1{2i}=\\pi.\n$$\n\n在 $C_R$ 上 $|1+z^2|\\ge R^2-1$，于是\n\n$$\n\\left|\\int_{C_R}\\frac{dz}{1+z^2}\\right|\\le\\frac{\\pi R}{R^2-1}\\to0.\n$$\n\n所以\n\n$$\n\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}=\\lim_{R\\to\\infty}\\int_{-R}^R\\frac{dx}{1+x^2}=\\pi.\n$$\n\n**为什么这样想：** 被积函数在实轴上没有奇点，在复平面上有 $i$ 与 $-i$ 两个简单极点；选上半圆可以把 $i$ 包进去而把 $-i$ 留在外面，同时 $|1+z^2|\\sim|z|^2$ 保证弧段积分以 $1/R$ 的速度衰减。若选下半圆，则应取 $-i$ 处的留数，结果同为 $\\pi$（注意方向与留数符号）。选择围道时要同时考虑奇点位置与弧段衰减。\n\n### 例 3：用 Rouché 定理数零点\n\n证明 $p(z)=z^4+3z+1$ 在单位圆盘 $|z|<1$ 内恰有一个零点。\n\n**解。** 在 $|z|=1$ 上，令 $f(z)=3z+1$，$g(z)=z^4$。则\n\n$$\n|g(z)|=1<2\\le|3z+1|=|f(z)|\n$$\n\n（第二个不等号来自 $|3z+1|\\ge3|z|-1=2$）。由 Rouché 定理，$p=f+g$ 与 $f(z)=3z+1$ 在 $|z|<1$ 内零点个数相同。$3z+1$ 只有一个零点 $z=-1/3$，且它也在单位圆内，故 $p$ 在 $|z|<1$ 内恰有一个零点。注意 Rouché 定理只数“个数”，不直接给出零点的位置；有时可以结合对称性、辐角或数值方法进一步定位。\n\n## 常见误区\n\n- **把不同圆环上的 Laurent 展开混用。** 同一个函数在不同圆环上的 Laurent 展开不同；留数是去心邻域上的 $c_{-1}$，不是随便一个展开中 $z^{-1}$ 的系数。\n- **把极点阶数算错。** $1/z^2$ 是二阶极点，留数为 $0$；$e^{1/z}$ 在 $0$ 处是本性问题，留数为 $1$（$1/z$ 的系数），不能只凭“极点公式”处理。\n- **以为所有闭路积分都等于 $2\\pi i$ 乘以留数之和。** 留数定理要求围道内部只有孤立奇点且围道不经过奇点；非孤立奇点（如 $\\frac1{\\sin(1/z)}$ 在 $0$ 附近）或分支点不能直接套用。多重围道还要注意内部区域的解析性。\n- **用留数算实积分时忽略弧段估计。** 必须证明补上的弧段积分趋于 $0$；对 $e^{iaz}$ 型的被积函数，直接估计通常不够，需要 Jordan 引理或更细致的方法。\n- **以为 Rouché 定理中的严格不等式可放松为 $\\le$。** 若在围道上有 $|g|=|f|$，零点可能在围道上，结论不成立；严格的 $|g|<|f|$ 不能少。\n- **把最大模原理用于无界区域。** 在无界区域上需要额外条件；例如 $e^z$ 在右半平面无界，$\\frac1{1+z}$ 在上半平面有界但最大模不在内部取到。对有界区域，通常要求 $f$ 在闭包上连续，才能说最大值在边界取得。\n- **把 Liouville 定理用于“有界”条件不满足的函数。** $e^z$ 是整函数但无界；$\\frac1{1+z^2}$ 有界但不是整函数；有界整函数才必为常数。\n- **把 Schwarz 引理的等号情形当作普遍结论。** 等号只在 $f$ 是圆盘的旋转时发生；对一般的 $f$ 只有 $|f(z)|\\le|z|$。\n- **以为 Riemann 映射定理适用于任意单连通区域。** 复平面 $\\mathbb C$ 本身不是真子域，不能双全纯映到圆盘（否则其逆是有界整函数，与 Liouville 定理矛盾）；圆环不是单连通，也不能与圆盘双全纯。\n- **把“共形”只理解为“保角”而忽略单射与导数条件。** $e^z$ 处处共形但不是单射；$z^2$ 在 $0$ 处不保角。局部共形只给出局部双全纯，整体双全纯还需要单射性与适当的区域条件。\n\n## 从复分析到几何与方程\n\n本课从 Cauchy 公式出发得到级数与留数，展示了复分析“局部解析性决定全局行为”的力量：一个解析函数由它在任意小圆盘上的值唯一决定；留数定理让围道积分变成代数计算；最大模原理与 Liouville 定理把“有界”“常数”这些整体性质与局部解析性联系起来。它们不仅是复分析的核心，也是代数基本定理、调和函数、Poisson 积分与 Riemann 面的起点。\n\n下一门核心课程“实分析：测度与积分”会从另一个方向回应本课的问题：Riemann 积分为什么不够？如何为一类更一般的集合与函数建立积分？收敛定理如何替代一致收敛？而偏微分方程课程中的 Laplace 方程、Dirichlet 问题与弱解，则会再次遇到共形映射、调和函数、级数展开与边界正则性。Riemann 面、单值化定理与共形映射的完整理论，需要阅读 Ahlfors、Stein–Shakarchi 或专门的 Riemann 面教材。\n\n自检时请尝试回答：为什么 $e^{1/z}$ 在本性奇点处没有极点的行为？Rouché 定理为什么要求严格不等式？$\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}$ 的弧段估计中 $R^2-1$ 从何而来？Riemann 映射定理为什么排除了 $\\mathbb C$？如果这些问题都能说清楚，你已经具备了继续学习复几何与调和分析的基础。",
      "checks": [
        {
          "type": "single",
          "question": "函数 $f(z)=e^{1/z}$ 在 $z=0$ 处的留数是多少？",
          "options": [
            "$0$",
            "$1$",
            "$\\frac12$",
            "留数不存在"
          ],
          "answer": 1,
          "explanation": "在去心邻域 $0<|z|<\\infty$ 上，$e^{1/z}=1+\\frac1z+\\frac1{2!z^2}+\\frac1{3!z^3}+\\cdots$，$(z-0)^{-1}$ 的系数为 $1$，故 $\\operatorname{Res}(f,0)=1$。$z=0$ 是本性奇点（不是极点），但孤立奇点的留数总有定义；不能套用极点的求导公式。",
          "id": "complex-analysis-2--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些命题正确？",
          "options": [
            "$f(z)=\\frac1{z^2}$ 在 $z=0$ 处有二阶极点",
            "$z=0$ 是 $\\frac{\\sin z}{z}$ 的可去奇点",
            "$e^{1/z}$ 在 $z=0$ 处是可去奇点",
            "有界整函数必为常数",
            "若 $f$ 在 $0$ 处有极点，则 $\\lim_{z\\to0}|f(z)|=\\infty$"
          ],
          "answer": [
            0,
            1,
            3,
            4
          ],
          "explanation": "A 对：$1/z^2$ 的 Laurent 主要部分为 $z^{-2}$，是二阶极点。B 对：$\\frac{\\sin z}{z}=1-\\frac{z^2}{6}+\\cdots$ 主要部分为零，且 $z\\to0$ 时极限为 $1$，故可去。C 错：$e^{1/z}=\\sum_{n=0}^\\infty\\frac1{n!z^n}$ 的负幂项有无穷多个非零项，是本性奇点。D 对：Liouville 定理。E 对：若 $f=g/(z-a)^m$，$g$ 在 $a$ 附近解析且 $g(a)\\ne0$，则 $|f(z)|\\to\\infty$。",
          "id": "complex-analysis-2--check-2"
        },
        {
          "type": "input",
          "question": "用留数定理计算反常积分 $\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^2}=$____。",
          "accepted": [
            "π",
            "pi",
            "3.1416",
            "圆周率"
          ],
          "placeholder": "输入结果",
          "explanation": "取上半圆围道，$\\frac1{1+z^2}$ 在围道内只有奇点 $i$，留数为 $\\frac1{2i}$，闭路积分为 $2\\pi i\\cdot\\frac1{2i}=\\pi$。上半圆弧上的积分不超过 $\\frac{\\pi R}{R^2-1}\\to0$，故实轴积分趋于 $\\pi$。",
          "id": "complex-analysis-2--check-3"
        },
        {
          "type": "single",
          "question": "多项式 $p(z)=z^4+3z+1$ 在单位圆盘 $|z|<1$ 内有多少个零点（按重数计）？",
          "options": [
            "$0$ 个",
            "$1$ 个",
            "$2$ 个",
            "$4$ 个"
          ],
          "answer": 1,
          "explanation": "在 $|z|=1$ 上，令 $f(z)=3z+1$、$g(z)=z^4$，则 $|3z+1|\\ge3|z|-1=2>1=|g(z)|$。由 Rouché 定理，$p=f+g$ 与 $f$ 在 $|z|<1$ 内零点个数相同；$3z+1$ 的唯一零点 $-1/3$ 在单位圆内，故 $p$ 在 $|z|<1$ 内恰有 $1$ 个零点。注意不能把这里的结论与“$4$ 次多项式共有 $4$ 个复零点”混淆：其余 $3$ 个零点在单位圆外。",
          "id": "complex-analysis-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $f(z)=\\dfrac{z+1}{z^2-1}$。求 $f$ 的全部孤立奇点，判断其类型，并求各奇点处的留数。",
          "hint": "先因式分解并约去公因子，注意约分后得到的表达式在 $z=-1$ 处虽然分母为零，但极限存在；分别考察 $z=1$ 与 $z=-1$。",
          "solution": "因式分解得\n$$f(z)=\\frac{z+1}{(z-1)(z+1)}.$$\n在 $z\\ne-1$ 时 $f(z)=\\frac1{z-1}$。\n\n$z=1$：分母 $z-1$ 是一次因子，$z+1$ 在 $1$ 处为 $2\\ne0$，故 $z=1$ 是简单极点，\n$$\\operatorname{Res}(f,1)=\\lim_{z\\to1}(z-1)f(z)=\\lim_{z\\to1}\\frac{z+1}{z+1}=1.$$\n\n$z=-1$：原始表达式在 $-1$ 处为 $0/0$，但\n$$\\lim_{z\\to-1}f(z)=\\lim_{z\\to-1}\\frac1{z-1}=-\\frac12,$$\n极限存在且有限，所以 $z=-1$ 是可去奇点；补充定义 $f(-1)=-\\frac12$ 后 $f$ 在该点解析。可去奇点的主要部分为零，故\n$$\\operatorname{Res}(f,-1)=0.$$\n\n因此全部孤立奇点为 $\\pm1$：$1$ 是简单极点，留数 $1$；$-1$ 是可去奇点，留数 $0$。",
          "id": "complex-analysis-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用留数定理计算\n$$\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}.$$",
          "hint": "令 $z=e^{i\\theta}$，则 $\\cos\\theta=\\frac12(z+z^{-1})$，$d\\theta=\\frac{dz}{iz}$。把积分化为单位圆上的围道积分，解二次方程 $z^2+4z+1=0$，判断哪个根在 $|z|<1$ 内。",
          "solution": "令 $z=e^{i\\theta}$，当 $\\theta$ 从 $0$ 到 $2\\pi$ 时 $z$ 沿单位圆 $|z|=1$ 逆时针绕一周。因为\n$$2+\\cos\\theta=2+\\frac12\\left(z+\\frac1z\\right)=\\frac{z^2+4z+1}{2z},\\qquad d\\theta=\\frac{dz}{iz},$$\n所以\n$$I=\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}=\\oint_{|z|=1}\\frac{2z}{z^2+4z+1}\\cdot\\frac{dz}{iz}=\\frac2i\\oint_{|z|=1}\\frac{dz}{z^2+4z+1}.$$\n方程 $z^2+4z+1=0$ 的根为\n$$z_1=-2+\\sqrt3\\approx-0.268,\\qquad z_2=-2-\\sqrt3\\approx-3.732.$$\n只有 $z_1$ 在单位圆内。$g(z)=\\frac{2/i}{z^2+4z+1}$ 在 $z_1$ 处为简单极点，且 $g(z)=\\frac{2/i}{(z-z_1)(z-z_2)}$，故\n$$\\operatorname{Res}(g,z_1)=\\frac{2/i}{z_1-z_2}=\\frac{2/i}{2\\sqrt3}=\\frac1{i\\sqrt3}.$$\n由留数定理，\n$$I=2\\pi i\\cdot\\frac1{i\\sqrt3}=\\frac{2\\pi}{\\sqrt3}.$$\n检查：$\\cos\\theta$ 在 $[0,2\\pi]$ 上取遍 $[-1,1]$，分母 $2+\\cos\\theta\\in[1,3]$，积分应为正且介于 $\\frac{2\\pi}{3}$ 与 $2\\pi$ 之间；$\\frac{2\\pi}{\\sqrt3}\\approx3.628$，确实在此范围内。",
          "id": "complex-analysis-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明 Schwarz 引理：设 $f$ 在单位圆盘 $\\mathbb D=\\{|z|<1\\}$ 上解析，$|f(z)|<1$ 对一切 $z\\in\\mathbb D$ 成立，且 $f(0)=0$。则\n$$|f(z)|\\le|z|\\quad(z\\in\\mathbb D),\\qquad |f'(0)|\\le1.$$\n并证明：若存在 $z_0\\ne0$ 使 $|f(z_0)|=|z_0|$，或 $|f'(0)|=1$，则存在 $|c|=1$ 使 $f(z)=cz$。",
          "hint": "令 $g(z)=f(z)/z$（$z\\ne0$），说明 $0$ 是可去奇点并令 $g(0)=f'(0)$；在 $|z|=r$ 上用 $|g|\\le1/r$，再对 $g$ 用最大模原理。等号情形由最大模原理的等号条件得到。",
          "solution": "因为 $f$ 在 $\\mathbb D$ 上解析且 $f(0)=0$，可写 $f(z)=z\\,g(z)$，其中\n$$g(z)=\\begin{cases}\\dfrac{f(z)}{z},&z\\ne0,\\\\ f'(0),&z=0.\\end{cases}$$\n$g$ 在 $\\mathbb D\\setminus\\{0\\}$ 上解析，且 $\\lim_{z\\to0}g(z)=f'(0)$，所以 $0$ 是可去奇点，$g$ 在 $\\mathbb D$ 上解析。\n\n任取 $0<r<1$。在 $|z|=r$ 上，$|g(z)|=\\frac{|f(z)|}{r}<\\frac1r$。由最大模原理（对 $\\overline{D(0,r)}$ 上的 $g$），对一切 $|z|\\le r$ 有 $|g(z)|\\le\\frac1r$。令 $r\\to1^-$ 得 $|g(z)|\\le1$ 对一切 $z\\in\\mathbb D$ 成立。于是\n$$|f(z)|=|z|\\,|g(z)|\\le|z|,\\qquad |f'(0)|=|g(0)|\\le1.$$\n\n等号情形：若存在 $z_0\\ne0$ 使 $|f(z_0)|=|z_0|$，则 $|g(z_0)|=1$；若 $|f'(0)|=1$，则 $|g(0)|=1$。两种情形下 $|g|$ 都在区域内部的点达到最大值 $1$。由最大模原理，$g$ 必为常数 $c$，且 $|c|=1$。于是 $f(z)=cz$，$|c|=1$。\n\n注：$g$ 在 $|z|=r$ 上满足 $|g|<1/r$，最大模原理的结论在闭圆盘上给出 $|g|\\le1/r$；这里不需要 $f$ 在边界上有定义，因为 $r<1$ 可以任意接近 $1$。",
          "id": "complex-analysis-2--exercise-3"
        }
      ],
      "takeaways": [
        "幂级数在收敛圆内可逐项求导与积分；解析函数在圆盘上有 Taylor 展开，收敛半径至少到最近的奇点。",
        "Laurent 展开依赖于所取圆环；留数是奇点去心邻域展开中 $(z-a)^{-1}$ 的系数，可去、极点、本性奇点由主要部分分类。",
        "留数定理把闭路积分化为留数之和；计算实积分时必须补上弧段估计，Rouché 定理要求围道上的严格模长不等式。",
        "辐角原理与 Rouché 定理给出零点计数；代数基本定理可由 Rouché 定理或 Liouville 定理证明。",
        "最大模原理体现解析函数的刚性；Liouville 定理、Schwarz 引理与共形映射的分类都由此展开。Riemann 映射定理与 Riemann 面是本课导览内容，完整理论需专门教材。"
      ],
      "furtherReading": [
        {
          "title": "Complex Analysis",
          "author": "Lars V. Ahlfors",
          "note": "留数、最大模原理与共形映射相关章节的经典处理；Riemann 面与单值化理论可进一步查阅专门的教材。"
        },
        {
          "title": "Complex Analysis",
          "author": "Elias M. Stein, Rami Shakarchi",
          "note": "级数展开、留数应用与共形映射部分讲解清晰，并强调与调和分析的联系，适合系统学习。"
        },
        {
          "title": "Visual Complex Analysis",
          "author": "Tristan Needham",
          "note": "对共形映射、Möbius 变换与留数的几何直观有大量图解，适合在严格证明之外建立图像。"
        }
      ]
    },
    {
      "id": "topology-1",
      "courseId": "topology",
      "order": 1,
      "title": "拓扑空间、基、连续映射与子空间",
      "summary": "从距离空间的开集出发，建立拓扑空间、基与子基、连续映射、同胚和子空间拓扑，并用余有限拓扑、下限拓扑等例子说明拓扑性质的相对性与常见误区。",
      "estimatedMinutes": 55,
      "objectives": [
        "能写出拓扑、基、子基的定义，并判断给定集合族是否构成拓扑或基。",
        "能用开集的原像判断映射连续性，并区分连续、开映射与同胚。",
        "能在子空间拓扑下判断集合的开闭性，计算闭包、内部与边界。",
        "能举出离散、平庸、余有限与下限拓扑等例子，并比较它们的粗细与可数性。"
      ],
      "content": "## 从距离到开集\n\n在数学分析中，函数 $f:\\mathbb R\\to\\mathbb R$ 在 $x_0$ 处连续的定义是：对每个 $\\varepsilon>0$，存在 $\\delta>0$，使得 $|x-x_0|<\\delta$ 时 $|f(x)-f(x_0)|<\\varepsilon$。这个定义依赖“距离”。可是同一个连续性还可以只用开集重述：$f$ 连续，当且仅当每个开集的原像是在开集。后一种说法不涉及具体距离，因此可以搬到任意“有开集”的集合上——这就是拓扑空间。\n\n我们真正关心的是极限、收敛、紧致、连通这些结构，而不是某一把尺子。赋予集合一族开集，相当于告诉它“哪些点算靠近”“哪些点可以分开”；不同的开集族可能给出不同的拓扑，即使在同一个集合上也是如此。\n\n> **定义（拓扑空间）** 设 $X$ 为非空集合。若 $\\tau\\subseteq\\mathcal P(X)$ 满足：(1) $\\varnothing,X\\in\\tau$；(2) $\\tau$ 中任意多个集合的并仍在 $\\tau$ 中；(3) $\\tau$ 中有限多个集合的交仍在 $\\tau$ 中，则称 $\\tau$ 为 $X$ 上的一个拓扑，$(X,\\tau)$ 为拓扑空间，$\\tau$ 中的集合称为开集。补集是开集的集合称为闭集。\n\n注意开集公理只说“任意并”和“有限交”：无限多个开集的交未必开，例如 $\\bigcap_{n\\ge1}(-1/n,1/n)=\\{0\\}$ 在 $\\mathbb R$ 中不是开集。\n\n几个基本例子值得熟悉：\n\n- **离散拓扑** $\\tau=\\mathcal P(X)$：所有子集都开。它是最细的拓扑。\n- **平庸拓扑** $\\tau=\\{\\varnothing,X\\}$：它是最粗的拓扑。\n- **余有限拓扑**：设 $X$ 无限，$\\tau=\\{\\varnothing\\}\\cup\\{U\\subseteq X:X\\setminus U\\text{ 有限}\\}$。它只比平庸拓扑细一点，却会让“开集”非常巨大。\n- **下限拓扑**：在 $\\mathbb R$ 上以所有 $[a,b)$ 为基生成的拓扑，记作 $\\tau_{\\mathrm{ll}}$。它比通常拓扑严格细，因为 $(a,b)=\\bigcup_{n\\ge1}[a+1/n,b)$ 是下限开集，而 $[0,1)$ 不是通常开集。\n- **度量拓扑**：度量空间 $(X,d)$ 中，以开球 $B(x,r)=\\{y:d(x,y)<r\\}$ 为基生成的拓扑；$\\mathbb R$ 的通常拓扑就是 $d(x,y)=|x-y|$ 的度量拓扑。\n\n## 基与子基：用少量开集生成拓扑\n\n给出整个拓扑往往很啰嗦。通常只需指定一族“基本开集”，让所有开集都是它们的并。\n\n> **定义（基）** 设 $\\mathcal B\\subseteq\\mathcal P(X)$。若 (1) $X=\\bigcup_{B\\in\\mathcal B}B$；(2) 对任意 $B_1,B_2\\in\\mathcal B$ 与 $x\\in B_1\\cap B_2$，存在 $B_3\\in\\mathcal B$ 使 $x\\in B_3\\subseteq B_1\\cap B_2$，则称 $\\mathcal B$ 为某个拓扑的基。由 $\\mathcal B$ 生成的拓扑是 $\\mathcal B$ 中任意多个元素的并（包括空并 $\\varnothing$）。\n\n条件 (2) 保证基元素足够“细”，能覆盖每次交叠。例如开区间 $(a,b)$ 构成 $\\mathbb R$ 的基；开球构成度量空间的基。若指定的是**子基** $\\mathcal S$，则先取 $\\mathcal S$ 中有限多个元素的交（空交规定为 $X$），这些交构成基。以 $\\{\\{a,b\\},\\{b,c\\}\\}$ 为子基，在 $X=\\{a,b,c\\}$ 上生成的拓扑为 $\\{\\varnothing,\\{b\\},\\{a,b\\},\\{b,c\\},X\\}$，共 $5$ 个开集。\n\n一个拓扑若存在可数基，称为**第二可数**的。$\\mathbb R^n$ 是第二可数的：以有理端点的开区间之积作基即可。下限拓扑却不是第二可数的（见练习三），这提醒我们：可数基是很强的限制，并非所有“看起来一维”的空间都满足。\n\n无穷乘积需要小心。对一族空间 $(X_i)_{i\\in I}$，**乘积拓扑**的基由 $\\prod_i U_i$ 构成，其中每个 $U_i$ 是 $X_i$ 的开集，且除有限多个 $i$ 外都有 $U_i=X_i$。它有如下泛性质：映射 $f:Z\\to\\prod_iX_i$ 连续，当且仅当每个分量 $p_i\\circ f$ 连续。若允许每个坐标都取任意开集，得到的是更细的盒拓扑；无穷乘积时二者通常不同。\n\n> **定义（闭包与内部）** 对 $A\\subseteq X$，称 $A$ 的**闭包** $\\operatorname{cl}A$ 为包含 $A$ 的最小闭集，即所有包含 $A$ 的闭集之交；称**内部** $\\operatorname{int}A$ 为含于 $A$ 的最大开集；称 $\\partial A=\\operatorname{cl}A\\setminus\\operatorname{int}A$ 为边界。若 $\\operatorname{cl}A=X$，称 $A$ 在 $X$ 中稠密。\n\n例如 $\\mathbb Q$ 在 $\\mathbb R$ 中稠密；在 $\\mathbb R$ 中，$\\operatorname{cl}\\mathbb Q=\\mathbb R$，$\\operatorname{int}\\mathbb Q=\\varnothing$，$\\partial\\mathbb Q=\\mathbb R$。这些概念都是相对于所在空间而言的，在子空间中计算时尤其要小心。\n\n## 连续映射、同胚与子空间\n\n> **定义（连续）** 设 $f:X\\to Y$ 是拓扑空间之间的映射。若对 $Y$ 中每个开集 $V$，原像 $f^{-1}(V)$ 都是 $X$ 中的开集，则称 $f$ 连续。\n\n这个定义与 $\\varepsilon$-$\\delta$ 定义在度量空间上一致。它还有几个常用等价形式：每个闭集的原像是闭集；对每个 $x\\in X$ 及 $f(x)$ 的每个邻域 $V$，存在 $x$ 的邻域 $U$ 使 $f(U)\\subseteq V$。连续性也可以**局部**验证：$f$ 连续当且仅当它在定义域的每一点连续。若 $X=A\\cup B$ 是有限个闭集之并，且 $f|_A$、$f|_B$ 连续，并在 $A\\cap B$ 上取值一致，则 $f$ 连续——这就是**粘贴引理**，证明只需对闭集 $F\\subseteq Y$ 写\n$$\nf^{-1}(F)=f|_A^{-1}(F)\\cup f|_B^{-1}(F),\n$$\n右边是两个闭集之并。若用开覆盖，只要在每个开集上连续即可，无需额外的一致性条件；但“有限个闭集”中的有限性不可去掉，可数多个闭集之并上的连续函数未必连续。\n\n连续的双射不一定有连续的逆。**同胚**是指连续双射且逆映射也连续；同胚保持所有只由开集定义的性质，这类性质称为拓扑性质。例如 $\\mathbb R$ 与 $(0,1)$ 通过 $x\\mapsto\\frac{1}{1+e^{-x}}$（其反函数为 $y\\mapsto\\ln\\frac{y}{1-y}$）同胚，而 $[0,1]$ 与 $(0,1)$ 不同胚：紧致性是拓扑性质，$[0,1]$ 紧致而 $(0,1)$ 不紧致（下一课）。把空间 $A$ 单射入 $Y$ 且把 $A$ 同胚地映到其像上，称 $A$ 嵌入 $Y$。\n\n对 $A\\subseteq X$，**子空间拓扑**规定：$U\\subseteq A$ 在 $A$ 中开，当且仅当存在 $X$ 中的开集 $O$ 使 $U=O\\cap A$。这一点常被忽略：在 $[0,1]$ 中，$[0,1/2)=(-1,1/2)\\cap[0,1]$ 与 $(1/2,1]=(1/2,2)\\cap[0,1]$ 都是开集，$(0,1)$ 也是开集；而 $\\{1/2\\}$ 不是开集，尽管它是闭集。开集与闭集不是互补关系，它们可以同时成立：$[0,1]$ 本身在子空间拓扑下既开又闭。\n\n## 例题\n\n**例 1（余有限拓扑）** 设 $X$ 无限，$\\tau=\\{\\varnothing\\}\\cup\\{U:X\\setminus U\\text{ 有限}\\}$。验证 $\\tau$ 是拓扑：有限个余有限集之交仍余有限；任意个余有限集之并，其余集是这些有限余集之交，仍有限（若其中有 $X$，并就是 $X$）。对 $x\\ne y$，$X\\setminus\\{y\\}$ 是含 $x$ 而不含 $y$ 的开集，所以单点集是闭集；但任意两个非空开集必相交（它们的余集之并仍是有限集，不可能等于无限集 $X$），所以它不满足 Hausdorff 分离性。这个例子说明：分离性不是自动成立的，下一课会正式讨论。\n\n**例 2（用原像验证连续）** 证明 $f:\\mathbb R\\to\\mathbb R$，$f(x)=x^2$ 连续。只需验证每个开区间 $(a,b)$ 的原像开；一般开集是开区间之并，原像操作保持并。分情况：\n- 若 $b\\le 0$，则 $f^{-1}((a,b))=\\varnothing$；\n- 若 $a<0<b$，则 $f^{-1}((a,b))=(-\\sqrt b,\\sqrt b)$；\n- 若 $0\\le a<b$，则 $f^{-1}((a,b))=(-\\sqrt b,-\\sqrt a)\\cup(\\sqrt a,\\sqrt b)$。\n\n三种情形都是开集，所以 $f$ 连续。可见“原像”把 $x^2$ 的单调分支拆开后，一切都回到了区间。\n\n**例 3（连续双射但不是同胚）** 令 $f:[0,1)\\to S^1$，$f(t)=(\\cos2\\pi t,\\sin2\\pi t)$，其中 $S^1$ 取 $\\mathbb R^2$ 的子空间拓扑。$f$ 连续且是双射。但 $[0,1/2)$ 在 $[0,1)$ 中开，其像 $f([0,1/2))$ 是圆周上从 $(1,0)$ 出发、不含 $(-1,0)$ 的那段弧；它在 $S^1$ 中不是开集（点 $(1,0)$ 附近有一部分弧落在其外）。等价地，取 $t_n=1-1/n$，则 $f(t_n)\\to(1,0)=f(0)$，但 $t_n\\not\\to0$，故逆映射在 $(1,0)$ 处不连续。这里定义域 $[0,1)$ 不紧致；下一课会看到，紧空间到 Hausdorff 空间的连续双射一定是同胚，这正说明了缺失的条件是什么。\n\n## 常见误区\n\n- **“开集就是非闭集”**：错。$\\varnothing$ 与 $X$ 永远既开又闭；在子空间里 $[0,1]$ 也既开又闭。开集的补集是闭集，这是定义，不表示开集本身不是闭集。\n- **“连续就是把开集映成开集”**：错。连续谈的是原像；把开集映成开集的映射叫开映射。$f(x)=x^2$ 把 $(-1,1)$ 映成 $[0,1)$，不是 $\\mathbb R$ 中开集，但它仍然连续。\n- **“子空间里的开集就是原空间里的开集”**：错。必须与原空间的开集取交，端点附近尤其容易判断错。\n- **“无限多个开集的交还是开集”**：错，$\\bigcap(-1/n,1/n)=\\{0\\}$ 就是反例。\n- **“连续双射必是同胚”**：错，例 3 就是反例；但在紧到 Hausdorff 的情形下结论成立。\n\n本课是导览：我们给出了点集拓扑的基本语言、若干例子和证明主线，但滤子、网、分离公理的完整理论、仿紧性等并未展开，需要读教材与做习题补足。下一课将集中处理紧致性、连通性、分离公理和商空间。",
      "checks": [
        {
          "type": "single",
          "question": "在 $[0,1]$ 的子空间拓扑下，下列哪个集合不是开集？",
          "options": [
            "$[0,\\tfrac12)$",
            "$(\\tfrac12,1]$",
            "$(0,1)$",
            "$\\{\\tfrac12\\}$"
          ],
          "answer": 3,
          "explanation": "$[0,\\tfrac12)=(-1,\\tfrac12)\\cap[0,1]$、$(\\tfrac12,1]=(\\tfrac12,2)\\cap[0,1]$、$(0,1)=(0,1)\\cap[0,1]$ 都是子空间开集；而任何包含 $\\tfrac12$ 的 $\\mathbb R$ 中开集都含有一个小区间，与 $[0,1]$ 相交后不止一个点，故 $\\{\\tfrac12\\}$ 不是开集。",
          "id": "topology-1--check-1"
        },
        {
          "type": "single",
          "question": "下列关于连续映射与同胚的说法，哪个正确？",
          "options": [
            "连续双射一定是同胚。",
            "同胚是连续双射，且其逆映射也连续。",
            "连续映射一定把开集映成开集。",
            "紧空间到 Hausdorff 空间的连续双射不一定同胚。"
          ],
          "answer": 1,
          "explanation": "同胚的定义就是连续双射且逆连续；$[0,1)\\to S^1$，$t\\mapsto e^{2\\pi it}$ 是连续双射但不是同胚，所以第一项错；连续映射只保证开集的原像开，第三项错；紧空间到 Hausdorff 空间的连续双射必为同胚（下一课），第四项错。",
          "id": "topology-1--check-2"
        },
        {
          "type": "multiple",
          "question": "以下映射中，哪些在通常拓扑下连续？",
          "options": [
            "$f:\\mathbb R\\to\\mathbb R,\\ f(x)=|x|$",
            "$f:\\mathbb R\\to\\mathbb R,\\ f(x)=1\\ (x\\ge0),\\ 0\\ (x<0)$",
            "$f:\\mathbb R\\to\\mathbb R,\\ f(x)=x^2$",
            "$f:\\mathbb R\\setminus\\{0\\}\\to\\mathbb R,\\ f(x)=1/x$",
            "Dirichlet 函数：$f(x)=1$ 当 $x\\in\\mathbb Q$，否则 $f(x)=0$"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "$|x|$ 与 $x^2$ 连续；$1/x$ 在定义域 $\\mathbb R\\setminus\\{0\\}$ 上连续。B 在 $0$ 处左右极限不同，不连续；Dirichlet 函数在每一点都不连续，因为每个邻域内同时有有理数与无理数。",
          "id": "topology-1--check-3"
        },
        {
          "type": "input",
          "question": "设 $X=\\{a,b,c\\}$，以 $\\{\\{a,b\\},\\{b,c\\}\\}$ 为子基生成的拓扑共有多少个开集？",
          "accepted": [
            "5",
            "五",
            "5个"
          ],
          "placeholder": "输入开集个数",
          "explanation": "子基元素的有限交为 $\\{a,b\\}$、$\\{b,c\\}$、$\\{b\\}$ 和 $X$；再取任意并，得到 $\\varnothing,\\{b\\},\\{a,b\\},\\{b,c\\},X$，共 $5$ 个。",
          "id": "topology-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $X=\\{1,2,3\\}$，$\\tau=\\{\\varnothing,\\{1\\},\\{1,2\\},X\\}$。(1) 验证 $\\tau$ 是拓扑；(2) 列出所有闭集；(3) 求 $\\operatorname{cl}\\{3\\}$、$\\operatorname{int}\\{1,3\\}$ 与 $\\partial\\{1,3\\}$。",
          "hint": "闭集是开集的补集；闭包是包含该集合的最小闭集，内部是含于该集合的最大开集。",
          "solution": "(1) 有限交与并都封闭：$\\{1\\}\\cap\\{1,2\\}=\\{1\\}$，其余交并与 $\\varnothing,X$ 的结果仍在 $\\tau$ 中，故 $\\tau$ 是拓扑。(2) 取补集得闭集为 $X,\\{2,3\\},\\{3\\},\\varnothing$。(3) 包含 $3$ 的闭集有 $\\{3\\},X$，最小的是 $\\{3\\}$，故 $\\operatorname{cl}\\{3\\}=\\{3\\}$；含于 $\\{1,3\\}$ 的开集有 $\\varnothing,\\{1\\}$，最大的是 $\\{1\\}$，故 $\\operatorname{int}\\{1,3\\}=\\{1\\}$。包含 $\\{1,3\\}$ 的闭集只有 $X$，所以 $\\operatorname{cl}\\{1,3\\}=X$，从而 $\\partial\\{1,3\\}=X\\setminus\\{1\\}=\\{2,3\\}$。注意 $\\{1,3\\}$ 本身既不是开集也不是闭集。",
          "id": "topology-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明粘贴引理：若 $X=A\\cup B$，$A,B$ 为闭集，$f:A\\to Y$、$g:B\\to Y$ 连续，且 $f|_{A\\cap B}=g|_{A\\cap B}$，则 $h:X\\to Y$（在 $A$ 上为 $f$，在 $B$ 上为 $g$）连续。再举一个例子说明：把“有限个闭集”改成“可数个闭集”后结论不成立。",
          "hint": "对闭集 $F\\subseteq Y$ 考察 $h^{-1}(F)$；可数反例可在 $X=\\{0\\}\\cup\\{1/n:n\\ge1\\}\\subseteq\\mathbb R$ 上构造只在 $0$ 处不连续的函数。",
          "solution": "对任意闭集 $F\\subseteq Y$，有 $h^{-1}(F)=f^{-1}(F)\\cup g^{-1}(F)$。因为 $f$ 连续、$A$ 闭，$f^{-1}(F)$ 是 $A$ 的闭集，从而作为 $X$ 的子集也闭；$g^{-1}(F)$ 同理。所以 $h^{-1}(F)$ 是两个闭集之并，仍闭，故 $h$ 连续。反例：令 $X=\\{0\\}\\cup\\{1/n:n\\ge1\\}$，$A_0=\\{0\\}$，$A_n=\\{1/n\\}$。每个 $A_n$ 都是 $X$ 的闭集且 $X=\\bigcup_{n\\ge0}A_n$。在 $A_0$ 上定义 $h(0)=0$，在每个 $A_n$ 上定义 $h(1/n)=1$。每个限制都连续（单点空间上的映射连续），但 $1/n\\to0$ 而 $h(1/n)=1\\not\\to0=h(0)$，所以 $h$ 在 $0$ 处不连续。可见有限闭覆盖中的“有限”不能随意换成可数。",
          "id": "topology-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "在 $\\mathbb R$ 上令 $\\tau_{\\mathrm{ll}}$ 为所有形如 $[a,b)$ 的区间生成的拓扑（下限拓扑）。(1) 证明 $\\tau_{\\mathrm{ll}}$ 严格细于通常拓扑 $\\tau_{\\mathrm{std}}$；(2) 判断恒等映射 $(\\mathbb R,\\tau_{\\mathrm{ll}})\\to(\\mathbb R,\\tau_{\\mathrm{std}})$ 与其逆映射是否连续；(3) 证明 $(\\mathbb R,\\tau_{\\mathrm{ll}})$ 不是第二可数的。",
          "hint": "对 (1) 用 $(a,b)=\\bigcup_{n\\ge1}[a+1/n,b)$；对 (3) 假设有可数基，对每个 $x$ 取基元素 $B_x$ 满足 $x\\in B_x\\subseteq[x,x+1)$，再考察 $\\inf B_x$。",
          "solution": "(1) 对 $a<b$，当 $n$ 充分大时 $a+1/n<b$，且 $(a,b)=\\bigcup_{n\\ge1}[a+1/n,b)$，所以每个通常开集都是下限开集；但 $[0,1)$ 是下限开集而不是通常开集，故严格细。(2) 恒等映射 $(\\mathbb R,\\tau_{\\mathrm{ll}})\\to(\\mathbb R,\\tau_{\\mathrm{std}})$ 连续，因为通常开集都是下限开集；逆映射要连续就需每个下限开集都是通常开集，而 $[0,1)$ 不是，所以逆映射不连续。(3) 反设 $\\mathcal B$ 是可数基。对每个 $x\\in\\mathbb R$，$[x,x+1)$ 是含 $x$ 的下限开集，故存在 $B_x\\in\\mathcal B$ 使 $x\\in B_x\\subseteq[x,x+1)$。由于 $B_x$ 是下限开集且含 $x$，存在 $\\varepsilon>0$ 使 $[x,x+\\varepsilon)\\subseteq B_x$；又 $B_x\\subseteq[x,x+1)$，所以 $x$ 是 $B_x$ 的下确界：$x$ 是 $B_x$ 的下界，且 $x\\in B_x$。于是 $x\\mapsto B_x$ 是单射：若 $B_x=B_y$，则 $x=\\inf B_x=\\inf B_y=y$。这把不可数多个实数注入可数集 $\\mathcal B$，矛盾。故下限拓扑不是第二可数的。",
          "id": "topology-1--exercise-3"
        }
      ],
      "takeaways": [
        "拓扑空间是集合配上满足任意并、有限交的开集族；连续性的本质是开集的原像开。",
        "基与子基用少量集合生成拓扑；第二可数性是可数基的强条件，下限拓扑说明它并不自动成立。",
        "子空间的开闭是相对于子空间而言的：在 $[0,1]$ 中 $[0,1/2)$ 是开集，而 $\\{1/2\\}$ 不是。",
        "连续双射不一定是同胚；开集与闭集也不是互补关系，可以既开又闭或既不开也不闭。",
        "余有限拓扑与下限拓扑说明：同一个集合上可以有许多性质迥异的拓扑，分离性、可数性都需要单独验证。"
      ],
      "furtherReading": [
        {
          "title": "Topology (2nd Edition)",
          "author": "James R. Munkres",
          "note": "点集拓扑的标准入门教材；第 2–4 章（拓扑空间与连续映射、连通性与紧致性、可数性与分离公理）覆盖本课与下一课的大部分内容，习题丰富。"
        },
        {
          "title": "General Topology",
          "author": "John L. Kelley",
          "note": "经典著作，语言凝练；适合在读完入门教材后查阅滤子、网与分离公理的完整处理。"
        },
        {
          "title": "点集拓扑讲义",
          "author": "熊金城",
          "note": "中文标准教材，定义与例子安排适合自学；可配合本课查阅子空间、商空间与紧致性相关章节。"
        }
      ]
    },
    {
      "id": "topology-2",
      "courseId": "topology",
      "order": 2,
      "title": "紧致性、连通性、分离公理与商空间",
      "summary": "围绕紧致性、连通性与分离公理展开点集拓扑的主线，证明紧致空间的基本性质与 Urysohn 引理的思路，并通过端点粘合等例子理解商空间与商拓扑。",
      "estimatedMinutes": 60,
      "objectives": [
        "能写出紧致性的开覆盖定义，判断常见空间与子空间是否紧致，并说明 Heine–Borel 定理的适用范围。",
        "能证明连续像紧致、紧 Hausdorff 到 Hausdorff 的连续双射是同胚等基本结论。",
        "能区分连通与道路连通，并用拓扑学家的正弦曲线说明二者的差异。",
        "能解释 Hausdorff、正则、正规等分离公理，并说明 Urysohn 引理、Tietze 扩张定理的条件。",
        "能用商拓扑的泛性质验证常见粘合空间的同胚，判断商空间是否继承 Hausdorff 性。"
      ],
      "content": "## 紧致性：把“有限”带给无限\n\n闭区间 $[0,1]$ 上的连续函数一定有最大值，这件事的拓扑根源是紧致性。开覆盖定义看起来抽象，但它抓住的正是一个核心想法：无论用多少开集覆盖空间，总能用其中有限多个完成覆盖。\n\n> **定义（紧致）** 拓扑空间 $X$ 称为**紧致**的，如果它的每个开覆盖都有有限子覆盖。等价地，若 $X$ 的一族闭集具有有限交性质（任意有限个的交非空），则整族闭集的交非空。\n\n紧致性并不自动蕴含“闭且有界”。在 $\\mathbb R^n$ 中这二者等价，这就是 **Heine–Borel 定理**：$A\\subseteq\\mathbb R^n$ 紧致当且仅当 $A$ 有界且闭。证明中真正起作用的是 $\\mathbb R^n$ 的完备性和序结构；一般度量空间没有这么好的性质。例如取 $\\mathbb Q$ 中的 $A=\\mathbb Q\\cap[0,1]$，它在 $\\mathbb Q$ 中闭且有界，却不紧致。用 $\\mathbb Q$ 中开集\n$$\nU_n=\\mathbb Q\\cap\\Bigl(-\\infty,\\frac1{\\sqrt2}-\\frac1n\\Bigr),\\qquad\nV_n=\\mathbb Q\\cap\\Bigl(\\frac1{\\sqrt2}+\\frac1n,\\infty\\Bigr)\\quad(n\\ge2)\n$$\n覆盖 $A$：任何有理数要么小于 $\\sqrt2$ 要么大于 $\\sqrt2$，而 $\\sqrt2$ 不是有理数。对任意有限个 $U_n,V_n$，取其下标的最大值 $N$，这些集合的并包含于 $U_N\\cup V_N$，因而漏掉夹在 $\\frac1{\\sqrt2}-\\frac1N$ 与 $\\frac1{\\sqrt2}+\\frac1N$ 之间的有理数。这个例子说明“闭有界”本身不是拓扑性质（有界性依赖度量），紧致性却只依赖开集；紧致性在连续映射与商空间下保持，对子空间则只有闭子空间自动继承（见下文）。\n\n度量空间里，紧致性与**序列紧致**（每个序列有收敛子列）等价，因此可以使用 Bolzano–Weierstrass 定理；但对一般拓扑空间，序列不足以刻画收敛，这两个概念可能不同。紧致性的基本性质包括：\n\n- 紧致空间的连续像是紧致的；有限个紧致空间之并紧致；紧致空间的闭子集紧致。\n- Hausdorff 空间中，紧致子集是闭集；因此在紧 Hausdorff 空间中，闭集与紧子集是一回事。\n- **Tychonoff 定理**：任意一族紧空间的乘积仍紧致。有限乘积用管状引理即可；无穷乘积的一般证明要用 Alexander 子基定理和选择公理，本课不展开。\n- 紧致到 Hausdorff 的连续双射是同胚；从紧致度量空间到度量空间的连续函数一致连续，实值连续函数达到最大值与最小值。\n- 紧致性不是遗传的：$(0,1)$ 是 $[0,1]$ 的子空间却不紧致；闭子集才有资格继承紧致性。\n\n作为技术练习，我们证明 $[0,1]$ 紧致。设 $\\mathcal U$ 是覆盖 $[0,1]$ 的一族开集，把其中成员看作 $\\mathbb R$ 中的开集；令\n$$\nS=\\{t\\in[0,1]:[0,t]\\text{ 可由 }\\mathcal U\\text{ 中有限多个集合覆盖}\\}.\n$$\n取 $U_0\\in\\mathcal U$ 含 $0$，则存在 $\\delta>0$ 使 $[0,\\delta)\\subseteq U_0$，故 $0\\in S$，且 $s=\\sup S$ 存在。取 $U_s\\in\\mathcal U$ 含 $s$，并取 $\\varepsilon>0$ 使 $(s-\\varepsilon,s+\\varepsilon)\\subseteq U_s$（与 $[0,1]$ 取交）。由 $s$ 是上确界，可取 $t\\in S$ 使 $s-\\varepsilon<t\\le s$；$[0,t]$ 已被有限覆盖，再加上 $U_s$ 便覆盖 $[0,s]$，所以 $s\\in S$。若 $s<1$，取 $t'\\in(s,\\min(s+\\varepsilon,1))$，则 $[0,s]\\cup[s,t']$ 被同样的有限多个集合加 $U_s$ 覆盖，于是 $t'\\in S$，与 $s$ 是上确界矛盾。故 $s=1$，$[0,1]$ 被有限多个成员覆盖。\n\n## 连通性：连续变化不能跳跃\n\n> **定义（连通）** 拓扑空间 $X$ 称为**连通**的，如果它不能写成两个非空、不交的开集之并；等价地，$X$ 没有非平凡的既开又闭的子集。$X$ 的极大连通子集称为连通分支。\n\n$\\mathbb R$ 连通；事实上 $\\mathbb R$ 的连通子集恰好是区间。证明可用确界原理：若 $\\mathbb R=U\\cup V$ 是两个不交非空开集，取 $a\\in U$、$b\\in V$，不妨 $a<b$，令 $s=\\sup(U\\cap[a,b])$。若 $s\\in U$，由 $U$ 开知 $s$ 右侧有 $U$ 中的点；又 $s\\ne b$（否则 $b\\in U\\cap V$），这与 $s$ 是上确界矛盾。若 $s\\in V$，由 $V$ 开知 $s$ 的某个左邻域全在 $V$ 中；且 $s>a$（因 $a\\in U$），于是 $U\\cap[a,b]$ 有严格小于 $s$ 的上界，仍与 $s$ 是上确界矛盾。故假设不成立，$\\mathbb R$ 连通。连续映射保持连通性，于是得到介值定理：$f:[a,b]\\to\\mathbb R$ 连续，则 $f$ 取遍 $f(a)$ 与 $f(b)$ 之间的所有值。连通集在连续映射下的像连通，这是介值定理的拓扑版本。\n\n$\\mathbb Q$ 不连通：$A=\\{q\\in\\mathbb Q:q<\\sqrt2\\}$ 与 $B=\\{q\\in\\mathbb Q:q>\\sqrt2\\}$ 都是 $\\mathbb Q$ 中的开集，构成一个分割；每个单点都是连通分支，所以 $\\mathbb Q$ 全不连通。Cantor 集也紧致且全不连通，但不可数；可见连通性的直觉与基数的直觉是两回事。\n\n**道路连通**是更强的要求：任何两点之间都有连续道路相连。道路连通空间一定连通（因为单位区间连通，其连续像连通，且道路基点固定）；反过来不成立。标准的反例是**拓扑学家的正弦曲线**\n$$\nS=\\{(x,\\sin(1/x)):0<x\\le1\\}\\cup\\{(0,y):-1\\le y\\le1\\}.\n$$\n曲线部分同胚于 $(0,1]$，因而连通；$S$ 是它的闭包，而连通集的闭包仍连通，所以 $S$ 连通。它却不是道路连通的。反设存在道路 $\\gamma:[0,1]\\to S$ 从竖直线段上的点出发并到达曲线部分，写 $\\gamma(t)=(x(t),y(t))$。令 $t_0=\\sup\\{t\\in[0,1]:\\gamma(t)\\in\\{0\\}\\times[-1,1]\\}$。该集合非空且闭，故 $t_0$ 属于它且 $t_0<1$；于是 $\\gamma(t_0)=(0,y_0)$，而对一切 $t>t_0$ 有 $x(t)>0$，且 $y(t)=\\sin(1/x(t))$。由连续性 $x(t)\\to0$（$t\\to t_0^+$）。取 $t_1>t_0$，则 $x(t_1)>0$；对充分大的 $n$，数 $1/(2\\pi n+\\pi/2)$ 与 $1/(2\\pi n+3\\pi/2)$ 都落在 $(0,x(t_1))$ 中，由介值定理存在 $s_n,u_n\\in(t_0,t_1)$ 使\n$$x(s_n)=\\frac1{2\\pi n+\\pi/2},\\qquad x(u_n)=\\frac1{2\\pi n+3\\pi/2},$$\n从而 $y(s_n)=1$、$y(u_n)=-1$。因为在 $(t_0,t_1]$ 上 $x>0$ 且 $x(s_n),x(u_n)\\to0$，必有 $s_n,u_n\\to t_0$。由 $\\gamma$ 在 $t_0$ 连续，$y(s_n)\\to y(t_0)$ 且 $y(u_n)\\to y(t_0)$，于是 $y(t_0)=1$ 且 $y(t_0)=-1$，矛盾。所以 $S$ 不道路连通。局部道路连通性可以补救这个缺陷：$\\mathbb R^n$ 的开连通集都是道路连通的。\n\n## 分离公理：点与点、点与闭集、闭集与闭集\n\n> **定义（常用分离公理）** 对拓扑空间 $X$：\n> - $T_0$：任意两个不同点中，至少有一个能被某个开集与另一点分开；\n> - $T_1$：任意两个不同点 $x,y$，存在含 $x$ 不含 $y$ 的开集（等价于单点集闭）；\n> - Hausdorff（$T_2$）：任意两个不同点有不相交的邻域；\n> - 正则：$X$ 是 $T_1$ 的，且任意闭集 $F$ 与点 $x\\notin F$ 可由不相交开集分离；\n> - 正规：$X$ 是 $T_1$ 的，且任意两个不交闭集可由不相交开集分离。\n\n不同教材对“正则”“正规”是否包含 $T_1$ 约定不一；本课采用上述约定，引用定理前应先确认约定。它们的关系是：正规 $\\Rightarrow$ 正则 $\\Rightarrow$ Hausdorff $\\Rightarrow T_1\\Rightarrow T_0$。每个度量空间都是正规的（用距离函数分离），紧 Hausdorff 空间也是正规的；这两类空间是拓扑学中最重要的“好空间”。\n\n分离性的作用是把直观上互相独立的点或集合真正隔开。Hausdorff 空间里序列（以及网）的极限唯一；紧致子集是闭集；到 Hausdorff 空间的两个连续映射相等的点集是闭集。余有限拓扑是 $T_1$ 但不是 Hausdorff 的例子，它说明 $T_1$ 远不足以支撑“极限唯一”这类性质。Sierpiński 空间 $\\{0,1\\}$（开集为 $\\varnothing,\\{1\\},\\{0,1\\}$）是 $T_0$ 但不是 $T_1$ 的例子。\n\n正规性之所以重要，是因为它把拓扑条件转化成了连续函数：\n\n- **Urysohn 引理**：若 $X$ 正规且 $A,B$ 是不交闭集，则存在连续函数 $f:X\\to[0,1]$，使 $f|_A=0$、$f|_B=1$。\n- **Tietze 扩张定理**：若 $X$ 正规、$A\\subseteq X$ 闭，则 $A$ 上任意连续函数 $f:A\\to[0,1]$（或 $\\mathbb R$）都可延拓为 $X$ 上的连续函数。\n- **Urysohn 度量化定理**：每个第二可数的正则空间可度量化（可嵌入 Hilbert 立方体 $[0,1]^{\\mathbb N}$）。\n\nUrysohn 引理的证明思路是“用有理数（或二进有理数）标号构造嵌套开集”。正规性有一个常用等价形式：若 $F$ 是闭集、$U$ 是开集且 $F\\subseteq U$，则存在开集 $W$ 使 $F\\subseteq W\\subseteq\\overline W\\subseteq U$。反复使用这个操作，得到一族随 $r\\in[0,1]\\cap\\mathbb Q$ 单调递增的开集 $U_r$，满足 $A\\subseteq U_0$、$B\\subseteq X\\setminus U_1$ 与 $\\overline{U_r}\\subseteq U_s$（$r<s$）。再定义（若集合为空，即 $x$ 不属于任何 $U_r$，约定 $f(x)=1$）\n$$\nf(x)=\\inf\\{r\\in\\mathbb Q\\cap[0,1]:x\\in U_r\\},\n$$\n由构造有 $f|_A=0$、$f|_B=1$；嵌套关系保证 $f^{-1}((a,\\infty))$ 与 $f^{-1}((-\\infty,a))$ 都是开集，从而 $f$ 连续。Tietze 定理则把 Urysohn 构造逐次逼近，是 Urysohn 引理的精细化的结果。这些定理的完整证明需要选择公理与细致的开集构造，本课只给出主线。\n\n## 商空间：粘合而不改变内部\n\n很多几何对象是把已知空间“粘”起来得到的：把正方形的对边粘起来得到环面，把球面的对径点粘起来得到实射影空间，把区间的两端粘起来得到圆周。数学上，这由等价关系与商拓扑完成。\n\n> **定义（商空间）** 设 $X$ 为拓扑空间，$\\sim$ 为 $X$ 上的等价关系，$q:X\\to X/{\\sim}$ 为自然映射。在商集上定义 $U\\subseteq X/{\\sim}$ 开，当且仅当 $q^{-1}(U)$ 在 $X$ 中开。这个拓扑称为**商拓扑**，它是使 $q$ 连续的最细拓扑。\n\n商拓扑的关键性质是**泛性质**：对任意拓扑空间 $Y$ 与映射 $\\bar f:X/{\\sim}\\to Y$，$\\bar f$ 连续当且仅当 $\\bar f\\circ q$ 连续。因此，要在商空间上定义连续映射，只需在 $X$ 上定义一个在每一条等价类上常值的连续映射。\n\n几个标准例子：\n- $[0,1]$ 识别 $0\\sim1$，商空间同胚于 $S^1$：映射 $[t]\\mapsto(\\cos2\\pi t,\\sin2\\pi t)$ 是连续双射，$[0,1]$ 紧致，$S^1$ 是 Hausdorff 空间，由“紧到 Hausdorff 的连续双射是同胚”即得。\n- $\\mathbb R/\\mathbb Z\\cong S^1$：$q([0,1])$ 已经等于 $\\mathbb R/\\mathbb Z$，故 $\\mathbb R/\\mathbb Z$ 是紧空间 $[0,1]$ 的连续像，从而紧致；同样的映射给出同胚。\n- $\\mathbb R^2/\\mathbb Z^2$ 是环面 $T^2=S^1\\times S^1$；实射影空间 $\\mathbb R P^n=S^n/(x\\sim-x)$；Möbius 带由 $[0,1]\\times[0,1]$ 识别 $(0,t)\\sim(1,1-t)$ 得到。\n\n商空间不必继承原空间的 Hausdorff 性质。例如在 $\\mathbb R$ 上令 $x\\sim y\\iff x-y\\in\\mathbb Q$。商空间中的开集对应 $\\mathbb R$ 中的饱和开集，即若干 $\\mathbb Q$-陪集的并。若一个非空饱和开集 $U$ 包含某点 $x$，则它包含 $x$ 附近的一段开区间 $(a,b)$；对任意 $y\\in\\mathbb R$，可取 $q\\in\\mathbb Q$ 使 $y-q\\in(a,b)$，于是 $y\\in(a,b)+q\\subseteq U+\\mathbb Q=U$。所以 $U=\\mathbb R$，商拓扑是平庸拓扑，当然不是 Hausdorff 的。这说明“商去一个好空间”可能得到很差的空间；遇到商空间时，必须单独验证分离性，而不能想当然。\n\n## 例题\n\n**例 1（区间紧致性的应用）** 由 $[0,1]$ 紧致和“紧致空间的连续像是紧致的”，立即得到 $[0,1]$ 上连续函数有界并达到最值；又由连续函数在紧集上一致连续，得 $f$ 在 $[0,1]$ 上一致连续。这里紧致性是有限覆盖性质的直接产物，而不是“有界闭集”的偶然巧合。\n\n**例 2（$\\mathbb Q$ 中闭有界不紧）** 如上所述，$A=\\mathbb Q\\cap[0,1]$ 被 $U_n,V_n$ 覆盖，却无有限子覆盖。注意这些 $U_n,V_n$ 都是 $\\mathbb Q$ 中的开集，而 $A$ 在 $\\mathbb Q$ 中闭且有界。若改在 $\\mathbb R$ 中工作，$A$ 不是闭集（其闭包为 $[0,1]$），Heine–Borel 定理不再适用；$\\mathbb Q$ 中“闭有界却不紧”的现象正说明紧致性依赖于环境空间。\n\n**例 3（粘合端点）** 设 $X=[0,1]/(0\\sim1)$。取 $\\bar f([t])=e^{2\\pi it}$。先验证 $\\bar f$ 的定义与连续性：$q$ 是商映射，$\\bar f\\circ q(t)=e^{2\\pi it}$ 连续且 $t=0,1$ 时值相同，由泛性质得 $\\bar f$ 连续。它是双射；$[0,1]$ 紧致，其连续像 $X$ 紧致；$S^1$ 是 $\\mathbb R^2$ 的闭有界子集，Hausdorff。于是 $\\bar f$ 是同胚。这个论证把“粘合”与“紧到 Hausdorff”两条线索接了起来。\n\n## 常见误区\n\n- **“闭且有界就紧致”**：只在 $\\mathbb R^n$（或更一般的真度量空间）中成立；$\\mathbb Q\\cap[0,1]$ 是反例。\n- **“紧致空间的子空间都紧致”**：错；只有闭子空间自动紧致，$(0,1)\\subseteq[0,1]$ 不紧。\n- **“连通就道路连通”**：错；拓扑学家的正弦曲线连通但不道路连通。连通性只要求不能被开集割开，道路连通性要求有连续的路径。\n- **“商空间一定继承 Hausdorff 性”**：错；$\\mathbb R/\\mathbb Q$ 的商拓扑是平庸拓扑。商映射也不一定是开映射或闭映射。\n- **“Urysohn 引理对任意空间成立”**：需要正规性；Tietze 扩张需要闭集作为定义域。条件不能省略。\n- **“正规”的含义在所有书里都一样**：有的书把 $T_1$ 写进定义，有的不写。读教材或做题时先核对约定。\n\n紧致性、连通性、分离公理与商空间是点集拓扑的四根支柱。本课只给出定义、主要定理和典型例子；完整理论（包括 Tychonoff 乘积、Urysohn 度量化、仿紧性、商映射的判定与覆盖空间理论）需要读教材并动手证明。下一门课我们将把这些语言用于曲线、曲面与流形。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个空间连通但不是道路连通的？",
          "options": [
            "圆周 $S^1$",
            "拓扑学家的正弦曲线",
            "实数轴 $\\mathbb R$",
            "环面 $T^2$"
          ],
          "answer": 1,
          "explanation": "拓扑学家的正弦曲线是连通曲线部分的闭包，因此连通；但任何从竖直线段进入曲线部分的道路都会遇到 $\\sin(1/x)$ 在 $1$ 与 $-1$ 之间振荡，无法连续。$S^1$、$\\mathbb R$、$T^2$ 都是道路连通的。",
          "id": "topology-2--check-1"
        },
        {
          "type": "multiple",
          "question": "以下哪些命题正确？",
          "options": [
            "紧 Hausdorff 空间是正规的。",
            "Hausdorff 空间中任何紧子集都是闭集。",
            "每个度量空间都是正规的。",
            "紧致空间的每个子空间都紧致。",
            "$\\mathbb Q\\cap[0,1]$ 在 $\\mathbb Q$ 中紧致。"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "紧 Hausdorff 空间正规是标准定理；Hausdorff 空间中紧集是闭集；度量空间可正规。紧致性只被闭子空间继承，$(0,1)\\subseteq[0,1]$ 不紧，故第四项错；$\\mathbb Q\\cap[0,1]$ 在 $\\mathbb Q$ 中闭且有界但不紧（用 $(-\\infty,1/\\sqrt2-1/n)$ 与 $(1/\\sqrt2+1/n,\\infty)$ 覆盖），第五项错。",
          "id": "topology-2--check-2"
        },
        {
          "type": "single",
          "question": "关于商拓扑，下列哪项正确？",
          "options": [
            "商集 $X/{\\sim}$ 中的 $U$ 开，当且仅当 $q^{-1}(U)$ 在 $X$ 中开。",
            "商拓扑是使自然映射 $q:X\\to X/{\\sim}$ 连续的最粗拓扑。",
            "商映射 $q$ 一定是开映射。",
            "Hausdorff 空间的商空间一定是 Hausdorff 的。"
          ],
          "answer": 0,
          "explanation": "这是商拓扑的定义。商拓扑是使 $q$ 连续的最细拓扑，故第二项错；商映射未必是开映射（例如某些粘合映射）；$\\mathbb R/\\mathbb Q$ 的商拓扑是平庸拓扑，说明第四项错。",
          "id": "topology-2--check-3"
        },
        {
          "type": "input",
          "question": "把闭区间 $[0,1]$ 的两个端点粘合，所得商空间同胚于哪个常见空间？输入 $S^1$ 或“圆周”。",
          "accepted": [
            "S^1",
            "S1",
            "圆周",
            "圆",
            "单位圆",
            "circle"
          ],
          "placeholder": "输入 S^1 或 圆周",
          "explanation": "映射 $[t]\\mapsto e^{2\\pi it}$ 是商空间到 $S^1$ 的连续双射；$[0,1]$ 紧致，其连续像紧致，$S^1$ 是 Hausdorff 空间，所以它是同胚。",
          "id": "topology-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "证明紧致空间在连续映射下的像是紧致的；并由此说明：若 $f:[0,1]\\to\\mathbb R$ 连续，则 $f$ 有界且达到最大值与最小值。",
          "hint": "任取像空间的一个开覆盖，用原像得到定义域的开覆盖；再用 $[0,1]$ 紧致与 $\\mathbb R$ 中的 Heine–Borel 定理。",
          "solution": "设 $X$ 紧致，$f:X\\to Y$ 连续，$\\{V_i\\}$ 是 $f(X)$ 的开覆盖。则 $\\{f^{-1}(V_i)\\}$ 是 $X$ 的开覆盖；由 $X$ 紧致，存在有限子覆盖 $f^{-1}(V_{i_1}),\\dots,f^{-1}(V_{i_m})$。于是 $V_{i_1},\\dots,V_{i_m}$ 覆盖 $f(X)$，故 $f(X)$ 紧致。取 $X=[0,1]$、$Y=\\mathbb R$，由本课已证的 $[0,1]$ 紧致性，$f([0,1])$ 是 $\\mathbb R$ 的紧子集；由 Heine–Borel 定理，它闭且有界。非空有界闭集 $f([0,1])$ 有最大值与最小值，因此 $f$ 达到最值。",
          "id": "topology-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "证明：紧空间到 Hausdorff 空间的连续双射是同胚；并用它证明 $[0,1]/(0\\sim1)\\cong S^1$。",
          "hint": "紧空间的闭子集紧，紧集在 Hausdorff 空间中的像是闭的；对商空间先用泛性质得到连续双射。",
          "solution": "设 $f:X\\to Y$ 是连续双射，$X$ 紧致，$Y$ Hausdorff。若 $A\\subseteq X$ 闭，则 $A$ 紧致；由“紧致空间的连续像紧致”，$f(A)$ 紧致；由“Hausdorff 空间中紧子集闭”，$f(A)$ 是闭集。所以 $f$ 是闭映射。于是对开集 $U\\subseteq X$，$f(X\\setminus U)$ 闭，$f(U)=Y\\setminus f(X\\setminus U)$ 开，即 $f^{-1}$ 把开集映为开集，故 $f^{-1}$ 连续，$f$ 是同胚。现在令 $X=[0,1]/(0\\sim1)$，$q:[0,1]\\to X$ 为商映射。$X$ 是紧空间 $[0,1]$ 的连续像，故紧致。定义 $g:X\\to S^1$，$g([t])=e^{2\\pi it}$。因为 $t\\mapsto e^{2\\pi it}$ 连续且在 $0\\sim1$ 时取值相同，由商拓扑的泛性质，$g$ 连续。$g$ 是双射：在 $[0,1)$ 上 $e^{2\\pi it}$ 一一对应 $S^1$，而 $[1]=[0]$。$S^1$ 是 Hausdorff 空间，故由上述结论 $g$ 是同胚。",
          "id": "topology-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明：紧 Hausdorff 空间是正规的（按本课约定，即 $T_1$ 且任意两个不交闭集可被不相交开集分离）。",
          "hint": "对不交闭集 $A,B$，先固定 $a\\in A$，用 Hausdorff 性把 $a$ 与每个 $b\\in B$ 分开，再由 $B$ 紧致取有限子覆盖；然后让 $a$ 跑遍 $A$，由 $A$ 紧致再取一次有限子覆盖。",
          "solution": "Hausdorff 空间是 $T_1$ 的。设 $A,B$ 是不交闭集；若其中一个为空，结论平凡。$X$ 紧致，闭集 $A,B$ 因而紧致。固定 $a\\in A$。对每个 $b\\in B$，由 Hausdorff 性取不交开集 $U_b\\ni a$ 与 $V_b\\ni b$。$\\{V_b:b\\in B\\}$ 覆盖紧集 $B$，取有限子覆盖 $V_{b_1},\\dots,V_{b_m}$。令 $U_a=\\bigcap_{i=1}^m U_{b_i}$，$V_a=\\bigcup_{i=1}^m V_{b_i}$。则 $a\\in U_a$，$B\\subseteq V_a$，且 $U_a\\cap V_a=\\varnothing$：若 $x\\in U_a\\cap V_a$，则 $x\\in V_{b_i}$ 对某个 $i$ 成立，同时 $x\\in U_a\\subseteq U_{b_i}$，与 $U_{b_i}\\cap V_{b_i}=\\varnothing$ 矛盾。现在 $\\{U_a:a\\in A\\}$ 覆盖紧集 $A$，取有限子覆盖 $U_{a_1},\\dots,U_{a_k}$。令 $U=\\bigcup_{j=1}^k U_{a_j}$，$V=\\bigcap_{j=1}^k V_{a_j}$。则 $U,V$ 是开集，$A\\subseteq U$，$B\\subseteq V$，且 $U\\cap V=\\varnothing$：若 $x\\in U\\cap V$，则 $x\\in U_{a_j}$ 对某个 $j$ 成立，且 $x\\in V\\subseteq V_{a_j}$，矛盾。故 $X$ 正规。",
          "id": "topology-2--exercise-3"
        }
      ],
      "takeaways": [
        "紧致性用有限子覆盖刻画；$\\mathbb R^n$ 中紧致等价于闭且有界，但这一等价不能搬到一般度量空间（$\\mathbb Q\\cap[0,1]$ 是反例）。",
        "紧 Hausdorff 空间正规；从紧空间到 Hausdorff 空间的连续双射自动是同胚，这是验证粘合空间同胚的常用工具。",
        "连通比道路连通弱；拓扑学家的正弦曲线连通但不道路连通，$\\mathbb R$ 的连通子集恰为区间。",
        "分离公理形成 $T_0\\Rightarrow T_1\\Rightarrow$ Hausdorff $\\Rightarrow$ 正则 $\\Rightarrow$ 正规的加强链；正规性通过 Urysohn 引理产生连续函数。",
        "商拓扑由 $q^{-1}(U)$ 开定义并满足泛性质；商空间不必继承 Hausdorff 性（如 $\\mathbb R/\\mathbb Q$）。"
      ],
      "furtherReading": [
        {
          "title": "Topology (2nd Edition)",
          "author": "James R. Munkres",
          "note": "第 3–5 章系统处理连通性、紧致性、可数性与分离公理、Tychonoff 定理，并有商空间与 Urysohn 引理的相关章节；适合配合本课精读与做题。"
        },
        {
          "title": "General Topology",
          "author": "John L. Kelley",
          "note": "经典参考书，对紧致性、分离公理、乘积与商空间的处理凝练而完整，适合在入门之后查阅。"
        },
        {
          "title": "点集拓扑讲义",
          "author": "熊金城",
          "note": "中文教材，紧致性、连通性、分离公理与商空间部分可作为本课的中文对照。"
        }
      ]
    },
    {
      "id": "measure-1",
      "courseId": "measure-theory",
      "order": 1,
      "title": "σ-代数、测度与可测函数",
      "summary": "从“为什么不能给每个集合都量长度”出发，引入 σ-代数与测度，证明测度的基本性质；用外测度与 Carathéodory 判据构造 Lebesgue 测度并讨论可测函数，最后用 Cantor 集与 Vitali 集说明完备性与不可测集。",
      "estimatedMinutes": 60,
      "objectives": [
        "解释为什么测度必须定义在 σ-代数上，并验证 σ-代数与测度的基本性质。",
        "用外测度与 Carathéodory 判据陈述 Lebesgue 测度的构造，说明 Borel 集、Lebesgue 可测集与零测集的关系。",
        "判断常见函数是否可测，并证明可测函数对四则运算、上下确界与几乎处处极限的封闭性。",
        "用 Cantor 集与 Vitali 集说明 Lebesgue 测度的完备性、不可测集的存在及其对选择公理的依赖。"
      ],
      "content": "## 为什么不能给每个集合都“量长度”\n\n平面上的面积、直线上的长度是最朴素的测度。对区间 $(a,b)$，我们愿意接受长度为 $b-a$；对互不相交的区间，希望总长度等于各段长度之和；把图形平移，长度不应改变。一个自然的问题是：能否对直线上**每一个**子集都规定一个长度，使它满足\n\n1. 可数可加：互不相交的可数个集合的并，其测度等于各自测度之和；\n2. 平移不变：$m(A+t)=m(A)$；\n3. 规范化：$m([0,1])=1$？\n\n答案是**不能**。利用选择公理，在 $[0,1]$ 上按“差为有理数”分成等价类，每类取一个代表组成集合 $V$。把 $V$ 按 $[-1,1]$ 中的有理数平移，得到可数个两两不交的集合，它们的并包含 $[0,1]$ 且被包含在 $[-1,2]$ 中。由平移不变与可数可加，这些平移的测度之和必须既为 $0$（若 $m(V)=0$）又为无穷（若 $m(V)>0$），同时又被 $1$ 与 $3$ 夹住，矛盾。这个 $V$ 称为 Vitali 集，是“不可测集”的原型；完整论证见例题 3。\n\n因此测度论的第一件事不是“如何量”，而是**先决定哪些集合可以被量**。这就引出 σ-代数：它是对补集与可数并封闭的集合族，恰好保证测度的可数可加运算可以在其中自由进行。\n\n## σ-代数与测度\n\n> **定义（σ-代数）** 设 $X$ 是非空集合，$\\Sigma$ 是 $X$ 的子集族。若 $\\Sigma$ 满足：\n> 1. $X\\in\\Sigma$（等价地 $\\varnothing\\in\\Sigma$）；\n> 2. $A\\in\\Sigma\\Rightarrow A^c=X\\setminus A\\in\\Sigma$；\n> 3. $A_1,A_2,\\dots\\in\\Sigma\\Rightarrow\\bigcup_{n=1}^\\infty A_n\\in\\Sigma$，\n> 则称 $\\Sigma$ 为 $X$ 上的 σ-代数（σ-algebra），其元素称为可测集。\n\n由 De Morgan 律与补集封闭性，σ-代数对可数交也封闭；对差集也封闭。只对有限并封闭的集合族称为代数（algebra）；σ-代数是“对可数运算封闭的代数”。显然 $\\{\\varnothing,X\\}$ 与幂集 $\\mathcal P(X)$ 都是 σ-代数；后者最大，前者最小。给定 $X$ 的任意子集族 $\\mathcal C$，所有包含 $\\mathcal C$ 的 σ-代数的交仍是 σ-代数，称为由 $\\mathcal C$ 生成的 σ-代数，记作 $\\sigma(\\mathcal C)$。它是包含 $\\mathcal C$ 的最小 σ-代数。\n\n最重要的例子是 **Borel σ-代数** $\\mathcal B(\\mathbb R)=\\sigma(\\{\\text{开集}\\})$。它包含所有开集、闭集、区间、可数个开集的交（$G_\\delta$ 集）、可数个闭集的并（$F_\\sigma$ 集）以及更多由可数次运算生成的集合。由可数生成性，包含所有开区间的 σ-代数就包含所有开集（开集是可数个有理端点开区间的并），故 $\\mathcal B(\\mathbb R)$ 也由所有开区间生成。Borel 集是“由区间经过可数次并、交、补得到”的集合，它在分析中出现的几乎所有集合都属于此类。\n\n> **定义（测度）** 设 $(X,\\Sigma)$ 为可测空间。函数 $\\mu:\\Sigma\\to[0,\\infty]$ 称为测度（measure），如果\n> 1. $\\mu(\\varnothing)=0$；\n> 2. 对两两不交的 $A_1,A_2,\\dots\\in\\Sigma$，有 $\\mu\\bigl(\\bigcup_{n=1}^\\infty A_n\\bigr)=\\sum_{n=1}^\\infty\\mu(A_n)$（可数可加性）。\n\n三元组 $(X,\\Sigma,\\mu)$ 称为测度空间。若 $\\mu(X)<\\infty$，称 $\\mu$ 为有限测度；若 $\\mu(X)=1$，称为概率测度；若 $X$ 可写成可数个有限测度集之并，称 $\\mu$ 为 σ-有限（σ-finite）的。Lebesgue 测度在 $\\mathbb R$ 上是 σ-有限的（由 $[-n,n]$ 覆盖），但不是有限的。\n\n测度的基本性质都可以由可数可加性推出：\n\n- **单调性：** $A\\subseteq B$ 且 $A,B\\in\\Sigma$，则 $\\mu(A)\\le\\mu(B)$。因为 $B=A\\cup(B\\setminus A)$，且 $B\\setminus A\\in\\Sigma$、两集不交。\n- **有限可加与差集：** 若 $A\\subseteq B$ 且 $\\mu(A)<\\infty$，则 $\\mu(B\\setminus A)=\\mu(B)-\\mu(A)$。$A$ 的测度无穷时，$\\infty-\\infty$ 没有意义，等式不成立；例如 $\\mu=$ Lebesgue 测度，$A=(0,\\infty)$、$B=\\mathbb R$。\n- **下连续：** 若 $A_1\\subseteq A_2\\subseteq\\cdots$ 且 $A=\\bigcup_nA_n$，则 $\\mu(A_n)\\to\\mu(A)$。证明：令 $B_1=A_1$、$B_n=A_n\\setminus A_{n-1}$（$n\\ge2$），则 $B_n$ 两两不交，$A_N=\\bigcup_{n\\le N}B_n$，由可数可加 $\\mu(A_N)=\\sum_{n\\le N}\\mu(B_n)\\to\\sum_n\\mu(B_n)=\\mu(A)$。\n- **上连续：** 若 $A_1\\supseteq A_2\\supseteq\\cdots$ 且 $\\mu(A_1)<\\infty$，$A=\\bigcap_nA_n$，则 $\\mu(A_n)\\to\\mu(A)$。证明：$A_1\\setminus A_n$ 递增到 $A_1\\setminus A$，用下连续与有限差集公式，$\\mu(A_1)-\\mu(A_n)\\to\\mu(A_1)-\\mu(A)$。这里 $\\mu(A_1)<\\infty$ 不可省：在 $\\mathbb R$ 上取 $A_n=[n,\\infty)$，则 $\\mu(A_n)=\\infty$，而交为空、测度为 $0$。\n- **次可加性：** $\\mu\\bigl(\\bigcup_nA_n\\bigr)\\le\\sum_n\\mu(A_n)$，不要求不交。把并写成 $B_n=A_n\\setminus\\bigcup_{k<n}A_k$ 即可。\n\n常见的测度还有：计数测度 $\\mu(A)=\\#A$（有限集的元素个数，无限集为 $\\infty$），它在 $\\mathbb N$ 上 σ-有限，在 $\\mathbb R$ 上不是；Dirac 测度 $\\delta_a(A)=1$ 若 $a\\in A$，否则为 $0$；概率测度；以及下面要构造的 Lebesgue 测度。测度可以取 $\\infty$ 值，这是为了能处理无界集合与无限总和；但在做减法时必须先确认有限性。\n\n## 外测度与 Carathéodory 扩张\n\n直接在所有集合上定义可数可加的测度不可能（Vitali）。Carathéodory 的方案是分两步：先用覆盖在所有子集上定义一个“外测度”，它只满足次可加性；再用一个判别条件挑出“真正可测”的集合，在它们上面外测度自动成为测度。\n\n> **定义（外测度）** 函数 $\\mu^*:\\mathcal P(X)\\to[0,\\infty]$ 称为外测度（outer measure），如果 $\\mu^*(\\varnothing)=0$，$\\mu^*$ 单调，且对任意可数个集合 $A_n\\subseteq X$ 有\n> $$\\mu^*\\Bigl(\\bigcup_nA_n\\Bigr)\\le\\sum_n\\mu^*(A_n).$$\n\n从代数 $\\mathcal A$ 上的预测度 $\\mu_0$ 出发可以构造外测度：\n\n$$\n\\mu^*(A)=\\inf\\left\\{\\sum_{n=1}^\\infty\\mu_0(E_n):A\\subseteq\\bigcup_{n=1}^\\infty E_n,\\ E_n\\in\\mathcal A\\right\\}.\n$$\n\n若 $\\mathcal A$ 包含 $X$ 与空集，且 $\\mu_0$ 是 $\\mathcal A$ 上的（可数可加）预测度，则 $\\mu^*$ 是外测度。对 Lebesgue 测度，取 $\\mathcal A$ 为有限个区间的并（或半开区间生成的代数），$\\mu_0$ 为长度之和，那么\n\n$$\nm^*(A)=\\inf\\left\\{\\sum_{n=1}^\\infty(b_n-a_n):A\\subseteq\\bigcup_{n=1}^\\infty(a_n,b_n)\\right\\}.\n$$\n\n这就是 Lebesgue 外测度。由定义，可数集的 Lebesgue 外测度为 $0$；单点集外测度为 $0$，由次可加性，可数集外测度为 $0$。还可证明 $m^*([a,b])=b-a$：上界由覆盖 $[a,b]\\subseteq(a-\\varepsilon,b+\\varepsilon)$ 给出 $m^*([a,b])\\le b-a+2\\varepsilon$；下界用 $[a,b]$ 的紧性，从任意开区间覆盖中取出有限子覆盖，再证明覆盖 $[a,b]$ 的有限个开区间之长度和不小于 $b-a$。这个结论把外测度与通常的“长度”对齐。\n\n**Carathéodory 可测集：** 称 $A\\subseteq X$ 为 $\\mu^*$-可测，如果对一切 $E\\subseteq X$，\n\n$$\n\\mu^*(E)=\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c).\n$$\n\n由次可加性，等号右端总不小于左端，所以只需验证 $\\mu^*(E)\\ge\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c)$ 对所有 $E$ 成立。这个条件的直观含义是：$A$ 能把任意“测试集” $E$ 干净地切成两半，外测度没有损失。\n\n> **Carathéodory 定理** 设 $\\mu^*$ 是 $X$ 上的外测度，$\\mathcal M$ 为所有 $\\mu^*$-可测集组成的族。则 $\\mathcal M$ 是 σ-代数，且 $\\mu=\\mu^*|_{\\mathcal M}$ 是 $\\mathcal M$ 上的测度。若 $\\mu^*$ 由代数上的预测度 $\\mu_0$ 构造，则 $\\mu$ 在 $\\mathcal A$ 上与 $\\mu_0$ 一致；当 $\\mu_0$ 是 σ-有限预测度时，这个扩张是唯一的。\n\n证明要点（不展开全部细节）：\n\n1. 补集封闭性直接由判别条件的对称性得到。\n2. 有限并封闭：若 $A,B\\in\\mathcal M$，对任意 $E$，先用 $A$ 的可测性把 $E$ 分成 $E\\cap A$ 与 $E\\cap A^c$，再对 $B$ 用于 $E\\cap A^c$，结合次可加性 $\\mu^*(E\\cap(A\\cup B))\\le\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c\\cap B)$，可得 $A\\cup B$ 可测。\n3. 可数并封闭：设 $A_n\\in\\mathcal M$ 两两不交，$A=\\bigcup_nA_n$。对不交的可测集有有限可加性 $\\mu^*(E\\cap\\bigcup_{n\\le N}A_n)=\\sum_{n\\le N}\\mu^*(E\\cap A_n)$；再令 $N\\to\\infty$，结合单调性与次可加性得 $\\mu^*(E\\cap A)=\\sum_n\\mu^*(E\\cap A_n)$，代入可测性条件即知 $A\\in\\mathcal M$。\n4. 可数可加性：在 3 的论证中取 $E=X$，对不交的 $A_n$ 得 $\\mu^*(A)=\\sum_n\\mu^*(A_n)$；且 $\\mu^*$ 在 $\\mathcal M$ 上取有限或无穷非负值，故 $\\mu$ 是测度。\n5. 完备性：若 $\\mu^*(N)=0$，$A\\subseteq N$，则对任意 $E$，$\\mu^*(E\\cap A)=0$，$\\mu^*(E\\cap A^c)\\le\\mu^*(E)$，于是 $\\mu^*(E)\\ge\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c)$；故 $A\\in\\mathcal M$。因此零测集的子集都可测。\n\n**Lebesgue 测度的构造。** 由上述外测度 $m^*$，取 $\\mathcal M$ 为所有 $m^*$-可测集，限制 $m=m^*|_{\\mathcal M}$ 就是 Lebesgue 测度。需要验证的是：每个区间都是 Carathéodory 可测的。以射线 $(a,\\infty)$ 为例：给定 $E\\subseteq\\mathbb R$ 与 $\\varepsilon>0$，取 $E$ 的开区间覆盖 $\\{I_k\\}$ 使 $\\sum|I_k|<m^*(E)+\\varepsilon$。把每个 $I_k$ 在 $a$ 处切开，得到覆盖 $E\\cap(a,\\infty)$ 与 $E\\cap(-\\infty,a]$ 的两组区间，且每个 $I_k$ 切出的两段长度之和等于 $|I_k|$。于是\n\n$$\nm^*(E\\cap(a,\\infty))+m^*(E\\cap(-\\infty,a])\\le\\sum|I_k|<m^*(E)+\\varepsilon.\n$$\n\n令 $\\varepsilon\\to0$ 得 $(a,\\infty)$ 可测；类似地 $(-\\infty,a]$ 可测，区间 $(a,b)=(a,\\infty)\\cap(-\\infty,b]$ 可测。于是 $\\sigma(\\{\\text{区间}\\})=\\mathcal B(\\mathbb R)\\subseteq\\mathcal M$。此外，由完备性，$\\mathcal M$ 包含所有 Borel 零测集的子集；可以证明 $\\mathcal M$ 恰为 $\\mathcal B(\\mathbb R)$ 关于 Lebesgue 测度的完备化，即 Lebesgue σ-代数。Lebesgue 测度是平移不变的，且在区间 $[a,b]$ 上等于 $b-a$；它是 σ-有限的，但不是有限的。由 Vitali 集的存在，$\\mathcal M\\ne\\mathcal P(\\mathbb R)$：Lebesgue 测度不能定义在所有子集上。\n\n**Lebesgue 可测集与 Borel 集的关系：** $\\mathcal B(\\mathbb R)\\subsetneq\\mathcal M$。每个 Borel 集可测；但零测集的子集未必是 Borel 集（例如 Cantor 集的某些子集），却由完备性可知都可测。因此 Lebesgue 可测集比 Borel 集多得多；二者在测度论中各有用途：Borel σ-代数由拓扑生成，便于讨论连续性；Lebesgue σ-代数完备，便于讨论“几乎处处”性质。\n\n## 可测函数\n\n> **定义（可测函数）** 设 $(X,\\Sigma)$ 为可测空间。函数 $f:X\\to\\mathbb R$ 称为可测（measurable），如果对每个 Borel 集 $B\\subseteq\\mathbb R$，都有 $f^{-1}(B)\\in\\Sigma$。等价地，对每个 $a\\in\\mathbb R$，都有 $\\{x:f(x)>a\\}\\in\\Sigma$（以及 $\\{f<a\\}$、$\\{f\\ge a\\}$、$\\{f\\le a\\}$ 均可测）。对取值于 $[-\\infty,\\infty]$ 的广义实值函数，用 Borel σ-代数 $\\mathcal B([-\\infty,\\infty])$ 作同样定义。\n\n第一种与第二种定义等价的原因：$\\{(a,\\infty):a\\in\\mathbb R\\}$ 生成 $\\mathcal B(\\mathbb R)$；反之，使所有 $f^{-1}(B)$ 可测的 Borel 集族构成一个包含所有开射线的 σ-代数，故包含 $\\mathcal B(\\mathbb R)$。用 $\\{f>a\\}$ 判断可测性通常最方便。\n\n例：\n\n- 常值函数可测。\n- 示性函数 $\\mathbf 1_A$（$A$ 上取 $1$，$A^c$ 上取 $0$）可测，当且仅当 $A\\in\\Sigma$；因为 $\\{\\mathbf 1_A>0\\}=A$。\n- 连续函数 $f:\\mathbb R\\to\\mathbb R$ 是 Borel 可测的：对任意开集 $U$，$f^{-1}(U)$ 是开集，因而是 Borel 集；一般 Borel 集 $B$ 的原像可测，因为 $\\{B:f^{-1}(B)\\in\\mathcal B(\\mathbb R)\\}$ 是包含所有开集的 σ-代数。\n- 单调函数是 Borel 可测的：$\\{f>a\\}$ 是区间（或空集、射线）。\n- Dirichlet 函数 $\\mathbf 1_{\\mathbb Q}$ 是 Borel 可测的，因为 $\\mathbb Q$ 是可数集，因而是 Borel 集（可数个单点集的并）。\n- 若 $V$ 是 Vitali 集（不可测），则 $\\mathbf 1_V$ 可测当且仅当 $V$ 可测；因此 $\\mathbf 1_V$ 不是 Lebesgue 可测函数。这是“存在不可测函数”的最简单例子。\n\n**可测函数的运算。** 设 $f,g$ 是可测实值函数，则 $f+g$、$fg$、$cf$、$|f|$、$\\max(f,g)$、$\\min(f,g)$ 都可测。加法可测性的要点是\n\n$$\n\\{f+g>a\\}=\\bigcup_{r\\in\\mathbb Q}\\bigl(\\{f>r\\}\\cap\\{g>a-r\\}\\bigr),\n$$\n\n因为 $f(x)+g(x)>a$ 等价于存在有理数 $r$ 使 $f(x)>r>a-g(x)$。乘法可由 $fg=\\frac14\\bigl((f+g)^2-(f-g)^2\\bigr)$ 或直接由 $\\{fg>a\\}$ 的分解得到。若 $f$ 可测、$\\phi$ 是 Borel 可测函数，则 $\\phi\\circ f$ 可测（取 $\\phi^{-1}(B)$ 为 Borel 集的原像）；特别地，若 $f$ 可测、$g$ 连续，则 $g\\circ f$ 可测。这是下面序列极限论证所需的版本；至于 $g$ 仅为 Lebesgue 可测、$f$ 连续时 $g\\circ f$ 的可测性，需要更细致的讨论（或对 $g$ 加 Borel 可测等条件），本课程不展开，也不使用“可测函数的复合一定可测”这类过于宽泛的说法。\n\n**序列的上确界、下确界与极限。** 若 $f_1,f_2,\\dots$ 是可测（广义实值）函数，则\n\n$$\n\\sup_nf_n,\\quad \\inf_nf_n,\\quad \\limsup_{n\\to\\infty}f_n,\\quad \\liminf_{n\\to\\infty}f_n\n$$\n\n都可测；若 $\\lim_nf_n(x)$ 对每个 $x$ 存在，则极限函数可测。证明：设 $h=\\sup_nf_n$，则 $\\{h>a\\}=\\bigcup_n\\{f_n>a\\}\\in\\Sigma$；$\\inf_nf_n$ 对 $-f_n$ 使用上确界；$\\limsup f_n=\\inf_m\\sup_{n\\ge m}f_n$、$\\liminf f_n=\\sup_m\\inf_{n\\ge m}f_n$，由对可数上、下确界封闭即得。这个事实是后面定义“可测函数的几乎处处极限仍可测”的关键；若测度完备，几乎处处收敛的极限函数也可测（见练习 3）。\n\n**简单函数与逼近。** 形如\n\n$$\ns(x)=\\sum_{k=1}^m a_k\\mathbf 1_{A_k}(x),\\qquad a_k\\in[0,\\infty),\\ A_k\\in\\Sigma\n$$\n\n的函数称为非负简单函数（通常取 $A_k$ 两两不交）。非负可测函数可以用递增的简单函数从下方逼近。具体地，对 $n\\ge1$ 与 $k=0,1,\\dots,n2^n-1$，令\n\n$$\nE_{n,k}=f^{-1}\\Bigl(\\Bigl[\\frac{k}{2^n},\\frac{k+1}{2^n}\\Bigr)\\Bigr),\\qquad F_n=f^{-1}([n,\\infty)),\n$$\n\n并定义\n\n$$\ns_n=\\sum_{k=0}^{n2^n-1}\\frac{k}{2^n}\\mathbf 1_{E_{n,k}}+n\\,\\mathbf 1_{F_n}.\n$$\n\n则 $s_n$ 是非负简单函数，$0\\le s_1\\le s_2\\le\\cdots\\le f$，且 $s_n(x)\\to f(x)$ 对每个 $x$ 成立（$f(x)=\\infty$ 时 $s_n(x)=n\\to\\infty$）。这个逼近是下一课定义 Lebesgue 积分 $\\int f\\,d\\mu=\\sup\\{\\int s\\,d\\mu:0\\le s\\le f,\\ s\\text{ 简单}\\}$ 的基石。\n\n**几乎处处。** 若存在零测集 $N$ 使性质 $P$ 在 $X\\setminus N$ 上成立，称 $P$ 几乎处处（almost everywhere，简记 a.e.）成立。Lebesgue 测度完备，所以“在零测集上随意修改一个可测函数”不破坏可测性；反之，在一般的非完备测度空间上，修改零测集上的值可能破坏可测性。下一课的积分将满足：若 $f=g$ a.e.，则 $\\int f\\,d\\mu=\\int g\\,d\\mu$（只要积分有定义）。\n\n## 例题\n\n### 例 1：Cantor 集是不可数的零测集\n\nCantor 集 $C$ 的构造是：从 $C_0=[0,1]$ 开始，每一步把每个区间的中间三分之一去掉，得到 $C_n$。$C_n$ 是 $2^n$ 个长度 $3^{-n}$ 的闭区间之并，因此\n\n$$\nm(C_n)=2^n\\cdot3^{-n}=\\left(\\frac23\\right)^n\\to0.\n$$\n\n$C=\\bigcap_{n=1}^\\infty C_n$ 是闭集，因而是 Borel 集；且 $C_n$ 递减、$m(C_0)=1<\\infty$，由测度的上连续性，\n\n$$\nm(C)=\\lim_{n\\to\\infty}m(C_n)=0.\n$$\n\n但 $C$ 是不可数的。$C$ 中的点恰可写成三进制展开\n\n$$\nx=\\sum_{k=1}^\\infty\\frac{a_k}{3^k},\\qquad a_k\\in\\{0,2\\},\n$$\n\n而 $\\{0,2\\}^{\\mathbb N}$ 与 $\\mathcal P(\\mathbb N)$ 一一对应（$k\\in A$ 对应 $a_k=2$），由 Cantor 定理不可数。于是 $C$ 给出一个不可数的零测集。这说明“零测集”远不止可数集，也说明完备测度空间中存在大量非 Borel 的可测集（$C$ 的某些子集不是 Borel 集，却都是零测集的子集，故可测）。下一课会看到，Riemann 可积函数的“坏点”必须构成零测集；有理数集的示性函数（Dirichlet 函数）不是 Riemann 可积的，但它在 Lebesgue 意义下可积且积分为 $0$，因为 $\\mathbb Q$ 是零测集。Cantor 集的示性函数则不同：它的不连续点集正是测度为零的 Cantor 集，因此它反而是 Riemann 可积的——这说明“不连续点很多”与“不连续点测度为零”是两回事。\n\n### 例 2：零测集的子集可测（完备性）\n\n设 $N\\subseteq\\mathbb R$ 满足 $m^*(N)=0$，$A\\subseteq N$。对任意 $E\\subseteq\\mathbb R$，由外测度的单调性与次可加性，\n\n$$\nm^*(E)\\le m^*(E\\cap A)+m^*(E\\cap A^c)\n\\le m^*(A)+m^*(E\\cap A^c)\\le m^*(N)+m^*(E)=m^*(E).\n$$\n\n两端相等，故 $A$ 满足 Carathéodory 条件，$A$ 可测。结合例 1，Cantor 集的每个子集都是 Lebesgue 可测的，且测度为 $0$。注意这个结论**不是**对任意测度都成立：在非完备的测度空间上，零测集的子集未必可测。Lebesgue 测度的完备性是它特别方便的性质之一。\n\n### 例 3：Vitali 集不可测\n\n在 $[0,1]$ 上定义等价关系 $x\\sim y\\iff x-y\\in\\mathbb Q$。每个等价类 $[x]$ 都是可数集（$[x]=(x+\\mathbb Q)\\cap[0,1]$，因为 $x+\\mathbb Q$ 可数）。由选择公理，从每个等价类中选取一个代表，组成集合 $V\\subseteq[0,1]$。等价地，$V$ 与每个等价类恰交于一点。\n\n把 $\\mathbb Q\\cap[-1,1]$ 枚举为 $q_1,q_2,\\dots$，考虑 $V_k=V+q_k$。则：\n\n1. $V_k$ 两两不交：若 $v+q_k=v'+q_l$，则 $v-v'=q_l-q_k\\in\\mathbb Q$，故 $v\\sim v'$；由每类只取一个代表，$v=v'$，进而 $q_k=q_l$。\n2. $[0,1]\\subseteq\\bigcup_kV_k\\subseteq[-1,2]$：对任意 $x\\in[0,1]$，其等价类代表 $v\\in V$ 满足 $x-v\\in\\mathbb Q\\cap[-1,1]$，故 $x\\in V+(x-v)$；包含关系来自 $V\\subseteq[0,1]$、$q_k\\in[-1,1]$。\n\n现在假设 Lebesgue 测度可以定义在所有子集上（即 $m=m^*$ 在整个 $\\mathcal P(\\mathbb R)$ 上可数可加且平移不变、$m([0,1])=1$）。由平移不变性 $m(V_k)=m(V)$；由可数可加性，\n\n$$\nm\\Bigl(\\bigcup_kV_k\\Bigr)=\\sum_{k=1}^\\infty m(V).\n$$\n\n若 $m(V)=0$，右端为 $0$；若 $m(V)>0$，右端为 $\\infty$。另一方面，由单调性与 $[0,1]\\subseteq\\bigcup V_k\\subseteq[-1,2]$，\n\n$$\n1\\le m\\Bigl(\\bigcup_kV_k\\Bigr)\\le3,\n$$\n\n矛盾。因此 $V$ 不可测；由例 2 的反面（$m^*(V)$ 必大于 $0$，否则 $V$ 可测），$V$ 的外测度为正，而包含它的每个可测集测度至少为 $m^*(V)>0$。这个构造说明：不可能存在定义在 $\\mathcal P(\\mathbb R)$ 上、平移不变、可数可加且规范化的测度；所以我们必须把测度限制在 σ-代数上。\n\n## 常见误区\n\n- **以为 σ-代数对任意并封闭。** 只对**可数**并封闭；不可数并可能跑出 σ-代数。Lebesgue 可测集对不可数并也不一定可测。\n- **把测度的可数可加性用于相交或一般并。** $\\mu(A\\cup B)=\\mu(A)+\\mu(B)$ 只在 $A\\cap B=\\varnothing$ 时成立；一般只有次可加性 $\\mu(A\\cup B)\\le\\mu(A)+\\mu(B)$。\n- **忽略差集与上连续的有限性条件。** $\\mu(B\\setminus A)=\\mu(B)-\\mu(A)$ 需要 $\\mu(A)<\\infty$；上连续需要 $\\mu(A_1)<\\infty$。否则会出现 $\\infty-\\infty$。\n- **以为零测集只有可数集。** Cantor 集是不可数的零测集；零测集可以非常“大”。\n- **以为零测集的子集自动可测。** 只在完备测度空间（如 Lebesgue）中成立；在一般测度空间上，需要把零测集的子集补进 σ-代数（完备化）。\n- **把外测度当成测度。** 外测度只满足次可加性；Vitali 集说明外测度在所有子集上不可数可加。Carathéodory 条件正是为挑出“可数可加成立”的集合而设。\n- **以为 Borel 集就是全部 Lebesgue 可测集。** Borel 集是 Lebesgue 可测集的真子集；Lebesgue σ-代数是 Borel σ-代数关于 Lebesgue 测度的完备化。\n- **以为可测函数必须连续或只有简单形式。** Dirichlet 函数、区间示性函数、单调函数、连续函数都是可测的；可测性只要求原像落在 σ-代数中。\n- **以为所有函数都 Lebesgue 可测。** Vitali 集的示性函数就是反例。\n- **忽略“几乎处处”与完备性的关系。** 在 Lebesgue 测度下，修改零测集上的值仍可测；在非完备空间上未必如此。\n\n## 从“哪些集合可测”到“如何积分”\n\n本课实现了从直观的“长度”到严格测度论的跨越：σ-代数划定了可测集的范围，测度给出可数可加的量，外测度与 Carathéodory 条件构造出 Lebesgue 测度，可测函数则是下一课积分理论的对象。Cantor 集与 Vitali 集这两个例子，一个展示了 Lebesgue 测度与拓扑的微妙关系（不可数的零测集、非 Borel 的可测集），一个展示了选择公理带来的边界（不可测集的存在），它们会在后续的测度论、概率论与泛函分析中反复被引用。\n\n下一课将定义 Lebesgue 积分：先对简单函数积分，再对非负可测函数取上确界，最后对一般可测函数作正负部分分解。那里将出现三个核心定理：单调收敛定理、Fatou 引理与控制收敛定理；它们给出“极限与积分交换”的精确条件，并解决 Riemann 积分中 $nx^n$ 一类反例带来的困难。最后会介绍 $L^p$ 空间、Hölder 与 Minkowski 不等式以及 Riesz–Fischer 完备性定理。自检时请尝试回答：为什么 σ-代数要求可数并封闭？Carathéodory 条件为什么是“对所有测试集 $E$”而不是只对 $A$ 本身？Cantor 集与 Vitali 集各说明了什么？如果这些都能讲清楚，你已经掌握了测度论的地基。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪一项对任意测度空间 $(X,\\Sigma,\\mu)$ 都成立？",
          "options": [
            "若 $A,B\\in\\Sigma$ 且 $A\\subseteq B$，则 $\\mu(A)\\le\\mu(B)$",
            "若 $A,B\\in\\Sigma$，则 $\\mu(A\\cup B)=\\mu(A)+\\mu(B)$",
            "若 $A\\subseteq N$ 且 $N\\in\\Sigma$、$\\mu(N)=0$，则 $A\\in\\Sigma$",
            "外测度对任意不交的可数个集合满足可数可加性"
          ],
          "answer": 0,
          "explanation": "A 是测度的单调性，由 $B=A\\cup(B\\setminus A)$ 与可数可加性推出。B 错：只有当 $A\\cap B=\\varnothing$ 时才有等式，一般只有次可加性。C 错：零测集的子集自动可测是**完备**测度空间的性质（Lebesgue 测度有），一般测度空间不一定具备。D 错：外测度只满足次可加性；Vitali 集说明外测度不能在所有子集上可数可加。",
          "id": "measure-1--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些函数是 $\\mathbb R$ 上的 Lebesgue 可测函数？",
          "options": [
            "$\\mathbf 1_{\\mathbb Q}$（Dirichlet 函数：有理点取 $1$，无理点取 $0$）",
            "$\\mathbf 1_V$，其中 $V$ 是 Vitali 集",
            "$f(x)=\\dfrac1x$（$x\\ne0$），$f(0)=0$",
            "$f(x)=0$（$x\\in C$），$f(x)=1$（$x\\notin C$），其中 $C$ 是 Cantor 集"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "A 对：$\\mathbb Q$ 可数因而是 Borel 集（零测集），$\\{x:\\mathbf 1_{\\mathbb Q}(x)>0\\}=\\mathbb Q$ 可测。B 错：示性函数可测当且仅当底集可测，而 Vitali 集不可测。C 对：$f$ 在 $\\mathbb R\\setminus\\{0\\}$ 上连续，且 $\\{f>a\\}$ 是若干区间的并，都是 Borel 集；$0$ 处为零不影响可测性（需注意 $f$ 无界，但仍可测）。D 对：Cantor 集是闭集，因而是 Borel 集，$f=\\mathbf 1_{\\mathbb R\\setminus C}$ 可测。",
          "id": "measure-1--check-2"
        },
        {
          "type": "input",
          "question": "Cantor 集 $C$ 的 Lebesgue 测度 $m(C)=$____。",
          "accepted": [
            "0",
            "零",
            "0.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "构造中第 $n$ 步的集合 $C_n$ 由 $2^n$ 个长度 $3^{-n}$ 的区间组成，$m(C_n)=(2/3)^n\\to0$。$C=\\bigcap_n C_n$，且 $m(C_1)<\\infty$，由测度的上连续性 $m(C)=\\lim_n m(C_n)=0$。Cantor 集虽然不可数，却是零测集。",
          "id": "measure-1--check-3"
        },
        {
          "type": "single",
          "question": "设 $\\mu^*$ 是 $X$ 上的外测度。集合 $A\\subseteq X$ 为 $\\mu^*$-可测（Carathéodory 意义下）的定义是：",
          "options": [
            "对一切 $E\\subseteq X$，$\\mu^*(E)=\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c)$",
            "对一切 $E\\subseteq X$，$\\mu^*(A)=\\mu^*(A\\cap E)+\\mu^*(A\\cap E^c)$",
            "$A$ 是开集",
            "对一切 $E\\subseteq X$，$\\mu^*(E)\\le\\mu^*(E\\cap A)+\\mu^*(E\\cap A^c)$"
          ],
          "answer": 0,
          "explanation": "Carathéodory 条件要求 $A$ 对**任意**测试集 $E$ 都无损失地切开外测度，即选项 A。选项 B 只检验 $A$ 自身，不能保证 $A$ 属于 σ-代数；选项 C 与测度无关，且外测度未必由拓扑定义；选项 D 由次可加性对所有 $A$ 自动成立，是平凡条件，不能作为定义。",
          "id": "measure-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $(X,\\Sigma,\\mu)$ 是测度空间，$A,B\\in\\Sigma$ 且 $A\\subseteq B$、$\\mu(A)<\\infty$。证明\n$$\\mu(B\\setminus A)=\\mu(B)-\\mu(A).$$\n并举例说明 $\\mu(A)=\\infty$ 时这个等式为什么没有意义。",
          "hint": "把 $B$ 写成不交并 $A\\sqcup(B\\setminus A)$，用可数可加性；再考虑 Lebesgue 测度下的 $A=(0,\\infty)$、$B=\\mathbb R$。",
          "solution": "因为 $A\\subseteq B$，有 $B=A\\sqcup(B\\setminus A)$，且 $B\\setminus A\\in\\Sigma$。由测度的可数可加性（对两个不交集即可），\n$$\\mu(B)=\\mu(A)+\\mu(B\\setminus A).$$\n由于 $\\mu(A)<\\infty$，可以在等式两边减去 $\\mu(A)$，得\n$$\\mu(B\\setminus A)=\\mu(B)-\\mu(A).$$\n\n若 $\\mu(A)=\\infty$，则 $\\mu(B)\\ge\\mu(A)=\\infty$，于是 $\\mu(B)=\\infty$，右端为 $\\infty-\\infty$，在扩展实数中没有定义，等式没有意义。例如取 $X=\\mathbb R$、$\\mu$ 为 Lebesgue 测度、$A=(0,\\infty)$、$B=\\mathbb R$：$\\mu(A)=\\mu(B)=\\infty$，而 $B\\setminus A=(-\\infty,0]$ 的测度为 $\\infty$。所以有限性条件是必要的。",
          "id": "measure-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $(X,\\Sigma)$ 是可测空间，$f_n:X\\to[-\\infty,\\infty]$ 是广义实值可测函数列。证明\n$$g(x)=\\limsup_{n\\to\\infty}f_n(x)$$\n是可测函数。",
          "hint": "令 $h_m(x)=\\sup_{n\\ge m}f_n(x)$，先证 $h_m$ 可测；再用 $g=\\inf_m h_m$ 与单调性，把 $\\{g<a\\}$ 写成可数个 $\\{h_m<a\\}$ 的并。注意处理不等式 $h_m<a$ 到 $h_m\\le a-1/k$ 的转化。",
          "solution": "对每个 $m\\ge1$，令\n$$h_m=\\sup_{n\\ge m}f_n.$$\n对任意 $a\\in\\mathbb R$，\n$$\\{h_m>a\\}=\\bigcup_{n\\ge m}\\{f_n>a\\}\\in\\Sigma,$$\n所以 $h_m$ 可测。又 $h_m$ 关于 $m$ 递减，且\n$$g=\\limsup_{n\\to\\infty}f_n=\\inf_{m\\ge1}h_m.$$\n固定 $a\\in\\mathbb R$。因为 $h_m$ 递减，$g<a$ 当且仅当存在 $m$ 使 $h_m<a$（若 $h_m<a$，则 $g\\le h_m<a$；若 $g<a$，由 $h_m\\downarrow g$，充分大的 $m$ 满足 $h_m<a$）。因此\n$$\\{g<a\\}=\\bigcup_{m\\ge1}\\{h_m<a\\}.$$\n而\n$$\\{h_m<a\\}=\\bigcup_{k\\ge1}\\{h_m\\le a-\\tfrac1k\\}=\\bigcup_{k\\ge1}\\bigcap_{j\\ge1}\\{h_m<a-\\tfrac1k+\\tfrac1j\\}\\in\\Sigma,$$\n因为每个 $\\{h_m< b\\}$ 可测（$\\{h_m<b\\}$ 是 $\\{h_m>c\\}$ 的补集形式，或对 $-h_m$ 应用上确界的结论）。于是 $\\{g<a\\}\\in\\Sigma$ 对所有 $a$ 成立，故 $g$ 可测。对 $g=\\liminf f_n$，可对 $-f_n$ 使用上极限的结果（或对称地论证）；若 $\\lim f_n$ 存在，则 $\\lim f_n=\\limsup f_n$ 可测。",
          "id": "measure-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $E\\subseteq\\mathbb R$ 是可测集，$f_n:E\\to\\mathbb R$ 是 Lebesgue 可测函数列，且 $f_n\\to f$ 在 $E$ 上几乎处处成立（$f$ 为 $E$ 上的函数）。利用 Lebesgue 测度的完备性证明 $f$ 也是可测函数。",
          "hint": "取零测集 $N\\subseteq E$ 使 $f_n\\to f$ 在 $E\\setminus N$ 上处处成立；令 $h=\\limsup f_n$（由上题可测），则 $h=f$ 在 $E\\setminus N$ 上成立。对每个 $a$，比较 $\\{f>a\\}$ 与 $\\{h>a\\}$，它们的差包含在 $N$ 中。",
          "solution": "由“几乎处处收敛”的定义，存在零测集 $N\\subseteq E$（$m(N)=0$），使\n$$f_n(x)\\to f(x)\\qquad(x\\in E\\setminus N).$$\n令 $h=\\limsup_{n\\to\\infty}f_n$（在 $E$ 上定义）。由上一题，$h$ 是可测函数；并且在 $E\\setminus N$ 上，$h(x)=\\lim f_n(x)=f(x)$。\n\n任取 $a\\in\\mathbb R$，令\n$$A=\\{x\\in E:f(x)>a\\},\\qquad B=\\{x\\in E:h(x)>a\\}.$$\n则 $A\\setminus B\\subseteq N$ 且 $B\\setminus A\\subseteq N$，即 $A\\triangle B\\subseteq N$。由于 Lebesgue 测度完备，$N$ 的任意子集都是 Lebesgue 可测的（见讲义例 2）；$B$ 是可测集，故\n$$A=(B\\setminus(B\\setminus A))\\cup(A\\setminus B)$$\n是可测集与零测集子集的并、差，仍然可测。因此 $\\{x\\in E:f(x)>a\\}$ 对一切 $a$ 可测，$f$ 在 $E$ 上可测。\n\n说明：在一般的非完备测度空间上，上述论证不成立——零测集的子集未必可测，修改零测集上的值可能破坏可测性。这也解释了为什么在概率论与实分析中通常先把测度完备化。若 $f$ 只在 $E$ 上几乎处处有定义，可在零测集 $N$ 上任意规定 $f$ 的值（例如令其为 $0$），不影响可测性；不同的扩充只相差一个零测集。",
          "id": "measure-1--exercise-3"
        }
      ],
      "takeaways": [
        "σ-代数是对补集与可数并封闭的集合族；测度在其上满足可数可加性，由此推出单调性、上下连续与次可加性。",
        "外测度只满足次可加性；Carathéodory 条件挑出可测集，在这些集合上外测度成为测度，并自动完备。",
        "Lebesgue 测度由区间长度构造：Borel 集都可测，Lebesgue σ-代数是 Borel σ-代数的完备化，存在不可测集（Vitali）。",
        "可测函数对四则运算、上下确界、上下极限与连续复合封闭；非负可测函数是递增简单函数列的极限。",
        "Cantor 集是不可数的零测集；Lebesgue 测度完备，因此零测集的任意子集可测，几乎处处极限保持可测。"
      ],
      "furtherReading": [
        {
          "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
          "author": "Elias M. Stein, Rami Shakarchi",
          "note": "Princeton Lectures in Analysis 的实分析卷，测度构造、可测函数与收敛定理讲得清晰且注重动机，适合作为本课程主读。"
        },
        {
          "title": "Real Analysis: Modern Techniques and Their Applications",
          "author": "Gerald B. Folland",
          "note": "标准的实分析研究生入门教材，σ-代数、Carathéodory 扩张与测度论部分严谨全面，适合进阶查阅。"
        },
        {
          "title": "Real Analysis",
          "author": "Halsey L. Royden, Patrick M. Fitzpatrick",
          "note": "经典的本科实分析教材，测度构造与 Lebesgue 积分部分有大量习题，可与讲义配合使用。"
        }
      ]
    },
    {
      "id": "measure-2",
      "courseId": "measure-theory",
      "order": 2,
      "title": "Lebesgue 积分、收敛定理与 L^p 空间",
      "summary": "从简单函数出发定义 Lebesgue 积分，证明单调收敛定理、Fatou 引理与控制收敛定理，并与 Riemann 积分比较；再介绍 $L^p$ 空间、Hölder 与 Minkowski 不等式、包含关系与 Riesz–Fischer 完备性，用典型例子辨明各定理的条件。",
      "estimatedMinutes": 65,
      "objectives": [
        "定义简单函数与非负可测函数的 Lebesgue 积分，说明可积性、零测集无关与绝对值不等式。",
        "陈述并证明单调收敛定理、Fatou 引理与控制收敛定理，识别缺少单调性或控制函数时的反例。",
        "说明 Riemann 可积与 Lebesgue 可积的关系，并计算 Dirichlet 函数等典型函数的 Lebesgue 积分。",
        "陈述并证明 Hölder、Minkowski 不等式，解释 $L^p$ 的完备性、包含关系与稠密性。"
      ],
      "content": "## 从 Riemann 到 Lebesgue\n\nRiemann 积分在第 $n$ 个一维区间上把“面积”切成竖条；它要求函数有界，且对“不连续点太多”的函数无能为力：Dirichlet 函数在每个子区间上同时取到 $0$ 与 $1$，上下和之差恒为 $1$，无法积分。即使函数连续，极限与积分也未必能交换：在 $[0,1)$ 上 $f_n(x)=n x^n$ 逐点趋于 $0$（$x=1$ 时 $f_n(1)=n$），故在 $[0,1]$ 上几乎处处趋于 $0$，但 $\\int_0^1f_n=\\frac{n}{n+1}\\to1$。\n\nLebesgue 的想法是换一个方向切：不按自变量区间切，而按函数值分层，先对“取有限个值的函数”规定积分，再对一般的非负可测函数取上确界。这样，零测集上的“坏点”不再影响积分，单调收敛、控制收敛等定理也给出了极限与积分交换的精确条件。\n\n本课先定义 Lebesgue 积分，证明单调收敛定理、Fatou 引理与控制收敛定理，再介绍 $L^p$ 空间、Hölder 与 Minkowski 不等式以及 $L^p$ 的完备性。\n\n## Lebesgue 积分的定义\n\n设 $(X,\\Sigma,\\mu)$ 是测度空间。\n\n**简单函数。** 设 $s=\\sum_{k=1}^m a_k\\mathbf 1_{A_k}$，其中 $a_k\\in[0,\\infty)$、$A_k\\in\\Sigma$，并约定 $A_k$ 两两不交（若不交，可把重复值与交集合并）。定义\n\n$$\n\\int_X s\\,d\\mu=\\sum_{k=1}^m a_k\\mu(A_k).\n$$\n\n这个定义与简单函数的表示方式无关（按公共加细拆分即可验证）；它对非负简单函数满足线性性、单调性：$0\\le s\\le t\\Rightarrow\\int s\\le\\int t$，$\\int(s+t)=\\int s+\\int t$，$\\int cs=c\\int s$。若某个 $A_k$ 测度为 $\\infty$ 且 $a_k>0$，积分为 $\\infty$，这是允许的。\n\n**非负可测函数。** 设 $f:X\\to[0,\\infty]$ 可测。定义\n\n$$\n\\int_X f\\,d\\mu=\\sup\\left\\{\\int_X s\\,d\\mu:0\\le s\\le f,\\ s\\text{ 为非负简单函数}\\right\\}.\n$$\n\n$f$ 可测但可能无界、可能在零测集上取 $\\infty$；定义都适用。由上一课的逼近定理，若 $0\\le f_n\\uparrow f$ 且 $f_n$ 是非负简单函数，则 $\\int f=\\lim\\int f_n$（这其实就是下面单调收敛定理在简单函数情形下的内容）。 \n\n**一般可测函数。** 对实值可测函数 $f$，令 $f^+=\\max(f,0)$、$f^-=\\max(-f,0)$，则 $f=f^+-f^-$，$|f|=f^++f^-$。若 $\\int f^+<\\infty$ 且 $\\int f^-<\\infty$（等价于 $\\int|f|<\\infty$），称 $f$ 可积（integrable），定义\n\n$$\n\\int_X f\\,d\\mu=\\int_X f^+\\,d\\mu-\\int_X f^-\\,d\\mu.\n$$\n\n只要求 $\\int f^+<\\infty$ 或 $\\int f^-<\\infty$ 之一时，积分可以取 $\\pm\\infty$；两者都为 $\\infty$ 时 $\\infty-\\infty$ 无意义，$f$ 不可积。复值函数 $f=u+iv$ 可积当且仅当 $u,v$ 可积，积分定义为 $\\int u+i\\int v$，也可等价地要求 $\\int|f|<\\infty$。\n\n基本性质：\n\n- 线性性：$f,g$ 可积、$a,b\\in\\mathbb R$，则 $af+bg$ 可积且 $\\int(af+bg)=a\\int f+b\\int g$。\n- 单调性：$f\\le g$ a.e. 且都可积，则 $\\int f\\le\\int g$。\n- 绝对值不等式：$\\left|\\int f\\right|\\le\\int|f|$（对实值或复值）。\n- **零测集无关：** 若 $f=g$ a.e.，则 $\\int f=\\int g$（只要一边有定义，另一边就有定义且相等）。特别地，若 $f=0$ a.e.，则 $\\int|f|=0$，从而 $f$ 可积且积分为 $0$。\n- 若 $f$ 可积，则 $|f|<\\infty$ a.e.；若 $f\\ge0$ 且 $\\int f=0$，则 $f=0$ a.e.。\n\n**与 Riemann 积分的关系。** 若 $f$ 在 $[a,b]$ 上 Riemann 可积，则 $f$ 在 $[a,b]$ 上也 Lebesgue 可积，且两个积分相等。证明思路用 Darboux 上下和：对分割 $P$，在每个子区间上分别以 $\\inf f$、$\\sup f$ 为值作下阶梯函数 $l_P$ 与上阶梯函数 $u_P$。由 Riemann 可积，可取分割列使\n\n$$\n\\int_{[a,b]}(u_P-l_P)\\,dm=U(f,P)-L(f,P)\\to0.\n$$\n\n$l_P,u_P$ 有界且 $u_P-l_P\\ge0$，故有子列使 $u_{P_k}-l_{P_k}\\to0$ a.e.；由 $l_{P_k}\\le f\\le u_{P_k}$ 得 $f=\\lim_k l_{P_k}$ a.e.，从而 $f$ 可测；又 $|l_{P_k}|\\le\\sup|f|$，由控制收敛定理，\n\n$$\n\\int_{[a,b]}f\\,dm=\\lim_k\\int_{[a,b]}l_{P_k}\\,dm=\\lim_k\\int_{[a,b]}u_{P_k}\\,dm,\n$$\n\n而右端两个极限都等于 Riemann 积分的公共值 $\\inf_PU(f,P)=\\sup_PL(f,P)$。反过来不成立：Dirichlet 函数 $\\mathbf 1_{\\mathbb Q}$ 在 $[0,1]$ 上不是 Riemann 可积的（上下和之差恒为 $1$），但 $\\mathbb Q$ 是可数集、Lebesgue 测度为 $0$，所以从简单函数逼近或直接由“零测集无关”可得\n\n$$\n\\int_0^1\\mathbf 1_{\\mathbb Q}\\,dm=0.\n$$\n\n更一般地，关于有界函数，Lebesgue 判别法给出：$f$ 在 $[a,b]$ 上 Riemann 可积当且仅当其不连续点集是零测集。这个定理把上一课的 Thomae 函数与 Dirichlet 函数统一起来：Thomae 的不连续点是有理数集（零测），故 Riemann 可积；Dirichlet 的不连续点是整个 $[0,1]$，故不可积。但它并不是 Lebesgue 积分的全部：Lebesgue 积分还可以直接处理无界函数与无穷区间上的函数，不需要逐一取反常积分极限；当然，像 $\\int_0^\\infty\\frac{\\sin x}{x}dx$ 这样只是条件收敛的反常积分，并不对应 Lebesgue 可积（因为 $\\sin x/x\\notin L^1(0,\\infty)$）。\n\n## 收敛定理\n\n**单调收敛定理（MCT）：** 设 $0\\le f_1\\le f_2\\le\\cdots$ 是可测函数，且 $f_n(x)\\to f(x)$ a.e.。则\n\n$$\n\\lim_{n\\to\\infty}\\int_X f_n\\,d\\mu=\\int_X f\\,d\\mu\\qquad(\\text{允许两端为 }\\infty).\n$$\n\n证明：由单调性 $\\int f_n\\le\\int f$，故 $L=\\lim\\int f_n\\le\\int f$。反过来，任取非负简单函数 $s\\le f$ 与常数 $c\\in(0,1)$。令 $E_n=\\{f_n\\ge cs\\}$。在 $\\{s>0\\}$ 上，$cs<f$，而 $f_n\\uparrow f$，所以 $E_n\\cap\\{s>0\\}\\uparrow\\{s>0\\}$。于是\n\n$$\nc\\int s\\,d\\mu=c\\lim_{n\\to\\infty}\\int_{E_n}s\\,d\\mu\\le\\lim_{n\\to\\infty}\\int_X f_n\\,d\\mu=L,\n$$\n\n这里第一个等号用到了 $s$ 是简单函数与测度的下连续性，第二个不等号来自 $cs\\mathbf 1_{E_n}\\le f_n$。令 $c\\uparrow1$ 得 $\\int s\\le L$，对 $s\\le f$ 取上确界得 $\\int f\\le L$。故 $\\int f=L$。若只几乎处处单调收敛，去掉零测集后论证不变。\n\n**Fatou 引理：** 设 $f_n\\ge0$ 可测，则\n\n$$\n\\int_X\\liminf_{n\\to\\infty}f_n\\,d\\mu\\le\\liminf_{n\\to\\infty}\\int_X f_n\\,d\\mu.\n$$\n\n证明：令 $g_m=\\inf_{n\\ge m}f_n$，则 $0\\le g_1\\le g_2\\le\\cdots$ 且 $g_m\\uparrow g=\\liminf f_n$。由 MCT，$\\int g_m\\to\\int g$。又 $g_m\\le f_n$ 对一切 $n\\ge m$ 成立，故\n\n$$\n\\int g_m\\le\\inf_{n\\ge m}\\int f_n.\n$$\n\n令 $m\\to\\infty$ 得 $\\int g\\le\\liminf_n\\int f_n$。\n\nFatou 引理中的不等号可以严格：在 $(0,1)$ 上取 $f_n=n\\mathbf 1_{(0,1/n)}$，则 $f_n\\to0$ 逐点，$\\int f_n=1$，所以 $\\int\\liminf f_n=0<1=\\liminf\\int f_n$。这也说明 Fatou 引理中“$f_n\\ge0$”与方向都不可随意改动；对符号可变的函数列不能直接使用，需控制负部。\n\n**控制收敛定理（DCT）：** 设 $f_n$ 可测，$f_n\\to f$ a.e.，且存在可积函数 $g$ 使 $|f_n|\\le g$ a.e. 对一切 $n$ 成立。则 $f$ 可积，且\n\n$$\n\\lim_{n\\to\\infty}\\int_X f_n\\,d\\mu=\\int_X f\\,d\\mu.\n$$\n\n证明：在零测集外，$|f|\\le g$，故 $f$ 可积。对非负函数 $g+f_n$ 与 $g-f_n$ 分别用 Fatou 引理：\n\n$$\n\\int(g+f)\\le\\liminf_n\\int(g+f_n)=\\int g+\\liminf_n\\int f_n,\n$$\n$$\n\\int(g-f)\\le\\liminf_n\\int(g-f_n)=\\int g-\\limsup_n\\int f_n.\n$$\n\n由于 $\\int g<\\infty$，第一式给出 $\\int f\\le\\liminf\\int f_n$，第二式给出 $\\limsup\\int f_n\\le\\int f$。于是 $\\limsup\\int f_n\\le\\int f\\le\\liminf\\int f_n$，从而 $\\lim\\int f_n=\\int f$。注意控制函数 $g$ 必须与 $n$ 无关，且 $g$ 本身可积；这两个条件是 DCT 的核心。\n\n**典型反例。** 在 $(0,1)$ 上：\n\n- $f_n=n\\mathbf 1_{(0,1/n)}$：逐点趋于 $0$，$\\int f_n=1$。不存在与 $n$ 无关的可积控制函数（若有 $g\\ge f_n$ 对一切 $n$，则 $g(x)\\ge\\lfloor1/x\\rfloor$，不可积），且不单调，故 MCT 与 DCT 都不适用；Fatou 给出严格不等式。\n- $f_n=\\mathbf 1_{[n,n+1]}$ 在 $\\mathbb R$ 上：逐点趋于 $0$，$\\int f_n=1$，质量“逃向无穷”，同样没有可积控制函数。\n- $f_n(x)=x^n$ 在 $[0,1]$ 上：逐点趋于 $0$（端点除外），由 DCT（控制函数 $1$）得 $\\int f_n\\to0$，与直接计算一致；而 $g_n=nx^n$ 不满足 $|g_n|\\le g$（没有可积控制），其积分趋于 $1$，恰好说明 DCT 的条件不可省。\n\n**几乎处处与可测性。** 上述定理中，若极限只在几乎处处意义下存在，则极限函数在 Lebesgue 测度下可测（测度完备）；控制条件也只需在几乎处处意义下成立。若测度不完备，应在完备化后的空间中讨论。\n\n## $L^p$ 空间\n\n设 $(X,\\Sigma,\\mu)$ 是测度空间，$1\\le p<\\infty$。对可测函数 $f$，定义\n\n$$\n\\|f\\|_p=\\left(\\int_X|f|^p\\,d\\mu\\right)^{1/p},\n$$\n\n并称 $\\int|f|^p<\\infty$ 的 $f$ 属于 $L^p(X,\\mu)$。对 $p=\\infty$，定义 $\\|f\\|_\\infty=\\operatorname{ess\\,sup}|f|=\\inf\\{M:|f|\\le M\\ \\text{a.e.}\\}$，相应的空间记作 $L^\\infty$。在 $L^p$ 中，把几乎处处相等的函数视为同一个元素；这样 $\\|f\\|_p=0$ 当且仅当 $f=0$（作为等价类）。对 $1\\le p\\le\\infty$，$\\|\\cdot\\|_p$ 是范数（下文的 Minkowski 不等式给出三角不等式）；$L^2$ 上还可定义内积 $\\langle f,g\\rangle=\\int f\\bar g\\,d\\mu$，成为 Hilbert 空间。\n\n**Hölder 不等式：** 设 $1\\le p,q\\le\\infty$ 且 $\\frac1p+\\frac1q=1$。若 $f\\in L^p$、$g\\in L^q$，则 $fg\\in L^1$，且\n\n$$\n\\|fg\\|_1\\le\\|f\\|_p\\|g\\|_q.\n$$\n\n证明（$1<p<\\infty$ 的情形）：若 $\\|f\\|_p=0$ 或 $\\|g\\|_q=0$，结论平凡。令 $a=|f|/\\|f\\|_p$、$b=|g|/\\|g\\|_q$。由加权 AM–GM 不等式（Young 不等式）\n\n$$\nab\\le\\frac{a^p}{p}+\\frac{b^q}{q}\\qquad(a,b\\ge0),\n$$\n\n积分得\n\n$$\n\\frac{\\|fg\\|_1}{\\|f\\|_p\\|g\\|_q}\\le\\frac1p\\int a^p+\\frac1q\\int b^q=\\frac1p+\\frac1q=1.\n$$\n\n$p=1,q=\\infty$ 时，$|fg|\\le\\|g\\|_\\infty|f|$ a.e.，直接积分即可。等号成立当且仅当 $|f|^p$ 与 $|g|^q$ 几乎处处成比例（$1<p,q<\\infty$）。Hölder 不等式是分析学中最重要的估计，下面 $L^p$ 包含关系、Minkowski 不等式、$L^p$ 完备性都要用到它。\n\n**Minkowski 不等式：** 对 $1\\le p\\le\\infty$ 与 $f,g\\in L^p$，\n\n$$\n\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p.\n$$\n\n证明：$p=1$ 由三角不等式与积分单调性直接得到；$p=\\infty$ 由 $|f+g|\\le|f|+|g|\\le\\|f\\|_\\infty+\\|g\\|_\\infty$ a.e. 得到。设 $1<p<\\infty$ 且 $\\|f+g\\|_p>0$。由\n\n$$\n|f+g|^p\\le|f|\\,|f+g|^{p-1}+|g|\\,|f+g|^{p-1},\n$$\n\n对右端两项分别用 Hölder 不等式，取共轭指数 $q=\\frac p{p-1}$，注意 $\\||f+g|^{p-1}\\|_q=\\|f+g\\|_p^{p-1}$，得\n\n$$\n\\|f+g\\|_p^p\\le(\\|f\\|_p+\\|g\\|_p)\\|f+g\\|_p^{p-1}.\n$$\n\n两边除以 $\\|f+g\\|_p^{p-1}$ 即得结论。于是 $L^p$ 是赋范空间；对 $p=\\infty$，由本质上确界的三角不等式同理。\n\n**$L^p$ 的包含关系。** 在有限测度空间上，若 $1\\le p<q\\le\\infty$，则 $L^q\\subseteq L^p$（且 $\\|f\\|_p\\le\\mu(X)^{1/p-1/q}\\|f\\|_q$）。证明：对 $p<q<\\infty$，取指数 $q/p$ 与 $q/(q-p)$ 用 Hölder 不等式：\n\n$$\n\\int|f|^p\\le\\left(\\int|f|^q\\right)^{p/q}\\mu(X)^{1-p/q},\n$$\n\n两边取 $1/p$ 次方即得；$q=\\infty$ 时直接由 $|f|^p\\le\\|f\\|_\\infty^p$ 得到。反过来，在 $\\mathbb N$ 上的计数测度（即序列空间 $\\ell^p$）中方向相反：$\\ell^p\\subseteq\\ell^q$（$p<q$）；在 $\\mathbb R$ 上两个方向都不成立：$x^{-1/2}\\mathbf 1_{(0,1)}\\in L^1\\setminus L^2$，而 $x^{-1}\\mathbf 1_{(1,\\infty)}\\in L^2\\setminus L^1$。因此“$L^p$ 随 $p$ 变大而变小”只在有限测度空间上成立；一般测度空间需要具体分析。\n\n**Riesz–Fischer 定理（完备性）：** 对 $1\\le p\\le\\infty$，$L^p(X,\\mu)$ 是 Banach 空间。\n\n证明梗概（$1\\le p<\\infty$）：设 $(f_n)$ 是 $L^p$ 中的 Cauchy 列。取子列 $f_{n_1}=f_1$，并使\n\n$$\n\\|f_{n_{k+1}}-f_{n_k}\\|_p<2^{-k}.\n$$\n\n令 $g=\\sum_{k=1}^\\infty|f_{n_{k+1}}-f_{n_k}|$。由 Minkowski 不等式（对部分和取极限）$\\|g\\|_p\\le\\sum_k\\|f_{n_{k+1}}-f_{n_k}\\|_p<\\infty$，故 $g<\\infty$ a.e.。于是级数 $\\sum_k(f_{n_{k+1}}-f_{n_k})$ 几乎处处绝对收敛，$f_{n_k}$ 几乎处处收敛于某个可测函数 $f$；并且 $|f_{n_k}|\\le|f_{n_1}|+g\\in L^p$，从而 $|f_{n_k}-f|^p\\le 2^p(|f_{n_1}|+g)^p\\in L^1$。由控制收敛定理，$\\|f_{n_k}-f\\|_p\\to0$。最后，由 Cauchy 性，对任意 $\\varepsilon>0$ 取 $N$ 使 $m,n\\ge N$ 时 $\\|f_m-f_n\\|_p<\\varepsilon$；再取 $k$ 使 $n_k\\ge N$ 且 $\\|f_{n_k}-f\\|_p<\\varepsilon$，则 $m\\ge N$ 时\n\n$$\n\\|f_m-f\\|_p\\le\\|f_m-f_{n_k}\\|_p+\\|f_{n_k}-f\\|_p<2\\varepsilon.\n$$\n\n故 $f_n\\to f$ 于 $L^p$；$f\\in L^p$（由 $f_{n_k}\\to f$ 与 $|f|\\le|f_{n_1}|+g$）。$p=\\infty$ 的情形可类似地用本质上确界的 Cauchy 性证明，结论同样成立。\n\n**稠密性。** 对 $1\\le p<\\infty$，简单函数在 $L^p$ 中稠密；由非负可测函数被递增简单函数逼近与 MCT（对 $|f-s_n|^p$），这是直接的。进而，紧支集连续函数 $C_c(\\mathbb R)$ 在 $L^p(\\mathbb R)$ 中稠密（$1\\le p<\\infty$）；在有限测度空间上，可测集经过简单函数、再经过阶梯函数与连续函数的逼近，可得简单函数在 $L^p$ 中稠密。由此 $L^p(\\mathbb R)$（$1\\le p<\\infty$）可分，而 $L^\\infty$ 不可分。这些结论是泛函分析课程中进一步讨论 $L^p$ 对偶与弱收敛的基础。\n\n## 例题\n\n### 例 1：Dirichlet 函数的 Lebesgue 积分\n\n在 $[0,1]$ 上，令 $f=\\mathbf 1_{\\mathbb Q}$。把有理数枚举为 $q_1,q_2,\\dots$，令 $s_n=\\sum_{k=1}^n\\mathbf 1_{\\{q_k\\}}$。则 $s_n$ 是简单函数，$0\\le s_1\\le s_2\\le\\cdots\\le f$，且对每个 $x\\in[0,1]$，$s_n(x)\\uparrow f(x)$（无理点处恒为 $0$，有理点处最终为 $1$）。由单调收敛定理，\n\n$$\n\\int_0^1f\\,dm=\\lim_{n\\to\\infty}\\int_0^1s_n\\,dm=\\lim_{n\\to\\infty}\\sum_{k=1}^n m(\\{q_k\\})=0.\n$$\n\n这里每个单点集的 Lebesgue 测度为 $0$，可数可加性给出有限个单点集的测度之和为 $0$。而 Riemann 积分的任何上下和之差恒为 $1$，Dirichlet 函数不是 Riemann 可积的。这个例子清楚地展示了 Lebesgue 积分如何处理“处处不连续但只在一个零测集上取非零值”的函数。\n\n### 例 2：用控制收敛定理求极限\n\n计算\n\n$$\n\\lim_{n\\to\\infty}\\int_0^1 n x^n(1-x)\\,dx.\n$$\n\n**解。** 令 $f_n(x)=nx^n(1-x)$。对每个 $x\\in[0,1)$，$x^n\\to0$，故 $f_n(x)\\to0$；在 $x=1$ 处 $f_n(1)=0$。所以 $f_n\\to0$ 逐点。下面找控制函数。对 $x\\in[0,1]$，\n\n$$\n0\\le x^n(1-x)\\le\\frac1{n+1},\n$$\n\n因为 $h(x)=x^n(1-x)$ 的最大值在 $x=\\frac n{n+1}$ 处取得，最大值为 $\\bigl(\\frac n{n+1}\\bigr)^n\\frac1{n+1}\\le\\frac1{n+1}$。于是\n\n$$\n0\\le f_n(x)\\le n\\cdot\\frac1{n+1}<1.\n$$\n\n取 $g\\equiv1\\in L^1([0,1])$，由控制收敛定理，\n\n$$\n\\lim_{n\\to\\infty}\\int_0^1f_n(x)\\,dx=\\int_0^1 0\\,dx=0.\n$$\n\n直接用幂函数积分验证：$\\int_0^1nx^n(1-x)\\,dx=n\\bigl(\\frac1{n+1}-\\frac1{n+2}\\bigr)=\\frac{n}{(n+1)(n+2)}\\to0$，与定理一致。\n\n**为什么这样想：** 先求逐点极限（这里是 $0$），再寻找一个与 $n$ 无关的可积函数控制 $|f_n|$。$f_n$ 在 $x=1$ 附近有一个高度约 $1$ 的“鼓包”，但整体被常数 $1$ 控制，所以 DCT 适用。若像 $g_n=nx^n$ 那样最大值随 $n$ 增大，就找不到可积控制，必须另作处理。\n\n### 例 3：$x^{-1/2}$ 属于哪些 $L^p$ 空间\n\n设 $f(x)=x^{-1/2}$（$0<x<1$），在 $(0,1)$ 外定义为 $0$。对 $1\\le p<\\infty$，\n\n$$\n\\int_0^1|f(x)|^p\\,dx=\\int_0^1x^{-p/2}\\,dx.\n$$\n\n当 $p<2$ 时，$p/2<1$，积分等于 $\\frac1{1-p/2}<\\infty$；当 $p\\ge2$ 时，$p/2\\ge1$，积分发散（$p=2$ 时为 $\\int_0^1\\frac{dx}{x}=\\infty$）。因此\n\n$$\nf\\in L^p(0,1)\\quad\\Longleftrightarrow\\quad 1\\le p<2.\n$$\n\n此外 $f$ 在 $(0,1)$ 上无界，$\\operatorname{ess\\,sup}|f|=\\infty$，所以 $f\\notin L^\\infty(0,1)$。这个例子说明：同一个函数可以属于某些 $L^p$ 而不属于另一些；$L^p$ 空间的大小关系依赖于定义域与测度。作为对比，$g(x)=x^{-1}$ 在 $(1,\\infty)$ 上属于 $L^p$ 当且仅当 $p>1$，方向恰好相反；而在 $\\mathbb R$ 上，$x^{-1/2}$ 在 $(0,1)$ 与 $(1,\\infty)$ 两端都不能同时保证可积，需要分别处理。\n\n## 常见误区\n\n- **以为 $f_n\\to f$ a.e. 就能交换极限与积分。** $n\\mathbf 1_{(0,1/n)}$ 与 $nx^n$ 都是反例；需要单调性（MCT）或可积控制（DCT）等条件。\n- **控制函数依赖于 $n$ 或不可积。** DCT 要求存在一个与 $n$ 无关的可积 $g$，使 $|f_n|\\le g$ a.e. 对一切 $n$ 成立；$g=n$ 不是控制函数。Fatou 引理只给不等式，且要求非负。\n- **MCT 的单调性方向写反。** 单调递增且非负（或可积下界）才能用；递减序列应取 $-f_n$ 或改用上连续/控制收敛，不能直接说 $\\int f_n\\to\\int f$。\n- **把 Fatou 不等式方向记反。** 正确方向是 $\\int\\liminf f_n\\le\\liminf\\int f_n$；反方向 $\\limsup\\int f_n\\le\\int\\limsup f_n$ 一般不成立（可取 $f_n=n\\mathbf 1_{(0,1/n)}$）。\n- **以为 $L^p$ 中的元素是普通函数而不是等价类。** 几乎处处相等的函数视为同一元素；$\\|f\\|_p=0$ 只推出 $f=0$ a.e.，不是处处为 $0$。$L^\\infty$ 用本质上确界，不是通常的上确界。\n- **以为 $p<1$ 时 $\\|\\cdot\\|_p$ 是范数。** $0<p<1$ 时 Minkowski 不等式反向，$\\|\\cdot\\|_p$ 不满足三角不等式，因此 $L^p$（$0<p<1$）不是 Banach 空间。\n- **把有限测度空间上的包含关系当成普遍规律。** 在 $[0,1]$ 上 $L^q\\subseteq L^p$（$p<q$），在 $\\ell^p$ 中方向相反，在 $\\mathbb R$ 上都不成立。\n- **把条件收敛的反常积分当作 Lebesgue 积分。** $\\int_0^\\infty\\frac{\\sin x}{x}dx$ 作为反常积分收敛，但 $\\sin x/x\\notin L^1(0,\\infty)$，所以它不是 Lebesgue 可积的；Lebesgue 积分对非负函数可直接取 $\\infty$，对带符号函数要求 $\\int|f|<\\infty$。\n- **以为 Riemann 可积与 Lebesgue 可积等价。** Riemann 可积 $\\Rightarrow$ Lebesgue 可积且积分相等；反之不然（Dirichlet 函数）。无界函数与无穷区间在 Lebesgue 理论中可以直接处理，但可能收敛于 $\\infty$ 或不可积。\n- **忽略零测集与完备性。** “几乎处处相等”的函数在 Lebesgue 测度下有相同的积分；但在不完备空间上修改零测集上的值可能破坏可测性，需先完备化。\n\n## 积分理论的下一步\n\nLebesgue 积分把“函数值分层”与“测度”结合起来，使极限与积分交换有了系统的定理。本课的主干可以概括为：先对简单函数积分，再对非负可测函数取上确界，然后通过正负部分解处理一般函数；单调收敛定理、Fatou 引理与控制收敛定理是整个理论的枢纽；$L^p$ 空间则把这些工具组织成完备的赋范空间，为泛函分析、概率论与偏微分方程提供舞台。\n\n在概率论中，$L^1$ 中的可积函数对应期望，收敛定理对应期望的极限性质，MCT 与 DCT 是证明大数定律与中心极限定理的基本工具；在偏微分方程中，$L^2$ 与 Sobolev 空间是弱解与变分方法的语言；在泛函分析中，$L^p$ 的对偶、弱拓扑与算子理论将进一步展开。自检时请尝试回答：为什么 MCT 要求单调、DCT 要求存在可积控制函数？Fatou 引理中严格不等式的例子说明了什么？$\\int_0^1x^{-1/2}dx$ 为什么在 $L^p$ 中有临界指数 $p=2$？$L^p$ 完备性证明中为什么先取子列再取极限？如果这些都能讲清楚，你已经掌握了 Lebesgue 积分与 $L^p$ 空间的核心思想。",
      "checks": [
        {
          "type": "single",
          "question": "在 $(0,1)$ 上设 $f_n(x)=n\\mathbf 1_{(0,1/n)}(x)$。下列判断正确的是：",
          "options": [
            "$f_n$ 单调递增",
            "$f_n\\to0$ 几乎处处且 $\\int_0^1f_n=1$，因此不存在可积函数 $g$ 使 $|f_n|\\le g$ a.e. 对一切 $n$ 成立",
            "由控制收敛定理可得 $\\int_0^1f_n\\to0$",
            "由单调收敛定理可得 $\\int_0^1f_n\\to0$"
          ],
          "answer": 1,
          "explanation": "对固定 $x\\in(0,1)$，当 $n>1/x$ 时 $f_n(x)=0$，故 $f_n\\to0$ 几乎处处；而 $\\int_0^1f_n=n\\cdot\\frac1n=1$。若存在可积的 $g$ 使 $f_n\\le g$ a.e.，则 $g(x)\\ge\\sup_nf_n(x)$，而 $\\sup_nf_n(x)$ 约为 $1/x$（在 $x=1/n$ 附近取到约 $n$ 的值），在 $(0,1)$ 上不可积，矛盾。$f_n$ 并不单调（例如 $x=1/4$ 时，$f_1,f_2,f_3,f_4$ 的值分别为 $1,2,3,0$），所以 C、D 都不适用。这个例子同时说明 Fatou 引理可以严格（$0<1$）。",
          "id": "measure-2--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些命题正确？",
          "options": [
            "Dirichlet 函数 $\\mathbf 1_{\\mathbb Q}$ 在 $[0,1]$ 上 Lebesgue 可积且积分为 $0$",
            "每个在 $[a,b]$ 上 Riemann 可积的函数都是 Lebesgue 可积的，且两个积分相等",
            "$\\dfrac{\\sin x}{x}$ 在 $(0,\\infty)$ 上属于 $L^1$",
            "若 $f_n\\to0$ 几乎处处且 $|f_n|\\le g$ a.e.，其中 $g\\in L^1$，则 $\\int f_n\\to0$",
            "$L^2([0,1])\\subseteq L^1([0,1])$"
          ],
          "answer": [
            0,
            1,
            3,
            4
          ],
          "explanation": "A 对：$\\mathbb Q$ 是零测集，$\\mathbf 1_{\\mathbb Q}=0$ a.e.。B 对：Riemann 可积函数可用阶梯函数从上下两侧逼近，Lebesgue 积分与 Riemann 积分相等。C 错：$\\int_1^\\infty|\\sin x|/x\\,dx=\\infty$，故 $\\sin x/x\\notin L^1(0,\\infty)$，尽管反常积分 $\\int_0^\\infty\\sin x/x\\,dx$ 条件收敛。D 对：这是控制收敛定理。E 对：由 Cauchy–Schwarz（或有限测度空间上 $L^q\\subseteq L^p$ 的包含关系，$p=1<q=2$），$\\int_0^1|f|\\le(\\int_0^1|f|^2)^{1/2}$。",
          "id": "measure-2--check-2"
        },
        {
          "type": "input",
          "question": "设 $f(x)=x^{-1/2}$（$0<x<1$）。使 $f\\in L^p(0,1)$（$1\\le p<\\infty$）的 $p$ 的范围是 $1\\le p< $____。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入上界",
          "explanation": "$\\int_0^1x^{-p/2}dx$ 当 $p/2<1$ 即 $p<2$ 时收敛，等于 $1/(1-p/2)$；当 $p\\ge2$ 时发散。所以临界指数为 $2$，$f$ 属于 $L^p$ 当且仅当 $1\\le p<2$；又 $f$ 无界，$\\operatorname{ess\\,sup}|f|=\\infty$，故 $f\\notin L^\\infty$。",
          "id": "measure-2--check-3"
        },
        {
          "type": "single",
          "question": "关于 Fatou 引理，下列哪一项正确？",
          "options": [
            "对非负可测函数列，$\\int\\liminf f_n=\\liminf\\int f_n$ 总成立",
            "对非负可测函数列，$\\int\\liminf f_n\\le\\liminf\\int f_n$",
            "Fatou 引理要求存在可积函数 $g$ 控制所有 $f_n$",
            "Fatou 引理只对单调函数列成立"
          ],
          "answer": 1,
          "explanation": "Fatou 引理的方向是 $\\int\\liminf f_n\\le\\liminf\\int f_n$，对任意非负可测函数列成立，不需要单调性，也不需要控制函数；所以 B 对，C、D 错。A 错：$f_n=n\\mathbf 1_{(0,1/n)}$ 给出 $\\int\\liminf f_n=0<1=\\liminf\\int f_n$。控制收敛定理才要求可积控制函数，但它可由 Fatou 引理推导。",
          "id": "measure-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用控制收敛定理证明\n$$\\lim_{n\\to\\infty}\\int_0^{\\infty}\\frac{\\sin(x/n)}{1+x^2}\\,dx=0.$$",
          "hint": "对每个固定的 $x>0$，$x/n\\to0$，所以 $\\sin(x/n)\\to0$；用 $|\\sin t|\\le|t|$ 或 $|\\sin t|\\le1$ 找与 $n$ 无关的控制函数，并说明 $\\frac1{1+x^2}$ 在 $(0,\\infty)$ 上可积。",
          "solution": "对每个 $x>0$，当 $n\\to\\infty$ 时 $x/n\\to0$，由 $\\sin$ 的连续性，$\\sin(x/n)\\to0$，故被积函数逐点趋于 $0$。另一方面，对一切 $n$ 与 $x>0$，\n$$\\left|\\frac{\\sin(x/n)}{1+x^2}\\right|\\le\\frac1{1+x^2}=:g(x).$$\n而\n$$\\int_0^{\\infty}\\frac{dx}{1+x^2}=\\lim_{R\\to\\infty}\\arctan R=\\frac\\pi2<\\infty,$$\n所以 $g\\in L^1(0,\\infty)$ 是与 $n$ 无关的可积控制函数。由控制收敛定理，\n$$\\lim_{n\\to\\infty}\\int_0^{\\infty}\\frac{\\sin(x/n)}{1+x^2}\\,dx=\\int_0^{\\infty}0\\,dx=0.$$\n注意这里不能直接用“逐点收敛”或“积分中值”交换极限；控制函数 $g$ 提供了合法的交换依据。",
          "id": "measure-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $(X,\\Sigma,\\mu)$ 是测度空间，$\\mu(X)<\\infty$。证明：若 $1\\le p<q\\le\\infty$，则 $L^q(X,\\mu)\\subseteq L^p(X,\\mu)$，且\n$$\\|f\\|_p\\le\\mu(X)^{\\frac1p-\\frac1q}\\|f\\|_q.$$\n并举例说明：当 $\\mu(X)=\\infty$ 时包含关系可以失效；在 $[0,1]$ 上反过来 $L^p\\subseteq L^q$ 也不成立。",
          "hint": "对 $p<q<\\infty$，取 $\\frac qp$ 与 $\\frac q{q-p}$ 为一对共轭指数，对 $|f|^p$ 与 $1$ 用 Hölder 不等式；$q=\\infty$ 时直接用 $|f|^p\\le\\|f\\|_\\infty^p$。反例可用 $(0,1)$ 上的 $x^{-1/2}$ 与 $(1,\\infty)$ 上的 $x^{-1/p}$。",
          "solution": "先设 $q<\\infty$。由 Hölder 不等式（指数 $\\frac qp$ 与 $\\frac q{q-p}$，注意 $\\frac pq+\\frac{q-p}q=1$）：\n$$\\int_X|f|^p\\,d\\mu\\le\\left(\\int_X|f|^q\\,d\\mu\\right)^{p/q}\\left(\\int_X1\\,d\\mu\\right)^{1-p/q}=\\|f\\|_q^p\\,\\mu(X)^{1-p/q}.$$\n两边取 $1/p$ 次方，得\n$$\\|f\\|_p\\le\\mu(X)^{\\frac1p-\\frac1q}\\|f\\|_q.$$\n当 $q=\\infty$ 时，$|f|\\le\\|f\\|_\\infty$ a.e.，故\n$$\\|f\\|_p^p=\\int_X|f|^p\\,d\\mu\\le\\mu(X)\\|f\\|_\\infty^p,$$\n即 $\\|f\\|_p\\le\\mu(X)^{1/p}\\|f\\|_\\infty$，对应 $\\frac1p-\\frac1\\infty=\\frac1p$ 的公式。特别地，$f\\in L^q$ 推出 $f\\in L^p$。\n\n反例（$\\mu(X)=\\infty$）：取 $X=(1,\\infty)$ 与 Lebesgue 测度，$f(x)=x^{-1/p}$。则\n$$\\int_1^\\infty|f|^p\\,dx=\\int_1^\\infty\\frac{dx}{x}=\\infty,$$\n而因为 $q>p$，$q/p>1$，\n$$\\int_1^\\infty|f|^q\\,dx=\\int_1^\\infty x^{-q/p}\\,dx<\\infty.$$\n所以 $f\\in L^q$ 但 $f\\notin L^p$，包含关系失效。\n\n在 $[0,1]$ 上反向包含不成立：取 $f(x)=x^{-1/2}$，则 $\\int_0^1f\\,dx=2<\\infty$，但 $\\int_0^1f^2\\,dx=\\int_0^1\\frac{dx}{x}=\\infty$，所以 $f\\in L^1$ 但 $f\\notin L^2$。因此“$L^p$ 随 $p$ 增大而变小”只在有限测度空间（且足够规则）上成立，在无限测度空间上方向可以相反，在 $\\mathbb R$ 上两个方向一般都不成立。",
          "id": "measure-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "证明 $L^1(X,\\mu)$ 是完备的：设 $(f_n)$ 是 $L^1$ 中的 Cauchy 列，证明存在 $f\\in L^1$ 使 $\\|f_n-f\\|_1\\to0$。",
          "hint": "先取子列使 $\\|f_{n_{k+1}}-f_{n_k}\\|_1<2^{-k}$，令 $g=\\sum_k|f_{n_{k+1}}-f_{n_k}|$；用单调收敛定理说明 $g\\in L^1$，从而级数几乎处处绝对收敛、$f_{n_k}\\to f$ a.e.。再用控制收敛定理证明子列在 $L^1$ 中收敛，最后回到整个 Cauchy 列。",
          "solution": "设 $(f_n)$ 是 $L^1$ 中的 Cauchy 列。归纳地选取子列 $(f_{n_k})$：令 $n_1=1$，并取 $n_{k+1}>n_k$ 使\n$$\\|f_{n_{k+1}}-f_{n_k}\\|_1<2^{-k}.$$\n令\n$$g=\\sum_{k=1}^\\infty|f_{n_{k+1}}-f_{n_k}|.$$\n由单调收敛定理（对部分和），\n$$\\int g\\,d\\mu=\\sum_{k=1}^\\infty\\|f_{n_{k+1}}-f_{n_k}\\|_1\\le\\sum_{k=1}^\\infty2^{-k}=1<\\infty,$$\n所以 $g\\in L^1$，特别地 $g<\\infty$ a.e.。于是级数 $\\sum_k(f_{n_{k+1}}-f_{n_k})$ 几乎处处绝对收敛，故 $(f_{n_k})$ 几乎处处收敛于某个可测函数 $f$（在零测集外定义极限，零测集上任意规定）。由定义，\n$$|f_{n_k}|\\le|f_{n_1}|+\\sum_{j=1}^{k-1}|f_{n_{j+1}}-f_{n_j}|\\le|f_{n_1}|+g\\in L^1,$$\n并且 $|f|\\le|f_{n_1}|+g$ a.e.。于是\n$$|f_{n_k}-f|\\le|f_{n_k}|+|f|\\le2(|f_{n_1}|+g)\\in L^1.$$\n由控制收敛定理（控制函数 $2(|f_{n_1}|+g)$），$\\|f_{n_k}-f\\|_1\\to0$。\n\n最后处理整个序列。任给 $\\varepsilon>0$。由 Cauchy 性，存在 $N$ 使 $m,n\\ge N$ 时 $\\|f_m-f_n\\|_1<\\varepsilon$。取 $k$ 使 $n_k\\ge N$ 且 $\\|f_{n_k}-f\\|_1<\\varepsilon$（由上面子列的收敛性，这可以做到）。则对一切 $m\\ge N$，\n$$\\|f_m-f\\|_1\\le\\|f_m-f_{n_k}\\|_1+\\|f_{n_k}-f\\|_1<\\varepsilon+\\varepsilon=2\\varepsilon.$$\n故 $f_n\\to f$ 于 $L^1$，且 $f\\in L^1$。完备性得证。\n\n注：同样论证对 $1\\le p<\\infty$ 成立，只需把绝对值换成 $|\\cdot|^p$ 并用 $L^p$ 的 Minkowski 不等式；$p=\\infty$ 的完备性可由本质上确界的 Cauchy 性直接证明。",
          "id": "measure-2--exercise-3"
        }
      ],
      "takeaways": [
        "Lebesgue 积分先对简单函数定义，再对非负可测函数取上确界，最后用正负部分解处理一般函数；零测集上的改动不影响积分。",
        "单调收敛定理（非负递增）、Fatou 引理（非负，给不等式）与控制收敛定理（可积控制）是交换极限与积分的三大工具。",
        "Riemann 可积函数必 Lebesgue 可积且积分相等，反之不成立；无界函数与无穷区间可直接处理，但条件收敛的反常积分不等于 Lebesgue 积分。",
        "Hölder 与 Minkowski 不等式给出 $L^p$ 的范数结构；$L^q\\subseteq L^p$（$p<q$）只在有限测度空间上成立，在 $\\ell^p$ 中方向相反。",
        "$L^p$（$1\\le p\\le\\infty$）是 Banach 空间；完备性证明通过取快速收敛子列、几乎处处收敛与控制收敛回到原序列，是分析学中反复使用的模式。"
      ],
      "furtherReading": [
        {
          "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
          "author": "Elias M. Stein, Rami Shakarchi",
          "note": "Lebesgue 积分、收敛定理与 $L^p$ 空间相关章节讲得清楚且重视动机，适合作为本课程主读。"
        },
        {
          "title": "Real Analysis: Modern Techniques and Their Applications",
          "author": "Gerald B. Folland",
          "note": "收敛定理、$L^p$ 空间与 Riesz–Fischer 定理的经典严格处理，适合进阶查阅与习题训练。"
        },
        {
          "title": "Measure, Integration & Real Analysis",
          "author": "Sheldon Axler",
          "note": "现代写法的测度与积分教材，强调 Lebesgue 积分与 Riemann 积分的对照，适合与本讲义配合阅读。"
        }
      ]
    },
    {
      "id": "probability-1",
      "courseId": "probability-theory",
      "order": 1,
      "title": "概率空间、随机变量与分布",
      "summary": "从无限抛硬币时“并非所有子集都可赋概率”的困难出发，建立 σ-代数与概率测度，理解随机变量、分布函数与独立性，并用 Borel–Cantelli 引理判断无穷多次事件。",
      "estimatedMinutes": 60,
      "objectives": [
        "解释为什么概率论需要 σ-代数，并验证一个集合函数是否为概率测度。",
        "由分布函数计算事件概率，区分“同分布”“独立”与“不相关”。",
        "判断事件或随机变量是否独立，识别两两独立但不相互独立的例子。",
        "陈述并应用两个 Borel–Cantelli 引理，说明独立性在其中的作用。"
      ],
      "content": "## 从无限抛硬币说起\n\n把一枚公平硬币无限次抛下去，记录每次结果是正面 $H$ 还是反面 $T$。所有可能的结果列组成样本空间\n\n$$\n\\Omega=\\{H,T\\}^{\\mathbb{N}}.\n$$\n\n“前 $n$ 次中恰有 $k$ 次正面”这样的问题很好回答，概率是 $\\binom{n}{k}2^{-n}$。但要问“哪些结果列组成的集合有概率”，就需要先指定事件类：对无限抛掷，自然的选择是由“前 $n$ 次的结果”这类柱集生成的 σ-代数，它已足以支撑整个理论。为什么不能直接取全部子集？在连续区间 $[0,1]$ 上，Vitali 集说明（在标准选择公理框架下）不存在定义在全体子集上、既与长度一致、又平移不变且可数可加的测度；概率论选择 σ-代数，正是为了在一个足够丰富、又不会产生这类矛盾的集族上工作。\n\n这不是技术上的小麻烦，而是概率论的起点：在谈概率之前，必须先规定**哪些集合是事件**。于是我们把事件收集成一个 σ-代数，把概率定义为它上面的测度。本课的目标正是把这套语言搭稳，后面的极限定理、条件期望与随机过程都建立在它之上。\n\n## 概率空间：先规定“可以问哪些问题”\n\n> **定义（σ-代数）** 设 $\\Omega$ 是非空集合。称 $\\mathcal{F}\\subseteq 2^{\\Omega}$ 为 $\\Omega$ 上的 σ-代数，如果：\n> 1. $\\Omega\\in\\mathcal{F}$；\n> 2. $A\\in\\mathcal{F}\\Rightarrow A^{c}=\\Omega\\setminus A\\in\\mathcal{F}$；\n> 3. 若 $A_1,A_2,\\dots\\in\\mathcal{F}$，则 $\\bigcup_{n=1}^{\\infty}A_n\\in\\mathcal{F}$。\n>\n> $(\\Omega,\\mathcal{F})$ 称为可测空间，$\\mathcal{F}$ 中的元素称为事件。\n\n由定义立刻得到：$\\varnothing\\in\\mathcal{F}$，$\\mathcal{F}$ 对可数交封闭，对集合差也封闭。σ-代数可以理解为“我们愿意并且能够追问其概率的事件的集合”。\n\n三个最常用的例子：\n\n- **平凡 σ-代数** $\\{\\varnothing,\\Omega\\}$：只关心必然与不可能事件。\n- **可数空间上的幂集** $2^{\\Omega}$：当 $\\Omega$ 可数时，每个子集都可以是事件。\n- **Borel σ-代数** $\\mathcal{B}(\\mathbb{R})$：由全体开集（等价地，由全体区间）生成的最小 σ-代数。生成的意思是：先取所有开集，再反复取补集与可数并，直到封闭；$\\mathcal{B}(\\mathbb{R})$ 就是包含所有开集的最小 σ-代数。\n\n为什么随机变量通常只要求 Borel 可测而不是“对所有子集可测”？因为在应用中，$[0,1]$ 上的 Lebesgue 可测集已经足够大，包含了所有由区间、连续函数和极限操作能造出的集合；$\\mathcal{B}(\\mathbb{R})$ 的规模小一些，却足以支撑整个概率论，而且避免了不可测集的麻烦。若需要更完整，可以把 Borel σ-代数扩充为 Lebesgue σ-代数，并把零测集的所有子集都纳进来（完备化）；这不会改变任何随机变量的分布，因为 $X^{-1}(B)$ 对 Borel 集总有定义。\n\n> **定义（概率测度）** 定义在 $(\\Omega,\\mathcal{F})$ 上的函数 $P:\\mathcal{F}\\to[0,1]$ 称为概率测度，如果：\n> 1. $P(\\Omega)=1$；\n> 2. **可数可加性**：若 $A_1,A_2,\\dots$ 两两不交，则\n> $$P\\Big(\\bigcup_{n=1}^{\\infty}A_n\\Big)=\\sum_{n=1}^{\\infty}P(A_n).$$\n\n三元组 $(\\Omega,\\mathcal{F},P)$ 称为概率空间。由定义可推出单调性、$P(A^c)=1-P(A)$、容斥原理与次可加性（并界）\n\n$$\nP\\Big(\\bigcup_{n=1}^{\\infty}A_n\\Big)\\le \\sum_{n=1}^{\\infty}P(A_n).\n$$\n\n还有一条经常被低估的性质：**连续性**。若 $A_n\\uparrow A$（即 $A_1\\subseteq A_2\\subseteq\\cdots$ 且 $A=\\bigcup_n A_n$），则 $P(A_n)\\to P(A)$；若 $A_n\\downarrow A$，则 $P(A_n)\\to P(A)$。前者的证明只需把 $A$ 拆成互不相交的 $A_1,(A_2\\setminus A_1),(A_3\\setminus A_2),\\dots$，再用可数可加性；后者对补集使用前者即可。这条性质正是“取极限”在概率中合法的根据，也是下一课收敛理论的伏笔。\n\n> **例** 取 $\\Omega=\\{1,2,3,\\dots\\}$，$\\mathcal{F}=2^\\Omega$，令 $P(\\{n\\})=2^{-n}$。先检查总概率：$\\sum_{n\\ge1}2^{-n}=1$。对任意 $A$，定义 $P(A)=\\sum_{n\\in A}2^{-n}$，它就自动满足可数可加性。偶数事件的概率是\n> $$P(\\{2,4,6,\\dots\\})=\\sum_{k=1}^{\\infty}2^{-2k}=\\frac{1/4}{1-1/4}=\\frac13.$$\n> 注意每个单点概率都为正，这是可数空间特有的现象；在 $[0,1]$ 的均匀分布里，每个单点概率都是 $0$，但总概率仍是 $1$。这并不矛盾：可数可加性只对数可加的并作要求，不可数多个零的和没有定义。\n\n## 随机变量与分布\n\n随机变量不是“随机的数”，而是从样本空间到实数的**可测函数**。\n\n> **定义（随机变量）** 设 $(\\Omega,\\mathcal{F},P)$ 是概率空间。映射 $X:\\Omega\\to\\mathbb{R}$ 称为随机变量，如果对每个 $x\\in\\mathbb{R}$，\n> $$\\{\\omega\\in\\Omega: X(\\omega)\\le x\\}\\in\\mathcal{F}.$$\n> 等价地，对每个 Borel 集 $B\\in\\mathcal{B}(\\mathbb{R})$，$X^{-1}(B)\\in\\mathcal{F}$。\n\n可测性保证 $X$ 落进任何“合理的”实数集合这一事件都在 $\\mathcal{F}$ 中，从而有概率。$X$ 把 $P$ 推前到 $\\mathbb{R}$ 上：\n\n$$\n\\mu_X(B)=P(X^{-1}(B)),\\qquad B\\in\\mathcal{B}(\\mathbb{R}),\n$$\n\n称为 $X$ 的**分布**（或律，law）。用分布函数来记录它最方便：\n\n$$\nF_X(x)=P(X\\le x),\\qquad x\\in\\mathbb{R}.\n$$\n\n分布函数有三个刻画性质：\n\n1. **单调不减**；\n2. **右连续**，即 $F(x)=F(x+)$；\n3. $\\lim_{x\\to-\\infty}F(x)=0$，$\\lim_{x\\to+\\infty}F(x)=1$。\n\n反过来，任何满足这三条的 $F$ 都是某个随机变量的分布函数。由分布函数可以读出\n\n$$\nP(a<X\\le b)=F(b)-F(a),\\qquad P(X=x)=F(x)-F(x-),\n$$\n\n其中 $F(x-)=\\lim_{y\\uparrow x}F(y)$ 是左极限，$F(x)-F(x-)$ 是 $x$ 处的“跳跃”，也就是 $X$ 取值为 $x$ 的概率。若 $X$ 的分布可以由密度 $f$ 写成 $F(x)=\\int_{-\\infty}^{x}f(t)\\,dt$，称 $X$ **绝对连续**；若 $X$ 只取可数多个值，称 $X$ **离散**。更一般的分布（如 Cantor 分布）既非离散也非绝对连续，这提醒我们“分布”不等于“有密度”。\n\n几种最常用的分布：\n\n| 分布 | 参数 | 概率/密度 | 均值 | 方差 |\n| --- | --- | --- | --- | --- |\n| Bernoulli | $p\\in[0,1]$ | $P(X=1)=p$ | $p$ | $p(1-p)$ |\n| Binomial | $n,p$ | $P(X=k)=\\binom nk p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |\n| Poisson | $\\lambda>0$ | $P(X=k)=e^{-\\lambda}\\lambda^k/k!$ | $\\lambda$ | $\\lambda$ |\n| 几何（等待次数） | $p\\in(0,1]$ | $P(X=k)=(1-p)^{k-1}p$，$k\\ge1$ | $1/p$ | $(1-p)/p^2$ |\n| Uniform$(a,b)$ | $a<b$ | 密度 $\\frac{1}{b-a}$ | $\\frac{a+b}{2}$ | $\\frac{(b-a)^2}{12}$ |\n| Exponential | $\\lambda>0$ | 密度 $\\lambda e^{-\\lambda x}$，$x>0$ | $1/\\lambda$ | $1/\\lambda^2$ |\n| Normal | $\\mu,\\sigma^2$ | 密度 $\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-(x-\\mu)^2/(2\\sigma^2)}$ | $\\mu$ | $\\sigma^2$ |\n\n> **例（二项分布的 Poisson 近似）** 设 $X\\sim\\mathrm{Bin}(100,0.02)$，则 $E X=2$。精确计算\n> $$P(X=0)=0.98^{100}\\approx0.1326.$$\n> 取 $\\lambda=np=2$，Poisson 近似给出 $e^{-2}\\approx0.1353$，误差约为 $0.0027$。当 $n$ 大、$p$ 小且 $np$ 适中时，这个近似很好；若 $p$ 不接近 $0$，误差会明显变大，不能滥用。\n\n一个基本但常被混淆的事实是：**分布只描述单个随机变量的边际行为，不决定多个随机变量之间的关系**。例如在 $([0,1],\\mathcal{B},P)$ 上取 $P$ 为 Lebesgue 测度，令 $X(\\omega)=\\omega$，$Y(\\omega)=1-\\omega$。则\n\n$$\nP(X\\le x)=P(Y\\le x)=x,\\qquad 0\\le x\\le1,\n$$\n\n所以 $X,Y$ 都服从 Uniform$(0,1)$，但 $P(X+Y=1)=1$，二者绝不独立。反过来，给两个同分布的随机变量，可以通过不同的“耦合”让它们几乎相等，也可以让它们独立；是否能这样安排，正是联合分布的问题。\n\n## 独立性\n\n> **定义（独立性）** 称事件 $A,B$ 独立，若 $P(A\\cap B)=P(A)P(B)$。称事件族 $\\{A_i\\}_{i\\in I}$ 相互独立，若对任意有限个互不相同的下标 $i_1,\\dots,i_n$，都有 $P(A_{i_1}\\cap\\cdots\\cap A_{i_n})=\\prod_{k=1}^n P(A_{i_k})$。\n\n一般地，称子 σ-代数 $\\mathcal{G},\\mathcal{H}$ 独立，若对任意 $A\\in\\mathcal{G},B\\in\\mathcal{H}$，$A$ 与 $B$ 独立。随机变量 $X_1,\\dots,X_n$ 独立，是指它们生成的 σ-代数 $\\sigma(X_i)$ 相互独立；等价地，联合分布函数等于边际分布函数之积：\n\n$$\nP(X_1\\le x_1,\\dots,X_n\\le x_n)=\\prod_{i=1}^n P(X_i\\le x_i).\n$$\n\n独立性的用法很直接：独立随机变量的函数仍然独立；若 $X,Y$ 独立、$f,g$ 是 Borel 可测函数，则 $f(X)$ 与 $g(Y)$ 独立；若 $X,Y$ 独立且可积，则 $E[XY]=E[X]E[Y]$（这需要下一课的 Fubini 定理）。但**互不相关**（$E[XY]=E[X]E[Y]$）比独立弱得多：例如 $X\\sim\\mathrm{Uniform}(-1,1)$，$Y=X^2$，则 $E[XY]=E[X^3]=0=E[X]E[Y]$，但 $Y$ 完全由 $X$ 决定。\n\n对于无限多个事件或随机变量，独立性仍然按“任意有限子族”定义。要把所有有限维分布拼成一个无限的联合分布，需要一致性条件，这就是 **Kolmogorov 扩张定理**：若对每个 $n$ 给定 $\\mathbb{R}^n$ 上的 Borel 概率测度 $\\mu_n$，且这些有限维分布彼此相容（即 $\\mu_{n+1}$ 在丢掉最后一个坐标后等于 $\\mu_n$），那么存在 $(\\mathbb{R}^{\\mathbb{N}},\\mathcal{B}(\\mathbb{R})^{\\otimes\\mathbb{N}})$ 上的概率测度，使前 $n$ 个坐标的分布恰为 $\\mu_n$。本课只陈述这个定理；它的证明依赖 Carathéodory 扩张定理，是测度论课程的内容。没有它，“独立同分布的无限序列”就无法严格构造。\n\n> **例（两两独立但不相互独立）** 抛两枚公平硬币。令 $A$ 为“第一枚正面”，$B$ 为“第二枚正面”，$C$ 为“两枚结果相同”。直接计算：\n> $$P(A)=P(B)=P(C)=\\frac12,$$\n> $$P(A\\cap B)=P(A\\cap C)=P(B\\cap C)=\\frac14=P(A)P(B)=P(A)P(C)=P(B)P(C),$$\n> 所以三者两两独立。然而\n> $$P(A\\cap B\\cap C)=P(\\text{两枚都正面})=\\frac14\\neq\\frac18=P(A)P(B)P(C),$$\n> 它们并不相互独立。这个例子说明：验证独立性必须检查**所有**子族，而不只是每一对。\n\n## Borel–Cantelli 引理：无穷多次发生吗？\n\n设 $A_n$ 是一列事件。“$A_n$ 无穷多次发生”的形式化表达是\n\n$$\n\\limsup_{n\\to\\infty}A_n=\\bigcap_{n=1}^{\\infty}\\bigcup_{k=n}^{\\infty}A_k,\n$$\n\n即对每个 $n$，总有某个 $k\\ge n$ 使 $A_k$ 发生。\n\n> **Borel–Cantelli 引理** 设 $A_1,A_2,\\dots$ 是事件列。\n> 1. 若 $\\sum_{n=1}^{\\infty}P(A_n)<\\infty$，则 $P(A_n\\text{ 无穷多次发生})=0$。\n> 2. 若 $A_1,A_2,\\dots$ **相互独立**且 $\\sum_{n=1}^{\\infty}P(A_n)=\\infty$，则 $P(A_n\\text{ 无穷多次发生})=1$。\n\n第一条只需次可加性与连续性：令 $B_n=\\bigcup_{k\\ge n}A_k$，则 $B_n\\downarrow\\limsup A_n$，且 $P(B_n)\\le\\sum_{k\\ge n}P(A_k)\\to0$，所以 $P(\\limsup A_n)\\le\\inf_n P(B_n)=0$。第二条用独立性：对任意 $m$，\n\n$$\nP\\Big(\\bigcap_{k=m}^{N}A_k^c\\Big)=\\prod_{k=m}^{N}(1-P(A_k))\\le\\exp\\Big(-\\sum_{k=m}^{N}P(A_k)\\Big).\n$$\n\n令 $N\\to\\infty$，由 $\\sum_{k\\ge m}P(A_k)=\\infty$ 得右边为 $0$，所以 $P(\\bigcup_{k\\ge m}A_k)=1$；再对 $m$ 取交，得到 $P(\\limsup A_n)=1$。注意第二条中独立性是本质条件：若把所有 $A_n$ 取成同一个概率为 $1/2$ 的事件，则级数发散，但“无穷多次发生”的概率只有 $1/2$。\n\n> **例** 抛公平硬币，令 $A_n=\\{\\text{第 }n\\text{ 次是正面}\\}$。事件相互独立，$\\sum P(A_n)=\\sum\\frac12=\\infty$，由第二条，正面出现无穷多次的概率为 $1$；同理反面也无穷多次。若把 $A_n$ 换成“第 $n$ 次抛掷的两枚硬币都是正面”这类概率为 $1/4$ 的事件，结论仍然成立；但若 $P(A_n)=2^{-n}$，则 $\\sum P(A_n)<\\infty$，由第一条，只有有限多次发生。\n\n## 常见误区与边界\n\n- **“概率为零就是不可能”**：不对。在 $[0,1]$ 的均匀分布下，任意单点概率都是 $0$，但这些事件当然可能发生。概率为 $1$ 的事件也不等于“必然事件”，它的补集是零测集。因此概率论里常说“几乎处处”（almost surely, a.s.），意思就是“除一个概率为零的集合之外”。\n- **“分布函数在每点连续就一定有密度”**：不对。Cantor 分布的分布函数连续，但没有密度。绝对连续是比连续更强的条件。\n- **“两两独立就是相互独立”**：不对，上面的两枚硬币例子就是反例。反之，相互独立必然两两独立。\n- **“独立就是没有关系”**：独立是联合分布的一种性质，不直接等同于因果上的“没有影响”。两个随机变量可能因共同原因而独立，也可能有函数关系却不相关；判断独立性应回到定义或联合分布。\n- **“σ-代数只是形式”**：它决定了哪些问题有意义。一个随机变量是否可测、一个算法输出的事件是否有概率，都取决于 σ-代数的选取。概率论中的许多“技术条件”实际上是在保证这些事件确实在可测空间里。\n\n下一课我们会在这个框架上定义期望（对分布积分）、讨论几种收敛方式之间的关系，并证明大数定律与中心极限定理。读到这里，如果你能说清“为什么事件不取全体子集”“分布函数右连续意味着什么”“两两独立差在哪里”，就已经迈过了测度论概率的第一道门槛。",
      "checks": [
        {
          "type": "single",
          "question": "设 $(\\Omega,\\mathcal{F},P)$ 是概率空间。下列关于事件类 $\\mathcal{F}$ 的说法，哪一项正确？",
          "options": [
            "A. $\\mathcal{F}$ 必须包含 $\\Omega$ 的每个子集",
            "B. $\\mathcal{F}$ 对可数并封闭",
            "C. $\\mathcal{F}$ 只需对有限并封闭",
            "D. 任意 $\\Omega$ 上都可以对全部子集定义满足可数可加性的概率"
          ],
          "answer": 1,
          "explanation": "σ-代数要求包含 $\\Omega$、对补集封闭并对可数并封闭，因此也对可数交封闭；它一般不包含所有子集，例如 $[0,1]$ 上存在不可测集。可数可加性正是概率测度与有限可加“密度”的区别。",
          "id": "probability-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $\\Omega=\\{1,2,3,\\dots\\}$，$\\mathcal{F}=2^\\Omega$，$P(\\{n\\})=2^{-n}$。求“掷出偶数”的概率。",
          "options": [
            "A. $1/4$",
            "B. $1/3$",
            "C. $1/2$",
            "D. $2/3$"
          ],
          "answer": 1,
          "explanation": "偶数事件是 $\\{2,4,6,\\dots\\}$。由可数可加性，$P=\\sum_{k=1}^\\infty 2^{-2k}=\\frac{1/4}{1-1/4}=\\frac13$。",
          "id": "probability-1--check-2"
        },
        {
          "type": "multiple",
          "question": "以下哪些说法正确？",
          "options": [
            "A. 若 $P(A)=0$，则 $A$ 一定是不可能事件",
            "B. 若事件 $A,B,C$ 两两独立，则它们一定相互独立",
            "C. 若 $A,B$ 独立且 $P(A)=0.4$，$P(B)=0.5$，则 $P(A\\cup B)=0.7$",
            "D. 若随机变量 $X,Y$ 独立，$f,g$ 是 Borel 可测函数，则 $f(X)$ 与 $g(Y)$ 独立"
          ],
          "answer": [
            2,
            3
          ],
          "explanation": "A 错：在 $[0,1]$ 上取均匀分布，事件 $\\{1/2\\}$ 的概率为 $0$，却不是空集。B 错：抛两枚公平硬币，令 $A$ 为“第一枚正面”、$B$ 为“第二枚正面”、$C$ 为“两枚结果相同”，三者两两独立，但三者同时发生的概率为 $1/4$，不等于 $(1/2)^3=1/8$。C 对：$P(A\\cup B)=P(A)+P(B)-P(A)P(B)=0.4+0.5-0.2=0.7$。D 对：$f(X)$ 只依赖 $X$，$g(Y)$ 只依赖 $Y$，联合分布仍分解为乘积。",
          "id": "probability-1--check-3"
        },
        {
          "type": "input",
          "question": "设 $X$ 服从 $(0,1)$ 上的均匀分布，令 $Y=X^2$。求 $P(Y\\le 1/4)$，输入最简分数或小数。",
          "accepted": [
            "1/2",
            "0.5",
            "二分之一"
          ],
          "placeholder": "输入答案，例如 1/2",
          "explanation": "因为 $X>0$ 几乎处处，所以 $Y\\le 1/4$ 等价于 $X^2\\le 1/4$，即 $X\\le 1/2$。均匀分布给出概率 $1/2$。",
          "id": "probability-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $A_1\\subseteq A_2\\subseteq\\cdots$ 是概率空间中的事件，$A=\\bigcup_{n=1}^\\infty A_n$。仅从概率测度的可数可加性出发，证明 $\\lim_{n\\to\\infty}P(A_n)=P(A)$。",
          "hint": "令 $B_1=A_1$，$B_n=A_n\\setminus A_{n-1}$（$n\\ge2$），把 $A$ 写成互不相交的可数并，再取部分和。",
          "solution": "令 $B_1=A_1$，$B_n=A_n\\setminus A_{n-1}$（$n\\ge2$）。因为 $A_n$ 递增，所以 $B_n=A_n\\cap A_{n-1}^c$ 是事件；当 $m<n$ 时 $B_m\\subseteq A_m\\subseteq A_{n-1}$，而 $B_n\\subseteq A_n\\setminus A_{n-1}$，故 $B_m\\cap B_n=\\varnothing$；因此 $B_n$ 两两不交。由构造，$\\bigcup_{k=1}^{n}B_k=A_n$，且 $\\bigcup_{k=1}^{\\infty}B_k=A$。由可数可加性，$P(A)=\\sum_{k=1}^{\\infty}P(B_k)$。另一方面，$P(A_n)=\\sum_{k=1}^{n}P(B_k)$。于是 $P(A_n)$ 是收敛级数的部分和，故 $P(A_n)\\to\\sum_{k=1}^{\\infty}P(B_k)=P(A)$。",
          "id": "probability-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "抛两枚公平硬币。令 $A$ 为“第一枚正面”，$B$ 为“第二枚正面”，$C$ 为“两枚结果相同”。证明 $A,B,C$ 两两独立，但不相互独立，并解释这个例子对“验证独立性”的启示。",
          "hint": "分别计算 $P(A\\cap B)$、$P(A\\cap C)$、$P(B\\cap C)$ 以及 $P(A\\cap B\\cap C)$，与相应概率的乘积比较。",
          "solution": "样本空间为 $\\{HH,HT,TH,TT\\}$，每个结果概率为 $1/4$。$A=\\{HH,HT\\}$，$B=\\{HH,TH\\}$，$C=\\{HH,TT\\}$，故 $P(A)=P(B)=P(C)=1/2$。$A\\cap B=\\{HH\\}$，$A\\cap C=\\{HH\\}$，$B\\cap C=\\{HH\\}$，所以三个两两交的概率都是 $1/4=P(A)P(B)=P(A)P(C)=P(B)P(C)$，两两独立。但 $A\\cap B\\cap C=\\{HH\\}$，概率为 $1/4$，而 $P(A)P(B)P(C)=1/8$，所以三者不相互独立。启示：独立性是按“任意有限子族”定义的，只检查每一对不够；$A,B$ 的联合结果携带了 $C$ 的信息，三者共同发生比独立假设预测的更容易。",
          "id": "probability-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $X_1,X_2,\\dots$ 独立同分布，都服从 $(0,1)$ 上的均匀分布。(1) 证明 $P(X_n<1/n\\text{ 无穷多次})=1$；(2) 证明 $P(X_n<2^{-n}\\text{ 无穷多次})=0$。说明各使用了哪个 Borel–Cantelli 引理，以及独立性在其中的作用。",
          "hint": "分别求 $P(X_n<1/n)$ 与 $P(X_n<2^{-n})$ 并判断级数敛散；第二个 Borel–Cantelli 引理需要独立性和级数发散，第一个只需要级数收敛。",
          "solution": "记 $A_n=\\{X_n<1/n\\}$。因为 $X_n\\sim\\mathrm{Uniform}(0,1)$，$P(A_n)=1/n$，所以 $\\sum P(A_n)=\\sum 1/n=\\infty$。$A_n$ 相互独立，故由第二 Borel–Cantelli 引理，$P(A_n\\text{ 无穷多次})=1$。第二 Borel–Cantelli 引理的标准证明是：对任意 $m$，$P(\\bigcap_{k=m}^N A_k^c)=\\prod_{k=m}^N(1-1/k)\\le\\exp(-\\sum_{k=m}^N 1/k)\\to0$，令 $N\\to\\infty$ 得 $P(\\bigcup_{k\\ge m}A_k)=1$，再对 $m$ 取交。对 $B_n=\\{X_n<2^{-n}\\}$，$P(B_n)=2^{-n}$，$\\sum P(B_n)=1<\\infty$。由第一 Borel–Cantelli 引理，$P(B_n\\text{ 无穷多次})=0$，这一步不需要独立性。直观上，$1/n$ 的门槛衰减太慢，而 $2^{-n}$ 衰减极快；独立同分布使“每次机会”互不影响，所以级数发散的独立事件几乎必然反复发生。",
          "id": "probability-1--exercise-3"
        }
      ],
      "takeaways": [
        "概率论先规定可测事件类，再在上面定义满足可数可加性的测度；并非每个子集都能成为事件。",
        "随机变量是可测函数，分布是它对概率的推前；分布函数单调、右连续，极限为 $0$ 与 $1$。",
        "同分布不意味着独立，也不意味着不相关；两两独立不意味着相互独立。",
        "Borel–Cantelli 引理是判断“无穷多次发生”的基本工具：收敛级数不需要独立性，发散级数需要独立性。",
        "概率为零不等于不可能，概率为一不等于必然；要习惯“几乎处处”的语言。"
      ],
      "furtherReading": [
        {
          "title": "Probability: Theory and Examples",
          "author": "Rick Durrett",
          "note": "标准的测度论概率研究生教材；前半部分的测度论基础、独立性与 Borel–Cantelli 引理适合配合本课逐节阅读。"
        },
        {
          "title": "Probability and Measure",
          "author": "Patrick Billingsley",
          "note": "测度论概率的经典著作，对 σ-代数、分布函数、独立性与收敛理论的处理非常细致，适合作为长期参考书。"
        },
        {
          "title": "A Probability Path",
          "author": "Sidney I. Resnick",
          "note": "从测度论出发较平缓地进入概率论，Borel–Cantelli 引理与分布函数的推导写得清楚，适合作为第一本严格概率论教材。"
        }
      ]
    },
    {
      "id": "probability-2",
      "courseId": "probability-theory",
      "order": 2,
      "title": "期望、极限定理与条件期望",
      "summary": "用积分定义期望，解释控制收敛与几种收敛方式的关系，证明并理解大数定律与中心极限定理，最后把条件期望作为给定信息下的最优预测来掌握。",
      "estimatedMinutes": 65,
      "objectives": [
        "用控制收敛定理判断 $E[X_n]$ 是否收敛，并说明为什么需要可积控制函数。",
        "区分几乎处处、依概率、$L^p$ 与依分布收敛，判断其蕴含关系并构造反例。",
        "陈述大数定律与中心极限定理的条件，并完成带连续性校正的正态近似计算。",
        "用定义或对称性计算条件期望，并验证塔性质。",
        "识别“独立与不相关”“条件期望是数”等常见误区。"
      ],
      "content": "## 期望：积分，而不是“平均一下”\n\n上一课把概率空间搭稳了。现在可以定义随机变量的“平均”。对离散型随机变量，$E[X]=\\sum_x xP(X=x)$；对连续型，$E[X]=\\int x f(x)\\,dx$。测度论把它们统一成同一个对象：\n\n$$\nE[X]=\\int_{\\Omega}X\\,dP=\\int_{\\mathbb{R}}x\\,d\\mu_X(x),\n$$\n\n其中 $\\mu_X$ 是 $X$ 的分布。先要求 $X\\ge0$，积分总有意义（可以是 $+\\infty$）；若 $E|X|<∞$，称 $X$ 可积，记 $X\\in L^1$，此时正负部分分别可积，$E[X]$ 是有限数。并非每个随机变量都可积：标准 Cauchy 分布的期望不存在，因为 $\\int|x|\\frac{1}{\\pi(1+x^2)}dx=\\infty$。\n\n期望的线性性 $E[aX+bY]=aE[X]+bE[Y]$ 不要求 $X,Y$ 独立（只要各项可积或非负）。真正需要条件的是**极限与积分交换次序**。这一课反复出现的主线是：什么时候可以把 $\\lim$ 搬进 $E[\\cdot]$ 里面？\n\n> **定理（单调收敛）** 若 $0\\le X_1\\le X_2\\le\\cdots$ 且 $X_n\\to X$ 几乎处处，则 $E[X_n]\\uparrow E[X]$。\n>\n> **定理（Fatou 引理）** 若 $X_n\\ge0$，则 $E[\\liminf_n X_n]\\le\\liminf_n E[X_n]$。\n>\n> **定理（控制收敛，DCT）** 若 $X_n\\to X$ 几乎处处，且存在可积随机变量 $Y$ 使 $|X_n|\\le Y$ 几乎处处，则 $E[X_n]\\to E[X]$，并且 $E|X_n-X|\\to0$。\n\n控制收敛定理中的“可积控制函数”不能省。考虑 $([0,1],\\mathcal{B},P)$ 上 $P$ 为 Lebesgue 测度，令\n\n$$\nX_n(\\omega)=n\\,\\mathbf{1}_{(0,1/n)}(\\omega).\n$$\n\n对每个 $\\omega\\in[0,1]$，当 $n$ 足够大时 $\\omega\\notin(0,1/n)$，所以 $X_n(\\omega)\\to0$（处处收敛，不只是几乎处处）。但是 $E[X_n]=n\\cdot\\frac1n=1$ 对所有 $n$ 成立，并不趋于 $0$。原因是没有一个可积的 $Y$ 能控制住所有 $X_n$：$X_n$ 的“尖峰”越来越高、越来越窄，质量 $1$ 被推向了无穷。这个例子也说明，即使几乎处处收敛，期望也未必收敛。\n\n常用不等式都可以从积分性质推出：\n\n- **Markov 不等式**：对 $a>0$，$P(|X|\\ge a)\\le \\frac{E|X|}{a}$。\n- **Chebyshev 不等式**：$P(|X-\\mu|\\ge a)\\le \\frac{\\operatorname{Var}(X)}{a^2}$。\n- **Jensen 不等式**：若 $\\varphi$ 凸，则 $\\varphi(E[X])\\le E[\\varphi(X)]$（需两侧有意义）。\n- **Cauchy–Schwarz 不等式**：$|E[XY]|^2\\le E[X^2]\\,E[Y^2]$。\n\n二阶矩存在的随机变量构成 $L^2$。它与 $L^1$ 的关系是 $E|X|\\le\\sqrt{E[X^2]}$（对 $X^2$ 用 Cauchy–Schwarz，或取 $Y=1$）。方差与协方差定义为\n\n$$\n\\operatorname{Var}(X)=E[(X-EX)^2]=E[X^2]-(E[X])^2,\\qquad \\operatorname{Cov}(X,Y)=E[(X-EX)(Y-EY)].\n$$\n\n于是\n\n$$\n\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y).\n$$\n\n只有当 $\\operatorname{Cov}(X,Y)=0$ 时方差才可加；独立蕴含 $\\operatorname{Cov}(X,Y)=0$，因为 $E[XY]=E[X]E[Y]$ 可由独立性与 Fubini 定理得到；反之不成立。\n\n**矩母函数**（moment generating function）为 $M_X(t)=E[e^{tX}]$，在 $t=0$ 附近的某个开区间内有限时，它通过求导给出各阶矩，并且在有限区间内能唯一确定分布；独立和的矩母函数满足 $M_{X+Y}(t)=M_X(t)M_Y(t)$。但它并非总有：如果 $M_X(t)$ 只在 $t=0$ 附近单侧有限或处处发散（Cauchy 分布、对数正态分布），就不能使用。**特征函数** $\\varphi_X(t)=E[e^{itX}]$ 对一切 $t$ 存在、连续且满足 $\\varphi(0)=1$，并且总能用反演公式唯一确定分布，这是极限定理证明中的首选工具。例如 $N(\\mu,\\sigma^2)$ 的矩母函数是 $e^{\\mu t+\\sigma^2t^2/2}$，Poisson$(\\lambda)$ 的是 $\\exp(\\lambda(e^t-1))$。\n\n## 收敛的几种方式\n\n同一个随机变量序列，可以说它“越来越接近”极限，但“接近”有多种含义：\n\n> **定义** 设 $X_n,X$ 是随机变量。\n> 1. **几乎处处收敛**：$P(\\lim_{n\\to\\infty}X_n=X)=1$，记 $X_n\\to X$ a.s.。\n> 2. **依概率收敛**：对任意 $\\varepsilon>0$，$P(|X_n-X|>\\varepsilon)\\to0$，记 $X_n\\xrightarrow{P}X$。\n> 3. **$L^p$ 收敛**：$E|X_n-X|^p\\to0$，记 $X_n\\xrightarrow{L^p}X$。\n> 4. **依分布收敛**：$P(X_n\\le x)\\to P(X\\le x)$ 对 $F_X$ 的每个连续点 $x$ 成立，记 $X_n\\xrightarrow{d}X$；等价地，对任意有界连续函数 $f$，$E[f(X_n)]\\to E[f(X)]$。\n\n它们之间的基本关系是\n\n$$\nX_n\\xrightarrow{L^p}X\\ (p\\ge1)\\ \\Longrightarrow\\ X_n\\xrightarrow{P}X;\\qquad\nX_n\\xrightarrow{P}X\\ \\Longrightarrow\\ X_n\\xrightarrow{d}X,\n$$\n\n而 $X_n\\to X$ a.s. 也推出依概率收敛。反向均不成立，需要额外条件或取子列：\n\n- **几乎处处不推依概率？** 反过来，依概率收敛不推几乎处处收敛。在 $([0,1],\\mathcal{B},\\text{Lebesgue})$ 上，把区间按层二分：对 $n=2^m+k$（$0\\le k<2^m$），令 $X_n$ 在区间 $(k/2^m,(k+1)/2^m]$ 上取 $1$，其余取 $0$。则 $P(X_n=1)=2^{-m}\\to0$，所以 $X_n\\xrightarrow{P}0$；但每一点 $\\omega\\in(0,1]$ 在每一层恰好落进一个小区间，于是 $X_n(\\omega)=1$ 无穷多次，故 $X_n$ 不几乎处处收敛到 $0$。不过总可以取子列使几乎处处收敛。\n- **$L^1$ 与依概率**：若 $X_n\\xrightarrow{P}X$ 且一致可积，则 $X_n\\xrightarrow{L^1}X$。一致可积（uniform integrability）指 $\\sup_nE\\big[|X_n|\\mathbf{1}_{|X_n|>K}\\big]\\to0$（$K\\to\\infty$）。仅有依概率收敛不够：上面的尖峰 $X_n=n\\mathbf{1}_{(0,1/n)}$ 依概率趋于 $0$，但 $E X_n=1$ 不趋于 $0$，它不一致可积。\n- **依分布不推依概率，也不推 $L^1$**。若 $X_n$ 是独立同分布的 Rademacher 变量（各以 $1/2$ 取 $\\pm1$），它们有相同的分布，但在同一样本空间上并不收敛。又如 $X_n$ 以概率 $1/n$ 取 $n$、否则取 $0$：$X_n\\xrightarrow{P}0$，从而依分布趋于 $0$，但 $E X_n=1$。这里失效的仍是一致可积性。\n- **当极限是常数时**，依分布收敛等价于依概率收敛：$X_n\\xrightarrow{d}c$ 当且仅当 $X_n\\xrightarrow{P}c$。当极限非退化时，依分布收敛必须配合一致可积才能推出 $L^1$ 收敛；把不同概率空间上的 $X_n$ 通过 Skorokhod 表示耦合到同一空间上，是常用的证明技巧。\n\n一个常用的充分条件是：若对每个 $\\varepsilon>0$ 都有 $\\sum_n P(|X_n-X|>\\varepsilon)<\\infty$，则由 Borel–Cantelli 引理，$P(|X_n-X|>\\varepsilon\\text{ 无穷多次})=0$，从而 $X_n\\to X$ 几乎处处。这个条件并非必要，但用起来很方便。\n\n## 大数定律\n\n设 $X_1,X_2,\\dots$ 独立同分布，$S_n=X_1+\\cdots+X_n$，$\\bar X_n=S_n/n$。\n\n> **弱大数定律（Khinchin）** 若 $E|X_1|<∞$，$\\mu=E X_1$，则 $\\bar X_n\\xrightarrow{P}\\mu$。\n>\n> **强大数定律（Kolmogorov）** 若 $E|X_1|<∞$，则 $\\bar X_n\\to\\mu$ 几乎处处。\n\n在附加有限方差时，弱大数定律有非常干净的证明：$\\operatorname{Var}(\\bar X_n)=\\sigma^2/n$，由 Chebyshev 不等式，\n\n$$\nP(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}\\longrightarrow0.\n$$\n\n对只有限均值、没有限方差的分布，证明要用截断：把 $X_i$ 拆成 $X_i\\mathbf{1}_{|X_i|\\le n}$ 与尾部，用 Markov 不等式控制尾部，再对截断后的有界变量用 Chebyshev。强大数定律的证明更细致（常用鞅收敛定理或 Kolmogorov 三级数定理），但结论值得熟记：**只要期望绝对可积，样本均值就几乎处处收敛到总体均值**。反过来，对独立同分布序列，若 $\\bar X_n$ 几乎处处收敛到有限常数，则必有 $E|X_1|<∞$；标准 Cauchy 分布就是 $E|X_1|=\\infty$ 时样本均值不收敛的典型例子。\n\n注意大数定律的边界：它不要求同分布吗？弱大数定律有独立但不同分布的版本（如 Kolmogorov 条件 $\\sum \\operatorname{Var}(X_n)/n^2<∞$ 或适当的截断条件）；强大数定律也有独立不同分布的版本。但“独立”与“可积”不能随意丢掉。强相关序列、重尾序列都可能使样本均值不收敛到常数。\n\n## 中心极限定理\n\n大数定律告诉我们 $\\bar X_n$ 趋于 $\\mu$，但没有说波动的尺度。若 $X_i$ 独立同分布、$E X_1=\\mu$、$\\operatorname{Var}(X_1)=\\sigma^2\\in(0,\\infty)$，则\n\n$$\n\\sqrt n\\,(\\bar X_n-\\mu)=\\frac{S_n-n\\mu}{\\sqrt n}\\xrightarrow{d}N(0,\\sigma^2),\n$$\n\n等价地 $\\frac{S_n-n\\mu}{\\sigma\\sqrt n}\\xrightarrow{d}N(0,1)$。这就是 **Lindeberg–Lévy 中心极限定理**。如果还知道 $E|X_1|^3<∞$，**Berry–Esseen 定理**给出更定量的误差：\n\n$$\n\\sup_{x\\in\\mathbb{R}}\\Big|P\\Big(\\frac{S_n-n\\mu}{\\sigma\\sqrt n}\\le x\\Big)-\\Phi(x)\\Big|\\le \\frac{C\\,E|X_1-\\mu|^3}{\\sigma^3\\sqrt n},\n$$\n\n其中 $C$ 是某个普适常数。误差是 $O(n^{-1/2})$，所以“$n$ 大就近似得准”要结合分布的形状来看；重尾或强偏态时，$n=100$ 可能仍不够。\n\n> **例（连续性校正）** 设 $X\\sim\\mathrm{Bin}(100,0.5)$，近似计算 $P(X\\le45)$。标准化得 $\\mu=50$，$\\sigma=\\sqrt{100\\cdot0.5\\cdot0.5}=5$。用连续性校正，把 $X\\le45$ 看成 $X\\le45.5$，则\n> $$P(X\\le45)\\approx P\\Big(\\frac{X-50}{5}\\le\\frac{45.5-50}{5}\\Big)=\\Phi(-0.9)\\approx0.1841.$$\n> 精确值是 $0.1841$（保留四位小数），近似相当好。若不做校正，$z=-1$，得到 $0.1587$，误差明显更大。二项分布是离散的，而正态是连续的，把整块概率 $P(X=45)$ 的中心放在 $45.5$ 是校正的关键。\n\n更一般的 **Lindeberg 中心极限定理** 针对三角阵列 $X_{n,1},\\dots,X_{n,n}$，每行内部独立，不要求同分布，也不要求单个分布有有限方差，只要求每行方差有限、总方差 $s_n^2$ 与 Lindeberg 条件\n\n$$\n\\frac{1}{s_n^2}\\sum_{k=1}^n E\\Big[(X_{n,k}-\\mu_{n,k})^2\\mathbf{1}_{|X_{n,k}-\\mu_{n,k}|>\\varepsilon s_n}\\Big]\\to0\n$$\n\n以及渐近可忽略性成立。直观地说，它要求“没有任何一个增量的波动大到能单独决定总和”；这时总和在中心化、标准化后仍近似正态。对于独立同分布序列，有限方差是最常用的充分条件；若方差无穷大，$S_n/\\sqrt n$ 通常不会有非退化正态极限，需要换用其他归一化，极限可能是稳定分布。**不要误以为“只要独立同分布就一定有正态近似”**。\n\n## 条件期望：给定信息后的平均\n\n条件期望是概率论中最重要也最容易被误解的概念。给定一个随机变量 $Y$，$E[X\\mid Y=y]$ 是“已知 $Y=y$ 时 $X$ 的平均”。但 $Y$ 是随机变量，$E[X\\mid Y]$ 应当随 $Y$ 的变化而变化，因此它是一个**随机变量**，而非一个数。\n\n> **定义（条件期望）** 设 $X\\in L^1(\\Omega,\\mathcal{F},P)$，$\\mathcal{G}\\subseteq\\mathcal{F}$ 是子 σ-代数。称 $E[X\\mid\\mathcal{G}]$ 为给定 $\\mathcal{G}$ 的条件期望，如果：\n> 1. $E[X\\mid\\mathcal{G}]$ 是 $\\mathcal{G}$ 可测且可积的；\n> 2. 对每个 $A\\in\\mathcal{G}$，$E\\big[X\\mathbf{1}_A\\big]=E\\big[E[X\\mid\\mathcal{G}]\\mathbf{1}_A\\big]$。\n\n由 Radon–Nikodym 定理，这样的随机变量存在，并且几乎处处唯一。直观上，$E[X\\mid\\mathcal{G}]$ 是 $X$ 在“只知道 $\\mathcal{G}$ 中事件是否发生”这一信息下的最优预测；在 $L^2$ 中，它就是 $X$ 在闭子空间 $L^2(\\mathcal{G})$ 上的正交投影。条件期望 $E[X\\mid Y]$ 就是取 $\\mathcal{G}=\\sigma(Y)$。\n\n它有一组常用的性质：\n\n- **线性**：$E[aX+bZ\\mid\\mathcal{G}]=aE[X\\mid\\mathcal{G}]+bE[Z\\mid\\mathcal{G}]$。\n- **塔性质**：若 $\\mathcal{H}\\subseteq\\mathcal{G}$，则 $E\\big[E[X\\mid\\mathcal{G}]\\mid\\mathcal{H}\\big]=E[X\\mid\\mathcal{H}]$。特别地 $E[E[X\\mid\\mathcal{G}]]=E[X]$。\n- **取出已知量**：若 $Z$ 是 $\\mathcal{G}$ 可测且有界，则 $E[ZX\\mid\\mathcal{G}]=ZE[X\\mid\\mathcal{G}]$。\n- **独立性**：若 $X$ 与 $\\mathcal{G}$ 独立（即 $\\sigma(X)$ 与 $\\mathcal{G}$ 独立），则 $E[X\\mid\\mathcal{G}]=E[X]$。\n- **条件 Jensen**：若 $\\varphi$ 凸，则 $\\varphi(E[X\\mid\\mathcal{G}])\\le E[\\varphi(X)\\mid\\mathcal{G}]$；由此 $\\operatorname{Var}(X)=E[\\operatorname{Var}(X\\mid Y)]+\\operatorname{Var}(E[X\\mid Y])$（全方差公式）。\n\n> **例（指数分布的条件期望）** 设 $X,Y$ 独立同分布，均服从参数为 $1$ 的指数分布，$S=X+Y$。则 $S$ 服从 Gamma$(2,1)$ 分布，密度为 $s e^{-s}$（$s>0$）。由独立性，$(X,Y)$ 的联合密度为 $e^{-x-y}\\mathbf{1}_{x>0,y>0}$。于是对 $s>0$，\n> $$f_{X\\mid S}(x\\mid s)=\\frac{f_{X,Y}(x,s-x)}{f_S(s)}=\\frac{e^{-x-(s-x)}}{se^{-s}}=\\frac1s,\\qquad 0<x<s.$$\n> 所以给定 $S=s$ 时 $X$ 在 $(0,s)$ 上均匀分布，$E[X\\mid S=s]=s/2$，即 $E[X\\mid S]=S/2$。再用塔性质验证：$E[E[X\\mid S]]=E[S/2]=E[X]=1$，一致。这个结论也可以由对称性直接得到：$E[X\\mid S]+E[Y\\mid S]=E[S\\mid S]=S$，而 $X,Y$ 对称，故二者各为 $S/2$。\n\n对联合正态 $(X,Y)$，若 $E X=\\mu_X$，$E Y=\\mu_Y$，$\\operatorname{Var}X=\\sigma_X^2$，$\\operatorname{Var}Y=\\sigma_Y^2$，相关系数为 $\\rho$，则\n\n$$\nE[X\\mid Y]=\\mu_X+\\rho\\frac{\\sigma_X}{\\sigma_Y}(Y-\\mu_Y),\n$$\n\n且 $X$ 在给定 $Y$ 后的条件分布仍是正态的。这说明“线性回归”并非任意选择，而是在联合正态与最小均方误差意义下的最优预测。对于非正态数据，$E[X\\mid Y]$ 完全可能是 $Y$ 的非线性函数；把回归理解成“条件期望的线性近似”，比理解成“因果规律”更准确。\n\n条件期望可以推广到给定一般随机变量时的条件分布，即正则条件分布 $\\mu_{X\\mid Y}(y,\\cdot)$，它使 $E[X\\mid Y]=\\int x\\,\\mu_{X\\mid Y}(Y,dx)$。正则条件分布的存在需要一些可测性条件（例如 $X$ 取值于标准 Borel 空间），而 $E[X\\mid Y=y]$ 在零概率的 $y$ 处并没有被定义唯一地确定；改变零测集上的取值不影响 $E[X\\mid Y]$ 这个随机变量。这一点在“给定一个概率为零的事件”时尤其容易出错：条件期望不是一个可以逐点定义的对象，而是几乎处处确定。\n\n## 鞅：公平游戏的数学表达\n\n若滤子 $\\mathcal{F}_1\\subseteq\\mathcal{F}_2\\subseteq\\cdots$ 记录到时刻 $n$ 为止的信息，过程 $(X_n)$ 称为**鞅**（martingale），如果每个 $X_n$ 可积、适应于 $\\mathcal{F}_n$，并且\n\n$$\nE[X_{n+1}\\mid\\mathcal{F}_n]=X_n\\qquad\\text{几乎处处}.\n$$\n\n最简单的例子是公平随机游走 $S_n=\\xi_1+\\cdots+\\xi_n$，其中 $\\xi_i$ 独立、$P(\\xi_i=\\pm1)=1/2$。因为 $E[\\xi_{n+1}\\mid\\mathcal{F}_n]=0$，所以 $S_n$ 是鞅；它还满足 $E[S_{n+1}^2\\mid\\mathcal{F}_n]=S_n^2+1$，于是 $S_n^2-n$ 也是鞅。鞅把“公平游戏”精确化：在已知现在信息的条件下，未来的条件期望等于现在的值。下一门随机过程课会系统讨论停时、可选停时定理与鞅收敛定理；这里先记住：**鞅的期望不随时间改变，$E X_n=E X_0$**，但对停时时刻取期望需要额外条件，不能想当然。\n\n## 常见误区与边界\n\n- **“$E[X\\mid Y=y]$ 就是 $E[X]$”**：只有在 $X$ 与 $Y$ 独立，或对几乎所有 $y$ 都恰为常数时才成立。条件期望是随机变量，$E[X\\mid Y=y]$ 在 $Y$ 的零概率取值处没有唯一意义。\n- **“独立与不相关等价”**：独立 $\\Rightarrow$ 不相关（在二阶矩存在时），反之不然。$X\\sim\\mathrm{Uniform}(-1,1)$、$Y=X^2$ 就是反例。\n- **“大数定律说明频率一定等于概率”**：它说明的是概率意义下的收敛，不是每个样本路径的必然规律。几乎处处收敛允许例外零测集；有限样本的偏差可能很大。\n- **“中心极限定理适用于任何分布”**：需要独立性（或适当的混合性）、有限方差（或满足 Lindeberg 条件）等；对重尾分布，正态近似的误差可能极大，甚至需要换极限分布。\n- **“$E|X_n|\\to E|X|$ 只是积分问题，和概率无关”**：它和一致可积性、收敛方式密切相关。依分布收敛本身不能保证期望收敛；控制收敛定理的条件必须逐条核对。\n\n从下一课开始，这套语言将进入统计：总体分布未知时，如何由样本估计参数、构造区间并检验假设。那里每一个公式都会回到本课的条件——可积性、独立性、有限方差与收敛方式。",
      "checks": [
        {
          "type": "single",
          "question": "设 $X_n\\xrightarrow{P}X$ 依概率收敛。下列哪一项一定成立？",
          "options": [
            "A. $X_n\\to X$ 几乎处处",
            "B. $X_n\\xrightarrow{d}X$ 依分布收敛",
            "C. $E X_n\\to E X$",
            "D. $E X_n^2\\to E X^2$"
          ],
          "answer": 1,
          "explanation": "依概率收敛一定推出依分布收敛。A 不一定：区间上移动的尖峰会依概率收敛但不几乎处处收敛。C、D 都不一定：$X_n$ 以概率 $1/n$ 取 $n$、否则取 $0$，则 $X_n\\xrightarrow{P}0$，但 $E X_n=1$、$E X_n^2=n$。",
          "id": "probability-2--check-1"
        },
        {
          "type": "multiple",
          "question": "以下哪些说法正确？",
          "options": [
            "A. 若 $X_n\\to X$ 几乎处处，且存在可积随机变量 $Y$ 使 $|X_n|\\le Y$，则 $E X_n\\to E X$",
            "B. 若 $X_n\\xrightarrow{d}X$ 且 $E|X_n|\\to E|X|$，则 $X_n\\xrightarrow{P}X$",
            "C. 若 $X_1,X_2,\\dots$ 独立同分布且 $E X_1^2<\\infty$，则 $S_n/n\\to E X_1$ 几乎处处",
            "D. 若 $X_n\\xrightarrow{P}X$，则 $E X_n\\to E X$"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "A 是控制收敛定理。B 错：取 $X_n$ 独立同分布于 $N(0,1)$，并取 $X\\sim N(0,1)$ 与整个序列 $(X_n)$ 独立；则 $X_n\\xrightarrow{d}X$ 且 $E|X_n|=E|X|$，但 $X_n$ 并不依概率收敛（到 $X$ 或任何随机变量）。C 对：独立同分布且 $E X_1^2<\\infty$ 蕴含 $E|X_1|<\\infty$，由强大数定律成立。D 错：尖峰例子 $X_n=n\\mathbf{1}_{(0,1/n)}$ 依概率趋于 $0$，但 $E X_n=1$。",
          "id": "probability-2--check-2"
        },
        {
          "type": "input",
          "question": "设 $X,Y$ 独立同分布，均服从参数为 $1$ 的指数分布。求 $E[X\\mid X+Y=2]$。",
          "accepted": [
            "1",
            "1.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "给定 $X+Y=s$ 时，$X$ 在 $(0,s)$ 上均匀分布，条件期望为 $s/2$。取 $s=2$ 得 $1$。也可由对称性：$E[X\\mid S]+E[Y\\mid S]=S$，而两者相等。",
          "id": "probability-2--check-3"
        },
        {
          "type": "single",
          "question": "设 $X\\sim\\mathrm{Bin}(100,0.5)$。用中心极限定理并作连续性校正，近似 $P(X\\le45)$，最接近下列哪个值？",
          "options": [
            "A. $0.16$",
            "B. $0.18$",
            "C. $0.24$",
            "D. $0.31$"
          ],
          "answer": 1,
          "explanation": "$\\mu=50$，$\\sigma=5$。连续性校正把 $X\\le45$ 换成 $X\\le45.5$，标准化得 $z=(45.5-50)/5=-0.9$，故概率约为 $\\Phi(-0.9)\\approx0.1841$。不做校正会得到 $\\Phi(-1)\\approx0.1587$，即选项 $0.16$；精确值为 $0.1841$。",
          "id": "probability-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $X_1,\\dots,X_n$ 独立同分布，$E X_1=\\mu$，$\\operatorname{Var}(X_1)=\\sigma^2<\\infty$，$\\bar X_n=\\frac1n\\sum_{i=1}^n X_i$。(1) 证明 $\\operatorname{Var}(\\bar X_n)=\\sigma^2/n$；(2) 用 Chebyshev 不等式证明 $\\bar X_n\\xrightarrow{P}\\mu$。",
          "hint": "先写 $\\bar X_n-\\mu=\\frac1n\\sum_{i=1}^n(X_i-\\mu)$，利用独立性与方差的双线性展开。",
          "solution": "(1) $\\bar X_n-\\mu=\\frac1n\\sum_{i=1}^n(X_i-\\mu)$。独立随机变量的协方差为零，故 $\\operatorname{Var}(\\bar X_n)=\\frac{1}{n^2}\\sum_{i=1}^n\\operatorname{Var}(X_i)=\\frac{1}{n^2}\\cdot n\\sigma^2=\\frac{\\sigma^2}{n}$。(2) 对任意 $\\varepsilon>0$，由 Chebyshev 不等式，$P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\frac{\\operatorname{Var}(\\bar X_n)}{\\varepsilon^2}=\\frac{\\sigma^2}{n\\varepsilon^2}$。当 $n\\to\\infty$ 时右边趋于 $0$，故对任意 $\\varepsilon>0$ 有 $P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\to0$，即 $\\bar X_n\\xrightarrow{P}\\mu$。这里有限方差只是为了使用 Chebyshev；去掉有限方差时仍可证弱大数定律，但需要截断论证。",
          "id": "probability-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $X,Y$ 独立同分布，都服从 $(0,1)$ 上的均匀分布，$S=X+Y$。(1) 用对称性说明 $E[X\\mid S]=S/2$；(2) 通过计算条件密度 $f_{X\\mid S}(x\\mid s)$ 验证这个结论；(3) 用塔性质检验 $E[E[X\\mid S]]=E[X]$。",
          "hint": "$X,Y$ 对称，且 $E[X\\mid S]+E[Y\\mid S]=S$；求条件密度时，先求 $S$ 的密度，再在给定 $S=s$ 的线段 $x+y=s$ 上取均匀分布。",
          "solution": "(1) 因为 $(X,Y)$ 与 $(Y,X)$ 同分布，所以 $E[X\\mid S]=E[Y\\mid S]$ 几乎处处。又 $E[X\\mid S]+E[Y\\mid S]=E[X+Y\\mid S]=S$，于是 $2E[X\\mid S]=S$，得 $E[X\\mid S]=S/2$。(2) $(X,Y)$ 的联合密度在单位正方形上为 $1$。$S=X+Y$ 的密度为 $f_S(s)=s$（$0<s<1$）与 $2-s$（$1<s<2$）。给定 $S=s$ 时，$(X,Y)$ 落在直线 $x+y=s$ 上，条件密度为 $f_{X\\mid S}(x\\mid s)=\\frac{1}{f_S(s)}$，其中 $x$ 取遍 $(\\max(0,s-1),\\min(1,s))$。这个区间长度恰为 $f_S(s)$，所以条件分布是该区间上的均匀分布，条件期望为中点 $s/2$。因此 $E[X\\mid S]=S/2$，与 $s$ 的具体取值无关。(3) $E[E[X\\mid S]]=E[S/2]=\\frac12 E[X+Y]=\\frac12\\cdot1=\\frac12$，而 $E[X]=1/2$，两者一致，塔性质成立。",
          "id": "probability-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "在 $([0,1],\\mathcal{B},\\text{Lebesgue})$ 上令 $X_n(\\omega)=n\\mathbf{1}_{(0,1/n)}(\\omega)$。(1) 证明 $X_n\\to0$ 几乎处处且依概率收敛；(2) 计算 $E X_n$，并说明为什么控制收敛定理不适用；(3) 证明 $(X_n)$ 不一致可积。",
          "hint": "对固定 $\\omega$，当 $n>1/\\omega$ 时 $X_n(\\omega)=0$；控制收敛需要一个与 $n$ 无关的可积控制函数；一致可积要看 $E[|X_n|\\mathbf{1}_{|X_n|>K}]$。",
          "solution": "(1) 若 $\\omega=0$，则 $X_n(\\omega)=0$ 对所有 $n$。若 $\\omega\\in(0,1]$，取 $N>1/\\omega$，则对一切 $n\\ge N$ 有 $\\omega\\notin(0,1/n)$，故 $X_n(\\omega)=0$。所以 $X_n(\\omega)\\to0$ 对每个 $\\omega$ 成立，更是几乎处处成立。由于 $P(X_n\\neq0)=P((0,1/n))=1/n\\to0$，$X_n\\xrightarrow{P}0$。(2) $E X_n=n\\cdot P((0,1/n))=n\\cdot\\frac1n=1$，不趋于 $E[0]=0$。控制收敛定理不适用：设可积随机变量 $Y$ 满足 $|X_n|\\le Y$ 几乎处处对所有 $n$ 成立。对任意 $\\omega\\in(0,1]$，当 $n>1/\\omega$ 时 $X_n(\\omega)=n$，故 $Y(\\omega)\\ge n$；令 $n\\to\\infty$ 得 $Y(\\omega)=\\infty$。因此 $Y=\\infty$ 在 $(0,1]$ 上几乎处处成立，$E Y=\\infty$，与 $Y$ 可积矛盾（等价地，$Y\\ge\\sup_nX_n$，而 $\\sup_nX_n=\\infty$ 于 $(0,1]$），所以不存在可积控制函数。(3) 固定 $K>0$。当 $n>K$ 时，在事件 $\\{X_n>K\\}=\\{X_n=n\\}=(0,1/n)$ 上有 $X_n=n$，于是 $E[X_n\\mathbf{1}_{X_n>K}]=n\\cdot\\frac1n=1$。因此 $\\sup_n E[|X_n|\\mathbf{1}_{|X_n|>K}]\\ge1$ 对所有 $K$ 成立，不趋于 $0$，$(X_n)$ 不一致可积。这也解释了为何依概率收敛不能推出 $L^1$ 收敛。",
          "id": "probability-2--exercise-3"
        }
      ],
      "takeaways": [
        "期望是分布上的积分；极限与积分交换需要单调收敛、控制收敛或一致可积性等条件。",
        "几乎处处收敛与 $L^p$ 收敛都推出依概率收敛，依概率收敛推出依分布收敛；反向需要额外条件。",
        "大数定律的底线是独立同分布与绝对可积；中心极限定理还需要有限方差或其他 Lindeberg 型条件。",
        "条件期望是给定信息下的随机变量，满足塔性质与“取出已知量”；它不是简单的条件算术平均。",
        "鞅满足 $E[X_{n+1}\\mid\\mathcal{F}_n]=X_n$，其期望不随时间改变，但对停时取期望需要条件。"
      ],
      "furtherReading": [
        {
          "title": "Probability: Theory and Examples",
          "author": "Rick Durrett",
          "note": "收敛定理、强大数定律、中心极限定理与鞅的章节都适合本课之后继续精读；书中反例与习题很有价值。"
        },
        {
          "title": "Probability and Measure",
          "author": "Patrick Billingsley",
          "note": "对测度论概率、特征函数与极限定理的证明非常完整，适合想弄清定理条件的读者查阅。"
        },
        {
          "title": "Probability with Martingales",
          "author": "David Williams",
          "note": "篇幅不大但观点现代，把条件期望与鞅作为主线，适合在学完本课后建立统一的“信息—条件期望—鞅”视角。"
        }
      ]
    },
    {
      "id": "statistics-1",
      "courseId": "mathematical-statistics",
      "order": 1,
      "title": "抽样分布、估计与最大似然",
      "summary": "从“十次抛硬币猜参数”出发，掌握正态样本的抽样分布、充分统计量与信息量，比较无偏、均方误差与相合性，并系统理解最大似然估计及其正则条件。",
      "estimatedMinutes": 60,
      "objectives": [
        "解释样本均值与样本方差的抽样分布，说明正态性假设在其中的作用。",
        "用因子分解定理判断充分统计量，并说明 UMVUE 的含义。",
        "计算 Fisher 信息与 Cramér–Rao 下界，判断定理的适用条件。",
        "求常见模型的最大似然估计，分析其偏差、方差与渐近性质。",
        "识别非正则模型（如均匀分布）中最大似然估计的特殊行为。"
      ],
      "content": "## 从十次抛硬币说起\n\n抛一枚硬币 $10$ 次，出现 $7$ 次正面。我们想回答：正面的概率 $p$ 是多少？是 $0.5$ 吗？直接把 $7/10$ 当作答案，依据是什么？如果换一批 $10$ 次试验，答案会变吗？变多少算“正常”？\n\n统计推断的基本图景是：总体分布 $P_\\theta$ 未知，参数 $\\theta$ 属于参数空间 $\\Theta$；我们观测到独立同分布的样本 $X_1,\\dots,X_n$，希望用样本推断 $\\theta$。样本本身是随机变量，任何由样本算出的数都是**统计量**，它也有分布——称为**抽样分布**。估计是否可靠、检验是否有效，全都取决于抽样分布。\n\n本课先建立抽样分布的基本工具箱，再讨论点估计的两大标准：无偏（或更一般的均方误差）与有效（Cramér–Rao 下界），最后系统讲解最大似然估计及其适用条件。区间估计与假设检验留到下一课。\n\n## 抽样分布：正态样本的三个基本事实\n\n设 $X_1,\\dots,X_n$ 独立同分布，$E X_1=\\mu$，$\\operatorname{Var}(X_1)=\\sigma^2$。定义样本均值与样本方差\n\n$$\n\\bar X=\\frac1n\\sum_{i=1}^nX_i,\\qquad S^2=\\frac1{n-1}\\sum_{i=1}^n(X_i-\\bar X)^2.\n$$\n\n无论总体是什么分布（只要二阶矩有限），都有\n\n$$\nE[\\bar X]=\\mu,\\qquad \\operatorname{Var}(\\bar X)=\\frac{\\sigma^2}{n},\\qquad E[S^2]=\\sigma^2.\n$$\n\n最后一条是 $S^2$ 分母取 $n-1$ 而不是 $n$ 的原因。证明只需一个恒等式：\n\n$$\n\\sum_{i=1}^n(X_i-\\bar X)^2=\\sum_{i=1}^n(X_i-\\mu)^2-n(\\bar X-\\mu)^2.\n$$\n\n两边取期望：左边是 $E[\\sum(X_i-\\bar X)^2]$，右边为 $n\\sigma^2-n\\cdot\\frac{\\sigma^2}{n}=(n-1)\\sigma^2$，于是 $E[S^2]=\\sigma^2$。若用 $\\hat\\sigma^2=\\frac1n\\sum(X_i-\\bar X)^2$（正态分布下的 MLE），则 $E[\\hat\\sigma^2]=\\frac{n-1}{n}\\sigma^2$，是有偏的；但它仍是相合的。无偏与相合是两件事。\n\n当总体为正态时，抽样分布有精确的封闭形式。设 $X_i\\stackrel{\\text{i.i.d.}}{\\sim}N(\\mu,\\sigma^2)$，则\n\n$$\n\\bar X\\sim N\\Big(\\mu,\\frac{\\sigma^2}{n}\\Big),\\qquad \\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1),\n$$\n\n并且 $\\bar X$ 与 $S^2$ **相互独立**。证明的漂亮方法是用正交变换：令 $Z_i=(X_i-\\mu)/\\sigma$，它们是独立标准正态；取一个第一行为 $(1/\\sqrt n,\\dots,1/\\sqrt n)$ 的正交矩阵 $Q$，令 $W=QZ$。正交变换保持独立标准正态性，且\n\n$$\nW_1=\\frac1{\\sqrt n}\\sum_{i=1}^nZ_i=\\frac{\\sqrt n(\\bar X-\\mu)}{\\sigma},\\qquad\n\\sum_{i=2}^nW_i^2=\\sum_{i=1}^nZ_i^2-W_1^2=\\frac{(n-1)S^2}{\\sigma^2}.\n$$\n\n$W_1,W_2,\\dots,W_n$ 独立，所以 $\\bar X$ 与 $S^2$ 独立，而 $W_2^2+\\cdots+W_n^2$ 是 $n-1$ 个独立标准正态平方和，服从 $\\chi^2(n-1)$。由此立刻得到 $E[S^2]=\\sigma^2$（因为 $\\chi^2(k)$ 的均值为 $k$）以及 $\\operatorname{Var}(S^2)=\\frac{2\\sigma^4}{n-1}$（因为 $\\chi^2(k)$ 的方差为 $2k$）。\n\n由这三个基本事实可以定义三大抽样分布：\n\n- **$\\chi^2$ 分布**：若 $Z_1,\\dots,Z_k$ 独立标准正态，则 $\\sum_{i=1}^kZ_i^2\\sim\\chi^2(k)$。\n- **$t$ 分布**：若 $Z\\sim N(0,1)$，$V\\sim\\chi^2(k)$ 且独立，则 $T=\\frac{Z}{\\sqrt{V/k}}\\sim t(k)$。\n- **$F$ 分布**：若 $U\\sim\\chi^2(m)$，$V\\sim\\chi^2(n)$ 独立，则 $F=\\frac{U/m}{V/n}\\sim F(m,n)$。\n\n于是对正态样本，$\\frac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$：把 $\\bar X$ 标准化得到的 $Z=\\frac{\\sqrt n(\\bar X-\\mu)}{\\sigma}\\sim N(0,1)$，再除以 $\\sqrt{\\frac{(n-1)S^2/\\sigma^2}{n-1}}=S/\\sigma$，恰好是 $t$ 分布的定义。注意这里 $\\sigma$ 被消掉了，所以 $t$ 统计量不需要知道 $\\sigma$，这是它在小样本推断中如此好用的原因。**但它的精确性依赖总体正态**；若总体非正态，$\\bar X$ 由中心极限定理近似正态，$t$ 统计量只是渐近有效，$n$ 较小时需谨慎，重尾或强偏态尤其不可靠。\n\n## 充分性：统计量“包含全部信息”是什么意思\n\n> **定义（充分统计量）** 设样本的联合分布有密度 $f_\\theta(x_1,\\dots,x_n)$（离散情形为概率质量函数）。统计量 $T=T(X_1,\\dots,X_n)$ 称为**充分**的，若给定 $T=t$ 后，样本的条件分布与 $\\theta$ 无关。\n\n形式化的定义是“条件分布不依赖 $\\theta$”，而不是“$T$ 看起来包含了主要信息”。判断充分性最方便的工具是：\n\n> **因子分解定理（Fisher–Neyman）** $T$ 充分，当且仅当联合密度（或质量函数）可以分解为\n> $$f_\\theta(x_1,\\dots,x_n)=g_\\theta\\big(T(x_1,\\dots,x_n)\\big)\\,h(x_1,\\dots,x_n),$$\n> 其中 $g_\\theta$ 只通过 $T$ 依赖 $\\theta$，$h$ 与 $\\theta$ 无关。\n\n例如：\n\n- $X_i\\stackrel{\\text{i.i.d.}}{\\sim}\\mathrm{Bernoulli}(p)$：$f_p(x)=p^{\\sum x_i}(1-p)^{n-\\sum x_i}$。取 $T=\\sum X_i$，则 $g_p(t)=p^t(1-p)^{n-t}$，$h\\equiv1$，故 $\\sum X_i$ 充分。$X_1$ 本身不充分（$n\\ge2$ 时丢掉其他样本显然损失信息）。\n- $X_i\\stackrel{\\text{i.i.d.}}{\\sim}N(\\mu,\\sigma^2)$：把联合密度整理为\n  $$f_{\\mu,\\sigma}(x)=\\Big(\\frac{1}{2\\pi\\sigma^2}\\Big)^{n/2}\\exp\\Big(-\\frac{\\sum(x_i-\\bar x)^2+n(\\bar x-\\mu)^2}{2\\sigma^2}\\Big),$$\n  可见 $T=(\\bar X,S^2)$ 充分。更精确地说，$(\\bar X,\\sum X_i^2)$ 也充分，二者互相确定。\n- $X_i\\stackrel{\\text{i.i.d.}}{\\sim}\\mathrm{Uniform}(0,\\theta)$：联合密度为 $\\theta^{-n}\\mathbf{1}_{\\max x_i\\le\\theta}\\mathbf{1}_{\\min x_i\\ge0}$，故 $T=\\max_iX_i$ 充分。这个例子中，支持集 $\\{x:\\max x_i\\le\\theta\\}$ 依赖于 $\\theta$，后面会看到这导致最大似然估计的渐近理论失效。\n\n指数族是充分统计量最系统的来源。若密度可以写成\n\n$$\nf_\\theta(x)=h(x)\\exp\\big(\\eta(\\theta)^{\\top}T(x)-A(\\theta)\\big),\n$$\n\n则 $T$ 充分，且统计理论丰富。二项、Poisson、正态、指数、Gamma 等常见分布都是指数族；均匀分布不是。**充分性依赖模型**：在正态模型下 $\\bar X$ 充分，但若真实分布是重尾，$\\bar X$ 可能丢掉了大量有用信息。\n\n若 $T$ 还满足“若 $E_\\theta[g(T)]=0$ 对所有 $\\theta$ 成立，则 $P_\\theta(g(T)=0)=1$”，称 $T$ 是**完备**的。完备充分统计量非常有价值：\n\n> **Lehmann–Scheffé 定理** 若 $T$ 完备充分，$h(T)$ 是 $g(\\theta)$ 的无偏估计，则 $h(T)$ 是 $g(\\theta)$ 的**一致最小方差无偏估计**（UMVUE）。\n\n例如，$X_i\\stackrel{\\text{i.i.d.}}{\\sim}N(\\mu,\\sigma^2)$ 时，$(\\bar X,S^2)$ 完备充分，故 $\\bar X$ 是 $\\mu$ 的 UMVUE，$S^2$ 是 $\\sigma^2$ 的 UMVUE；$\\mu^2$ 的 UMVUE 为 $\\bar X^2-S^2/n$，因为 $E[\\bar X^2]=\\mu^2+\\sigma^2/n$、$E[S^2]=\\sigma^2$。注意 UMVUE 只保证在无偏估计中方差最小，并不保证在所有估计中均方误差最小。\n\n## 点估计：偏差、方差、均方误差与 Cramér–Rao 下界\n\n设 $\\hat\\theta$ 是 $\\theta$ 的估计量。最常用的三个标准是：\n\n- **偏差**：$\\operatorname{Bias}(\\hat\\theta)=E_\\theta[\\hat\\theta]-\\theta$。\n- **均方误差**：$\\operatorname{MSE}(\\hat\\theta)=E_\\theta[(\\hat\\theta-\\theta)^2]=\\operatorname{Var}(\\hat\\theta)+\\operatorname{Bias}(\\hat\\theta)^2$。\n- **相合性**：对任意 $\\varepsilon>0$，$P_\\theta(|\\hat\\theta-\\theta|>\\varepsilon)\\to0$。\n\n无偏（偏差为零）与相合是不同概念：样本方差 $S^2$ 无偏且相合；正态 MLE $\\hat\\sigma^2$ 有偏但相合；Uniform$(0,\\theta)$ 的估计 $\\hat\\theta_n=\\max_iX_i+\\frac1n$ 是有偏的，但仍相合。只盯着无偏可能选出均方误差更差的估计——下一课会看到正态方差估计正是如此。\n\n如何衡量一个估计“不可能更好”？需要信息量。设 $f_\\theta$ 为单样本密度（或质量函数），在正则条件下，**Fisher 信息**定义为\n\n$$\nI(\\theta)=E_\\theta\\Big[\\Big(\\frac{\\partial}{\\partial\\theta}\\log f_\\theta(X)\\Big)^2\\Big]=-E_\\theta\\Big[\\frac{\\partial^2}{\\partial\\theta^2}\\log f_\\theta(X)\\Big].\n$$\n\n$n$ 个独立样本的信息是 $nI(\\theta)$。**Cramér–Rao 不等式**断言：若 $\\hat\\theta$ 满足 $E_\\theta[\\hat\\theta]=\\theta+b(\\theta)$（可微），则\n\n$$\n\\operatorname{Var}_\\theta(\\hat\\theta)\\ge\\frac{(1+b'(\\theta))^2}{nI(\\theta)}.\n$$\n\n特别地，无偏估计的方差至少为 $\\frac1{nI(\\theta)}$。等号成立当且仅当得分函数 $\\frac{\\partial}{\\partial\\theta}\\log f_\\theta(x)$ 可以写成 $a(\\theta)(T(x)-E_\\theta T)$ 的形式，即估计量是充分统计量的线性函数。\n\n常用的 Fisher 信息：\n\n| 模型 | 参数 | $I(\\theta)$（每个样本） | 无偏估计的方差下界 |\n| --- | --- | --- | --- |\n| Bernoulli$(p)$ | $p$ | $\\frac1{p(1-p)}$ | $\\frac{p(1-p)}{n}$ |\n| Poisson$(\\lambda)$ | $\\lambda$ | $\\frac1\\lambda$ | $\\frac{\\lambda}{n}$ |\n| $N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知 | $\\mu$ | $\\frac1{\\sigma^2}$ | $\\frac{\\sigma^2}{n}$ |\n| $N(\\mu,\\sigma^2)$，$\\mu$ 已知 | $\\sigma^2$ | $\\frac1{2\\sigma^4}$ | $\\frac{2\\sigma^4}{n}$ |\n\nCramér–Rao 的**正则条件**不能忽略：密度在参数空间内可微、积分与求导可交换、得分函数有有限二阶矩、**样本的支撑集不能依赖 $\\theta$**、参数在参数空间内部等。均匀分布 $U(0,\\theta)$ 违反支撑集条件，因此不能套用上述下界；这不是定理“算错了”，而是前提不成立。\n\n## 最大似然估计\n\n给定观测 $x_1,\\dots,x_n$，似然函数 $L(\\theta)=\\prod_{i=1}^nf_\\theta(x_i)$ 是“把数据固定、把参数看作变量”的函数。最大似然估计（MLE）是\n\n$$\n\\hat\\theta_{\\mathrm{MLE}}=\\arg\\max_{\\theta\\in\\Theta}L(\\theta)=\\arg\\max_{\\theta\\in\\Theta}\\ell(\\theta),\\qquad \\ell(\\theta)=\\sum_{i=1}^n\\log f_\\theta(x_i).\n$$\n\n似然原则的直观是：在所有可能的参数中，选择最能使已观测数据显得“不那么意外”的那个。它有几个重要性质：\n\n- **不变性**：若 $\\hat\\theta$ 是 $\\theta$ 的 MLE，$g$ 是可测函数，则 $g(\\hat\\theta)$ 是 $g(\\theta)$ 的 MLE（按诱导似然 $\\sup_{\\theta:g(\\theta)=\\psi}L(\\theta)$ 定义）。\n- **渐近正态**：在正则条件下，$\\sqrt n(\\hat\\theta-\\theta)\\xrightarrow{d}N(0,I(\\theta)^{-1})$。多参数时把 $I(\\theta)$ 换成 Fisher 信息矩阵，取逆矩阵。由此可构造近似标准误与置信区间。\n- **渐近有效性**：正则模型中渐进方差达到 Cramér–Rao 下界的估计，在局部渐近意义下有效率。\n\n正则条件包括：独立同分布样本；支撑集不依赖 $\\theta$；$\\theta$ 是参数空间内点；密度对 $\\theta$ 三次连续可微；积分与求导可交换；Fisher 信息有限且正定；参数可识别。若这些条件失效，渐近正态可能出问题：参数落在边界（如 $p=0$ 或 $\\sigma^2=0$）、支撑集依赖参数（如均匀分布）、似然有多个局部极大或根本无界、或者样本量太小。\n\n> **例（Bernoulli 的 MLE）** $x_1,\\dots,x_n\\in\\{0,1\\}$，观测到 $\\sum x_i=s$。则\n> $$\\ell(p)=s\\log p+(n-s)\\log(1-p),\\qquad \\ell'(p)=\\frac{s}{p}-\\frac{n-s}{1-p}.$$\n> 令 $\\ell'(p)=0$ 得 $\\hat p=s/n=\\bar x$。它与 $n$ 个样本的 Fisher 信息 $I(p)=1/[p(1-p)]$ 一起给出 $\\operatorname{Var}(\\hat p)\\approx\\frac{p(1-p)}{n}$，与精确计算一致；而 $\\hat p$ 也是 $p$ 的 UMVUE。若 $s=0$ 或 $s=n$，MLE 落在边界 $0$ 或 $1$，渐近正态的近似会变差，尤其 $n$ 小的时候。\n\n> **例（Uniform(0,θ) 的 MLE）** 设 $X_i\\stackrel{\\text{i.i.d.}}{\\sim}\\mathrm{Uniform}(0,\\theta)$。似然为 $\\theta^{-n}\\mathbf{1}_{\\theta\\ge\\max x_i}$，它关于 $\\theta$ 是递减的，所以 $\\hat\\theta=\\max_iX_i$。其分布函数为 $P(\\hat\\theta\\le t)=(t/\\theta)^n$（$0\\le t\\le\\theta$），故\n> $$E[\\hat\\theta]=\\frac{n}{n+1}\\theta,\\qquad \\operatorname{Var}(\\hat\\theta)=\\frac{n\\theta^2}{(n+1)^2(n+2)},\\qquad \\operatorname{MSE}(\\hat\\theta)=\\frac{2\\theta^2}{(n+1)(n+2)}.$$\n> 偏差为 $-\\frac{\\theta}{n+1}$，MLE 低估了 $\\theta$。修正估计 $\\tilde\\theta=\\frac{n+1}{n}\\hat\\theta$ 无偏，其 MSE 为 $\\frac{\\theta^2}{n(n+2)}$，比 MLE 的 MSE 小（比值 $\\frac{2n}{n+1}>1$）。这个例子同时说明：MLE 未必无偏、未必在均方误差意义下最优，Cramér–Rao 下界也不适用于非正则模型。要得到精确的小样本性质，只能直接计算 $\\hat\\theta$ 的分布。\n\n> **例（正态方差的 MLE）** 设 $X_i\\stackrel{\\text{i.i.d.}}{\\sim}N(\\mu,\\sigma^2)$。联合对数似然对 $\\mu$ 求导得 $\\hat\\mu=\\bar x$，再对 $\\sigma^2$ 求导得 $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$。它是相合的，但 $E[\\hat\\sigma^2]=\\frac{n-1}{n}\\sigma^2$，有偏。无偏估计 $S^2$ 的方差为 $\\frac{2\\sigma^4}{n-1}$，而 $\\operatorname{MSE}(\\hat\\sigma^2)=\\frac{2n-1}{n^2}\\sigma^4$；对 $n\\ge2$，后者更小。于是“无偏”与“均方误差最小”在有限样本中确实可能冲突。\n\n## 常见误区与适用边界\n\n- **“样本方差除以 $n-1$ 是为了修正小样本”**：更准确的理由是 $n-1$ 保证无偏，代价是估计 $\\mu$ 用掉了一个自由度。若已知 $\\mu$，用 $\\frac1n\\sum(X_i-\\mu)^2$ 才是无偏的。\n- **“MLE 一定无偏、一定存在、一定唯一、一定在边界内”**：都不对。MLE 可能落在边界、可能不唯一、可能不存在（如 $\\sup_\\theta L(\\theta)$ 取不到），也可能有偏；渐近正态需要正则条件。\n- **“$t$ 检验对任何数据都精确”**：$t$ 分布要求总体正态；对非正态数据，大样本下可近似使用，但偏态、重尾或离群值会拖慢收敛。方差的 $\\chi^2$ 推断对正态性更敏感。\n- **“充分统计量就是最好的估计量”**：充分性讲的是信息不丢失；它本身不是估计量。好的估计通常由充分统计量构造（如 $\\bar X$、$S^2$、最大次序统计量），但仍要比较偏差与方差。\n- **“Cramér–Rao 下界是不可突破的”**：它只在正则条件下成立；非正则模型（支撑集依赖参数、边界参数）中可能根本没有有限的正则信息，或可以达到更小的方差。另一方面，达到下界的是无偏估计中的最优；有偏估计可能通过牺牲无偏性换取更小的 MSE。\n\n下一课会把估计推进到区间估计与假设检验：用抽样分布给出置信区间，用 p 值与功效评估证据，并把线性回归和贝叶斯推断纳入同一个“模型—数据—不确定性”的框架。",
      "checks": [
        {
          "type": "single",
          "question": "下列模型中，估计指定参数时，哪一个最直接地违反 Cramér–Rao 不等式所需的正则条件？",
          "options": [
            "A. $X_i\\sim\\mathrm{Bernoulli}(p)$",
            "B. $X_i\\sim\\mathrm{Poisson}(\\lambda)$",
            "C. $X_i\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知，估计 $\\mu$",
            "D. $X_i\\sim\\mathrm{Uniform}(0,\\theta)$，估计 $\\theta$"
          ],
          "answer": 3,
          "explanation": "均匀分布的支撑集 $[0,\\theta]$ 随参数移动，得分函数与积分求导交换等正则条件不成立；其 MLE 为最大次序统计量，不能套用 $1/(nI(\\theta))$ 的下界。前三个模型在参数位于内部时满足通常的正则条件。",
          "id": "statistics-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $X_1,\\dots,X_{10}$ 独立同分布，服从 $N(\\mu,\\sigma^2)$，$S^2=\\frac1{9}\\sum_{i=1}^{10}(X_i-\\bar X)^2$。则 $E[S^2]$ 等于：",
          "options": [
            "A. $\\sigma^2/10$",
            "B. $\\sigma^2$",
            "C. $9\\sigma^2/10$",
            "D. $10\\sigma^2/9$"
          ],
          "answer": 1,
          "explanation": "对任意 $n$，$E[S^2]=\\sigma^2$，所以 $S^2$ 是 $\\sigma^2$ 的无偏估计；并且在正态模型中它是 UMVUE。若除以 $n$，期望是 $\\frac{n-1}{n}\\sigma^2=\\frac{9}{10}\\sigma^2$。",
          "id": "statistics-1--check-2"
        },
        {
          "type": "input",
          "question": "设 $X_1,X_2,X_3$ 独立同分布，服从 $\\mathrm{Uniform}(0,\\theta)$，观测值为 $0.3,0.8,0.5$。求 $\\theta$ 的最大似然估计。",
          "accepted": [
            "0.8",
            "4/5",
            "0.80"
          ],
          "placeholder": "输入答案，例如 0.8",
          "explanation": "似然为 $\\theta^{-3}\\mathbf{1}_{\\theta\\ge\\max x_i}$，它关于 $\\theta$ 递减，故在可行范围 $\\theta\\ge0.8$ 的左端点取到最大，即 $\\hat\\theta=\\max\\{0.3,0.8,0.5\\}=0.8$。",
          "id": "statistics-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于最大似然估计（MLE），以下哪些说法正确？",
          "options": [
            "A. 在适当正则条件下，MLE 一定是无偏估计",
            "B. 若 $\\hat\\theta$ 是 $\\theta$ 的 MLE，$g$ 为可测函数，则 $g(\\hat\\theta)$ 是 $g(\\theta)$ 的 MLE（按诱导似然定义，且 MLE 存在）",
            "C. 在正则条件下，$\\sqrt n(\\hat\\theta-\\theta)\\xrightarrow{d}N(0,I(\\theta)^{-1})$",
            "D. 正态分布方差的 MLE $\\frac1n\\sum(X_i-\\bar X)^2$ 是 $\\sigma^2$ 的无偏估计"
          ],
          "answer": [
            1,
            2
          ],
          "explanation": "A 错：MLE 可以是有偏的，例如正态方差的 MLE 与均匀分布的 MLE。B 对：这是 MLE 的不变性。C 对：这是正则条件下 MLE 的渐近正态性，其中 $I(\\theta)$ 是单样本 Fisher 信息。D 错：该 MLE 的期望为 $\\frac{n-1}{n}\\sigma^2$；除以 $n-1$ 的 $S^2$ 才无偏。",
          "id": "statistics-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "某次抛硬币试验得到样本 $(1,0,1,1,0)$（$1$ 表示正面），设 $X_i\\stackrel{\\text{i.i.d.}}{\\sim}\\mathrm{Bernoulli}(p)$。(1) 求 $p$ 的最大似然估计；(2) 写出每个样本的 Fisher 信息 $I(p)$，并给出 $\\operatorname{Var}(\\hat p)$ 的渐近估计；(3) 用 $\\hat p$ 代入得到数值标准误。",
          "hint": "对数似然为 $\\ell(p)=s\\log p+(n-s)\\log(1-p)$，其中 $s=\\sum x_i=3$，$n=5$；得分函数为零给出 $\\hat p=s/n$。",
          "solution": "(1) $s=3$，$n=5$。$\\ell(p)=3\\log p+2\\log(1-p)$，$\\ell'(p)=\\frac3p-\\frac2{1-p}$。令其为零得 $3(1-p)=2p$，所以 $\\hat p=3/5=0.6$。(2) 单样本密度 $p^x(1-p)^{1-x}$，得分函数为 $\\frac{x}{p}-\\frac{1-x}{1-p}=\\frac{x-p}{p(1-p)}$，其方差为 $\\frac{p(1-p)}{p^2(1-p)^2}=\\frac1{p(1-p)}$，故 $I(p)=\\frac1{p(1-p)}$。由渐近正态性，$\\operatorname{Var}(\\hat p)\\approx\\frac{p(1-p)}{n}$。(3) 代入 $\\hat p=0.6$：$\\widehat{\\operatorname{Var}}(\\hat p)=\\frac{0.6\\times0.4}{5}=0.048$，标准误为 $\\sqrt{0.048}\\approx0.219$。这个数值只来自 $5$ 个样本，且 $\\hat p$ 距 $0$ 和 $1$ 都不近（较居中）；但 $n=5$ 很小，渐近近似只能作为粗略参考。",
          "id": "statistics-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $X_1,\\dots,X_n$ 独立同分布，服从 $N(\\mu,\\sigma^2)$。令 $Z_i=(X_i-\\mu)/\\sigma$，取正交矩阵 $Q$，其第一行为 $(1/\\sqrt n,\\dots,1/\\sqrt n)$，并令 $W=QZ$。证明：(1) $W_1=\\sqrt n(\\bar X-\\mu)/\\sigma$，$\\sum_{i=2}^nW_i^2=(n-1)S^2/\\sigma^2$；(2) $\\bar X$ 与 $S^2$ 独立，且 $(n-1)S^2/\\sigma^2\\sim\\chi^2(n-1)$；(3) $E[S^2]=\\sigma^2$，$\\operatorname{Var}(S^2)=2\\sigma^4/(n-1)$。",
          "hint": "正交变换保持独立标准正态；$W_1^2+\\cdots+W_n^2=Z_1^2+\\cdots+Z_n^2$；利用 $\\chi^2(k)$ 的均值与方差。",
          "solution": "(1) $W_1=\\frac1{\\sqrt n}\\sum Z_i=\\frac{\\sqrt n(\\bar X-\\mu)}{\\sigma}$。正交矩阵保持范数，故 $\\sum_{i=2}^nW_i^2=\\sum Z_i^2-W_1^2$。而 $\\sum Z_i^2=\\sum(X_i-\\mu)^2/\\sigma^2$，$W_1^2=n(\\bar X-\\mu)^2/\\sigma^2$，由恒等式 $\\sum(X_i-\\mu)^2-n(\\bar X-\\mu)^2=\\sum(X_i-\\bar X)^2=(n-1)S^2$，得 $\\sum_{i=2}^nW_i^2=(n-1)S^2/\\sigma^2$。(2) 因为 $Z\\sim N(0,I_n)$ 且 $Q$ 正交，$W=QZ$ 仍为独立标准正态向量。于是 $W_1$ 与 $(W_2,\\dots,W_n)$ 独立，从而 $W_1$ 与 $\\sum_{i=2}^nW_i^2$ 独立；即 $\\bar X$ 与 $S^2$ 独立。又 $W_2^2+\\cdots+W_n^2$ 是 $n-1$ 个独立标准正态平方和，服从 $\\chi^2(n-1)$，所以 $(n-1)S^2/\\sigma^2\\sim\\chi^2(n-1)$。(3) $\\chi^2(k)$ 的均值为 $k$、方差为 $2k$，故 $E[(n-1)S^2/\\sigma^2]=n-1$，即 $E[S^2]=\\sigma^2$；$\\operatorname{Var}((n-1)S^2/\\sigma^2)=2(n-1)$，即 $\\operatorname{Var}(S^2)=\\frac{2\\sigma^4}{n-1}$。",
          "id": "statistics-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $X_1,\\dots,X_n$ 独立同分布，服从 $\\mathrm{Uniform}(0,\\theta)$，$\\theta>0$。(1) 求 $\\theta$ 的 MLE $\\hat\\theta$；(2) 求 $E[\\hat\\theta]$、$\\operatorname{Var}(\\hat\\theta)$ 与 $\\operatorname{MSE}(\\hat\\theta)$；(3) 构造无偏估计 $\\tilde\\theta=\\frac{n+1}{n}\\hat\\theta$，比较它与 $\\hat\\theta$ 的均方误差；(4) 说明为什么 Cramér–Rao 下界不能直接用于这个模型。",
          "hint": "先求 $\\hat\\theta$ 的分布函数 $P(\\hat\\theta\\le t)=(t/\\theta)^n$，再求密度 $n t^{n-1}/\\theta^n$；积分计算各阶矩。",
          "solution": "(1) 似然 $L(\\theta)=\\theta^{-n}\\mathbf{1}_{\\theta\\ge\\max x_i}$，在 $\\theta\\ge\\max x_i$ 上关于 $\\theta$ 严格递减，故 $\\hat\\theta=\\max_iX_i$。(2) 对 $0\\le t\\le\\theta$，$P(\\hat\\theta\\le t)=P(X_1\\le t,\\dots,X_n\\le t)=(t/\\theta)^n$，密度为 $f(t)=nt^{n-1}/\\theta^n$。于是 $E[\\hat\\theta]=\\int_0^\\theta t\\cdot nt^{n-1}/\\theta^n\\,dt=\\frac{n}{n+1}\\theta$；$E[\\hat\\theta^2]=\\frac{n}{n+2}\\theta^2$；$\\operatorname{Var}(\\hat\\theta)=\\frac{n}{n+2}\\theta^2-\\frac{n^2}{(n+1)^2}\\theta^2=\\frac{n\\theta^2}{(n+1)^2(n+2)}$；$\\operatorname{MSE}(\\hat\\theta)=\\operatorname{Var}(\\hat\\theta)+(E\\hat\\theta-\\theta)^2=\\frac{n\\theta^2}{(n+1)^2(n+2)}+\\frac{\\theta^2}{(n+1)^2}=\\frac{2\\theta^2}{(n+1)(n+2)}$。(3) $E[\\tilde\\theta]=\\frac{n+1}{n}\\cdot\\frac{n}{n+1}\\theta=\\theta$，无偏。其方差为 $\\operatorname{Var}(\\tilde\\theta)=\\big(\\frac{n+1}{n}\\big)^2\\operatorname{Var}(\\hat\\theta)=\\frac{\\theta^2}{n(n+2)}$，也就是它的 MSE。比较：$\\operatorname{MSE}(\\hat\\theta)=\\frac{2\\theta^2}{(n+1)(n+2)}=\\frac{2n}{n+1}\\operatorname{MSE}(\\tilde\\theta)>\\operatorname{MSE}(\\tilde\\theta)$，故无偏修正反而有更小的均方误差。(4) Cramér–Rao 不等式要求样本支撑集不依赖参数、得分函数与积分求导可交换等；这里支撑集 $[0,\\theta]$ 随 $\\theta$ 移动，Fisher 信息的正则定义与下界推导失效。同时 $\\hat\\theta$ 的渐近分布也不是正态的：$n(\\theta-\\hat\\theta)$ 依分布收敛到均值为 $\\theta$ 的指数分布，所以不能套用 $\\sqrt n$ 的渐近正态结论。",
          "id": "statistics-1--exercise-3"
        }
      ],
      "takeaways": [
        "样本均值与样本方差的抽样分布是统计推断的起点；正态样本下 $\\bar X$ 与 $S^2$ 独立，$(n-1)S^2/\\sigma^2\\sim\\chi^2(n-1)$。",
        "充分性表示给定统计量后样本条件分布不含参数；完备充分统计量可用来构造 UMVUE。",
        "无偏、相合与最小均方误差是不同标准；Cramér–Rao 下界只在正则条件下成立。",
        "MLE 具有不变性与渐近正态性，但可能是有偏的、落在边界或不存在；均匀分布是典型的非正则例子。",
        "使用 $t$、$\\chi^2$ 或 MLE 渐近正态结论前，先核对独立性、正态性与支撑集条件。"
      ],
      "furtherReading": [
        {
          "title": "Statistical Inference",
          "author": "George Casella, Roger L. Berger",
          "note": "覆盖抽样分布、充分性、UMVUE、Cramér–Rao 与最大似然的标准教材；本课各主题都能在书中找到系统展开与大量习题。"
        },
        {
          "title": "All of Statistics: A Concise Course in Statistical Inference",
          "author": "Larry Wasserman",
          "note": "篇幅紧凑、面向应用，适合快速建立估计、检验与回归的整体图景，并衔接后续的统计学习内容。"
        },
        {
          "title": "Theory of Point Estimation",
          "author": "Erich L. Lehmann, George Casella",
          "note": "点估计理论的经典参考，对无偏性、UMVUE、信息不等式与渐近理论的条件讨论得很深入。"
        }
      ]
    },
    {
      "id": "statistics-2",
      "courseId": "mathematical-statistics",
      "order": 2,
      "title": "假设检验、回归与贝叶斯推断",
      "summary": "从一次点击率 A/B 测试出发，理解假设检验、p 值、置信区间与多重比较，掌握线性回归的最小二乘与适用条件，并比较频率学派与贝叶斯推断对同一问题的回答方式。",
      "estimatedMinutes": 65,
      "objectives": [
        "正确解释假设检验、第一/第二类错误、功效与 p 值，并说明其条件。",
        "构造并解释置信区间，理解其与检验的对偶关系及频率学派含义。",
        "识别多重比较问题，使用 Bonferroni 或 FDR 控制错误发现。",
        "完成简单线性回归的估计、推断与诊断，说明 Gauss–Markov 条件与因果解释的边界。",
        "计算 Beta–二项与正态–正态共轭后验，区分可信区间与置信区间。"
      ],
      "content": "## 从一次 A/B 测试说起\n\n某产品把用户随机分成两组，每组 $100$ 人：A 组 $12$ 人点击，B 组 $9$ 人点击。点击率相差 $3$ 个百分点，这个差异是真实的，还是随机波动？\n\n把两组点击率记为 $p_A,p_B$。若只报告“$12\\%$ 对 $9\\%$”，我们不知道这个差异有多不稳定。一个粗略的区间估计给出：差异 $0.03$ 的近似标准误为\n\n$$\n\\sqrt{\\frac{0.12\\cdot0.88}{100}+\\frac{0.09\\cdot0.91}{100}}\\approx0.043,\n$$\n\n于是差异的 $95\\%$ 置信区间约为 $0.03\\pm1.96\\times0.043=(-0.055,\\,0.115)$，包含 $0$；若做两比例 $z$ 检验，合并比例 $\\bar p=21/200=0.105$，得到 $z\\approx0.69$，双侧 $p$ 值约为 $0.49$。数据既不足以说明 A 更好，也不足以说明两者一样——**区间很宽**本身就是重要信息。这个例子贯穿本课：假设检验回答“证据够不够强”，置信区间回答“效应可能有多大”，而两者都不等于“效应是否重要”。\n\n## 假设检验的逻辑\n\n设总体分布为 $P_\\theta$，$\\theta\\in\\Theta$。原假设 $H_0:\\theta\\in\\Theta_0$ 与备择假设 $H_1:\\theta\\in\\Theta_1$ 把参数空间分成两部分。检验由拒绝域或等价地由检验统计量 $T(X)$ 与临界值决定：当 $T(x)$ 落入拒绝域时拒绝 $H_0$。\n\n两类错误是核心：**第一类错误**是 $H_0$ 为真却拒绝它，其最大概率称为显著性水平\n\n$$\n\\alpha=\\sup_{\\theta\\in\\Theta_0}P_\\theta(\\text{拒绝 }H_0);\n$$\n\n**第二类错误**是 $H_1$ 为真却未拒绝，其概率记为 $\\beta(\\theta)$；**功效**是 $1-\\beta(\\theta)$。在样本量固定时，降低 $\\alpha$ 通常会提高 $\\beta$，二者需要权衡；增加样本量或在更远的备择处，功效会提高。\n\n对于简单假设 $H_0:\\theta=\\theta_0$ 与 $H_1:\\theta=\\theta_1$，**Neyman–Pearson 引理**指出：似然比\n\n$$\n\\Lambda(x)=\\frac{L(\\theta_1;x)}{L(\\theta_0;x)}\n$$\n\n的检验在给定水平 $\\alpha$ 下功效最大（最优势检验）。在单参数指数族中，单侧假设往往存在一致最优势检验（UMP）；双侧假设一般没有 UMP，需要额外的对称性或其他准则。实际操作中最常用的是似然比检验（LRT）：令\n\n$$\n\\Lambda=\\frac{\\sup_{\\theta\\in\\Theta_0}L(\\theta)}{\\sup_{\\theta\\in\\Theta}L(\\theta)},\\qquad -2\\log\\Lambda,\n$$\n\n在正则条件下，$-2\\log\\Lambda$ 近似服从自由度等于参数空间维数之差的 $\\chi^2$ 分布（Wilks 定理）。这里的正则条件与上一课类似：内点参数、支撑集不依赖参数、可识别、样本独立同分布等。检验方差是否为零、混合模型中的分量数等**边界参数**问题，$\\chi^2$ 极限分布常常不再是标准 $\\chi^2$，需要专门处理。\n\n**p 值**是一个只依赖数据的量。对“拒绝域形如 $T(x)$ 较大”的检验，定义\n\n$$\np(x)=\\sup_{\\theta\\in\\Theta_0}P_\\theta\\big(T(X)\\ge T(x)\\big).\n$$\n\n它的保证是：对每个 $\\theta\\in\\Theta_0$，$P_\\theta(p(X)\\le\\alpha)\\le\\alpha$。因此“$p\\le\\alpha$”是在控制第一类错误意义下的拒绝规则。p 值**不是**“$H_0$ 为真的概率”，也不是“数据来自 $H_0$ 的概率”；它是在假定 $H_0$ 为真、且模型正确的条件下，观察到当前或更极端数据的概率。$p=0.03$ 并不说明效应大，只说明在 $H_0$ 下这种波动不常见；样本量很大时，一个毫无实际意义的微小差异也可能得到很小的 p 值。反过来，$p>0.05$ 只表示“证据不足以拒绝”，不等于“$H_0$ 已被证明”，也不等于“没有效应”；应同时报告效应量与置信区间。\n\n**置信区间与检验的对偶性**：对双侧水平 $\\alpha$ 检验，$1-\\alpha$ 置信区间恰是所有“作为 $H_0$ 时不会被拒绝”的 $\\theta_0$ 的集合。频率学派的正确解释是：如果重复抽样、每次构造一个 $1-\\alpha$ 置信区间，那么长期约有 $1-\\alpha$ 的区间覆盖真实参数；**一旦区间算出，$\\theta$ 就固定了**，在频率学派框架下不能说“$\\theta$ 有 $95\\%$ 的概率落在这个具体区间里”。这句话属于贝叶斯学派的可信区间，二者的区别在最后一节再展开。\n\n> **例（单样本 $t$ 检验）** 某测量值假定服从正态分布，取 $n=16$，样本均值 $\\bar x=5.2$，样本标准差 $s=1.6$。检验 $H_0:\\mu=4.5$，双侧 $\\alpha=0.05$。统计量\n> $$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}=\\frac{5.2-4.5}{1.6/4}=1.75.$$\n> 在 $H_0$ 下 $T\\sim t(15)$。双侧临界值为 $t_{15,0.975}=2.131$，$|1.75|<2.131$，故不拒绝 $H_0$；双侧 p 值约为 $0.10$。对应的 $95\\%$ 置信区间是\n> $$5.2\\pm2.131\\times\\frac{1.6}{4}=5.2\\pm0.852=(4.35,\\,6.05),$$\n> 确实包含 $4.5$。注意 $t$ 检验的精确性依赖正态总体；若总体偏斜或样本量小，p 值与区间都只能近似看待。$n=16$ 时 $t$ 分布比正态更厚尾，这是使用 $t$ 而非 $z$ 的原因。\n\n**多重比较**必须单独强调。若独立做 $m$ 次水平 $\\alpha$ 的检验，且所有原假设都为真，则至少出现一次假阳性的概率是\n\n$$\n1-(1-\\alpha)^m.\n$$\n\n$m=20$、$\\alpha=0.05$ 时约为 $0.6415$：也就是说，即使所有原假设都为真，也有约 $64\\%$ 的概率至少出现一次假阳性；而若所有原假设都为真，则一旦出现拒绝，该“发现”必是假阳性。这也说明为什么必须控制多重比较。Bonferroni 校正把每次检验的水平降到 $\\alpha/m$，可以控制**族错误率**（FWER）；Benjamini–Hochberg 方法则在独立或正相关条件下控制**错误发现率**（FDR，即所有被拒绝的假设中假阳性的期望比例），通常比 Bonferroni 更有功效。预先注册分析方案、报告所有检验、区分探索性与验证性研究，是比事后补救更根本的做法。\n\n## 线性回归：从条件期望到最小二乘\n\n简单线性回归模型为\n\n$$\nY_i=\\beta_0+\\beta_1x_i+\\varepsilon_i,\\qquad E[\\varepsilon_i\\mid x_i]=0,\\qquad \\operatorname{Var}(\\varepsilon_i\\mid x_i)=\\sigma^2,\n$$\n\n且不同观测的误差不相关。这里的 $x_i$ 可以是随机的，也可以固定；若随机，条件 $E[\\varepsilon\\mid X]=0$ 很关键。最小二乘估计最小化残差平方和 $RSS(\\beta_0,\\beta_1)=\\sum(y_i-\\beta_0-\\beta_1x_i)^2$，解得\n\n$$\n\\hat\\beta_1=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}=\\frac{S_{xy}}{S_{xx}},\\qquad \\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x.\n$$\n\n它的几何意义是把 $y$ 投影到由 $1$ 与 $x$ 张成的子空间上；残差向量与设计矩阵的列空间正交，这正是“最小二乘”的一阶条件。\n\n**Gauss–Markov 定理**：在上述假设下（误差零均值、同方差、互不相关，$X$ 满列秩），$\\hat\\beta$ 是 $\\beta$ 的最佳线性无偏估计（BLUE）。注意这个定理**不要求误差正态**；正态性是在此基础上获得精确的 $t$、$F$ 检验与置信区间时才需要的。若误差异方差，OLS 仍无偏，但通常不再有效，标准误也会算错；此时可用异方差稳健标准误（sandwich 估计）或广义最小二乘。多元情形有\n\n$$\n\\hat\\beta=(X^{\\top}X)^{-1}X^{\\top}y,\\qquad \\operatorname{Var}(\\hat\\beta)=\\sigma^2(X^{\\top}X)^{-1},\n$$\n\n其中 $\\sigma^2$ 的无偏估计是 $\\hat\\sigma^2=RSS/(n-p)$，$p$ 是参数个数（含截距）；$R^2=1-RSS/TSS$ 度量样本内解释比例，$TSS=\\sum(y_i-\\bar y)^2$。\n\n> **例（五个点的回归）** 取 $(x,y)$ 为 $(1,2.1),(2,3.9),(3,4.2),(4,5.8),(5,6.1)$。计算得 $\\bar x=3$，$\\bar y=4.42$，$S_{xx}=10$，$S_{xy}=9.90$，所以\n> $$\\hat\\beta_1=\\frac{9.90}{10}=0.99,\\qquad \\hat\\beta_0=4.42-0.99\\times3=1.45,$$\n> 拟合直线为 $\\hat y=1.45+0.99x$。残差为 $-0.34,0.47,-0.22,0.39,-0.30$，$RSS=0.627$；$TSS=10.428$，故 $R^2=1-0.627/10.428\\approx0.940$。残差标准误 $\\hat\\sigma=\\sqrt{0.627/3}\\approx0.457$，斜率的估计标准误为 $\\hat\\sigma/\\sqrt{S_{xx}}\\approx0.1446$，于是 $t=0.99/0.1446\\approx6.85$，自由度 $3$，双侧 p 值约为 $0.006$；斜率 $95\\%$ 置信区间约为 $0.99\\pm3.182\\times0.1446=(0.53,1.45)$。\n>\n> 这个例子虽然给出漂亮的 $R^2$ 与显著结果，但只有 $5$ 个点：正态性与同方差性几乎无法检验，任何一个点是强影响点，模型的线性形式也只是假设。**$R^2$ 高不等于模型正确，更不等于因果关系**。若 $x$ 是观测到的社会或经济变量，遗漏变量、反向因果与测量误差都可能使 $\\hat\\beta_1$ 偏离因果效应；随机对照试验或可信的准实验设计才是因果推断的基础。多元回归中还要警惕多重共线性（用方差膨胀因子 VIF 检查）、过拟合（样本内 $R^2$ 随变量增多而上升，应看调整 $R^2$ 或交叉验证误差）与外推风险。变量很多或 $p$ 接近甚至超过 $n$ 时，可使用岭回归、Lasso 等正则化方法，并用交叉验证选超参数。\n\n## 贝叶斯推断\n\n频率学派把 $\\theta$ 看作固定未知常数，把概率用于重复抽样；贝叶斯学派把 $\\theta$ 看作随机变量，用先验分布 $\\pi(\\theta)$ 表达在观测前的信息，并用贝叶斯公式更新：\n\n$$\n\\pi(\\theta\\mid x)=\\frac{L(\\theta;x)\\pi(\\theta)}{\\int L(\\vartheta;x)\\pi(\\vartheta)\\,d\\vartheta}\\propto L(\\theta;x)\\pi(\\theta).\n$$\n\n后验分布包含了对 $\\theta$ 的全部推断：后验均值、后验中位数或最大后验估计（MAP）给出点估计；后验分位数给出**可信区间**（credible interval）；后验预测分布\n\n$$\np(\\tilde x\\mid x)=\\int f(\\tilde x\\mid\\theta)\\pi(\\theta\\mid x)\\,d\\theta\n$$\n\n可以对新观测做预测。在平方损失下，后验均值是 Bayes 最优估计；在绝对损失下是后验中位数；在 $0$–$1$ 损失下是 MAP。这些结论把“估计”和“决策”联系了起来。\n\n共轭先验让计算变简单：\n\n- **Beta–二项模型**：$X\\sim\\mathrm{Bin}(n,p)$，先验 $p\\sim\\mathrm{Beta}(\\alpha,\\beta)$，则后验\n  $$p\\mid X=x\\sim\\mathrm{Beta}(\\alpha+x,\\ \\beta+n-x),$$\n  后验均值为 $\\frac{\\alpha+x}{\\alpha+\\beta+n}$。取 $\\alpha=\\beta=1$ 为均匀先验，后验均值为 $\\frac{x+1}{n+2}$，与 MLE $x/n$ 略有不同；先验相当于在分母里加入了 $\\alpha+\\beta$ 个“伪观测”。\n- **正态–正态模型**：已知 $\\sigma^2$，先验 $\\mu\\sim N(\\mu_0,\\tau^2)$，观测 $X_1,\\dots,X_n\\sim N(\\mu,\\sigma^2)$，则后验仍为正态，其精度可加：\n  $$\\frac1{\\tau_{\\mathrm{post}}^2}=\\frac1{\\tau^2}+\\frac{n}{\\sigma^2},\\qquad \\mu_{\\mathrm{post}}=\\tau_{\\mathrm{post}}^2\\Big(\\frac{\\mu_0}{\\tau^2}+\\frac{n\\bar x}{\\sigma^2}\\Big).$$\n  后验均值是先验均值与样本均值的加权平均，权重由各自的精度决定。\n\n可信区间与置信区间的**数值**有时相同（例如正态均值、均匀先验、双侧等尾区间），但**含义**不同：$95\\%$ 可信区间表示“在给定模型与先验、看到这组数据后，$\\theta$ 落在该区间的后验概率为 $95\\%$”；$95\\%$ 置信区间表示“重复抽样下，约 $95\\%$ 的此类区间覆盖 $\\theta$”。前者是后验概率陈述，后者是长期频率保证。二者没有谁绝对更“正确”，但它们回答的问题不同，不能混用措辞。\n\n> **例（点击率的后验）** 对 A 组取先验 $p_A\\sim\\mathrm{Beta}(2,2)$，观测 $12/100$；对 B 组取 $p_B\\sim\\mathrm{Beta}(2,2)$，观测 $9/100$。则后验分别为 $\\mathrm{Beta}(14,90)$ 与 $\\mathrm{Beta}(11,93)$，后验均值分别为 $0.1346$ 与 $0.1058$，差的均值约为 $0.0288$。用后验的正态近似计算差值，均值约为 $0.029$、标准差约为 $0.045$，可得 $P(p_A>p_B\\mid\\text{数据})\\approx0.74$（精确值可由 Beta 分布的数值积分或模拟得到）。这不是“$A$ 更好的概率为 $70\\%$”，因为“$A$ 更好”的命题、先验和模型选择都会影响结果；它只是模型内、先验下的后验概率。若先验改为更集中的 $Beta(20,20)$，后验均值会被拉向 $0.5$，在数据量只有 $100$ 时值得做敏感性分析。\n\n贝叶斯方法也有边界：先验可能是主观的或由历史数据构造的；模型错误时后验会集中在“伪真值”附近，因此需要用后验预测检查、交叉验证与先验敏感性分析来审视；高维或复杂模型的后验通常没有闭式解，需要 MCMC、变分推断或拉普拉斯近似，并检查链的收敛与混合。层次贝叶斯模型通过共享先验在多个组之间“借力”，在估计小样本组效应时很有用，但也更依赖模型结构与先验选择。**“贝叶斯”不是自动正确的同义词，“频率学派”也不是自动客观的同义词**；关键是明确假设、检查模型，并报告不确定性。\n\n## 常见误区与适用边界\n\n- **p 值**：$p$ 不是 $H_0$ 为真的概率；$p<0.05$ 不代表效应大；$p>0.05$ 不代表无效应；应报告效应量、置信区间与检验功效。\n- **置信区间**：频率学派下不能对已算出的区间说“$\\theta$ 在其中”的概率；区间宽度反映样本量、变异与置信水平，不等于效应大小。\n- **显著性 vs 重要性**：统计显著（小 p 值）与临床/经济显著（大效应）是两回事；极小的效应在大样本下也可能显著。\n- **多重检验**：未校正地筛选很多假设，会把假阳性率推到很高；把“$p<0.05$ 的结果”当作探索性发现并重复验证，是更可靠的做法。\n- **回归的假设**：线性形式、误差零均值、同方差、不相关（以及正态性，用于精确推断）；异方差、自相关、遗漏变量、测量误差与内生性都会改变推断的含义。$R^2$ 不是因果证据，交叉验证误差也不是模型正确性的证明。\n- **贝叶斯推断**：后验概率是在先验与模型下的条件概率；应先做先验敏感性与后验预测检查。可信区间不是置信区间，不能互换解释。\n\n到这里，统计推断的基本工具箱已经具备：用概率模型描述总体，用抽样分布衡量不确定性，用估计与检验从数据中提取信息，用回归处理变量关系，用贝叶斯框架系统更新信念。进一步的学习需要在具体领域里做完整的数据分析，并反复回到“模型假设是否可信”这个问题。",
      "checks": [
        {
          "type": "single",
          "question": "某检验得到 $p=0.03$。在模型与检验程序都正确的前提下，下列哪种解释最恰当？",
          "options": [
            "A. $H_0$ 为真的概率是 $3\\%$",
            "B. 在 $H_0$ 为真时，观察到当前或更极端数据的概率是 $3\\%$",
            "C. $H_1$ 为真的概率是 $97\\%$",
            "D. 重复同样实验，有 $3\\%$ 的概率拒绝 $H_1$"
          ],
          "answer": 1,
          "explanation": "p 值是在 $H_0$ 下、由检验统计量的尾部概率计算得到的量。它不是 $H_0$ 或 $H_1$ 为真的概率，也不是重复实验时拒绝 $H_1$ 的概率。若换成贝叶斯后验概率，需要先验与模型，不能由 p 值直接换算。",
          "id": "statistics-2--check-1"
        },
        {
          "type": "multiple",
          "question": "关于置信区间与假设检验，以下哪些说法正确？",
          "options": [
            "A. 频率学派下，$95\\%$ 置信区间的含义是：重复抽样时约 $95\\%$ 的此类区间会覆盖真实参数",
            "B. 对已计算出的一个具体 $95\\%$ 置信区间，频率学派可以说“参数落在其中的概率是 $95\\%$”",
            "C. 只要 $p<0.05$，效应就一定具有实际重要性",
            "D. 在模型与抽样方式不变时，增加样本量通常会缩小置信区间"
          ],
          "answer": [
            0,
            3
          ],
          "explanation": "A 对：置信水平的保证来自重复抽样。B 错：频率学派下参数是固定的，区间一旦算出，要么覆盖要么不覆盖；概率陈述属于贝叶斯可信区间。C 错：显著性受样本量影响，微小效应在大样本下可以显著。D 对：标准误通常按 $1/\\sqrt n$ 缩小，区间随之收窄（有限总体与复杂抽样设计下要具体分析）。",
          "id": "statistics-2--check-2"
        },
        {
          "type": "input",
          "question": "独立进行 $20$ 次水平 $\\alpha=0.05$ 的检验，且所有原假设都为真。至少出现一次假阳性的概率是多少？结果保留四位小数。",
          "accepted": [
            "0.6415"
          ],
          "placeholder": "输入小数，例如 0.5000",
          "explanation": "每次不出现假阳性的概率为 $0.95$，独立性给出 $P(\\text{至少一次})=1-0.95^{20}\\approx1-0.3585=0.6415$。这说明不控制多重性时，假阳性率会非常高。",
          "id": "statistics-2--check-3"
        },
        {
          "type": "single",
          "question": "设 $X\\sim\\mathrm{Bin}(100,p)$，观测 $X=70$，取先验 $p\\sim\\mathrm{Beta}(2,2)$。后验均值为：",
          "options": [
            "A. $0.7000$",
            "B. $\\frac{9}{13}\\approx0.6923$",
            "C. $0.6912$",
            "D. $0.5000$"
          ],
          "answer": 1,
          "explanation": "共轭先验给出后验 $\\mathrm{Beta}(2+70,2+30)=\\mathrm{Beta}(72,32)$，后验均值为 $72/(72+32)=72/104=9/13\\approx0.6923$。它比 MLE $0.7$ 略向先验均值 $0.5$ 收缩。",
          "id": "statistics-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "某正态总体取 $n=16$ 个样本，测得 $\\bar x=5.2$，$s=1.6$。检验 $H_0:\\mu=4.5$ 对 $H_1:\\mu\\neq4.5$，取 $\\alpha=0.05$。(1) 计算 $t$ 统计量与自由度；(2) 与临界值比较并给出结论；(3) 构造 $\\mu$ 的 $95\\%$ 置信区间；(4) 说明结论依赖哪些假设。",
          "hint": "$t=(\\bar x-\\mu_0)/(s/\\sqrt n)$，$H_0$ 下服从 $t(n-1)$；双侧临界值 $t_{15,0.975}=2.131$。",
          "solution": "(1) $t=\\frac{5.2-4.5}{1.6/\\sqrt{16}}=\\frac{0.7}{0.4}=1.75$，自由度 $n-1=15$。(2) 双侧 $5\\%$ 临界值为 $2.131$，$|1.75|<2.131$，故在 $\\alpha=0.05$ 下不拒绝 $H_0$。双侧 p 值约为 $0.10$。(3) $\\mu$ 的 $95\\%$ 置信区间为 $\\bar x\\pm t_{15,0.975}\\frac{s}{\\sqrt n}=5.2\\pm2.131\\times0.4=5.2\\pm0.852=(4.348,6.052)$，包含 $4.5$，与检验结论一致。(4) 精确的 $t$ 检验要求样本独立同分布且总体正态；$n=16$ 属于小样本，若总体明显偏斜或存在离群值，p 值与区间都不可靠。不拒绝 $H_0$ 只表示证据不足，不能据此断言 $\\mu=4.5$；区间 $(4.35,6.05)$ 也显示数据与 $4.5$ 到 $6$ 之间的多个值相容。",
          "id": "statistics-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "对以下 $5$ 组数据做简单线性回归：$(1,2.1),(2,3.9),(3,4.2),(4,5.8),(5,6.1)$。(1) 求 $\\hat\\beta_0,\\hat\\beta_1$；(2) 求残差平方和 $RSS$、$R^2$ 与残差标准误；(3) 求斜率的标准误，检验 $H_0:\\beta_1=0$；(4) 说明这个分析在统计上不能下哪些结论。",
          "hint": "$\\bar x=3$，$\\bar y=4.42$，$S_{xx}=10$，$S_{xy}=9.90$；$\\hat\\sigma^2=RSS/(n-2)$；$SE(\\hat\\beta_1)=\\hat\\sigma/\\sqrt{S_{xx}}$，$t$ 统计量服从 $t(3)$。",
          "solution": "(1) $\\hat\\beta_1=S_{xy}/S_{xx}=9.90/10=0.99$，$\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x=4.42-2.97=1.45$，故 $\\hat y=1.45+0.99x$。(2) 拟合值 $2.44,3.43,4.42,5.41,6.40$，残差 $-0.34,0.47,-0.22,0.39,-0.30$，$RSS=0.1156+0.2209+0.0484+0.1521+0.09=0.627$。$TSS=5.3824+0.2704+0.0484+1.9044+2.8224=10.428$，$R^2=1-0.627/10.428\\approx0.940$。残差方差估计 $\\hat\\sigma^2=RSS/(5-2)=0.209$，$\\hat\\sigma\\approx0.457$。(3) $SE(\\hat\\beta_1)=\\hat\\sigma/\\sqrt{10}\\approx0.1446$，$t=0.99/0.1446\\approx6.85$，自由度 $3$。双侧 $5\\%$ 临界值为 $3.182$，$6.85>3.182$，故拒绝 $\\beta_1=0$；更精确的双侧 p 值约为 $0.006$。斜率 $95\\%$ 置信区间约为 $0.99\\pm3.182\\times0.1446=(0.53,1.45)$。(4) 样本只有 $5$ 个点，正态性与同方差性几乎无法检验，强影响点可能改变结论；$x$ 与 $y$ 都是观测数据时，回归只刻画样本内的线性关联，不能据此断言因果，也不能保证对样本外的 $x$ 有效外推。高 $R^2$ 只说明这 $5$ 个点靠近一条直线。",
          "id": "statistics-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $X\\sim\\mathrm{Bin}(100,p)$，观测 $X=70$。(1) 取先验 $p\\sim\\mathrm{Beta}(2,2)$，求后验分布、后验均值与后验标准差；(2) 给出一个近似的 $95\\%$ 可信区间，并写出新观测 $\\tilde X=1$ 的后验预测概率；(3) 若改用均匀先验 $\\mathrm{Beta}(1,1)$，比较后验均值；(4) 讨论先验选择对结论的影响，以及可信区间与置信区间的解释差异。",
          "hint": "后验为 $\\mathrm{Beta}(\\alpha+x,\\beta+n-x)$；Beta$(a,b)$ 的均值为 $a/(a+b)$，方差为 $ab/[(a+b)^2(a+b+1)]$；后验预测概率 $P(\\tilde X=1\\mid X=70)=E[p\\mid X=70]$。",
          "solution": "(1) 先验 $\\mathrm{Beta}(2,2)$，观测 $x=70$、$n-x=30$，后验为 $\\mathrm{Beta}(72,32)$。后验均值 $72/104=9/13\\approx0.6923$；后验方差为 $\\frac{72\\cdot32}{104^2\\cdot105}=\\frac{2304}{1135680}\\approx0.0020287$，后验标准差约为 $0.0450$。(2) 用正态近似，$95\\%$ 可信区间约为 $0.6923\\pm1.96\\times0.0450=(0.604,0.781)$；由于 Beta 分布略有左偏，精确的等尾区间端点会略有移动，但量级一致。新观测的后验预测概率为 $E[p\\mid X=70]=9/13\\approx0.6923$。(3) 均匀先验 $\\mathrm{Beta}(1,1)$ 给出后验 $\\mathrm{Beta}(71,31)$，后验均值 $71/102\\approx0.6961$，与 $0.6923$ 相差约 $0.004$；在 $n=100$ 时，先验的“有效样本量” $\\alpha+\\beta=4$ 较小，因此影响有限。(4) 若先验更集中（例如 $\\mathrm{Beta}(20,20)$），后验均值会更明显地靠近 $0.5$；先验选择会随 $n$ 增大而被数据稀释，但在小样本或先验很强时不可忽略，应报告先验敏感性与选择依据。可信区间表示在给定模型与先验下、看到数据后 $p$ 落在该区间的后验概率为约 $95\\%$；频率学派的 $95\\%$ 置信区间则表示重复抽样下约有 $95\\%$ 的区间覆盖 $p$，两者的数值可以接近，但概率陈述的对象不同。",
          "id": "statistics-2--exercise-3"
        }
      ],
      "takeaways": [
        "假设检验控制第一类错误，p 值是在 $H_0$ 下出现当前或更极端数据的概率；它不等于 $H_0$ 为真的概率，也不衡量效应大小。",
        "置信区间与检验对偶；频率学派区间靠重复抽样保证覆盖率，贝叶斯可信区间是后验概率陈述。",
        "多重比较会显著抬高假阳性率，需用 Bonferroni、FDR 等方法并区分探索性与验证性分析。",
        "线性回归的 Gauss–Markov 保证在零均值、同方差、不相关与满秩条件下 OLS 是 BLUE；精确 $t$、$F$ 推断还需要正态误差。",
        "贝叶斯推断由先验与似然得到后验，需检查先验敏感性、模型假设与后验预测；共轭模型便于手算但并非普遍适用。"
      ],
      "furtherReading": [
        {
          "title": "Statistical Inference",
          "author": "George Casella, Roger L. Berger",
          "note": "假设检验、区间估计、线性回归与贝叶斯推断的标准教材，习题丰富，适合配合本课逐章练习。"
        },
        {
          "title": "Bayesian Data Analysis",
          "author": "Andrew Gelman, John B. Carlin, Hal S. Stern, David B. Dunson, Aki Vehtari, Donald B. Rubin",
          "note": "贝叶斯数据分析的权威教材，先验选择、后验检查、层次模型与 MCMC 都有深入而务实的讨论。"
        },
        {
          "title": "The Elements of Statistical Learning: Data Mining, Inference, and Prediction",
          "author": "Trevor Hastie, Robert Tibshirani, Jerome Friedman",
          "note": "系统讲解回归、正则化、模型选择与交叉验证，适合在掌握本课回归基础后继续学习高维数据与机器学习方法。"
        }
      ]
    },
    {
      "id": "pde-1",
      "courseId": "pde",
      "order": 1,
      "title": "分类、特征线与三类经典方程",
      "summary": "用特征线求解一阶方程，按主部判别式把二阶线性方程分为双曲、抛物、椭圆三类，介绍波动方程的 d'Alembert 公式与能量守恒、热方程的传播特性、Laplace 方程的最大值原理，并用 Hadamard 反例说明适定性与定解条件选择的关系。",
      "estimatedMinutes": 65,
      "objectives": [
        "用特征线法求解一阶线性与简单拟线性方程，解释特征线相交与激波的关系。",
        "用判别式 $B^2-AC$ 判断二阶线性方程的类型，求出特征线并化为标准形。",
        "写出并验证 d'Alembert 公式，说明依赖区域、有限传播速度与能量守恒。",
        "区分波动、热与 Laplace 方程的传播与适定性质，用 Hadamard 反例说明椭圆型方程初值问题的不适定性。"
      ],
      "content": "## 从弦振动、热传导与静电场说起\n\n偏微分方程（PDE）描述的是“场”在空间与时间中的变化。三个最经典的例子是：\n\n- **波动方程** $u_{tt}=c^2u_{xx}$：弦的横向振动、声波与电磁波的一维模型；\n- **热方程** $u_t=ku_{xx}$：杆中的热传导、扩散过程；\n- **Laplace 方程** $\\Delta u=u_{xx}+u_{yy}=0$：稳态温度分布、静电场势函数、不可压缩无旋流。\n\n它们看起来相似，行为却截然不同：波动以有限速度传播，热扰动瞬间传遍全空间并且使解变得光滑，而 Laplace 方程的解由边界值唯一决定。为什么会这样？答案藏在方程的**类型**与**特征线**中。本课先学习一阶方程的特征线法，再对二阶线性方程分类，求解一维波动方程的 d'Alembert 公式，并介绍“适定性”的概念与 Hadamard 的著名反例。\n\n> **本课是导览。** 我们只讲核心定义、主要结论、典型计算与反例，不展开一般系数、高维或非线性方程的完整理论。严格的适定性、弱解与 Sobolev 空间理论见下一课及延伸阅读（Evans、Strauss、Folland 等）。\n\n## 一阶方程与特征线\n\n先看一阶线性方程\n\n$$\na(x,t)u_x+b(x,t)u_t=c(x,t)u+d(x,t).\n$$\n\n它的特征线（characteristic curves）是如下常微分方程组的解曲线：\n\n$$\n\\frac{dx}{ds}=a(x,t),\\qquad \\frac{dt}{ds}=b(x,t).\n$$\n\n沿着特征线，$u$ 的变化率由\n\n$$\n\\frac{du}{ds}=u_x\\frac{dx}{ds}+u_t\\frac{dt}{ds}=au_x+bu_t=cu+d\n$$\n\n给出，这是一个关于 $u$ 的常微分方程。于是“解 PDE”就化为两步：先求特征线，把 $(x,t)$ 表示为参数 $s$ 与初始参数的函数；再沿每条特征线解 $u$ 的 ODE。这个方法对一阶线性方程总是有效（只要特征线不交叉且初始曲线横截特征线）；对拟线性方程 $a(x,t,u)u_x+b(x,t,u)u_t=c(x,t,u)$，特征线方程变为\n\n$$\n\\frac{dx}{ds}=a(x,t,u),\\qquad \\frac{dt}{ds}=b(x,t,u),\\qquad \\frac{du}{ds}=c(x,t,u),\n$$\n\n三者耦合，但仍是 ODE 组。\n\n**输运方程。** 最简单的例子是\n\n$$\nu_t+au_x=0\\qquad(a\\ \\text{为常数}).\n$$\n\n特征线满足 $dx/ds=a$、$dt/ds=1$，即 $x-at=\\text{常数}$；沿每条特征线 $du/ds=0$，所以 $u$ 为常数。由初始条件 $u(x,0)=\\varphi(x)$，得\n\n$$\nu(x,t)=\\varphi(x-at).\n$$\n\n这表示初始波形以速度 $a$ 向右平移而不变形。若速度依赖于位置，例如\n\n$$\nu_t+xu_x=0,\n$$\n\n特征线满足 $dx/ds=x$、$dt/ds=1$，故 $x=x_0e^t$，即 $xe^{-t}=x_0$ 为常数；于是 $u(x,t)=\\varphi(xe^{-t})$，其中 $\\varphi(x)=u(x,0)$。可以验证：$u_t=-xe^{-t}\\varphi'(xe^{-t})$、$u_x=e^{-t}\\varphi'(xe^{-t})$，相加为零。\n\n**激波与弱解。** 对拟线性方程，特征线可能相交。以无粘 Burgers 方程\n\n$$\nu_t+uu_x=0\n$$\n\n为例，特征线满足 $dx/ds=u$、$dt/ds=1$、$du/ds=0$，所以沿特征线 $u$ 为常数。设初始值 $u(x,0)=u_0(x)$，则特征线为\n\n$$\nx=x_0+u_0(x_0)\\,t,\\qquad u=u_0(x_0).\n$$\n\n若 $u_0$ 在某处递减，两条特征线会在有限时刻相交（$x_0+u_0(x_0)t$ 关于 $x_0$ 的导数变为零），经典解在此之前就失去单值性，形成激波。此时需要允许间断的**弱解**；但弱解不唯一，还要附加熵条件（或粘性极限）才能选出物理上正确的解。一阶双曲守恒律的这一套理论（Lax–Oleinik 熵条件、Riemann 问题等）是后续双曲型方程课程的核心内容，本课只作提示。\n\n## 二阶线性方程的分类\n\n考虑两个自变量 $x,y$ 的二阶线性方程\n\n$$\nAu_{xx}+2Bu_{xy}+Cu_{yy}+Du_x+Eu_y+Fu=G,\n$$\n\n其中 $A,B,C,D,E,F,G$ 是 $x,y$ 的函数，且 $A,B,C$ 不同时为零。只由最高阶项（主部）决定的部分称为主象征\n\n$$\nA\\xi^2+2B\\xi\\eta+C\\eta^2.\n$$\n\n根据判别式 $\\Delta=B^2-AC$ 的符号分类：\n\n- $\\Delta>0$：**双曲型**（hyperbolic）。典型代表是波动方程；\n- $\\Delta=0$：**抛物型**（parabolic）。典型代表是热方程；\n- $\\Delta<0$：**椭圆型**（elliptic）。典型代表是 Laplace 方程。\n\n这种分类与二次曲线的分类完全平行；区别在于，PDE 中最高阶导数项的系数矩阵决定了信息传播的方式。需要强调：分类只依赖主部；低阶项不改变类型，但会改变解的具体性质。\n\n**特征线。** 对上述方程，特征曲线是满足\n\n$$\nA\\varphi_x^2+2B\\varphi_x\\varphi_y+C\\varphi_y^2=0\n$$\n\n的曲线 $\\varphi(x,y)=\\text{常数}$；等价地，若写成 $y=y(x)$，其斜率 $m=dy/dx$ 满足\n\n$$\nAm^2-2Bm+C=0,\n$$\n\n（当 $A\\ne0$ 时）$m=\\dfrac{B\\pm\\sqrt{B^2-AC}}{A}$。当 $A=0$ 时可直接由 $C(dx)^2-2B\\,dx\\,dy=0$ 求解，或先交换 $x,y$ 的角色。特征线的个数与类型直接对应：\n\n- 双曲型：$\\Delta>0$，有两个不同的实特征方向，即两族实特征线；\n- 抛物型：$\\Delta=0$，只有一个实特征方向（重根），即一族特征线；\n- 椭圆型：$\\Delta<0$，没有实特征线。\n\n**三个标准例子。** 取自变量为 $(x,t)$：\n\n- 波动方程 $u_{tt}-c^2u_{xx}=0$：写成 $A u_{xx}+2Bu_{xt}+Cu_{tt}+\\cdots=0$，有 $A=-c^2$、$B=0$、$C=1$，故 $\\Delta=B^2-AC=c^2>0$，是双曲型。特征斜率 $m=dt/dx$ 满足 $-c^2m^2+1=0$，即 $m=\\pm1/c$；特征线为 $x\\mp ct=\\text{常数}$。\n- 热方程 $u_t-ku_{xx}=0$：$A=-k$、$B=0$、$C=0$，$\\Delta=0$，是抛物型。特征斜率满足 $-km^2=0$，即 $m=0$（重根）；特征线为 $t=\\text{常数}$。\n- Laplace 方程 $u_{xx}+u_{yy}=0$：$A=C=1$、$B=0$，$\\Delta=-1<0$，是椭圆型；特征斜率满足 $m^2+1=0$，没有实特征线。\n\n对于变系数方程，不同区域可能有不同类型。经典的 **Tricomi 方程**\n\n$$\nu_{xx}+xu_{yy}=0\n$$\n\n中 $A=1$、$B=0$、$C=x$，所以 $\\Delta=-x$：在 $x>0$ 区域为椭圆型，在 $x<0$ 区域为双曲型，在 $x=0$ 上为抛物型。这种“混合型”方程出现在跨声速流动中，说明分类不仅是代数游戏，也反映方程在不同区域的信息传播性质。\n\n**化标准形。** 在双曲情形，取两个特征坐标 $\\xi=\\varphi(x,y)$、$\\eta=\\psi(x,y)$（分别对应两族特征线），可以把主部化为 $4u_{\\xi\\eta}$ 型（或 $u_{\\xi\\xi}-u_{\\eta\\eta}$ 型）；抛物型化为 $u_{\\eta\\eta}$（或 $u_{\\xi\\xi}$）型；椭圆型化为 $u_{\\xi\\xi}+u_{\\eta\\eta}$ 型。以\n\n$$\nu_{xx}+4u_{xy}+3u_{yy}=0\n$$\n\n为例：$A=1,B=2,C=3$，$\\Delta=4-3=1>0$，双曲型；特征斜率满足 $m^2-4m+3=0$，即 $m=1$ 或 $m=3$，特征线为 $y-x=\\text{常数}$ 与 $y-3x=\\text{常数}$。令 $\\xi=y-x$、$\\eta=y-3x$，计算得\n\n$$\nu_{xx}+4u_{xy}+3u_{yy}=-4u_{\\xi\\eta},\n$$\n\n故方程化为 $u_{\\xi\\eta}=0$，通解为\n\n$$\nu(x,y)=F(y-x)+G(y-3x),\n$$\n\n其中 $F,G$ 是任意 $C^2$ 函数。代入验证：$u_{xx}=F''+9G''$、$u_{xy}=-F''-3G''$、$u_{yy}=F''+G''$，于是 $u_{xx}+4u_{xy}+3u_{yy}=(1-4+3)F''+(9-12+3)G''=0$。这一“特征线 $\\to$ 特征坐标 $\\to$ 标准形 $\\to$ 通解”的流程，是双曲型方程求解的通用套路。\n\n对于高阶方程、方程组或非线性方程，分类要复杂得多：主象征变成矩阵或高阶多项式，类型可以依赖于解本身；本课程不展开。\n\n## 三类经典方程与 d'Alembert 公式\n\n### 波动方程\n\n一维波动方程\n\n$$\nu_{tt}=c^2u_{xx}\\qquad(x\\in\\mathbb R,\\ t>0)\n$$\n\n刻画以速度 $c$ 传播的波。由特征坐标 $\\xi=x-ct$、$\\eta=x+ct$ 可化为 $u_{\\xi\\eta}=0$，所以通解为\n\n$$\nu(x,t)=F(x-ct)+G(x+ct),\n$$\n\n即右行波与左行波的叠加。给定初始位移与初始速度\n\n$$\nu(x,0)=\\varphi(x),\\qquad u_t(x,0)=\\psi(x),\n$$\n\n代入通解得 $F(x)+G(x)=\\varphi(x)$、$-cF'(x)+cG'(x)=\\psi(x)$。积分后得到 **d'Alembert 公式**\n\n$$\nu(x,t)=\\frac{\\varphi(x-ct)+\\varphi(x+ct)}2+\\frac1{2c}\\int_{x-ct}^{x+ct}\\psi(s)\\,ds.\n$$\n\n它表明：$t$ 时刻 $x$ 处的值只依赖于初始数据在区间 $[x-ct,x+ct]$ 上的值。这个区间称为 $(x,t)$ 的依赖区域（domain of dependence）；反过来，初始点的扰动沿斜率 $\\pm1/c$ 的特征线传播，速度为 $c$，这就是**有限传播速度**。若 $\\varphi\\in C^2$、$\\psi\\in C^1$，d'Alembert 公式给出 $C^2$ 经典解；对更粗糙的初值（例如分段常数），公式仍可定义几乎处处满足方程的弱解，但经典解不存在。\n\n**例：** $u_{tt}=4u_{xx}$（$c=2$），$u(x,0)=\\sin x$，$u_t(x,0)=0$，则\n\n$$\nu(x,t)=\\frac{\\sin(x-2t)+\\sin(x+2t)}2=\\sin x\\cos 2t.\n$$\n\n可直接验证：$u_{tt}=-4\\sin x\\cos2t$，$4u_{xx}=-4\\sin x\\cos2t$。\n\n**能量与唯一性。** 对紧支集（或充分衰减）的 $C^2$ 解，定义能量\n\n$$\nE(t)=\\frac12\\int_{\\mathbb R}\\bigl(u_t^2+c^2u_x^2\\bigr)\\,dx.\n$$\n\n则\n\n$$\nE'(t)=\\int_{\\mathbb R}\\bigl(u_tu_{tt}+c^2u_xu_{xt}\\bigr)\\,dx\n=c^2\\int_{\\mathbb R}\\bigl(u_tu_{xx}+u_xu_{xt}\\bigr)\\,dx\n=c^2\\int_{\\mathbb R}(u_tu_x)_x\\,dx=0,\n$$\n\n最后一步用了紧支集（或衰减）使边界项消失。所以能量守恒；两解之差若初值为零，则能量恒为零，$w_t=w_x=0$，结合 $w(x,0)=0$ 得 $w\\equiv0$，从而初值问题的解唯一。这个“能量方法”在双曲型方程与变分方法中极为重要。\n\n有界区间 $[0,L]$ 上的波动方程还需边界条件，例如两端固定 $u(0,t)=u(L,t)=0$（弦的振动），或用 Neumann 条件 $u_x(0,t)=u_x(L,t)=0$（自由端）；半直线上可用奇延拓或偶延拓把 $u(0,t)=0$ 或 $u_x(0,t)=0$ 转化为全直线问题。下一课的分离变量法将把这类边值问题展开为 Fourier 级数。\n\n### 热方程\n\n一维热方程\n\n$$\nu_t=ku_{xx}\\qquad(k>0)\n$$\n\n描述扩散。它与波动方程最关键的区别是：**传播速度无限**。若初始温度 $u(x,0)=f(x)$ 在 $L^1$ 中，则有界解可写成热核（heat kernel）的卷积：\n\n$$\nG_t(x)=\\frac1{\\sqrt{4\\pi kt}}e^{-\\frac{x^2}{4kt}}\\quad(t>0),\\qquad u(x,t)=(G_t*f)(x)=\\int_{\\mathbb R}G_t(x-y)f(y)\\,dy.\n$$\n\n$G_t$ 对每个 $t>0$ 都严格为正且全空间积分等于 $1$；即使 $f$ 只在原点附近非零，$t>0$ 时任意远处的温度也立即变为正。这并不与相对论矛盾：热方程是扩散过程的宏观模型，其数学上的无限传播速度是抛物型方程的特征，而不是物理信号的传播速度。\n\n热方程具有**光滑化**性质：即使初值只是有界连续甚至 $L^2$ 函数，$t>0$ 时解通常无穷次可导，且对 $t>0$ 解析。它满足**最大值原理**：若 $u$ 在有界区域上满足热方程，则 $u$ 的最大值与最小值可在“抛物边界”（初始时刻与空间边界）上取得；这给出初边值问题的唯一性与稳定性。热方程还表现出时间方向上的不可逆性：时间反演的热方程 $u_t=-ku_{xx}$（等价于把 $t$ 换成 $-t$）是**不适定**的，见下文反例。\n\n**例（往回走的热方程）。** 对任意 $n\\ge1$，$u_n(x,t)=\\frac1ne^{-n^2t}\\sin(nx)$ 满足 $u_t=u_{xx}$，且在 $t=0$ 时 $u_n(x,0)=\\frac1n\\sin(nx)\\to0$ 一致成立；但在 $t=-1$ 时\n\n$$\nu_n(x,-1)=\\frac{e^{n^2}}n\\sin(nx),\n$$\n\n其振幅指数增长。也就是说，$t=0$ 处任意小的初值，往回演化到 $t=-1$ 处可以产生任意大的解；解对初值不连续依赖，因此反向热方程不适定。\n\n### Laplace 方程\n\n二维 Laplace 方程\n\n$$\n\\Delta u=u_{xx}+u_{yy}=0\n$$\n\n的解称为调和函数（harmonic function）。它描述稳态：热传导的稳态温度、静电场的势、不可压缩无旋流的速度势。调和函数具有**平均值性质**：$u(a)$ 等于以 $a$ 为圆心的小圆周上 $u$ 的平均值，也等于小圆盘上的平均值；由平均值性质可推出**最大值原理**：有界域上非常数调和函数的最大值与最小值不能在内部取得，只能在边界上取得。于是：\n\n- **Dirichlet 问题**（给定边界值，求内部调和函数）若有两个解，其差在边界上为零，由最大值原理差恒为零，故解唯一；且解连续依赖于边界数据（稳定性）。\n- 二维调和函数是解析函数的实部或虚部（在单连通区域上，每个调和函数局部是一个解析函数的实部），因此可以借助 Cauchy 积分公式、共形映射与 Fourier 级数研究；上一门复变函数课程中的最大模原理正是实部、虚部最大值原理的复形式。\n\n**Laplace 方程的边界值问题通常是适定的，但初值问题（Cauchy 问题）是不适定的。** 这与波动方程恰好相反。考虑上半平面 $y>0$ 上的调和函数，给定 $y=0$ 上的 Cauchy 数据 $u(x,0)$ 与 $u_y(x,0)$。对每个 $n$，令\n\n$$\nu_n(x,y)=\\frac1{n^2}e^{ny}\\sin(nx).\n$$\n\n可以验证 $\\partial_{xx}u_n+\\partial_{yy}u_n=0$：$u_{n,xx}=-e^{ny}\\sin(nx)$，$u_{n,yy}=e^{ny}\\sin(nx)$。在 $y=0$ 上，\n\n$$\nu_n(x,0)=\\frac{\\sin(nx)}{n^2}\\to0,\\qquad \\partial_yu_n(x,0)=\\frac{\\sin(nx)}n\\to0\n$$\n\n一致成立（在任意有界 $x$ 区间上，甚至在整个 $\\mathbb R$ 上一致）。但在任意固定点 $x=\\pi/2$（取 $n$ 为奇数），$|u_n(\\pi/2,y)|=e^{ny}/n^2\\to\\infty$ 对每个 $y>0$ 成立。也就是说，$y=0$ 处的 Cauchy 数据可以任意小，而解在任意小的 $y>0$ 处可以任意大——解不连续依赖于初值。这就是 Hadamard 的经典反例：**椭圆型方程不能用 Cauchy 初值问题来提，必须提边值问题。** 它提醒我们：“适定”不仅依赖方程本身，也依赖数据的类型与所用的函数空间。\n\n## 适定性与三类方程的比较\n\n称一个定解问题是**适定的**（well-posed），如果它满足：\n\n1. **存在性**：解存在；\n2. **唯一性**：解唯一；\n3. **稳定性**：解连续依赖于定解数据（数据微小扰动导致解的微小变化）。\n\n这三个条件缺一不可。上面的 Hadamard 反例说明 Laplace 方程的 Cauchy 问题不满足稳定性；反向热方程也不适定；Burgers 方程的初值问题在激波形成后没有经典解，若只求弱解又不唯一（需熵条件），这说明“解”的概念与函数空间的选择同样重要。\n\n粗略地说：\n\n- **双曲型**（波动）：初值问题适定，信息以有限速度传播，依赖区域有限；解保持初始数据的奇性（不光滑化）。\n- **抛物型**（热）：初值问题适定，无限传播速度，解在 $t>0$ 立即光滑化；反向问题不适定。\n- **椭圆型**（Laplace/Poisson）：边值问题适定，没有时间演化方向；初值问题不适定。\n\n这些对比不是巧合，而是主部类型与特征线性质在分析上的体现。更严格的存在性、唯一性与稳定性证明需要 Sobolev 空间、能量估计、弱紧性等工具，下一课将给出弱解与变分方法的导览。\n\n## 例题\n\n### 例 1：用特征线解输运方程\n\n解初值问题\n\n$$\nu_t+2u_x=0,\\qquad u(x,0)=e^{-x^2}.\n$$\n\n**解。** 特征线满足 $dx/ds=2$、$dt/ds=1$，所以 $x-2t=\\text{常数}$。沿特征线 $u$ 为常数，因此 $u(x,t)=\\varphi(x-2t)$，其中 $\\varphi(x)=u(x,0)=e^{-x^2}$。故\n\n$$\nu(x,t)=e^{-(x-2t)^2}.\n$$\n\n验证：$u_t=4(x-2t)e^{-(x-2t)^2}$，$u_x=-2(x-2t)e^{-(x-2t)^2}$，所以 $u_t+2u_x=0$；$t=0$ 时 $u(x,0)=e^{-x^2}$。初始波形以速度 $2$ 向右平移。\n\n### 例 2：分类、特征线与通解\n\n判断方程 $u_{xx}-2u_{xy}-3u_{yy}=0$ 的类型，写出两族特征线与通解，并验证通解。\n\n**解。** $A=1$、$B=-1$、$C=-3$，$\\Delta=B^2-AC=1+3=4>0$，是双曲型。特征斜率满足\n\n$$\nm^2+2m-3=0\\quad\\Longrightarrow\\quad m=1\\ \\text{或}\\ m=-3.\n$$\n\n故两族特征线为 $y-x=\\text{常数}$ 与 $y+3x=\\text{常数}$。令\n\n$$\n\\xi=y-x,\\qquad \\eta=y+3x.\n$$\n\n由链式法则，$\\partial_x=-\\partial_\\xi+3\\partial_\\eta$、$\\partial_y=\\partial_\\xi+\\partial_\\eta$，计算得\n\n$$\nu_{xx}-2u_{xy}-3u_{yy}=-16u_{\\xi\\eta}.\n$$\n\n所以方程等价于 $u_{\\xi\\eta}=0$，通解为\n\n$$\nu(x,y)=F(y-x)+G(y+3x).\n$$\n\n验证：令 $u=F(y-x)+G(y+3x)$，则 $u_x=-F'+3G'$、$u_y=F'+G'$；继续求导得 $u_{xx}=F''+9G''$、$u_{xy}=-F''+3G''$、$u_{yy}=F''+G''$，于是\n\n$$\nu_{xx}-2u_{xy}-3u_{yy}=(1+2-3)F''+(9-6-3)G''=0.\n$$\n\n（注意 $F''$、$G''$ 分别是 $F$ 对 $y-x$、$G$ 对 $y+3x$ 的二阶导数。）通解包含两个任意 $C^2$ 函数，与二阶方程的两个积分常数（或两个初始条件）相呼应。\n\n### 例 3：Hadamard 反例的完整验证\n\n设 $u_n(x,y)=\\frac1{n^2}e^{ny}\\sin(nx)$。验证它是上半平面 $y>0$ 上的调和函数，并说明其 Cauchy 数据在 $y=0$ 上一致趋于 $0$，而解在内部不收敛。\n\n**解。** 求导得\n\n$$\n\\partial_{xx}u_n=-e^{ny}\\sin(nx),\\qquad \\partial_{yy}u_n=e^{ny}\\sin(nx),\n$$\n\n故 $\\Delta u_n=0$。在 $y=0$ 上，对 $x\\in\\mathbb R$，\n\n$$\n|u_n(x,0)|=\\frac{|\\sin(nx)|}{n^2}\\le\\frac1{n^2}\\to0,\\qquad\n|\\partial_yu_n(x,0)|=\\frac{|\\sin(nx)|}{n}\\le\\frac1n\\to0.\n$$\n\n然而取 $n$ 为奇数，则 $|\\sin(n\\pi/2)|=1$，于是对每个固定的 $y>0$，\n\n$$\nu_n(\\pi/2,y)=\\pm\\frac{e^{ny}}{n^2}\\to\\infty.\n$$\n\n所以即使 Cauchy 数据在 $C^0$ 意义下一齐趋于 $0$，解在任意 $y>0$ 处仍无界。这直接说明 Laplace 方程初值问题不连续依赖于数据，因而在 $C^0$ 范数下不适定。若把数据取在 $C^k$ 范数下，可以用更高阶的 $n$ 构造类似反例；这说明在椭圆型方程中，提 Cauchy 问题是不自然的。\n\n## 常见误区\n\n- **把分类与低阶项混淆。** 类型只由主部 $Au_{xx}+2Bu_{xy}+Cu_{yy}$ 的判别式决定；低阶项不改变类型。反过来，低阶项会显著影响解的增长、衰减与稳定性（如热方程中的 $u_t-ku_{xx}$ 与加了势项的方程）。\n- **把特征线当成“解曲线”。** 特征线是信息传播的曲线；解沿特征线满足的是一阶常微分方程。对 $u_t+au_x=0$，$u$ 沿特征线不变；对一般方程，$u$ 沿特征线按 $du/ds=cu+d$ 变化。\n- **认为所有二阶方程都有实特征线。** 椭圆型方程没有实特征线，这正是它不能用实特征线法求解、且 Cauchy 问题不适定的原因之一。\n- **把 Laplace 方程也当“初值问题”来解。** 椭圆型方程需要边值条件；在 $y=0$ 给定 $u$ 与 $u_y$ 的 Cauchy 问题一般不适定（Hadamard 反例）。边界条件（Dirichlet、Neumann、Robin）必须与区域的边界相匹配。\n- **把“分类”当成对一切方程都固定不变。** 变系数方程可以在不同区域改变类型（Tricomi 方程）；高阶方程、方程组与非线性方程的分类更复杂，主部类型可能依赖于解。\n- **以为热方程没有有限传播速度意味着违反相对论。** 热方程是扩散近似的宏观模型；其无限传播速度是抛物型方程的数学特征，不代表物理信号以超光速传播。严格的相对论性热传导需要不同的模型。\n- **忽略 d'Alembert 公式的正则性条件。** 公式对 $\\varphi\\in C^2$、$\\psi\\in C^1$ 给出经典 $C^2$ 解；初值不光滑时只能得到弱解或几乎处处解，不能直接说“解”处处满足方程。\n- **把能量守恒当成对所有边值问题都成立。** 有界区间上需要齐次边界条件（或能量通量为零），全直线上需要衰减（紧支集）条件；否则边界项不为零，能量会流入或流出。\n- **认为 Hadamard 反例说明 Laplace 方程“没有解”。** 这些 $u_n$ 都是具体解；反例说明的是解不连续依赖于 Cauchy 数据，也就是不适定，而不是不存在解。\n\n## 从分类到求解\n\n本课把 PDE 的“类型”与“信息传播”联系起来：一阶方程沿特征线化为 ODE；二阶线性方程由主部判别式分为双曲、抛物、椭圆三类；波动方程有 d'Alembert 公式与能量守恒，热方程有热核与无限传播速度，Laplace 方程有平均值性质与最大值原理；Hadamard 反例说明了定解问题适定性的重要。这些是后续一切 PDE 理论的入口。\n\n下一课将介绍分离变量法与 Fourier 级数，把有界区间上的热方程、波动方程与 Laplace 方程的边值问题展开成级数；随后讨论级数收敛与逐项求导的条件，并引入弱解、Sobolev 空间与变分方法的基本思想。如果你想进一步深入，可以阅读 Evans 的《Partial Differential Equations》前几章（分类、波动方程、热方程、Laplace 方程、Sobolev 空间与弱解），或 Strauss 的入门教材（特征线、分离变量、Fourier 方法），以及 Folland 的《Introduction to Partial Differential Equations》。自检时请尝试回答：为什么热方程没有实特征线？d'Alembert 公式中的依赖区域怎样体现有限传播速度？Hadamard 反例中数据为何“很小”而解“很大”？如果这些问题都能解释清楚，你已经建立了学习 PDE 所需的第一层直觉。",
      "checks": [
        {
          "type": "single",
          "question": "方程 $u_{xx}+2u_{xy}+2u_{yy}=0$ 的类型是：",
          "options": [
            "双曲型",
            "抛物型",
            "椭圆型",
            "退化型（主部恒为零）"
          ],
          "answer": 2,
          "explanation": "这里 $A=1$、$2B=2$ 即 $B=1$、$C=2$，所以 $\\Delta=B^2-AC=1-2=-1<0$。椭圆型的特征方程 $m^2-2m+2=0$ 无实根，故没有实特征线。",
          "id": "pde-1--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些命题正确？",
          "options": [
            "一维波动方程 $u_{tt}=c^2u_{xx}$ 的特征线是 $x\\mp ct=$ 常数",
            "热方程 $u_t=ku_{xx}$ 的扰动传播速度是无限的",
            "Laplace 方程在上半平面以 $u(x,0)$ 与 $u_y(x,0)$ 为数据的 Cauchy 问题是适定的",
            "方程 $u_t+au_x=0$（$a$ 为常数）的解沿特征线 $x-at=$ 常数为常数",
            "常系数椭圆型方程没有实特征线"
          ],
          "answer": [
            0,
            1,
            3,
            4
          ],
          "explanation": "A 对：$u_{tt}-c^2u_{xx}=0$ 中 $A=-c^2$、$B=0$、$C=1$，$B^2-AC=c^2>0$，特征斜率 $m=\\pm1/c$，即 $x\\mp ct=$ 常数。B 对：热核 $G_t(x)>0$ 对一切 $x$ 与 $t>0$ 成立，初值的扰动瞬间传遍全空间，这是抛物型方程的数学特征。C 错：Hadamard 反例 $u_n=\\frac1{n^2}e^{ny}\\sin(nx)$ 表明 Cauchy 数据一致趋于 $0$ 时解在 $y>0$ 内部无界，解不连续依赖数据，故不适定；Laplace 方程应提边值问题。D 对：沿特征线 $du/ds=0$。E 对：椭圆型满足 $B^2-AC<0$，特征方程无实根。",
          "id": "pde-1--check-2"
        },
        {
          "type": "input",
          "question": "设 $u$ 是 $u_{tt}=4u_{xx}$ 的解，且 $u(x,0)=\\sin x$、$u_t(x,0)=0$。由 d'Alembert 公式可得 $u(x,t)=\\sin x\\cos(\\omega t)$，其中 $\\omega=$____。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "这里 $c=2$，$\\varphi(x)=\\sin x$、$\\psi\\equiv0$，故 $u(x,t)=\\frac{\\sin(x-2t)+\\sin(x+2t)}2=\\sin x\\cos(2t)$，所以 $\\omega=2$。也可由 $u_{tt}=-\\omega^2\\sin x\\cos(\\omega t)$ 与 $4u_{xx}=-4\\sin x\\cos(\\omega t)$ 比较得到 $\\omega^2=4$，取正根 $\\omega=2$。",
          "id": "pde-1--check-3"
        },
        {
          "type": "single",
          "question": "关于热方程 $u_t=u_{xx}$ 与波动方程 $u_{tt}=u_{xx}$，下列说法正确的是：",
          "options": [
            "两者都具有有限传播速度",
            "热方程具有无限传播速度，波动方程具有有限传播速度",
            "热方程不满足最大值原理",
            "波动方程的解在 $t>0$ 时一定比初值更光滑"
          ],
          "answer": 1,
          "explanation": "A 错：热核 $G_t(x)>0$ 对一切 $x$ 成立，热扰动瞬间到达任意远处；波动方程的特征速度为 $1$，扰动只沿特征线传播，依赖区域有限。B 对。C 错：热方程满足最大值原理（最大值、最小值可在抛物边界上取得），这正是热方程初边值问题唯一性与稳定性的基础。D 错：波动方程不光滑化——初值的奇性沿特征线传播；d'Alembert 公式中若 $\\varphi\\in C^2$、$\\psi\\in C^1$ 才得到 $C^2$ 解，若初值分段常数，解也不会变为光滑。",
          "id": "pde-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用特征线法求解\n$$u_t+3u_x=0,\\qquad u(x,0)=\\sin x,$$\n并代入验证。",
          "hint": "特征线满足 $dx/ds=3$、$dt/ds=1$，故 $x-3t=$ 常数；沿特征线 $u$ 不变，设 $u(x,t)=\\varphi(x-3t)$，再由初始条件确定 $\\varphi$。",
          "solution": "特征线方程为 $dx/ds=3$、$dt/ds=1$，消去 $s$ 得 $dx/dt=3$，故特征线为 $x-3t=\\text{常数}$。沿特征线\n$$\\frac{du}{ds}=u_t\\frac{dt}{ds}+u_x\\frac{dx}{ds}=u_t+3u_x=0,$$\n所以 $u$ 沿特征线为常数，即 $u(x,t)=\\varphi(x-3t)$。由 $u(x,0)=\\sin x$ 得 $\\varphi(x)=\\sin x$，故\n$$u(x,t)=\\sin(x-3t).$$\n验证：$u_t=-3\\cos(x-3t)$，$u_x=\\cos(x-3t)$，因此 $u_t+3u_x=-3\\cos(x-3t)+3\\cos(x-3t)=0$；$u(x,0)=\\sin x$。初始波形以速度 $3$ 向右平移。",
          "id": "pde-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "判断方程\n$$u_{xx}-2u_{xy}-3u_{yy}=0$$\n的类型，求出两族特征线，并写出其通解，最后代入验证。",
          "hint": "这里 $A=1$、$B=-1$、$C=-3$。先算 $B^2-AC$，再解特征斜率方程 $Am^2-2Bm+C=0$；求出特征坐标 $\\xi=y-x$、$\\eta=y+3x$ 后计算主部如何变换。",
          "solution": "$A=1$、$B=-1$、$C=-3$，判别式\n$$\\Delta=B^2-AC=1-(-3)=4>0,$$\n所以是双曲型。特征斜率 $m=dy/dx$ 满足\n$$m^2-2(-1)m-3=0\\quad\\Longrightarrow\\quad m^2+2m-3=0,$$\n解得 $m=1$ 或 $m=-3$。因此两族特征线为\n$$y-x=\\text{常数},\\qquad y+3x=\\text{常数}.$$\n令 $\\xi=y-x$、$\\eta=y+3x$。由链式法则 $\\partial_x=-\\partial_\\xi+3\\partial_\\eta$、$\\partial_y=\\partial_\\xi+\\partial_\\eta$，计算得\n$$u_{xx}-2u_{xy}-3u_{yy}=-16u_{\\xi\\eta}.$$\n所以原方程等价于 $u_{\\xi\\eta}=0$，其通解为\n$$u(x,y)=F(y-x)+G(y+3x),$$\n其中 $F,G$ 为任意 $C^2$ 函数。\n\n验证：$u_x=-F'+3G'$，$u_y=F'+G'$，进而\n$$u_{xx}=F''+9G'',\\qquad u_{xy}=-F''+3G'',\\qquad u_{yy}=F''+G'',$$\n于是\n$$u_{xx}-2u_{xy}-3u_{yy}=(1+2-3)F''+(9-6-3)G''=0.$$\n这里 $F''=F''(y-x)$、$G''=G''(y+3x)$。通解中的两个任意函数与二阶方程需要两个定解条件相呼应；若给定 $u(x,0)$ 与 $u_y(x,0)$，可由 $u(x,0)=F(-x)+G(3x)$ 与 $u_y(x,0)=F'(-x)+G'(3x)$ 联立确定 $F,G$（在适当的相容性条件下）。",
          "id": "pde-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $u$ 是 $u_{tt}=c^2u_{xx}$ 在 $\\mathbb R\\times[0,\\infty)$ 上的 $C^2$ 解，且 $u,u_x,u_t$ 关于 $x$ 充分衰减（例如具有紧支集）。定义\n$$E(t)=\\frac12\\int_{\\mathbb R}\\bigl(u_t^2+c^2u_x^2\\bigr)\\,dx.$$\n证明 $E'(t)=0$，并由此证明初值问题 $u(x,0)=\\varphi(x)$、$u_t(x,0)=\\psi(x)$ 的解唯一。",
          "hint": "在积分号下求导，用方程把 $u_{tt}$ 换成 $c^2u_{xx}$，再观察被积函数是 $(u_tu_x)_x$；边界项由衰减条件消失。唯一性取两解之差，证明其能量恒为零。",
          "solution": "在积分号下求导（由充分衰减保证合法）：\n$$E'(t)=\\int_{\\mathbb R}\\bigl(u_tu_{tt}+c^2u_xu_{xt}\\bigr)\\,dx.$$\n用方程 $u_{tt}=c^2u_{xx}$，得\n$$E'(t)=c^2\\int_{\\mathbb R}\\bigl(u_tu_{xx}+u_xu_{xt}\\bigr)\\,dx=c^2\\int_{\\mathbb R}(u_tu_x)_x\\,dx.$$\n由微积分基本定理，\n$$E'(t)=c^2\\bigl[u_tu_x\\bigr]_{-\\infty}^{\\infty}=0,$$\n因为 $u_tu_x$ 在 $|x|\\to\\infty$ 时趋于 $0$（紧支集或充分衰减）。所以 $E(t)=E(0)$ 为常数。\n\n唯一性：设 $u,v$ 是同一初值问题的两个 $C^2$ 解，令 $w=u-v$。则 $w$ 满足 $w_{tt}=c^2w_{xx}$ 且 $w(x,0)=0$、$w_t(x,0)=0$。令\n$$E_w(t)=\\frac12\\int_{\\mathbb R}\\bigl(w_t^2+c^2w_x^2\\bigr)\\,dx.$$\n由上面的能量守恒，$E_w(t)=E_w(0)=0$ 对一切 $t\\ge0$ 成立。被积函数 $w_t^2+c^2w_x^2\\ge0$，故 $w_t(x,t)=w_x(x,t)=0$ 对一切 $(x,t)$ 成立，于是 $w$ 与 $x$ 无关；又 $w(x,0)=0$，故 $w\\equiv0$。因此 $u=v$。\n\n注：能量守恒与唯一性的论证也可用于有界区间 $[0,L]$ 上带齐次 Dirichlet 或 Neumann 边界条件的波动方程；此时边界项由 $u_t(0,t)=u_t(L,t)=0$ 或 $u_x(0,t)=u_x(L,t)=0$ 消失。",
          "id": "pde-1--exercise-3"
        }
      ],
      "takeaways": [
        "一阶线性方程沿特征线化为常微分方程；拟线性方程的特征线可能相交，导致激波与弱解的必要性。",
        "二阶线性方程按主部判别式 $B^2-AC$ 分为双曲、抛物、椭圆三类；类型决定实特征线的个数与信息传播方式。",
        "d'Alembert 公式给出波动方程的通解与依赖区域，体现有限传播速度；能量守恒推出唯一性。",
        "热方程的传播速度无限且解在 $t>0$ 光滑化，满足最大值原理；反向热方程不适定。",
        "Laplace 方程满足平均值性质与最大值原理，边值问题适定；Cauchy 初值问题由 Hadamard 反例可知不适定。"
      ],
      "furtherReading": [
        {
          "title": "Partial Differential Equations",
          "author": "Lawrence C. Evans",
          "note": "研究生标准教材，对一阶方程、四类经典方程、Sobolev 空间与弱解都有系统处理；本课的分类、特征线与 d'Alembert 公式可在其中找到严格发展。"
        },
        {
          "title": "Partial Differential Equations: An Introduction",
          "author": "Walter A. Strauss",
          "note": "本科入门教材，特征线、波动方程、热方程、Laplace 方程与分离变量部分例子丰富，适合作为本课的配套读物。"
        },
        {
          "title": "Introduction to Partial Differential Equations",
          "author": "Gerald B. Folland",
          "note": "以 Fourier 方法、分布与基本解为主线，适定性讨论清楚，适合在完成本课后进一步学习。"
        }
      ]
    },
    {
      "id": "pde-2",
      "courseId": "pde",
      "order": 2,
      "title": "分离变量、Fourier 方法与弱解",
      "summary": "用分离变量法与 Fourier 级数求解区间上的热方程、波动方程与矩形上的 Laplace 方程，讨论 Fourier 级数的收敛与逐项求导条件；再以 Poisson 方程的弱形式为例引入分布、Sobolev 空间、Lax–Milgram 定理与变分方法的基本思想。",
      "estimatedMinutes": 70,
      "objectives": [
        "对热方程、波动方程与矩形上的 Laplace 方程实施分离变量，求特征值、特征函数与级数解。",
        "计算 Fourier 系数，说明 Dirichlet–Jordan 收敛定理、系数衰减与逐项求导所需的条件。",
        "解释热方程的光滑化与谱隙、波动方程的驻波与能量，并把齐次边值问题写成弱形式。",
        "了解分布、Sobolev 空间、弱解存在唯一性（Lax–Milgram）与变分方法，明确本课的导览边界。"
      ],
      "content": "## 从 d'Alembert 到分离变量\n\n上一课用特征线法求解了全直线上的波动方程，但现实问题通常定义在有界区域上，并带有边界条件：两端固定的弦、给定温度的两端、给定电势的导体边界。这时 d'Alembert 公式不再直接适用，我们需要一种新的方法。\n\n分离变量法的想法是：先寻找形如 $u(x,t)=X(x)T(t)$ 的特解，把 PDE 化为两个常微分方程；边界条件给出一个特征值问题，决定允许的 $X$；再把这些特解叠加起来，用初始条件确定系数。叠加得到的是 Fourier 级数；于是 PDE 的求解、Fourier 级数的收敛性与函数空间的正则性成为同一个问题的三个方面。\n\n这条路线背后的理论是 Sturm–Liouville 理论：适当的边界条件下，一维二阶线性算子有一列正交特征函数，任何“足够好”的函数都可以按这列特征函数展开。本课先在区间与矩形上具体操作，再讨论级数解的收敛性与逐项求导条件，最后进入弱解与 Sobolev 空间。弱解部分是高年级导览：我们只介绍定义、动机、典型例子与主要定理的陈述，完整的函数空间理论与存在性证明见 Evans、Brezis 等教材。\n\n## 热方程的分离变量法\n\n考虑\n\n$$\nu_t=ku_{xx}\\quad(0<x<L,\\ t>0),\\qquad u(0,t)=u(L,t)=0,\\qquad u(x,0)=f(x),\n$$\n\n其中 $k>0$。先找可分离的特解 $u=X(x)T(t)$。代入方程：\n\n$$\nX(x)T'(t)=kX''(x)T(t)\\quad\\Longrightarrow\\quad \\frac{T'(t)}{kT(t)}=\\frac{X''(x)}{X(x)}=-\\lambda,\n$$\n\n其中 $-\\lambda$ 是分离常数。边界条件 $u(0,t)=u(L,t)=0$ 化为 $X(0)=X(L)=0$；于是 $X$ 满足特征值问题\n\n$$\nX''+\\lambda X=0,\\qquad X(0)=X(L)=0.\n$$\n\n当 $\\lambda>0$ 时通解为 $X=A\\cos(\\sqrt\\lambda x)+B\\sin(\\sqrt\\lambda x)$，$X(0)=0$ 给出 $A=0$，$X(L)=0$ 给出 $\\sin(\\sqrt\\lambda L)=0$，故\n\n$$\n\\lambda_n=\\left(\\frac{n\\pi}{L}\\right)^2,\\qquad X_n(x)=\\sin\\frac{n\\pi x}{L},\\qquad n=1,2,\\dots\n$$\n\n（$\\lambda\\le0$ 时只有零解，不能给出非平凡解。）时间因子满足 $T_n'+k\\lambda_nT_n=0$，故\n\n$$\nT_n(t)=e^{-k(n\\pi/L)^2t}.\n$$\n\n于是得到一列特解，叠加得\n\n$$\nu(x,t)=\\sum_{n=1}^\\infty b_ne^{-k(n\\pi/L)^2t}\\sin\\frac{n\\pi x}{L},\n$$\n\n其中系数由初始条件确定。在 $t=0$ 处要求\n\n$$\nf(x)=\\sum_{n=1}^\\infty b_n\\sin\\frac{n\\pi x}{L}.\n$$\n\n利用 $\\{\\sin(n\\pi x/L)\\}$ 在 $L^2(0,L)$ 中的正交性（$\\int_0^L\\sin\\frac{n\\pi x}{L}\\sin\\frac{m\\pi x}{L}dx=\\frac L2\\delta_{nm}$），得\n\n$$\nb_n=\\frac2L\\int_0^L f(x)\\sin\\frac{n\\pi x}{L}\\,dx.\n$$\n\n**级数解何时是经典解？** 对每个 $t>0$，因子 $e^{-k(n\\pi/L)^2t}$ 以指数速度衰减，因此对 $t\\ge t_0>0$ 的任意阶导数项都一致收敛，级数可以任意次逐项求导。于是形式级数在 $t>0$ 内自动是 $C^\\infty$ 解，并满足方程与边界条件。在 $t=0$ 处则不能指望逐项求导：此时光滑性由 $f$ 决定，$f$ 只需属于 $L^2(0,L)$，级数就按 $L^2$ 意义收敛到 $f$；若 $f$ 在 $[0,L]$ 上连续、分段 $C^1$ 且 $f(0)=f(L)=0$，则正弦级数一致收敛到 $f$，并且 $u$ 在 $[0,L]\\times[0,\\infty)$ 上连续；若还要求 $u$ 在 $t=0$ 处满足方程（相容性），则需要 $f''(0)=f''(L)=0$ 一类条件。对 $f\\in L^2$，$t\\downarrow0$ 时 $u(\\cdot,t)\\to f$ 在 $L^2$ 中成立，但未必逐点收敛；这正是热方程“$t>0$ 立即光滑化”的表现。\n\n**能量与衰减。** 对光滑解乘以 $u$ 并积分（或用级数直接计算）：\n\n$$\n\\frac12\\frac d{dt}\\int_0^Lu^2\\,dx=-k\\int_0^Lu_x^2\\,dx.\n$$\n\n由 Poincaré 不等式 $\\int_0^Lu_x^2\\ge(\\pi/L)^2\\int_0^Lu^2$（$u(0)=u(L)=0$），得\n\n$$\n\\|u(\\cdot,t)\\|_{L^2}\\le e^{-k(\\pi/L)^2t}\\|f\\|_{L^2}.\n$$\n\n所以热方程的解以指数速度衰减到 $0$，第一个特征模态衰减最慢。这也是“谱隙”最简单的例子：最小的特征值 $\\lambda_1=(\\pi/L)^2$ 决定长时间行为。\n\n**例：** 在 $(0,\\pi)$ 上取 $k=1$，$u(0,t)=u(\\pi,t)=0$，$u(x,0)=\\sin x+3\\sin2x$。则\n\n$$\nu(x,t)=e^{-t}\\sin x+3e^{-4t}\\sin2x.\n$$\n\n验证：每一项都满足 $u_t=u_{xx}$（因为 $e^{-n^2t}\\sin(nx)$ 求一次 $t$ 导数为 $-n^2e^{-n^2t}\\sin(nx)$，求两次 $x$ 导数也是 $-n^2e^{-n^2t}\\sin(nx)$）；边界处 $\\sin(n\\cdot0)=\\sin(n\\pi)=0$；$t=0$ 时回到初值。\n\n## 波动方程与 Laplace 方程的分离变量\n\n**波动方程** $u_{tt}=c^2u_{xx}$ 在 $(0,L)$ 上带齐次 Dirichlet 边界条件。设 $u=X(x)T(t)$，得\n\n$$\nX''+\\lambda X=0,\\quad X(0)=X(L)=0;\\qquad T''+c^2\\lambda T=0.\n$$\n\n特征函数与热方程相同：$X_n=\\sin(n\\pi x/L)$，$\\lambda_n=(n\\pi/L)^2$。时间因子为\n\n$$\nT_n(t)=A_n\\cos(\\omega_nt)+B_n\\sin(\\omega_nt),\\qquad \\omega_n=\\frac{n\\pi c}{L}.\n$$\n\n因此\n\n$$\nu(x,t)=\\sum_{n=1}^\\infty\\Bigl(A_n\\cos\\omega_nt+B_n\\sin\\omega_nt\\Bigr)\\sin\\frac{n\\pi x}{L}.\n$$\n\n由初始条件 $u(x,0)=f(x)$、$u_t(x,0)=g(x)$ 得\n\n$$\nA_n=\\frac2L\\int_0^Lf(x)\\sin\\frac{n\\pi x}{L}\\,dx,\\qquad\nB_n=\\frac{2}{L\\omega_n}\\int_0^Lg(x)\\sin\\frac{n\\pi x}{L}\\,dx.\n$$\n\n每一项是驻波（normal mode），频率 $\\omega_n$ 是基频 $\\pi c/L$ 的整数倍；叠加体现弦振动的谐波结构。与热方程不同，波动方程的时间因子不衰减；级数解的时间方向正则性与初始位移、初始速度的光滑性以及端点相容性条件（如 $f(0)=f(L)=0$、$g(0)=g(L)=0$）密切相关。若只假设 $f\\in L^2$、$g\\in H^{-1}$，级数在弱意义下定义解；经典 $C^2$ 解需要更强的条件。对 $f\\in C^2$、$g\\in C^1$ 且满足相容性条件，可以证明级数在适当意义下一致收敛并可逐项求导两次。能量\n\n$$\nE(t)=\\frac12\\int_0^L\\bigl(u_t^2+c^2u_x^2\\bigr)\\,dx\n$$\n\n在齐次边界条件下守恒（上一课的练习）；它也可用 Fourier 系数写成 $E(t)=\\frac L4\\sum_n\\omega_n^2(A_n^2+B_n^2)$。\n\n**Laplace 方程在矩形上。** 设 $\\Omega=(0,a)\\times(0,b)$，求调和函数 $u$ 满足 $u=0$ 在 $x=0$、$x=a$、$y=0$ 三条边上，$u(x,b)=g(x)$ 在顶边上。分离变量 $u=X(x)Y(y)$ 得 $X''+\\lambda X=0$、$X(0)=X(a)=0$，所以 $X_n=\\sin(n\\pi x/a)$、$\\lambda_n=(n\\pi/a)^2$；$Y''-\\lambda_nY=0$，$Y(0)=0$，故 $Y_n(y)=\\sinh(n\\pi y/a)$。叠加\n\n$$\nu(x,y)=\\sum_{n=1}^\\infty b_n\\sinh\\frac{n\\pi y}{a}\\sin\\frac{n\\pi x}{a}.\n$$\n\n在 $y=b$ 处需要 $\\sum b_n\\sinh(n\\pi b/a)\\sin(n\\pi x/a)=g(x)$，故\n\n$$\nb_n=\\frac{2}{a\\sinh(n\\pi b/a)}\\int_0^ag(x)\\sin\\frac{n\\pi x}{a}\\,dx.\n$$\n\n于是\n\n$$\nu(x,y)=\\sum_{n=1}^\\infty b_n\\frac{\\sinh(n\\pi y/a)}{\\sinh(n\\pi b/a)}\\sin\\frac{n\\pi x}{a}.\n$$\n\n每个调和项满足 $\\Delta u=0$；边界条件由 $g$ 的正弦展开保证。若 $g$ 连续、分段 $C^1$ 且 $g(0)=g(a)=0$，则可以证明（利用正弦级数的一致收敛与 $\\sinh(n\\pi y/a)/\\sinh(n\\pi b/a)$ 的指数因子估计）级数在矩形闭包上一致收敛；一般 $g\\in L^2$ 时在 $L^2$ 意义下收敛，内部由调和函数的正则性变得光滑。注意这里出现了双曲正弦 $\\sinh$：矩形问题不是振动，而是“静态平衡”，解在 $y$ 方向呈指数增长/衰减；$\\sinh(n\\pi b/a)$ 在分母上，保证公式在 $y=b$ 处匹配 $g$。\n\n**其他区域。** 圆盘、扇形、圆柱等区域可以用极坐标或其他曲线坐标分离变量；例如圆盘上的 Laplace 方程在极坐标下分离，得到径向的 Euler 方程与角向的三角函数，边界条件给出 Bessel 函数的零点作为特征值。对于一般区域，分离变量通常失效，需要数值方法、变分方法或共形映射（二维）。这就是为什么 Fourier 方法是一类“可解模型”的工具，而不是万能钥匙。\n\n## Fourier 级数：收敛与求导\n\n**Fourier 级数。** 设 $f$ 在 $[-L,L]$ 上可积（或 $L^2$）。它的 Fourier 级数为\n\n$$\nf(x)\\sim\\frac{a_0}2+\\sum_{n=1}^\\infty\\Bigl(a_n\\cos\\frac{n\\pi x}{L}+b_n\\sin\\frac{n\\pi x}{L}\\Bigr),\n$$\n\n其中\n\n$$\na_n=\\frac1L\\int_{-L}^Lf(x)\\cos\\frac{n\\pi x}{L}\\,dx,\\quad\nb_n=\\frac1L\\int_{-L}^Lf(x)\\sin\\frac{n\\pi x}{L}\\,dx.\n$$\n\n复形式为 $f(x)\\sim\\sum_{n\\in\\mathbb Z}c_ne^{in\\pi x/L}$，$c_n=\\frac1{2L}\\int_{-L}^Lf(x)e^{-in\\pi x/L}dx$。Parseval 等式为\n\n$$\n\\frac1{2L}\\int_{-L}^L|f(x)|^2\\,dx=\\sum_{n\\in\\mathbb Z}|c_n|^2,\n$$\n\n对 $f\\in L^2(-L,L)$ 成立；它说明 Fourier 系数映射是 $L^2$ 到 $\\ell^2(\\mathbb Z)$ 的等距同构。正弦级数则有 $\\frac2L\\int_0^Lf^2=\\sum b_n^2$（$f\\in L^2(0,L)$）。\n\n**收敛性。** 教科书中最常用的定理是 Dirichlet–Jordan 定理：若 $f$ 在 $[-L,L]$ 上分段 $C^1$（即分段连续可导，每段有有限极限），则 Fourier 级数在每点 $x$ 收敛于\n\n$$\n\\frac{f(x^+)+f(x^-)}2,\n$$\n\n其中 $f(x^\\pm)$ 是左右极限，并取周期延拓（两端 $x=\\pm L$ 处取平均）。因此：\n\n- 在连续点，级数收敛于 $f(x)$；\n- 在跳跃点，级数收敛于左右极限的平均值；例如方波的 Fourier 级数在跳跃处收敛到 $\\frac12$，而不是 $0$ 或 $1$；\n- 若 $f$ 连续、分段 $C^1$ 且 $f(-L)=f(L)$（周期相容），则收敛是一致的；对正弦级数，相应条件是 $f$ 在 $[0,L]$ 连续、分段 $C^1$、$f(0)=f(L)=0$；\n- 若级数在某区间一致收敛，则可以逐项积分；要逐项求导，需要导数级数一致收敛，或对 $f$ 有更强的正则性（例如 $C^1$ 且 Fourier 系数可和，或 $C^2$ 使系数绝对可和）。\n\n**系数衰减。** 分部积分给出：若 $f$ 是 $C^1$ 周期函数，则其 Fourier 系数为 $O(1/n)$；若 $f$ 是 $C^2$ 周期函数，则系数为 $O(1/n^2)$，从而 $\\sum|c_n|<\\infty$，由 Weierstrass M 判别法，Fourier 级数绝对一致收敛。一般地，$f$ 越光滑，系数衰减越快；但即使 $f$ 连续且分段 $C^1$，系数只是 $O(1/n)$，不足以保证绝对收敛，却仍能由 Dirichlet–Jordan 定理保证一致收敛（在满足上述条件时）。对正弦级数，上述热方程级数在 $t>0$ 的任意闭区间上可以被指数因子 $e^{-k(n\\pi/L)^2t}$ 压住高阶导数项，所以不需要 $f$ 很光滑就能保证 $u$ 在 $t>0$ 时 $C^\\infty$。\n\n**两个警告。** 第一，Fourier 级数未必在每点收敛，收敛定理需要条件（分段 $C^1$、单调、Dini 条件等）；$L^2$ 收敛并不意味着逐点收敛，但 $L^2$ 函数必可测、Fourier 级数在 $L^2$ 中收敛到 $f$。第二，逐项求导不能想当然：即使 Fourier 级数一致收敛，导数级数也可能发散（例如 $f(x)=\\sum_{n=1}^\\infty\\frac{\\sin(nx)}{n^2}$ 一致收敛，但导数级数 $\\sum\\cos(nx)/n$ 在 $x=0$ 处发散）。对 PDE 的级数解，必须在 $t>0$ 的紧子区域上逐项求导后再令 $t\\to0$，不能直接把 $t=0$ 处的逐项求导当作合法步骤。\n\n## 弱解、Sobolev 空间与变分方法\n\n**为什么需要弱解。** 经典解要求 $u$ 有足够多的连续导数，这对初值、边界条件与区域边界的光滑性提出了很强要求：激波、角点、间断初值、奇异源（点电荷、集中力）都会使经典解不存在或不够用。弱解的想法是把方程乘以“测试函数”并分部积分，把导数从 $u$ 移到测试函数上，只要求较弱的可积性。这样，间断解、奇异源与低正则初值都可以纳入统一框架。\n\n**分布。** 设 $\\Omega\\subseteq\\mathbb R^n$ 是开集，$C_c^\\infty(\\Omega)$ 是紧支集光滑函数（测试函数）空间，其上的连续线性泛函称为分布（distribution）。分布 $T$ 的导数由\n\n$$\n\\langle\\partial^\\alpha T,\\varphi\\rangle=(-1)^{|\\alpha|}\\langle T,\\partial^\\alpha\\varphi\\rangle\n$$\n\n定义；Dirac 分布 $\\delta_a$ 满足 $\\langle\\delta_a,\\varphi\\rangle=\\varphi(a)$。这样，$\\delta$ 有了“导数”，也可以成为方程右端。三维空间中，函数 $\\frac1{4\\pi|x|}$ 满足\n\n$$\n-\\Delta\\Bigl(\\frac1{4\\pi|x|}\\Bigr)=\\delta_0\n$$\n\n（分布意义下），它是 Laplace 算子的基本解；点电荷的势正是这个奇异但分布意义下可用的对象。\n\n**弱形式：一维 Poisson 方程。** 考虑 $-u''=f$ 于 $(0,1)$，$u(0)=u(1)=0$。取测试函数 $v\\in C_c^\\infty(0,1)$，方程两边乘 $v$ 并积分，分部积分得\n\n$$\n\\int_0^1u'v'\\,dx=\\int_0^1fv\\,dx.\n$$\n\n注意边界项因 $v$ 在端点附近为零而消失。把这作为弱形式：求 $u\\in H^1_0(0,1)$，使上式对一切 $v\\in H^1_0(0,1)$ 成立（$C_c^\\infty$ 在 $H^1_0$ 中稠密，故只需对检验函数验证）。\n\n**Sobolev 空间。** 设 $1\\le p<\\infty$，$k$ 为非负整数。$W^{k,p}(\\Omega)$ 是 $L^p(\\Omega)$ 中弱导数 $\\partial^\\alpha u$（$|\\alpha|\\le k$）都属于 $L^p(\\Omega)$ 的函数构成的空间，范数为 $\\|u\\|_{W^{k,p}}=\\bigl(\\sum_{|\\alpha|\\le k}\\int_\\Omega|\\partial^\\alpha u|^p\\bigr)^{1/p}$；当 $p=2$ 时记 $H^k(\\Omega)=W^{k,2}(\\Omega)$，它是 Hilbert 空间。$H^1_0(\\Omega)$ 是 $C_c^\\infty(\\Omega)$ 在 $H^1$ 范数下的闭包；在边界足够光滑的区域上，它是 $H^1(\\Omega)$ 中边界值（迹）为零的函数构成的空间。$H^1$ 中的函数只要求“一阶弱导数平方可积”，远比 $C^1$ 宽松；一维情形 $H^1(0,1)$ 的函数是绝对连续的（模掉零测集意义下），并嵌入 $C^{0,1/2}([0,1])$。高维情形 Sobolev 嵌入给出不同的连续性与可积性：例如 $H^1$ 在二维不一定有界，在三维嵌入 $L^6$；这些结论是椭圆正则性与弱解理论的工具。\n\n**存在性与唯一性：Lax–Milgram。** 对 $-u''=f$（$f\\in L^2$），弱形式中的双线性型 $a(u,v)=\\int_0^1u'v'$ 在 $H^1_0(0,1)$ 上连续、强制（由 Poincaré 不等式 $a(v,v)\\ge\\pi^2\\|v\\|_{L^2}^2$），右端 $v\\mapsto\\int fv$ 是有界线性泛函。由 Lax–Milgram 定理，存在唯一的弱解 $u\\in H^1_0$。更一般地，对 $-\\Delta u=f$ 于有界区域 $\\Omega$、$u|_{\\partial\\Omega}=0$，弱形式为\n\n$$\n\\int_\\Omega\\nabla u\\cdot\\nabla v\\,dx=\\int_\\Omega fv\\,dx\\qquad\\forall v\\in H^1_0(\\Omega),\n$$\n\n在 $H^1_0$ 上同样由 Poincaré 不等式获得强制性与存在唯一性。若 $f\\in L^2$ 且边界光滑（或 $\\Omega$ 为凸多边形），椭圆正则性给出 $u\\in H^2(\\Omega)\\cap H^1_0(\\Omega)$；在更强条件下 $u$ 是经典解。一维情形：若 $f\\in L^2$，则 $u\\in H^2\\cap H^1_0\\subset C^1$，且 $-u''=f$ 几乎处处；若 $f$ 连续，则 $u\\in C^2$，弱解就是经典解。这说明“弱解”不是“近似解”，而是把解的概念扩大到更自然的函数空间；在正则性允许时，它与经典解一致。\n\n**解的正则性。** 弱解的光滑性取决于 $f$、边界与区域：$f\\in H^k$、边界光滑时，$u\\in H^{k+2}$；对多边形区域，凹角会导致奇性（例如 $L$ 形区域上的解在角点附近不再属于 $H^2$），这正是有限元方法中需要局部加密网格的原因。高维中 $H^2$ 未必连续（$n\\ge4$ 时不行），所以“弱解”可能确实不是连续函数；这说明 Sobolev 空间的选取要与维数、方程类型和边界正则性匹配。这些是椭圆型 PDE 理论的核心主题，本课只作导览。\n\n**变分方法。** 对 Poisson 方程，弱解也可以刻画为能量泛函\n\n$$\nJ(v)=\\frac12\\int_\\Omega|\\nabla v|^2\\,dx-\\int_\\Omega fv\\,dx,\\qquad v\\in H^1_0(\\Omega)\n$$\n\n的极小点：$J$ 的 Euler–Lagrange 方程正是 $-\\Delta u=f$ 的弱形式（对 $v\\in H^1_0$ 求变分得 $\\int\\nabla u\\cdot\\nabla v-\\int fv=0$）。$J$ 严格凸，且由 Poincaré 不等式与 $f\\in H^{-1}$ 强制、下半连续；“直接方法”取极小化序列，利用 $H^1_0$ 的自反性取弱收敛子列，再用 Rellich–Kondrachov 紧嵌入与弱下半连续性得到极小点。这种把 PDE 化为变分问题、再用泛函分析求极小的方法，是椭圆型方程、弹性力学与最优化的共同基础。对热方程与波动方程，弱解的函数空间分别是 $L^2(0,T;H^1_0)$（并要求 $u_t\\in L^2(0,T;H^{-1})$）与 $C([0,T];H^1_0)\\cap C^1([0,T];L^2)$ 等；方程要在这些空间中按分布或对偶意义理解。完整的 Galerkin 方法、先验估计与紧性论证属于后续课程。\n\n**非线性与弱解的困难。** 对于非线性方程，弱解可能不唯一；例如无粘 Burgers 方程 $u_t+uu_x=0$ 的弱解在激波处需要附加熵条件才能选出物理相关的解。粘性消失、补偿紧性、熵解等理论是高阶内容。本课只强调一点：弱解框架极大地扩展了“解”的范围，但也带来了唯一性、稳定性与正则性的新问题，不能把线性椭圆方程的 Lax–Milgram 结论无条件推广到所有方程。\n\n## 例题\n\n### 例 1：热方程的具体级数解\n\n在 $(0,\\pi)$ 上解\n\n$$\nu_t=u_{xx},\\qquad u(0,t)=u(\\pi,t)=0,\\qquad u(x,0)=\\sin x+3\\sin2x.\n$$\n\n**解。** 特征值为 $\\lambda_n=n^2$，特征函数 $\\sin(nx)$。设 $u=\\sum_{n\\ge1}b_ne^{-n^2t}\\sin(nx)$，由 $t=0$ 得\n\n$$\n\\sum b_n\\sin(nx)=\\sin x+3\\sin2x.\n$$\n\n由正交性（或直接比较系数），$b_1=1$、$b_2=3$、其余 $b_n=0$。故\n\n$$\nu(x,t)=e^{-t}\\sin x+3e^{-4t}\\sin2x.\n$$\n\n验证：每一项 $e^{-n^2t}\\sin(nx)$ 都满足 $u_t=u_{xx}$；$x=0,\\pi$ 时 $\\sin(nx)=0$；$t=0$ 时回到初值。由 Parseval 等式，$\\|u(\\cdot,t)\\|_{L^2}^2=\\frac\\pi2(e^{-2t}+9e^{-8t})$，确实以指数速度衰减。\n\n### 例 2：矩形上的 Laplace 边值问题\n\n在 $\\Omega=(0,\\pi)\\times(0,\\pi)$ 上求调和函数 $u$，满足 $u=0$ 于 $x=0$、$x=\\pi$、$y=0$，且 $u(x,\\pi)=\\sin x+2\\sin2x$。\n\n**解。** 由通式（$a=b=\\pi$）：\n\n$$\nu(x,y)=\\sum_{n=1}^\\infty b_n\\frac{\\sinh(ny)}{\\sinh(n\\pi)}\\sin(nx),\n$$\n\n其中 $b_n$ 是 $g(x)=\\sin x+2\\sin2x$ 的正弦系数：$b_1=1$、$b_2=2$、其余为 $0$。故\n\n$$\nu(x,y)=\\frac{\\sinh y}{\\sinh\\pi}\\sin x+\\frac{2\\sinh(2y)}{\\sinh(2\\pi)}\\sin2x.\n$$\n\n验证：每一项 $\\sinh(ny)\\sin(nx)$ 满足 $\\Delta u=\\partial_{xx}u+\\partial_{yy}u=-n^2\\sinh(ny)\\sin(nx)+n^2\\sinh(ny)\\sin(nx)=0$；在 $y=0$ 处 $\\sinh0=0$；在 $x=0,\\pi$ 处 $\\sin(nx)=0$；在 $y=\\pi$ 处回到 $\\sin x+2\\sin2x$。由最大值原理，这个有界区域上的 Dirichlet 问题若有界连续解则唯一，故上述级数就是唯一解。\n\n### 例 3：为什么 $t>0$ 时可以逐项求导\n\n考虑\n\n$$\nu(x,t)=\\sum_{n=1}^\\infty\\frac1{n^2}e^{-n^2t}\\sin(nx),\\qquad x\\in[0,\\pi],\\ t>0.\n$$\n\n证明对每个 $t>0$，$u$ 是 $C^\\infty$ 的，并满足 $u_t=u_{xx}$。\n\n**解。** 任取 $t_0>0$，考虑 $t\\ge t_0$、$x\\in[0,\\pi]$。对 $j,k\\ge0$，第 $n$ 项求 $j$ 次 $t$ 导数、$k$ 次 $x$ 导数后含因子 $n^{k-2}$ 与 $e^{-n^2t}\\cdot n^{2j}$ 的估计，绝对值不超过\n\n$$\nC_{j,k}n^{k-2+2j}e^{-n^2t_0}.\n$$\n\n因为指数因子 $e^{-n^2t_0}$ 比任意多项式衰减得更快，级数 $\\sum_nn^{k-2+2j}e^{-n^2t_0}$ 收敛。由 Weierstrass M 判别法，所有导数级数在 $[0,\\pi]\\times[t_0,\\infty)$ 上一致收敛；故 $u$ 在 $(0,\\pi)\\times(0,\\infty)$ 上 $C^\\infty$，且可以逐项求导。逐项计算得\n\n$$\nu_t=\\sum_{n=1}^\\infty(-e^{-n^2t}\\sin(nx)),\\qquad\nu_{xx}=\\sum_{n=1}^\\infty(-e^{-n^2t}\\sin(nx)),\n$$\n\n二者相等；边界处 $\\sin(n\\cdot0)=\\sin(n\\pi)=0$。$t=0$ 时级数为 $\\sum\\sin(nx)/n^2$，它一致收敛（因为 $\\sum1/n^2<\\infty$）到一个连续函数，但在 $t=0$ 处不能逐项求导两次；这与“$f$ 连续、$f(0)=f(\\pi)=0$ 时正弦级数一致收敛，而 $t>0$ 后解立即光滑”的规律一致。\n\n## 常见误区\n\n- **把分离变量得到的级数直接当作经典解。** 必须验证级数及其所需阶数的导数收敛，并检查初始/边界相容性；$t=0$ 处的逐项求导一般不合法，只有 $t>0$ 的紧子区域上可由指数衰减保证。\n- **以为 Fourier 级数总在每点收敛到 $f$。** Dirichlet–Jordan 定理给出的是收敛到左右极限的平均值；连续是充分条件而非必要条件，$L^2$ 收敛也不意味着逐点收敛。\n- **以为 Fourier 级数可以随意逐项求导。** $\\sum\\sin(nx)/n^2$ 一致收敛，但导数级数 $\\sum\\cos(nx)/n$ 在 $0$ 处发散；逐项求导需要导数级数一致收敛或更强的正则性。\n- **忽略 Fourier 系数衰减与光滑性的关系。** $C^1$ 周期函数的系数为 $O(1/n)$，$C^2$ 周期函数为 $O(1/n^2)$；光滑性越差，系数衰减越慢，级数解在 $t=0$ 附近越“粗糙”。\n- **把 $L^2$ 初值对应的热方程解当成在 $t=0$ 连续或逐点收敛。** 对 $f\\in L^2$，只能保证 $u(\\cdot,t)\\to f$ 在 $L^2$ 中；$t>0$ 时解光滑，但 $t=0$ 处可能不连续甚至无定义。\n- **把热方程的级数解当成对所有 $t$ 都光滑。** 光滑化只对 $t>0$ 成立；$t=0$ 的正则性由初值决定；反向 $t<0$ 即使对光滑初值也可能不稳定（上一课的反向热方程反例）。\n- **认为弱解是“近似解”或“不如经典解”。** 弱解满足精确的积分恒等式；$f\\in L^2$ 时一维 Poisson 的弱解是 $H^2\\cap H^1_0$ 的精确解，$f$ 连续时就是经典解。弱解框架处理的是更一般的右端项、边界与区域。\n- **忘记 $H^1_0$ 与边界条件。** $H^1_0$ 是 $C_c^\\infty$ 的闭包，在光滑区域上对应零迹；$H^1$ 中的函数不必在边界取零。弱形式中的边界条件通过测试函数空间与解空间共同体现，不能只写在方程外面。\n- **以为所有弱解都唯一或都满足最大值原理。** 线性椭圆方程在 Lax–Milgram 条件下弱解唯一；非线性方程（如 Burgers）需要熵条件；最大值原理对一般弱解需要额外讨论。线性问题的良好性质不能无条件推广。\n- **认为分离变量法可以解决任意区域上的 PDE。** 它依赖区域与算子的可分离性；一般区域需要使用数值方法、变分方法、共形映射（二维）等工具。圆盘用极坐标与 Bessel 函数，矩形用三角函数；这是“可解模型”的特殊性。\n- **把 Gibbs 现象当作级数不收敛。** 方波的 Fourier 级数在跳跃点收敛到平均值（约 $0.5$），但在跳跃附近部分和出现过冲（约 $9\\%$），这叫 Gibbs 现象；它不违背逐点收敛定理。\n\n## 从可解模型到一般理论\n\n本课以分离变量为主线，把热方程、波动方程与 Laplace 方程的边值问题化为特征值问题与 Fourier 展开；Fourier 级数的收敛与逐项求导条件，对应着 PDE 解的相容性、正则性与能量衰减。随后我们看到：经典解对正则性的要求过高，弱解通过分部积分把问题放入 Sobolev 空间，Lax–Milgram 定理、椭圆正则性与变分方法给出存在、唯一与稳定性，而非线性方程则需要熵条件等更精细的工具。\n\n这是一份导览，而不是完整的 PDE 理论：我们没有证明 Lax–Milgram 定理、Sobolev 嵌入、Rellich–Kondrachov 紧嵌入与椭圆正则性，也没有涉及高维波动方程、色散方程（如 Schrödinger 方程）、Navier–Stokes 方程与数值方法。进一步学习建议按以下路径：先读 Strauss 的入门教材巩固分离变量与 Fourier 方法；再读 Evans 前几章与 Brezis 的《Functional Analysis, Sobolev Spaces and Partial Differential Equations》学习 Sobolev 空间、弱解、椭圆正则性与变分方法；若要研究双曲守恒律或非线性 PDE，则需要专门的教材与论文。自检时请尝试回答：为什么热方程级数解在 $t>0$ 可以任意次逐项求导，而在 $t=0$ 不行？矩形 Laplace 问题的分母中为什么出现 $\\sinh(n\\pi b/a)$？弱形式中边界条件“藏”在哪里？为什么弱解可能不连续？如果这些问题都能用自己的话说明白，你已经完成了从“会算分离变量”到“理解弱解思想”的跨越。",
      "checks": [
        {
          "type": "single",
          "question": "在 $(0,\\pi)$ 上考虑热方程 $u_t=u_{xx}$，边界条件 $u(0,t)=u(\\pi,t)=0$，初值 $u(x,0)=\\sin3x$。则解为：",
          "options": [
            "$u(x,t)=e^{-3t}\\sin3x$",
            "$u(x,t)=e^{-9t}\\sin3x$",
            "$u(x,t)=e^{-t}\\sin3x$",
            "$u(x,t)=3e^{-9t}\\sin3x$"
          ],
          "answer": 1,
          "explanation": "分离变量 $u=e^{-n^2t}\\sin(nx)$，$n=3$ 时 $u=e^{-9t}\\sin3x$。验证：$u_t=-9e^{-9t}\\sin3x$，$u_{xx}=-9e^{-9t}\\sin3x$，两者相等；边界处 $\\sin(3\\cdot0)=\\sin(3\\pi)=0$；$t=0$ 时等于 $\\sin3x$。衰减率由特征值 $\\lambda_3=9$ 决定，而不是 $n=3$。",
          "id": "pde-2--check-1"
        },
        {
          "type": "multiple",
          "question": "下列哪些命题正确？",
          "options": [
            "若 $f$ 在 $[0,L]$ 上连续、分段 $C^1$ 且 $f(0)=f(L)=0$，则 $f$ 的正弦级数在 $[0,L]$ 上一致收敛于 $f$",
            "对任意 $f\\in L^2(0,L)$，热方程 $u_t=ku_{xx}$（齐次 Dirichlet 边界）的级数解在 $t>0$ 时是 $C^\\infty$ 的",
            "对全直线上的波动方程 $u_{tt}=c^2u_{xx}$，若初值具有紧支集，则能量 $E(t)=\\frac12\\int(u_t^2+c^2u_x^2)\\,dx$ 守恒",
            "任意区域上的任意偏微分方程都可以用分离变量法求解",
            "Fourier 级数一旦收敛，就可以在收敛区间上随意逐项求导"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "A 对：这是 Dirichlet–Jordan 定理的一致收敛情形（把 $f$ 作奇延拓后周期、连续、分段 $C^1$）。B 对：$t>0$ 时因子 $e^{-k(n\\pi/L)^2t}$ 使任意阶导数级数在 $[t_0,\\infty)$ 上一致收敛；对 $f\\in L^2$ 只需在 $t=0$ 按 $L^2$ 意义理解初值。C 对：上一课已证 $E'(t)=c^2\\int(u_tu_x)_x\\,dx=0$，紧支集使边界项消失。D 错：分离变量需要区域与算子的可分离性，一般区域需用数值方法、变分方法或共形映射等。E 错：逐项求导需要导数级数一致收敛或更强的正则性，例如 $\\sum\\sin(nx)/n^2$ 一致收敛但导数级数 $\\sum\\cos(nx)/n$ 在 $0$ 处发散。",
          "id": "pde-2--check-2"
        },
        {
          "type": "input",
          "question": "在 $(0,\\pi)$ 上，热方程 $u_t=u_{xx}$ 带齐次 Dirichlet 边界条件，初值 $u(x,0)=\\sin2x$。解可写成 $u(x,t)=e^{-\\lambda t}\\sin2x$，则 $\\lambda=$____。",
          "accepted": [
            "4",
            "4.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "$n=2$ 的特征值为 $\\lambda_2=(n\\pi/L)^2=2^2=4$（$L=\\pi$），故 $u=e^{-4t}\\sin2x$。验证：$u_t=-4e^{-4t}\\sin2x$，$u_{xx}=-4e^{-4t}\\sin2x$，满足方程。",
          "id": "pde-2--check-3"
        },
        {
          "type": "single",
          "question": "方程 $-u''=f$ 在 $(0,1)$ 上、边界条件 $u(0)=u(1)=0$ 的弱形式是：",
          "options": [
            "求 $u\\in H^1_0(0,1)$，使 $\\int_0^1u'v'\\,dx=\\int_0^1fv\\,dx$ 对一切 $v\\in H^1_0(0,1)$ 成立",
            "求 $u\\in H^1_0(0,1)$，使 $\\int_0^1uv\\,dx=\\int_0^1f'v\\,dx$ 对一切 $v\\in H^1_0(0,1)$ 成立",
            "求 $u\\in C^2[0,1]$，使 $u''=f$ 且 $u(0)=u(1)=0$",
            "求 $u\\in H^1_0(0,1)$，使 $\\int_0^1u'v'\\,dx=\\int_0^1f'v'\\,dx$ 对一切 $v\\in H^1_0(0,1)$ 成立"
          ],
          "answer": 0,
          "explanation": "把 $-u''=f$ 乘以测试函数 $v\\in C_c^\\infty(0,1)$ 并在 $(0,1)$ 上积分，分部积分得 $\\int_0^1u'v'\\,dx-\\bigl[u'v\\bigr]_0^1=\\int_0^1fv\\,dx$。由于 $v$ 在端点附近为零，边界项消失，得到 A；由 $C_c^\\infty$ 在 $H^1_0$ 中的稠密性与连续性，可把测试函数取遍 $H^1_0$。C 是经典形式，要求 $u\\in C^2$，对一般的 $f\\in L^2$ 或奇异右端项不适用，而且没有体现弱形式通过测试函数降低正则性要求的思想。B、D 的积分恒等式并非由分部积分得到，不是弱形式。",
          "id": "pde-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "在 $(0,\\pi)$ 上求解热方程初边值问题\n$$u_t=u_{xx},\\qquad u(0,t)=u(\\pi,t)=0,\\qquad u(x,0)=2\\sin x-\\sin3x,$$\n并验证所得解满足方程、边界条件与初始条件。",
          "hint": "每个 $e^{-n^2t}\\sin(nx)$ 都是满足方程与边界条件的特解；把初值写成这两个特解在 $t=0$ 时的线性组合，比较系数。",
          "solution": "对 $n=1,2,\\dots$，$u_n(x,t)=e^{-n^2t}\\sin(nx)$ 满足 $\\partial_tu_n=-n^2e^{-n^2t}\\sin(nx)=\\partial_{xx}u_n$，且 $u_n(0,t)=u_n(\\pi,t)=0$。由叠加原理，设\n$$u(x,t)=2e^{-t}\\sin x-e^{-9t}\\sin3x.$$\n验证：\n- 方程：$u_t=-2e^{-t}\\sin x+9e^{-9t}\\sin3x$，$u_{xx}=-2e^{-t}\\sin x+9e^{-9t}\\sin3x$，两者相等；\n- 边界：$x=0$ 与 $x=\\pi$ 时 $\\sin x=\\sin3x=0$；\n- 初值：$u(x,0)=2\\sin x-\\sin3x$。\n所以该函数就是所求解（齐次 Dirichlet 热方程初边值问题的解唯一，可由最大值原理或能量方法证明）。",
          "id": "pde-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在 $(0,\\pi)$ 上求解热方程 $u_t=u_{xx}$，边界条件 $u(0,t)=u(\\pi,t)=0$，初值 $u(x,0)=1$。写出级数解，并讨论：\n\n(1) $t=0$ 时级数在 $x\\in(0,\\pi)$ 与端点 $x=0,\\pi$ 处分别收敛到什么？\n(2) 对 $t>0$，级数是否光滑？\n(3) 为什么级数在 $[0,\\pi]$ 上不一致收敛（在 $t=0$ 时）？",
          "hint": "正弦系数 $b_n=\\frac2\\pi\\int_0^\\pi\\sin(nx)dx$。逐项积分得 $n$ 为奇数时 $b_n=\\frac4{n\\pi}$，偶数时为 $0$。把 $t=0$ 的级数看作 $[0,\\pi]$ 上常值函数 $1$ 的正弦级数（奇延拓后在端点有跳跃）。",
          "solution": "(1) 特征值为 $n^2$，特征函数 $\\sin(nx)$。设\n$$u(x,t)=\\sum_{n=1}^\\infty b_ne^{-n^2t}\\sin(nx).$$\n由初始条件，$b_n=\\frac2\\pi\\int_0^\\pi\\sin(nx)\\,dx=\\frac2\\pi\\cdot\\frac{1-(-1)^n}{n}$。当 $n$ 为奇数时 $b_n=\\frac4{n\\pi}$，当 $n$ 为偶数时 $b_n=0$。所以\n$$u(x,t)=\\sum_{k=0}^\\infty\\frac4{(2k+1)\\pi}e^{-(2k+1)^2t}\\sin\\bigl((2k+1)x\\bigr).$$\n在 $t=0$ 时，这是函数 $f(x)=1$（$0<x<\\pi$）的正弦级数。$f$ 的奇延拓在 $x=0$ 附近从 $-1$ 跳到 $1$，在 $x=\\pi$ 处也取值为 $0$ 并周期延拓；由 Dirichlet–Jordan 定理，级数在 $x\\in(0,\\pi)$ 收敛到 $1$，在 $x=0$ 与 $x=\\pi$ 处收敛到 $0$（跳跃点左右极限的平均值）。\n\n(2) 对每个 $t>0$，取 $t_0>0$ 使 $t\\ge t_0$；$k$ 次求导后第 $n$ 项带有因子 $n^{k}e^{-n^2t_0}$，级数 $\\sum_nn^ke^{-n^2t_0}$ 收敛，故由 M 判别法，所有导数级数在 $[0,\\pi]\\times[t_0,\\infty)$ 上一致收敛。因此 $u$ 在 $(0,\\pi)\\times(0,\\infty)$ 上 $C^\\infty$，且满足 $u_t=u_{xx}$。\n\n(3) 若级数在 $[0,\\pi]$ 上一致收敛，其和函数应连续；但 $t=0$ 时和函数在 $(0,\\pi)$ 为 $1$、在端点 $0,\\pi$ 为 $0$，不连续。所以 $t=0$ 时级数不一致收敛（在端点附近出现 Gibbs 现象：部分和过冲约 $9\\%$）。但对每个固定的 $t>0$，级数一致且光滑；这正是热方程 $t>0$ 立即光滑化的具体表现。",
          "id": "pde-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "考虑 $-u''=\\delta_{1/2}$ 于 $(0,1)$，$u(0)=u(1)=0$，其中 Dirac 分布 $\\delta_{1/2}$ 对测试函数 $v$ 的作用为 $\\langle\\delta_{1/2},v\\rangle=v(1/2)$。\n\n(1) 写出该问题的弱形式；\n(2) 求弱解 $u$，并证明它属于 $H^1_0(0,1)$；\n(3) 说明它为什么不是经典解。",
          "hint": "在 $x=1/2$ 两侧分别解 $-u''=0$，利用 $u$ 在 $x=1/2$ 连续、$u(0)=u(1)=0$，以及导数跳跃条件 $u'(1/2^+)-u'(1/2^-)=-1$ 来确定。或者直接对 $u(x)=\\frac12\\min(x,1-x)$ 计算 $\\int_0^1u'v'$。",
          "solution": "(1) 弱形式：求 $u\\in H^1_0(0,1)$，使\n$$\\int_0^1u'(x)v'(x)\\,dx=v\\bigl(\\tfrac12\\bigr)\\qquad\\forall v\\in H^1_0(0,1)$$\n（由 $C_c^\\infty(0,1)$ 的稠密性，只需对 $v\\in C_c^\\infty(0,1)$ 验证，再延拓到 $H^1_0$）。\n\n(2) 在 $(0,1/2)$ 与 $(1/2,1)$ 上 $u''=0$，$u$ 是分段线性函数。由 $u(0)=u(1)=0$ 与 $u$ 在 $x=1/2$ 连续，设\n$$u(x)=\\begin{cases}c\\,x,&0\\le x\\le\\frac12,\\\\ c(1-x),&\\frac12\\le x\\le1.\\end{cases}$$\n对 $v\\in C_c^\\infty(0,1)$ 分部积分（注意 $v(0)=v(1)=0$）：\n$$\\int_0^1u'v'\\,dx=\\int_0^{1/2}c\\,v'\\,dx+\\int_{1/2}^1(-c)\\,v'\\,dx=2c\\cdot v\\bigl(\\tfrac12\\bigr).$$\n因此 $2c=1$，即 $c=\\frac12$，于是\n$$u(x)=\\begin{cases}\\frac x2,&0\\le x\\le\\frac12,\\\\ \\frac{1-x}2,&\\frac12\\le x\\le1.\\end{cases}$$\n$u$ 连续、分段 $C^1$，且 $u'=\\frac12$ 于 $(0,1/2)$、$u'=-\\frac12$ 于 $(1/2,1)$，故 $u$ 绝对连续、$u'\\in L^2(0,1)$，且 $u(0)=u(1)=0$，所以 $u\\in H^1_0(0,1)$。由稠密性，弱形式对一切 $v\\in H^1_0$ 成立。\n\n(3) 经典解要求 $u\\in C^2$ 且 $-u''=\\delta_{1/2}$ 作为函数方程成立；但 $\\delta_{1/2}$ 不是函数，且上面的 $u$ 在 $x=1/2$ 处一阶导数从 $\\frac12$ 跳到 $-\\frac12$（$u''=-\\delta_{1/2}$ 在分布意义下成立），因此 $u\\notin C^1$，更不是 $C^2$。它是有界区域上点源（如集中力、点电荷）对应的 Green 函数型弱解：在源点以外调和，在源点处满足跳跃条件与分布的配对。这说明弱解框架可以处理经典框架无法容纳的奇异源，而且这里的弱解是精确的（并不只是近似解）；由 Lax–Milgram 定理，它也是该弱形式的唯一解。",
          "id": "pde-2--exercise-3"
        }
      ],
      "takeaways": [
        "分离变量把线性 PDE 化为特征值问题与时间 ODE；热方程与波动方程的 Dirichlet 特征函数都是 $\\sin(n\\pi x/L)$，Laplace 在矩形上则出现 $\\sinh$ 因子。",
        "热方程级数在 $t>0$ 由指数因子保证任意阶逐项求导与光滑化；$t=0$ 的正则性由初值决定，对 $L^2$ 初值只在 $L^2$ 中收敛。",
        "波动方程的解是驻波叠加，频率为基频整数倍；能量在齐次边界/紧支集条件下守恒；经典解需要相容性与正则性条件。",
        "Fourier 级数的收敛由 Dirichlet–Jordan 定理给出（跳跃点收敛到左右极限平均）；逐项求导需要导数级数一致收敛或更强的光滑性，系数衰减与正则性直接相关。",
        "弱形式通过分部积分把导数移到测试函数上，把问题放入 $H^1_0$ 等 Sobolev 空间；Lax–Milgram 定理给出线性椭圆问题弱解的存在唯一性，变分方法把它化为能量泛函的极小问题。"
      ],
      "furtherReading": [
        {
          "title": "Partial Differential Equations",
          "author": "Lawrence C. Evans",
          "note": "相关章节覆盖特征线、四类经典方程、Sobolev 空间与弱解；椭圆正则性与变分方法的内容是后续学习的标准参考。"
        },
        {
          "title": "Partial Differential Equations: An Introduction",
          "author": "Walter A. Strauss",
          "note": "分离变量、Fourier 级数与经典方程的入门教材，计算与例子丰富，适合与讲义同步练习。"
        },
        {
          "title": "Functional Analysis, Sobolev Spaces and Partial Differential Equations",
          "author": "Haim Brezis",
          "note": "系统讲解 Sobolev 空间、Lax–Milgram 定理、弱解与椭圆正则性；适合在完成本课后进入严格的弱解理论。"
        }
      ]
    },
    {
      "id": "differential-geometry-1",
      "courseId": "differential-geometry",
      "order": 1,
      "title": "曲线、曲面与曲率",
      "summary": "从弧长参数出发，用 Frenet 标架定义曲线的曲率与挠率，再用第一、第二基本形式和形状算子定义曲面的高斯曲率与平均曲率；核心是 Gauss 绝妙定理所揭示的内蕴曲率与外在弯曲之别。",
      "estimatedMinutes": 60,
      "objectives": [
        "能在弧长参数与一般参数下计算曲线的曲率与挠率，并判断曲线是否为平面曲线。",
        "能计算曲面的第一、第二基本形式、形状算子、主曲率、高斯曲率与平均曲率。",
        "能解释 Gauss 绝妙定理，区分内蕴量与外在量，并判断给定曲面是否可能局部等距。",
        "能识别曲率计算中的参数化、定向与符号约定等常见错误。"
      ],
      "content": "## 曲线为什么需要曲率与挠率\n\n直线是最简单的曲线：方向不变。圆周比直线多了一个“转弯”的信息，而空间中的曲线还会“扭出平面”。微积分能计算速度和加速度，但加速度的大小依赖参数化快慢，不是曲线本身的性质。我们希望找到与参数无关、只由形状决定的量。曲率衡量“转弯的剧烈程度”，挠率衡量“偏离平面的程度”；它们正是曲线论的主角。\n\n本课约定：曲线 $\\gamma:I\\to\\mathbb R^3$ 光滑且 $\\gamma'(t)\\ne0$，称为正则曲线。\n\n## 曲线的曲率与挠率\n\n先回忆弧长。若 $\\gamma$ 定义在 $[a,b]$ 上，弧长为\n$$\nL=\\int_a^b|\\gamma'(t)|\\,dt.\n$$\n只要 $\\gamma'\\ne0$，就可以用弧长 $s$ 重新参数化，使 $|\\gamma'(s)|=1$，称为**弧长参数**。此时 $T=\\gamma'(s)$ 是单位切向量，$T'=\\gamma''$ 与 $T$ 垂直；定义\n$$\n\\kappa(s)=|T'(s)|=|\\gamma''(s)|\\ge0,\\qquad N(s)=\\frac{T'(s)}{\\kappa(s)}\\quad(\\kappa>0),\n$$\n称 $\\kappa$ 为**曲率**，$N$ 为主法向量。再令 $B=T\\times N$ 为从法向量。对弧长参数，**Frenet–Serret 公式**为\n$$\nT'=\\kappa N,\\qquad N'=-\\kappa T+\\tau B,\\qquad B'=-\\tau N,\n$$\n其中 $\\tau$ 称为**挠率**。$\\kappa$ 是切向量转动的速率；$\\tau$ 是从法向量转动的速率，它量度曲线如何离开由 $T,N$ 张成的密切平面。\n\n对一般参数 $t$，不必先求弧长，可以直接计算\n$$\n\\kappa=\\frac{|\\gamma'\\times\\gamma''|}{|\\gamma'|^3},\\qquad\n\\tau=\\frac{\\det(\\gamma',\\gamma'',\\gamma''')}{|\\gamma'\\times\\gamma''|^2}\\quad(\\kappa>0).\n$$\n这两个公式对任意定向的光滑参数都成立。需要注意：$\\kappa$ 总非负；$\\tau$ 的符号依赖空间定向——把曲线作镜像反射会使 $\\tau$ 变号，而把参数方向反过来并不改变 $\\tau$。若 $\\kappa=0$，主法向量与挠率无处定义；直线没有“转弯方向”，也就没有挠率。若 $\\kappa>0$ 且 $\\tau\\equiv0$，则 $B'=0$，$B$ 是常向量，于是 $\\frac{d}{ds}\\langle\\gamma,B\\rangle=\\langle T,B\\rangle=0$，曲线落在与 $B$ 垂直的某个平面内；反过来，平面曲线与固定法向的内积为常数，故 $\\tau\\equiv0$。所以“挠率恒为零”正是“曲线是平面曲线”的解析表达。\n\n## 曲面：第一与第二基本形式\n\n曲面论把同样的想法提升到二维。设 $U\\subseteq\\mathbb R^2$ 为开集，参数化 $x:U\\to\\mathbb R^3$ 光滑、单射、逆映射连续，且 $x_u\\times x_v\\ne0$。在每一点 $p=x(u,v)$，切空间由 $x_u,x_v$ 张成，单位法向量\n$$\nn=\\frac{x_u\\times x_v}{|x_u\\times x_v|}.\n$$\n**第一基本形式**是切向量的内积：\n$$\nI=E\\,du^2+2F\\,dudv+G\\,dv^2,\\qquad E=\\langle x_u,x_u\\rangle,\\ F=\\langle x_u,x_v\\rangle,\\ G=\\langle x_v,x_v\\rangle.\n$$\n它决定曲面上的长度、夹角与面积：曲线 $\\gamma(t)=x(u(t),v(t))$ 的速率平方为 $E\\dot u^2+2F\\dot u\\dot v+G\\dot v^2$，面积元为 $\\sqrt{EG-F^2}\\,du\\,dv$。第一基本形式是曲面“内蕴几何”的全部信息——生活在曲面上的二维生物只靠测量长度就能得到它。\n\n**第二基本形式**描述曲面在法向的弯曲：\n$$\nII=e\\,du^2+2f\\,dudv+g\\,dv^2,\\qquad e=\\langle x_{uu},n\\rangle,\\ f=\\langle x_{uv},n\\rangle,\\ g=\\langle x_{vv},n\\rangle.\n$$\n它不是正定度量（$e,f,g$ 可正可负可零），而是法向加速度的度量。把法向量看作 Gauss 映射 $n:S\\to S^2$，其微分 $-dn_p:T_pS\\to T_pS$ 称为**形状算子** $S_p=-dn_p$（本课约定）。形状算子的特征值 $k_1,k_2$ 称为**主曲率**，对应的特征方向称为主方向；它们满足\n$$\nK=\\det S=\\frac{eg-f^2}{EG-F^2}=k_1k_2,\\qquad\nH=\\frac12\\operatorname{tr}S=\\frac{eG-2fF+gE}{2(EG-F^2)}=\\frac{k_1+k_2}{2},\n$$\n分别称为**高斯曲率**与**平均曲率**。这里第二式中的 $S$ 用到了 $I$ 的矩阵；直接看定义，$S$ 满足 $\\langle Sx_i,x_j\\rangle=II_{ij}$。\n\n法向的选取会改变符号：把 $n$ 换成 $-n$，则 $S$ 变成 $-S$，$k_1,k_2$ 与 $H$ 都变号，但 $K=k_1k_2$ 不变。这是曲率公式中最容易踩的约定坑：例如球面取外法向时 $S=-\\frac1R\\operatorname{id}$，$k_1=k_2=-\\frac1R$，$K=\\frac1{R^2}$，而 $H=-\\frac1R$；若取内法向或采用 $S=dn$ 的教材约定，$H$ 的符号就相反。$H=0$ 的曲面称为**极小曲面**（肥皂膜），此时 $k_1=-k_2$，$K=-k_1^2\\le0$，所以极小曲面的高斯曲率处处非正。\n\n## Gauss 绝妙定理：曲率是内蕴的\n\n对参数化曲面，可以直接计算\n$$\nK=\\frac{eg-f^2}{EG-F^2}.\n$$\n这看起来同时依赖第一与第二基本形式。但 **Gauss 绝妙定理（Theorema Egregium）** 说：$K$ 实际上只由第一基本形式及其一、二阶导数决定。证明思路是写出 Gauss 方程，把曲率张量的分量用 Christoffel 符号与 $E,F,G$ 的导数表示；这里不展开完整计算。它的意义是：高斯曲率是**内蕴曲率**，只靠曲面上的长度测量就能确定，与曲面如何嵌入 $\\mathbb R^3$ 无关。\n\n这也是“地图不可能既保长度又保角度”的深层原因：平面 $K=0$，球面 $K=1/R^2$，两者不能局部等距。反过来，圆柱面与平面局部等距（把圆柱剪开摊平），它们都有 $K=0$；但平均曲率不同，说明 $H$ 不是内蕴量。$K$ 为零的曲面也不必是平面：圆柱面、圆锥面（顶点外）以及可展曲面都是 $K=0$ 的例子。$K>0$ 时两个主曲率同号，曲面局部位于切平面一侧，例如球面与椭圆抛物面；$K<0$ 时两主曲率异号，切平面穿过曲面，例如马鞍面。$K=0$ 时至少一个主曲率为零；若 $K$ 在一个区域内恒为零，则该区域局部可展平（可展曲面），但单个抛物点并不保证附近等距于平面——例如标准环面上 $K=0$ 的圆周附近，曲率并不恒为零。\n\nGauss 映射还给出 $K$ 的直观：在 $p$ 附近取一小块面积为 $A$ 的区域，其法向量在 $S^2$ 上扫出带符号面积为 $A^*$，则 $K(p)=\\lim A^*/A$；若只取无符号面积，得到的是 $|K(p)|$。球面的 Gauss 映射把整个球面按 $1/R^2$ 的倍率放大面积；圆柱面的法向只落在赤道上，面积为零，因此 $K=0$。法向的翻转只改变定向，不改变面积倍率的绝对值。\n\n## 例题\n\n**例 1（圆与螺旋线）** 圆 $\\gamma(t)=(R\\cos t,R\\sin t,0)$ 的速度为 $R$，由平面性 $\\tau=0$；用弧长参数 $s=Rt$ 可得 $\\kappa=1/R$。更一般地，取螺旋线\n$$\n\\gamma(t)=(a\\cos t,a\\sin t,bt),\\qquad a,b>0.\n$$\n计算得 $|\\gamma'|=\\sqrt{a^2+b^2}$，\n$$\n\\gamma'\\times\\gamma''=(ab\\sin t,-ab\\cos t,a^2),\\qquad\n\\det(\\gamma',\\gamma'',\\gamma''')=ba^2.\n$$\n代入公式得\n$$\n\\kappa=\\frac{a}{a^2+b^2},\\qquad \\tau=\\frac{b}{a^2+b^2}.\n$$\n两者都是常数：螺旋线以恒定速率转弯并恒定地离开平面。令 $b\\to0$，得到圆，$\\kappa\\to1/a$、$\\tau\\to0$，与例 1 开头一致；令 $a\\to0$，螺线拉直，$\\kappa\\to0$。这个检验说明公式与特殊情况相容。\n\n**例 2（球面）** 半径 $R$ 的球面可参数化为\n$$\nx(u,v)=R(\\sin u\\cos v,\\sin u\\sin v,\\cos u),\n$$\n其中 $0<u<\\pi$、$0<v<2\\pi$。取外法向 $n=x/R$，则 $n_u=x_u/R$、$n_v=x_v/R$，所以对任意切向量 $w=ax_u+bx_v$ 都有 $dn(w)=w/R$。于是\n$$\nS=-dn=-\\frac1R\\operatorname{id},\\qquad k_1=k_2=-\\frac1R,\\qquad K=\\frac1{R^2},\\qquad H=-\\frac1R.\n$$\n这与 Gauss 映射按 $1/R^2$ 放大面积的直观一致。再次强调：$H$ 的负号来自本课的约定；$K>0$ 与约定无关。\n\n**例 3（图像曲面）** 对 $z=f(x,y)$，取上法向 $n=(-f_x,-f_y,1)/W$，$W=\\sqrt{1+f_x^2+f_y^2}$，则\n$$\nK=\\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}.\n$$\n以 $f=x^2-y^2$ 为例，在原点 $f_{xx}=2$、$f_{yy}=-2$、$f_{xy}=0$，故 $K=-4<0$，是马鞍点。这里 $H$ 的公式为\n$$\nH=\\frac{(1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}}{2(1+f_x^2+f_y^2)^{3/2}},\n$$\n在原点 $H=0$；注意这只是一点的 $H$，并不意味着该曲面是极小曲面。\n\n## 常见误区\n\n- **曲率可以用 $|\\gamma''|$ 直接算**：只有弧长参数下才成立；一般参数必须除以速度的相应幂次，或使用曲率公式。参数化快慢不改变曲率，错误使用 $|\\gamma''|$ 却会改变它。\n- **挠率的符号是“曲线本身”的**：$\\kappa\\ge0$ 无符号问题；$\\tau$ 的符号依赖空间定向。镜像反射使 $\\tau$ 变号，但把参数方向反过来不变。不同教材对 $\\tau$ 的 Frenet 公式符号约定也可能不同，引用时以本课公式为准。\n- **$K=0$ 就是平面**：错。圆柱面、圆锥面（顶点外）与可展曲面都有 $K=0$；$K=0$ 只说明该点至少有一个主曲率为零（抛物点）。若 $K$ 在某区域恒为零，才在该区域局部可展平；单个抛物点不保证局部等距于平面（如环面上 $K=0$ 的圆周附近）。\n- **第二基本形式是“另一个度量”**：不是。$II$ 不一定正定，它记录法向弯曲；$I$ 才是度量。\n- **平面与圆柱面不能局部等距**：错，剪开摊平就是局部等距。真正不能局部等距的是 $K$ 不同的曲面，例如平面与球面。\n- **高斯曲率依赖嵌入方式**：错，Gauss 绝妙定理说它只依赖第一基本形式；平均曲率则确实依赖嵌入，正因如此它才不是内蕴量。\n- **高斯曲率处处为正就一定是球面**：局部凹向一致并不等于全局是球面；全局结论需要下一课的积分公式（Gauss–Bonnet）与拓扑。\n\n本课是导览：我们给出了曲线论与曲面论的核心定义、公式和若干计算，但曲面的整体理论、极小曲面、测地线与 Gauss–Bonnet 只是点到为止。完整证明与大量计算需要读教材并动手演算。下一课从局部坐标走向微分流形、联络与 Gauss–Bonnet。",
      "checks": [
        {
          "type": "single",
          "question": "曲线 $\\gamma(t)=(2\\cos t,2\\sin t,0)$ 的曲率与挠率分别为？",
          "options": [
            "$(\\tfrac12,0)$",
            "$(2,0)$",
            "$(\\tfrac12,\\tfrac12)$",
            "$(1,0)$"
          ],
          "answer": 0,
          "explanation": "这是半径为 $2$ 的平面圆。速度 $|\\gamma'|=2$，用弧长参数 $s=2t$ 得 $\\kappa=1/2$；曲线在平面内，故 $\\tau=0$。也可用公式 $\\kappa=|\\gamma'\\times\\gamma''|/|\\gamma'|^3$ 验证。",
          "id": "differential-geometry-1--check-1"
        },
        {
          "type": "single",
          "question": "关于第一、第二基本形式与曲率，下列哪项正确？",
          "options": [
            "高斯曲率只由第一基本形式决定。",
            "平均曲率是局部等距不变量。",
            "平面与圆柱面不能局部等距。",
            "高斯曲率处处为零的曲面一定是平面。"
          ],
          "answer": 0,
          "explanation": "Gauss 绝妙定理说 $K$ 由第一基本形式及其导数决定，故第一项正确。平面与圆柱面局部等距，但平均曲率分别为 $0$ 与 $-1/(2R)$（按本课约定），所以第二、三项错；圆柱面与圆锥面（顶点外）的 $K$ 恒为零却不是平面，第四项错。",
          "id": "differential-geometry-1--check-2"
        },
        {
          "type": "input",
          "question": "曲面 $z=x^2+y^2$ 在原点的高斯曲率是多少？",
          "accepted": [
            "4",
            "4.0",
            "四"
          ],
          "placeholder": "输入数值",
          "explanation": "在原点 $f_x=f_y=0$，$f_{xx}=f_{yy}=2$，$f_{xy}=0$。代入 $K=(f_{xx}f_{yy}-f_{xy}^2)/(1+f_x^2+f_y^2)^2$ 得 $K=4$。",
          "id": "differential-geometry-1--check-3"
        },
        {
          "type": "multiple",
          "question": "关于曲率与法向约定，以下哪些正确？",
          "options": [
            "把单位法向 $n$ 换成 $-n$，主曲率与平均曲率变号，但高斯曲率不变。",
            "半径为 $R$ 的球面，高斯曲率为 $1/R^2$。",
            "按本课约定（$S=-dn$，取外法向），半径为 $R$ 的球面两个主曲率均为 $-1/R$。",
            "极小曲面（$H=0$）处处满足 $K\\ge0$。",
            "半径为 $R$ 的圆柱面高斯曲率为 $0$，且它与平面局部等距。"
          ],
          "answer": [
            0,
            1,
            2,
            4
          ],
          "explanation": "换法向使 $S\\mapsto-S$，故 $k_i$ 与 $H$ 变号，而 $K=k_1k_2$ 不变，第一项正确。球面 $K=1/R^2$；外法向下 $S=-\\frac1R\\operatorname{id}$，两个主曲率为 $-1/R$，第二、三项正确。$H=0$ 时 $k_2=-k_1$，故 $K=-k_1^2\\le0$（悬链面是取 $K<0$ 的例子），第四项错。圆柱面可摊平，主曲率为 $-1/R$ 与 $0$，$K=0$，第五项正确。",
          "id": "differential-geometry-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "求曲线 $\\gamma(t)=(t,t^2,t^3)$ 在 $t=0$ 处的曲率与挠率。",
          "hint": "先算 $\\gamma',\\gamma'',\\gamma'''$ 在 $0$ 处的值，再用一般参数公式；注意 $|\\gamma'|$ 在 $t=0$ 处为 $1$。",
          "solution": "$\\gamma'(t)=(1,2t,3t^2)$，$\\gamma''(t)=(0,2,6t)$，$\\gamma'''(t)=(0,0,6)$。在 $t=0$ 处，$\\gamma'=(1,0,0)$，$\\gamma''=(0,2,0)$，$\\gamma'''=(0,0,6)$。于是 $\\gamma'\\times\\gamma''=(0,0,2)$，$|\\gamma'\\times\\gamma''|=2$，$|\\gamma'|=1$，所以 $\\kappa=2$。又 $\\gamma''\\times\\gamma'''=(12,0,0)$，故 $\\det(\\gamma',\\gamma'',\\gamma''')=(1,0,0)\\cdot(12,0,0)=12$，$|\\gamma'\\times\\gamma''|^2=4$，所以 $\\tau=12/4=3$。",
          "id": "differential-geometry-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用参数化 $x(u,v)=R(\\sin u\\cos v,\\sin u\\sin v,\\cos u)$ 或 Gauss 映射，求半径 $R$ 的球面的主曲率、高斯曲率与平均曲率（取外法向，约定 $S=-dn$）。",
          "hint": "球面的外法向为 $n=x/R$。先求 $dn$ 在切空间上的作用：$n_u=x_u/R$，$n_v=x_v/R$。",
          "solution": "取外法向 $n=x/R$。因为 $x_u=R(\\cos u\\cos v,\\cos u\\sin v,-\\sin u)$、$x_v=R(-\\sin u\\sin v,\\sin u\\cos v,0)$，直接求导得 $n_u=x_u/R$、$n_v=x_v/R$。于是对任意切向量 $w=ax_u+bx_v$，有 $dn(w)=w/R$，从而 $S=-dn=-\\frac1R\\operatorname{id}$ 在切空间上成立。因此两个主曲率都是 $k_1=k_2=-1/R$，$K=k_1k_2=1/R^2$，$H=(k_1+k_2)/2=-1/R$。若取内法向，则 $S=+\\frac1R\\operatorname{id}$，$H$ 变为 $+1/R$，而 $K$ 不变；这正说明 $K$ 与法向选取无关而 $H$ 的符号依赖约定。",
          "id": "differential-geometry-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $\\gamma$ 是单位速度正则曲线，且 $\\kappa>0$。证明：$\\gamma$ 落在某个平面内，当且仅当 $\\tau\\equiv0$。",
          "hint": "利用 $B'=-\\tau N$：$\\tau\\equiv0$ 等价于 $B$ 为常向量；然后对 $\\langle\\gamma,B\\rangle$ 关于弧长求导。",
          "solution": "（$\\Leftarrow$）若 $\\tau\\equiv0$，由 Frenet 公式 $B'=-\\tau N=0$，故 $B$ 是常向量，记为 $B_0$。又 $\\langle T,B_0\\rangle=0$，所以 $\\frac{d}{ds}\\langle\\gamma,B_0\\rangle=\\langle T,B_0\\rangle=0$，即 $\\langle\\gamma,B_0\\rangle$ 是常数 $c$。因此 $\\gamma$ 落在平面 $\\{x:\\langle x,B_0\\rangle=c\\}$ 内。（$\\Rightarrow$）若 $\\gamma$ 落在某平面内，设该平面的单位法向量为 $N_0$。曲线在平面内，故 $T$ 与 $N_0$ 垂直；$T'=\\kappa N$ 也与 $N_0$ 垂直，所以 $N\\perp N_0$。于是 $B=T\\times N$ 与 $N_0$ 平行。由 $B$ 的连续性，$B$ 恒等于 $N_0$ 或恒等于 $-N_0$，因而是常向量，$B'=0$。由 $B'=-\\tau N$ 且 $N\\ne0$，得 $\\tau=0$。注意 $\\kappa>0$ 保证 $N$ 与 $B$ 有定义；若 $\\kappa=0$，曲线是直线，本来就在平面内，但挠率公式不再适用。",
          "id": "differential-geometry-1--exercise-3"
        }
      ],
      "takeaways": [
        "弧长参数下 $T'=\\kappa N$：$\\kappa$ 量度转弯，$\\tau$ 量度离开密切平面；一般参数用 $\\kappa=|\\gamma'\\times\\gamma''|/|\\gamma'|^3$ 与 $\\tau=\\det(\\gamma',\\gamma'',\\gamma''')/|\\gamma'\\times\\gamma''|^2$。",
        "$I=E\\,du^2+2F\\,dudv+G\\,dv^2$ 决定长度、角度与面积；$II=e\\,du^2+2f\\,dudv+g\\,dv^2$ 与形状算子 $S=-dn$ 描述法向弯曲。",
        "$K=\\det S=(eg-f^2)/(EG-F^2)$ 是内蕴量（Gauss 绝妙定理）；$H$ 依赖法向与嵌入，$H=0$ 时 $K\\le0$。",
        "平面与圆柱面局部等距但平均曲率不同；平面与球面因高斯曲率不同不能局部等距；$K=0$ 不一定是平面。",
        "法向变号使主曲率与 $H$ 变号而 $K$ 不变；挠率的符号依赖空间定向，镜像反射使其变号，参数反向不变。"
      ],
      "furtherReading": [
        {
          "title": "Differential Geometry of Curves and Surfaces",
          "author": "Manfredo P. do Carmo",
          "note": "曲线与曲面的经典教材；曲线、正则曲面、Gauss 映射与 Gauss–Bonnet 相关章节与本书两课对应，计算与习题充足。"
        },
        {
          "title": "Elementary Differential Geometry (2nd Edition)",
          "author": "Andrew Pressley",
          "note": "更偏直观的本科教材，适合作为第一本微分几何；曲率、挠率与曲面基本形式的讲解清楚，例子多。"
        },
        {
          "title": "微分几何",
          "author": "陈维桓",
          "note": "中文教材，曲线论与曲面论部分体系完整，可与本课对照查阅相关章节。"
        }
      ]
    },
    {
      "id": "differential-geometry-2",
      "courseId": "differential-geometry",
      "order": 2,
      "title": "微分流形、联络与 Gauss–Bonnet",
      "summary": "从局部坐标走向光滑流形、切空间与微分形式，用 Stokes 公式统一积分定理；再引入 Levi-Civita 联络、测地线与曲率张量，最终表述并解释 Gauss–Bonnet 定理及其拓扑推论。",
      "estimatedMinutes": 65,
      "objectives": [
        "能解释光滑流形、切空间、向量场与微分形式的定义，并说明第二可数与 Hausdorff 条件的作用。",
        "能写出 Stokes 公式并说明它如何统一微积分基本定理、Green 公式、经典 Stokes 公式与散度定理。",
        "能区分联络、Levi-Civita 联络、平行移动、测地线与曲率张量，并在本课约定下叙述截面曲率。",
        "能表述 Gauss–Bonnet 定理（闭曲面与带边情形），用其判断曲率符号对 Euler 示性数的限制，并说明证明思路。"
      ],
      "content": "## 从局部坐标到流形\n\n上一课在 $\\mathbb R^3$ 中研究曲线与曲面，用的是局部坐标和欧氏度量。但许多空间（球面、环面、射影空间，甚至无穷维的函数空间）并没有一个全局的 $\\mathbb R^3$ 可以把它们装进去；而相对论与几何分析中的空间，其“弯曲”也不是靠三维空间中的形状来描述的。我们需要一种只依赖局部坐标、但能整体拼起来的语言，这就是**微分流形**。\n\n> **定义（光滑流形）** 设 $M$ 是第二可数的 Hausdorff 拓扑空间。若每一点都有邻域同胚于 $\\mathbb R^n$ 的开集，则称 $M$ 为 $n$ 维拓扑流形。若这些同胚（称为**图卡**）之间的转移映射都是光滑的，则称 $M$ 为**光滑流形**，$n$ 为维数。\n\n第二可数与 Hausdorff 不能省：把两条实轴的原点粘在一起得到的“双原点直线”局部欧氏，却不是 Hausdorff 的。典型的光滑流形有 $S^n$、环面 $T^n=\\mathbb R^n/\\mathbb Z^n$、实射影空间 $\\mathbb R P^n$、以及矩阵群 $GL(n,\\mathbb R)$、$SO(n)$ 等。流形上的光滑函数、光滑映射由局部坐标定义，并要求在转移映射下相容。\n\n在每一点 $p\\in M$，**切空间** $T_pM$ 可以定义为过 $p$ 的光滑曲线速度的等价类，也可以定义为光滑函数在 $p$ 处的导子。两种定义都给出 $n$ 维向量空间；光滑映射 $f:M\\to N$ 诱导切映射 $df_p:T_pM\\to T_{f(p)}N$。向量场是 $TM$ 的光滑截面；两个向量场的 **Lie 括号** $[X,Y]$ 衡量它们流的交换性，并在局部坐标下由 $[X,Y]^k=X^i\\partial_iY^k-Y^i\\partial_iX^k$ 给出。流形的关键优势是：所有概念都有坐标表达式，却不依赖坐标的选取。\n\n## 微分形式与 Stokes 公式\n\n在流形上，微积分最自然的语言是微分形式。**$k$-形式**是 $k$ 个切向量到 $\\mathbb R$ 的交替多重线性映射的光滑场；局部可写成 $dx^{i_1}\\wedge\\cdots\\wedge dx^{i_k}$ 的线性组合。外微分 $d:\\Omega^k(M)\\to\\Omega^{k+1}(M)$ 满足 $d^2=0$，并且拉回与 $d$ 可交换：$f^*d\\omega=d(f^*\\omega)$。\n\n> **定理（Stokes 公式）** 设 $M$ 是紧致、可定向的 $n$ 维带边流形，$\\omega$ 是光滑的 $(n-1)$-形式。给 $\\partial M$ 取诱导定向（外法向在前），则\n> $$\n> \\int_M d\\omega=\\int_{\\partial M}\\omega.\n> $$\n\n当 $n=1$、$M=[a,b]$ 时，它退化为 $\\int_a^b f'(x)\\,dx=f(b)-f(a)$；当 $M\\subseteq\\mathbb R^2$ 时，取 $\\omega=P\\,dx+Q\\,dy$ 得到 Green 公式；在 $\\mathbb R^3$ 中分别得到经典 Stokes 公式与散度定理。Stokes 公式的证明思路是：在单位立方体上用微积分基本定理逐变量积分，再借由单位分解把局部结论拼到整个流形上。这里“可定向”与“边界定向”都不可省；不可定向的流形上没有整体的体积形式，需要改用密度或扭曲系数。\n\n一个重要的观察是：$d^2=0$ 使得“闭形式未必恰当”成为一个有内容的问题，因为恰当形式 $\\omega=d\\eta$ 自动闭。这种“闭模恰当”的结构正是 de Rham 上同调的雏形，下一门课（代数拓扑）会把它与拓扑不变量联系起来。\n\n## 联络、测地线与曲率\n\n流形本身没有“把方向平行移动”的标准方式。**仿射联络** $\\nabla$ 是对向量场的求导运算：$\\nabla_XY$ 关于 $X$ 是 $C^\\infty$ 线性的，关于 $Y$ 满足 Leibniz 法则，并在局部坐标下由 Christoffel 符号写成\n$$\n\\nabla_{\\partial_i}\\partial_j=\\Gamma^k_{ij}\\partial_k.\n$$\n若 $M$ 还带有黎曼度量 $g$，则存在唯一的**Levi-Civita 联络**：无挠（$\\nabla_XY-\\nabla_YX=[X,Y]$）且与度量相容（$\\nabla g=0$）。在坐标中\n$$\n\\Gamma^k_{ij}=\\frac12 g^{kl}\\bigl(\\partial_i g_{jl}+\\partial_j g_{il}-\\partial_l g_{ij}\\bigr),\n$$\n所以联络完全由度量决定。设 $\\gamma$ 为曲线。沿 $\\gamma$ 的向量场 $V$ 若满足 $\\nabla_{\\gamma'}V=0$，则称 $V$ 沿 $\\gamma$ 平行；这给出了沿 $\\gamma$ 的**平行移动**。**测地线**是速度向量场自身平行的曲线，即满足 $\\nabla_{\\gamma'}\\dot\\gamma=0$ 的曲线，也就是“加速度为零”的曲线，在局部坐标中满足\n$$\n\\ddot\\gamma^k+\\Gamma^k_{ij}\\dot\\gamma^i\\dot\\gamma^j=0.\n$$\n测地线在充分短的区间上是最短路径，但整体上未必最短：球面上的大圆在超过半圈后就不再是两点间的最短路径。球面上的测地线是大圆；平坦环面上的测地线是直线在商映射下的像。过一点的初始切向量唯一决定一条测地线；指数映射 $\\exp_p:T_pM\\to M$ 把切向量送到 $t=1$ 时的测地线终点。\n\n平行移动一般依赖路径：沿闭合回路平行移动一圈，回到起点后向量可能转过一个角度，这就是**和乐**。和乐正是曲率的积分效应：在无穷小回路上，旋转量由曲率张量给出。\n\n> **定义（曲率张量）** 本课约定\n> $$\n> R(X,Y)Z=\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z.\n> $$\n> 对 $T_pM$ 中线性无关的 $X,Y$，称\n> $$\n> K(X,Y)=\\frac{\\langle R(X,Y)Y,X\\rangle}{|X|^2|Y|^2-\\langle X,Y\\rangle^2}\n> $$\n> 为它们张成的平面上的**截面曲率**。在此约定下，单位球面的截面曲率为 $+1$。\n\n曲率张量关于 $X,Y$ 反对称、关于 $Z,W$ 反对称（在 $\\langle R(X,Y)Z,W\\rangle$ 中），并满足第一 Bianchi 恒等式；这些对称性把曲率张量归结为截面曲率。缩并曲率张量得到 Ricci 曲率 $\\operatorname{Ric}(X,Y)=\\operatorname{tr}(Z\\mapsto R(Z,X)Y)$ 与数量曲率 $S=\\operatorname{tr}_g\\operatorname{Ric}$；本课约定下单位球面的 Ricci 曲率为 $(n-1)g$。需要提醒：Riemann 曲率、Ricci 曲率与数量曲率的符号在不同教材中常相差一个负号，引用公式前必须核对约定；本课以“单位球面截面曲率为 $+1$”为准。\n\n对视作 $\\mathbb R^3$ 中曲面的情形，若形状算子 $S=-dn$（上一课约定），则\n$$\nK=\\det S=k_1k_2,\n$$\n这正是 Gauss 方程的特例。更一般地，曲面在 $\\mathbb R^3$ 中的曲率由第一、第二基本形式通过 Gauss 方程决定；但 Gauss 绝妙定理说明它最终只依赖第一基本形式，所以 $K$ 是内蕴量。曲率张量还能写成“沿小回路平行移动的旋转”，这把局部曲率与上一课的平均曲率、下一课的拓扑不变量连接起来。\n\n## Gauss–Bonnet 定理\n\n> **定理（Gauss–Bonnet，闭曲面情形）** 设 $M$ 是紧致、无边界、连通的可定向黎曼曲面，$K$ 为高斯曲率，$\\chi(M)$ 为 Euler 示性数。则\n> $$\n> \\int_M K\\,dA=2\\pi\\chi(M).\n> $$\n\n对连通闭可定向曲面，$\\chi(M)=2-2g$，其中 $g$ 是亏格。因此球面 $\\int K\\,dA=4\\pi$，环面 $\\int K\\,dA=0$，亏格 $g$ 的曲面 $\\int K\\,dA=2\\pi(2-2g)$。这个公式的惊人之处在于：左边由度量与曲率决定，右边却只依赖拓扑；无论怎样改变度量（只要不改变曲面），总曲率不变。\n\n带边情形同样重要。设 $M$ 紧致、可定向，$\\partial M$ 光滑，给边界取“$M$ 在左侧”的定向，并令 $N$ 为曲面的定向单位法向、$k_g$ 为边界在曲面内的测地曲率（本课约定 $k_g=\\langle\\nabla_TT,N\\times T\\rangle$，其中 $N\\times T$ 指向曲面内部；圆盘边界的 $k_g>0$）。则\n$$\n\\int_M K\\,dA+\\int_{\\partial M}k_g\\,ds=2\\pi\\chi(M).\n$$\n若边界分段光滑，还要在角点加入外角之和。对不可定向的闭曲面，用面积密度代替面积形式，公式 $\\int_M K\\,dA=2\\pi\\chi(M)$ 仍成立；例如标准圆度量的实射影平面 $K=1$、面积为 $2\\pi$、$\\chi=1$，两边都是 $2\\pi$。\n\nGauss–Bonnet 的证明有几条经典思路，本课只给出主线：\n\n1. **Gauss 映射法（嵌入 $\\mathbb R^3$ 的闭曲面）**：$K\\,dA$ 是法向映射 $n:M\\to S^2$ 拉回的球面面积形式，因此 $\\int_M K\\,dA=4\\pi\\deg n$。对嵌入 $\\mathbb R^3$ 的闭可定向曲面，Hopf 定理给出 $\\deg n=\\chi(M)/2$，于是得到 $2\\pi\\chi(M)$。\n2. **联络形式与指标定理**：取局部正交标架与联络 1-形式 $\\omega$，由 Gauss 方程 $d\\omega=-K\\,dA$。在除去向量场孤立零点的小圆盘上使用 Stokes 公式，边界积分贡献 $2\\pi$ 乘以零点的指标；这些指标之和等于 $\\chi(M)$（Poincaré–Hopf 定理），于是得到公式。\n3. **三角剖分与角盈**：对测地三角形，角盈（内角和减 $\\pi$）等于 $\\int K\\,dA$；把曲面细分成充分小的测地三角形并求和，顶点处角和为 $2\\pi$，再用组合恒等式得到 $2\\pi(V-E+F)=2\\pi\\chi(M)$。局部角盈公式可由法坐标下的度量展开或平行移动的和乐得到。\n\n完整证明需要流形上的 Stokes 定理、Poincaré–Hopf 指标定理或和乐理论，本课不伪装成给出全部细节。重要的是理解：Gauss–Bonnet 是二维曲面特有的“曲率积分 = 拓扑”定理；高维有 Chern–Gauss–Bonnet 公式（用曲率张量构造 Pfaffian 形式），再进一步是 Atiyah–Singer 指标定理，那需要另一门课程的工具。\n\nGauss–Bonnet 立刻给出若干拓扑限制：对连通的闭可定向曲面，若 $K>0$ 处处成立，则 $\\chi>0$，只能是球面；若 $K\\ge0$ 且不恒为零，同样只能是球面；若 $K\\equiv0$，则 $\\chi=0$，只能是环面；若 $K\\le0$ 且不恒为零，则 $\\chi<0$，亏格至少为 $2$。特别地，球面上不存在平坦度量，环面上不存在处处为正的度量。反过来，球面取圆度量 $K\\equiv1$，环面取 $\\mathbb R^2/\\mathbb Z^2$ 的平坦度量 $K\\equiv0$，亏格 $g\\ge2$ 的曲面存在常曲率 $-1$ 的双曲度量（单值化定理），这些存在性结论不能只靠 Gauss–Bonnet 得到。\n\n## 例题\n\n**例 1（球面与平坦环面）** 半径 $R$ 的球面有 $K=1/R^2$、面积 $4\\pi R^2$，故 $\\int_M K\\,dA=4\\pi=2\\pi\\cdot2$，与 $\\chi(S^2)=2$ 一致。环面 $\\mathbb R^2/\\mathbb Z^2$ 上的平坦度量使 $K\\equiv0$，故 $\\int_M K\\,dA=0=2\\pi\\cdot0$，与 $\\chi(T^2)=0$ 一致。注意这并不要求环面“看起来平”：通常画出的轮胎面嵌在 $\\mathbb R^3$ 中，外侧 $K>0$、内侧 $K<0$，积分仍为零；平坦环面与嵌入环面可以有不同的度量，但 Euler 示性数相同，所以总曲率相同。\n\n**例 2（球面测地三角形）** 设 $T$ 是单位球面 $S^2$ 上由大圆弧围成的测地三角形，三个内角为 $A,B,C$。对 $T$ 用带边 Gauss–Bonnet：$K\\equiv1$，三条边都是测地线故 $k_g=0$，于是\n$$\n\\operatorname{Area}(T)+(3\\pi-A-B-C)=2\\pi,\n$$\n即 $\\operatorname{Area}(T)=A+B+C-\\pi$。当 $A=B=C=\\pi/2$ 时面积为 $\\pi/2$，正好是球面的八分之一。这个公式说明球面几何中三角形内角和大于 $\\pi$，超出部分就是面积；这是非欧几何最具体的体现之一。\n\n**例 3（圆盘与半球）** 半径 $R$ 的平面圆盘：$K=0$，边界 $k_g=1/R$，故 $\\int_{\\partial M}k_g\\,ds=(1/R)(2\\pi R)=2\\pi=2\\pi\\chi$。半径 $R$ 的北半球：$K=1/R^2$、面积 $2\\pi R^2$，边界为赤道大圆、$k_g=0$，故 $\\int K\\,dA=2\\pi=2\\pi\\chi$。两个例子都验证了带边公式，也说明边界项不可忽略：没有 $k_g$ 项，圆盘的公式就会失败。（若把北半球换成整个球面，边界项消失，积分变为 $4\\pi$，与 $\\chi=2$ 相符。）\n\n## 常见误区\n\n- **“曲率张量公式的符号是通用的”**：不是。很多教材把 $R(X,Y)Z$ 定义成相反符号，截面曲率、Ricci 与数量曲率也随之变号。本课以 $R(X,Y)Z=\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z$ 且单位球面截面曲率为 $+1$ 为准。\n- **“测地线就是最短路径”**：测地线只是局部长度极小（在共轭点之前），整体上未必。球面上的大圆超过半圈后不再是两点间最短路径；局部极短与全局最短是两件事。\n- **“平行移动只依赖起点和终点”**：只有曲率恒为零（平坦）时才在单连通区域内与路径无关；弯曲曲面上的和乐通常非平凡。这正是 Gauss–Bonnet 中曲率累积的几何来源。\n- **“Gauss–Bonnet 只对嵌入三维空间的曲面成立”**：它只依赖曲面上的度量，抽象黎曼曲面同样成立；带边时要注意边界定向与 $k_g$ 的符号。\n- **“$K$ 的逐点值决定拓扑”**：不是。总曲率（积分）才受拓扑约束；同一个拓扑曲面可以有不同的度量，逐点曲率可以很不一样，但只要拓扑不变，积分就不变。\n- **“Gauss–Bonnet 是 Stokes 公式的直接特例”**：它确实可用联络形式与 Stokes 公式证明，但其中还包含 Poincaré–Hopf 指标定理（拓扑项），并不是把某个形式在边界上直接积分那么简单。\n- **“高维 Gauss–Bonnet 就是积分数量曲率”**：不对。高维 Chern–Gauss–Bonnet 的被积项是由曲率张量构造的 Pfaffian；数量曲率的积分与 Euler 示性数并不直接相等。\n\n本课是导览：流形的完整理论（横截性、淹没与浸入、向量丛、de Rham 定理）、黎曼几何的深入内容（比较定理、Riemann 曲率分解、和乐、谱几何）以及 Gauss–Bonnet 的严格证明都需要读教材并做大量习题。下一课将用代数拓扑的基本群与同调，继续回答“形状如何被代数听见”。",
      "checks": [
        {
          "type": "single",
          "question": "半径为 $R$ 的球面（取标准圆度量）满足 $\\int_M K\\,dA=$？",
          "options": [
            "$4\\pi$",
            "$2\\pi$",
            "$4\\pi R^2$",
            "$0$"
          ],
          "answer": 0,
          "explanation": "球面 $K=1/R^2$，面积 $4\\pi R^2$，故 $\\int_M K\\,dA=(1/R^2)(4\\pi R^2)=4\\pi$。这也等于 $2\\pi\\chi(S^2)=2\\pi\\cdot2=4\\pi$，与 Gauss–Bonnet 一致；答案与 $R$ 无关。",
          "id": "differential-geometry-2--check-1"
        },
        {
          "type": "single",
          "question": "设 $M$ 是光滑、连通、闭可定向曲面。若 $M$ 上存在黎曼度量使其高斯曲率处处为正，则由 Gauss–Bonnet 可知：",
          "options": [
            "$\\chi(M)>0$",
            "$\\chi(M)=0$",
            "$\\chi(M)<0$",
            "无法确定 $\\chi(M)$ 的符号"
          ],
          "answer": 0,
          "explanation": "$K>0$ 处处成立使 $\\int_M K\\,dA>0$。由 Gauss–Bonnet，$\\int_M K\\,dA=2\\pi\\chi(M)$，所以 $\\chi(M)>0$。连通闭可定向曲面有 $\\chi=2-2g$，故 $g=0$，即 $M$ 同胚于 $S^2$。",
          "id": "differential-geometry-2--check-2"
        },
        {
          "type": "multiple",
          "question": "以下哪些命题正确？",
          "options": [
            "Stokes 公式 $\\int_M d\\omega=\\int_{\\partial M}\\omega$ 统一了 Green 公式、散度定理、经典 Stokes 公式与微积分基本定理。",
            "$S^2$ 上不存在处处非零的光滑切向量场。",
            "环面上存在处处非零的光滑切向量场。",
            "$S^2$ 上存在高斯曲率恒为零的黎曼度量。",
            "Gauss–Bonnet 只对嵌入 $\\mathbb R^3$ 的曲面成立。"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "Stokes 公式统一了这些积分定理，第一项正确。由 Poincaré–Hopf 定理，紧致闭曲面上向量场的指标和等于 $\\chi$；$\\chi(S^2)=2\\ne0$，故 $S^2$ 上不存在处处非零的光滑切向量场；环面 $\\chi=0$ 且平坦度量给出常向量场，第二、三项正确。若 $S^2$ 有 $K\\equiv0$ 的度量，则 $\\int K\\,dA=0$ 与 $2\\pi\\chi(S^2)=4\\pi$ 矛盾，第四项错。Gauss–Bonnet 只依赖曲面度量，是内蕴定理，第五项错。",
          "id": "differential-geometry-2--check-3"
        },
        {
          "type": "input",
          "question": "单位球面上的测地三角形三个内角均为 $\\pi/2$，其面积除以 $\\pi$ 等于多少？",
          "accepted": [
            "1/2",
            "0.5",
            "二分之一"
          ],
          "placeholder": "输入分数或小数",
          "explanation": "单位球面上测地三角形的面积等于内角和减 $\\pi$，即 $(\\pi/2+\\pi/2+\\pi/2)-\\pi=\\pi/2$，所以面积除以 $\\pi$ 等于 $1/2$。这也可由带边 Gauss–Bonnet 对八分之一球面验证。",
          "id": "differential-geometry-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "取 $\\omega=P\\,dx+Q\\,dy$，用 Stokes 公式 $\\int_M d\\omega=\\int_{\\partial M}\\omega$（$M\\subseteq\\mathbb R^2$ 为紧致区域，$\\partial M$ 取使 $M$ 在左侧的正向）推导 Green 公式；再说明 $n=1$ 时它如何退化为微积分基本定理。",
          "hint": "先算 $d(P\\,dx+Q\\,dy)=(Q_x-P_y)\\,dx\\wedge dy$；在平面中 $dx\\wedge dy$ 对应面积元，边界积分是 $\\oint_{\\partial M}P\\,dx+Q\\,dy$。",
          "solution": "由外微分法则，$d(P\\,dx+Q\\,dy)=dP\\wedge dx+dQ\\wedge dy=(P_x dx+P_y dy)\\wedge dx+(Q_x dx+Q_y dy)\\wedge dy$。利用 $dx\\wedge dx=dy\\wedge dy=0$、$dy\\wedge dx=-dx\\wedge dy$，得 $d\\omega=(Q_x-P_y)\\,dx\\wedge dy$。对平面区域 $M$，$\\int_M dx\\wedge dy$ 就是面积积分，$\\int_{\\partial M}\\omega=\\oint_{\\partial M}P\\,dx+Q\\,dy$，所以 Stokes 公式给出 $\\oint_{\\partial M}P\\,dx+Q\\,dy=\\iint_M(Q_x-P_y)\\,dA$，即 Green 公式。取 $n=1$、$M=[a,b]$，把 $\\omega=f$ 看作 $0$-形式，则 $d\\omega=f'(x)\\,dx$；边界 $\\partial M$ 的诱导定向在 $b$ 处为正、在 $a$ 处为负，故 $\\int_{\\partial M}\\omega=f(b)-f(a)$，从而 $\\int_a^b f'(x)\\,dx=f(b)-f(a)$，即微积分基本定理。",
          "id": "differential-geometry-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $M$ 是连通的闭可定向曲面。利用 Gauss–Bonnet 定理证明：(1) 若存在度量使 $K\\ge0$ 且 $K$ 不恒为零，则 $M$ 同胚于 $S^2$；(2) 若存在度量使 $K\\equiv0$，则 $M$ 同胚于 $T^2$；(3) 若存在度量使 $K\\le0$ 且 $K$ 不恒为零，则 $M$ 的亏格 $g\\ge2$。并指出：反过来“这些曲面存在相应度量”需要哪些进一步的定理。",
          "hint": "写出 $\\int_M K\\,dA=2\\pi\\chi(M)=2\\pi(2-2g)$，由积分的符号判断 $\\chi$ 的符号；再用闭可定向曲面的分类。",
          "solution": "对连通闭可定向曲面，Gauss–Bonnet 给出 $\\int_M K\\,dA=2\\pi\\chi(M)=2\\pi(2-2g)$，其中 $g$ 为亏格。(1) 若 $K\\ge0$ 且不恒为零，由连续性 $\\int_M K\\,dA>0$，于是 $2-2g>0$，即 $g<1$；$g$ 为非负整数，故 $g=0$，$M$ 同胚于球面 $S^2$。(2) 若 $K\\equiv0$，则 $\\int_M K\\,dA=0$，故 $2-2g=0$，即 $g=1$，$M$ 同胚于环面 $T^2$。(3) 若 $K\\le0$ 且不恒为零，则 $\\int_M K\\,dA<0$，故 $2-2g<0$，即 $g>1$，所以 $g\\ge2$。反过来，球面可取圆度量 $K\\equiv1$；环面可取商度量 $\\mathbb R^2/\\mathbb Z^2$ 的平坦度量 $K\\equiv0$；亏格 $g\\ge2$ 的曲面上存在常曲率 $-1$ 的双曲度量，这需要单值化定理（或具体的双曲多边形粘合构造）。Gauss–Bonnet 只给出曲率符号的必要条件，并不单独保证相应度量的存在。",
          "id": "differential-geometry-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "在常曲率 $K=-1$ 的双曲平面中，取一个内角均为 $\\pi/4$ 的正八边形，并把八条边按标准方式成对粘合，得到一个亏格 $2$ 的闭曲面。请用 Gauss–Bonnet 求它的面积，并验证与 Euler 示性数一致。",
          "hint": "先对双曲测地 $n$ 边形用带边 Gauss–Bonnet，得到面积 $=(n-2)\\pi-\\sum$ 内角；也可用闭曲面公式 $\\int K\\,dA=2\\pi\\chi=-4\\pi$ 与 $K=-1$ 直接计算。",
          "solution": "先看双曲平面中的测地八边形 $P$，它是拓扑圆盘，$K=-1$，边界由测地线段组成故 $k_g=0$。带边 Gauss–Bonnet 给出 $-\\operatorname{Area}(P)+\\sum_{i=1}^{8}(\\pi-\\pi/4)=2\\pi$，即 $-\\operatorname{Area}(P)+6\\pi=2\\pi$，所以 $\\operatorname{Area}(P)=4\\pi$。一般地，双曲测地 $n$ 边形的面积为 $(n-2)\\pi-\\sum$ 内角，这里 $(8-2)\\pi-8\\cdot\\pi/4=6\\pi-2\\pi=4\\pi$。把八条边成对粘合后，八个顶点被识别为一个点，该点周围的角和为 $8\\cdot\\pi/4=2\\pi$，因此粘合得到的度量是光滑的。所得闭曲面亏格为 $2$，故 $\\chi=2-2\\cdot2=-2$；闭曲面 Gauss–Bonnet 给出 $\\int K\\,dA=2\\pi\\chi=-4\\pi$。在 $K=-1$ 下 $\\int K\\,dA=-\\operatorname{Area}$，所以面积仍为 $4\\pi$，与多边形计算一致。",
          "id": "differential-geometry-2--exercise-3"
        }
      ],
      "takeaways": [
        "光滑流形用局部坐标与光滑转移映射拼成整体；切空间、向量场与微分形式使微积分可以无坐标地表述。",
        "Stokes 公式 $\\int_M d\\omega=\\int_{\\partial M}\\omega$ 需要定向与正确的边界定向，并统一了微积分基本定理、Green 公式、经典 Stokes 公式与散度定理。",
        "Levi-Civita 联络由度量唯一确定；测地线是局部最短曲线，平行移动的和乐反映曲率。",
        "本课约定 $R(X,Y)Z=\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z$，单位球面截面曲率为 $+1$；曲率张量缩并得到 Ricci 与数量曲率。",
        "Gauss–Bonnet：$\\int_M K\\,dA=2\\pi\\chi(M)$（闭可定向曲面），带边时增加测地曲率项；曲率符号限制 Euler 示性数，但存在性需要更多定理。"
      ],
      "furtherReading": [
        {
          "title": "Introduction to Smooth Manifolds (2nd Edition)",
          "author": "John M. Lee",
          "note": "流形、切空间、向量场、微分形式与 Stokes 定理的标准教材；相关章节可作为本课前半部分的系统补充。"
        },
        {
          "title": "Riemannian Geometry",
          "author": "Manfredo P. do Carmo",
          "note": "黎曼几何经典入门，联络、曲率、测地线与 Gauss–Bonnet 的相关章节对应本课后半部分；证明比本课完整得多。"
        },
        {
          "title": "Introduction to Riemannian Manifolds (2nd Edition)",
          "author": "John M. Lee",
          "note": "更现代的黎曼几何入门，适合读完流形基础后继续；曲率、测地线与 Gauss–Bonnet 有系统处理。"
        }
      ]
    },
    {
      "id": "galois-1",
      "courseId": "galois-theory",
      "order": 1,
      "title": "域扩张、代数闭包与 Galois 对应",
      "summary": "从域扩张与次数、极小多项式出发，讲清分裂域、正规、可分与 Galois 扩张的准确条件；陈述并解释 Galois 基本定理，并用 x³-2 与若干特征 0、特征 p 的例子展示群与中间域的对应。",
      "estimatedMinutes": 65,
      "objectives": [
        "能计算简单扩张的次数、求极小多项式，并用塔律判断扩张次数。",
        "能准确判断正规、可分与 Galois 扩张，区分特征 0 与特征 p 情形的差异。",
        "能陈述 Galois 基本定理的条件与结论，并用它把中间域与中间群对应起来。",
        "能计算 x³-2 等分裂域的 Galois 群并描述其子群对应的中间域。"
      ],
      "content": "## 从一个问题开始\n\n解 $x^2=2$ 需要把 $\\mathbb Q$ 扩大为 $\\mathbb Q(\\sqrt2)$；解 $x^3=2$ 不仅要加 $\\sqrt[3]2$，还要加复根 $\\omega\\sqrt[3]2$、$\\omega^2\\sqrt[3]2$（$\\omega=e^{2\\pi i/3}$）。域扩张研究“为了得到多项式的全部根，最少要添加什么”。Galois 的洞见是：**这些添加方式之间的对称性构成一个群，而中间域恰好对应这个群的子群。** 本课建立这门语言的三个基础：代数扩张与次数、正规与可分、代数闭包；然后陈述并解释 Galois 基本定理。准确理解“正规”“可分”这两个条件，是后续判断一个扩张是否为 Galois 扩张的关键。\n\n## 域扩张与次数\n\n设 $F\\subseteq K$ 都是域。把 $K$ 看成 $F$ 上的向量空间，其维数记作 $[K:F]$，称为扩张次数；$[K:F]$ 有限时称 $K/F$ 为有限扩张。若 $F\\subseteq K\\subseteq L$，则有**塔律**\n$$[L:F]=[L:K][K:F]$$\n（各次数有限时；一般情形按基数理解）。例如 $\\mathbb C/\\mathbb R$ 的次数为 $2$，$\\mathbb Q(\\sqrt2)/\\mathbb Q$ 的次数为 $2$。\n\n设 $\\alpha\\in K$。若存在非零多项式 $f\\in F[x]$ 使 $f(\\alpha)=0$，称 $\\alpha$ 在 $F$ 上代数，否则称超越。考虑求值同态 $\\operatorname{ev}_\\alpha:F[x]\\to K$，$f\\mapsto f(\\alpha)$。其核是非零理想时，由 $F[x]$ 是主理想整环，$\\ker\\operatorname{ev}_\\alpha=(m_\\alpha)$，其中 $m_\\alpha$ 是首一不可约多项式，称为 $\\alpha$ 在 $F$ 上的极小多项式；此时\n$$F[\\alpha]\\cong F[x]/(m_\\alpha),\\qquad [F(\\alpha):F]=\\deg m_\\alpha.$$\n$m_\\alpha$ 不可约是因为 $F[x]/(m_\\alpha)$ 嵌入域 $K$，从而是整环，故 $(m_\\alpha)$ 是素理想，而 $F[x]$ 中非零素理想由不可约多项式生成。若 $\\alpha$ 超越，则 $F[\\alpha]\\cong F[x]$，$F(\\alpha)\\cong F(x)$，次数不是有限的。例如 $\\sqrt2$ 在 $\\mathbb Q$ 上的极小多项式是 $x^2-2$，所以 $[\\mathbb Q(\\sqrt2):\\mathbb Q]=2$；$\\sqrt[3]2$ 的极小多项式是 $x^3-2$（Eisenstein 判据），次数为 $3$；$\\mathbb Q(\\pi)\\cong\\mathbb Q(x)$ 不是有限扩张。\n\n**每个有限扩张都是代数扩张**：若 $[K:F]=n$，则 $1,\\alpha,\\dots,\\alpha^n$ 在 $K$ 中线性相关（$n+1$ 个向量），给出一个以 $\\alpha$ 为根的 $F$ 上非零多项式。反过来，代数扩张未必有限（例如所有代数数构成的域 $\\overline{\\mathbb Q}$ 在 $\\mathbb Q$ 上代数，但不是有限扩张）。若 $\\alpha,\\beta$ 都在 $F$ 上代数，则 $F(\\alpha,\\beta)/F$ 是有限扩张（次数不超过 $\\deg m_\\alpha\\cdot\\deg m_\\beta$），所以 $\\alpha\\pm\\beta,\\alpha\\beta,\\alpha/\\beta$（$\\beta\\ne0$）都在 $F$ 上代数；因此 $K$ 中在 $F$ 上代数的元素全体构成一个子域。\n\n**代数闭包.** 域 $\\overline F$ 称为 $F$ 的代数闭包，若 $\\overline F$ 代数闭（每个非常数多项式在其中有根，等价于分裂为一次因子）且 $\\overline F/F$ 是代数扩张。每个域都有代数闭包，且在 $F$-同构意义下唯一（存在性用到 Zorn 引理）。例如 $\\overline{\\mathbb R}=\\mathbb C$，$\\overline{\\mathbb Q}$ 是全体代数数。$F$ 上每个不可约多项式在 $\\overline F$ 中分裂。若 $F$ 不是代数闭的，$\\overline F/F$ 可以是有限扩张（例如 $\\overline{\\mathbb R}=\\mathbb C$ 给出 $[\\mathbb C:\\mathbb R]=2$），也可以是无限扩张（例如 $\\overline{\\mathbb Q}/\\mathbb Q$ 与 $\\overline{\\mathbb F_p}/\\mathbb F_p$，$p$ 为素数）。代数闭包为讨论“根是否都在域中”“有没有重根”提供了统一场所。\n\n## 正规、可分与分裂域\n\n**分裂域.** 设 $f\\in F[x]$。若 $E\\supseteq F$ 使 $f$ 在 $E$ 中分解为一次因子之积，且 $E$ 由 $f$ 的全部根生成，则称 $E$ 为 $f$ 在 $F$ 上的分裂域。分裂域存在，且在同构意义下唯一。例如：\n- $x^2-2$ 在 $\\mathbb Q$ 上的分裂域是 $\\mathbb Q(\\sqrt2)$；\n- $x^3-2$ 在 $\\mathbb Q$ 上的分裂域是 $\\mathbb Q(\\sqrt[3]2,\\omega)$，其次数为 $6$：$[\\mathbb Q(\\sqrt[3]2):\\mathbb Q]=3$，而 $\\omega\\notin\\mathbb R\\supset\\mathbb Q(\\sqrt[3]2)$，故再加一个二次扩张；\n- $x^4-2$ 的分裂域是 $\\mathbb Q(\\sqrt[4]2,i)$，次数为 $4\\cdot2=8$（同理 $i\\notin\\mathbb R$）。\n\n**正规扩张.** 代数扩张 $E/F$ 称为正规的，若 $F[x]$ 中每个在 $E$ 中有根的不可约多项式都在 $E$ 中完全分裂。对有限扩张，$E/F$ 正规当且仅当 $E$ 是某个 $F$ 上多项式的分裂域。$\\mathbb Q(\\sqrt[3]2)/\\mathbb Q$ 不正规：$x^3-2$ 在其中有根 $\\sqrt[3]2$，但另外两个根不是实的，不在 $\\mathbb Q(\\sqrt[3]2)$ 中。$\\mathbb Q(\\sqrt[4]2)/\\mathbb Q$ 也不正规（$x^4-2$ 的根 $\\pm i\\sqrt[4]2\\notin\\mathbb R$）。$\\mathbb Q(\\sqrt2,\\sqrt3)/\\mathbb Q$ 是 $(x^2-2)(x^2-3)$ 的分裂域，所以正规。在特征 $0$ 的域上，每个二次扩张都是正规的：$x^2-a$ 的根为 $\\pm\\sqrt a$，都在 $F(\\sqrt a)$ 中。\n\n**可分扩张.** 不可约多项式 $f\\in F[x]$ 称为可分的，若它在 $\\overline F$ 中没有重根；等价地 $\\gcd(f,f')=1$。代数元 $\\alpha$ 称为可分的，若其极小多项式可分；代数扩张称为可分的，若每个元素都可分。特征 $0$ 的域上每个不可约多项式都可分：此时 $f'\\ne0$ 且 $\\deg f'<\\deg f$，而 $f$ 不可约，故 $\\gcd(f,f')=1$。有限域上的不可约多项式也都可分：$\\mathbb F_q$ 的元素恰为 $x^q-x$ 的根，而 $(x^q-x)'=-1$，故这些根都是单根（详见第二课有限域一节）。但特征 $p>0$ 时可能失败：在 $F=\\mathbb F_p(t)$ 中，$x^p-t$ 不可约（对 $t$ 用 Eisenstein 判据），而 $(x^p-t)'=0$，它在 $\\overline F$ 中的根 $\\sqrt[p]t$ 是 $p$ 重根，故 $x^p-t$ 不可分。\n\n**Galois 扩张.** 有限扩张 $E/F$ 若既正规又可分，称为 Galois 扩张；等价地，$E$ 是 $F$ 上某个可分多项式的分裂域；等价地，$|\\operatorname{Aut}_F(E)|=[E:F]$。记 $G=\\operatorname{Gal}(E/F)=\\operatorname{Aut}_F(E)$，即在 $E$ 上固定 $F$ 的域自同构组成的群，称为 Galois 群。此时 $|G|=[E:F]$。\n\n所以，“正规”缺少时会出现根不在域中；“可分”缺少时会出现重根。两者都不可省。例如 $E=\\mathbb F_2(t)(\\sqrt t)$ 是 $x^2-t$ 的分裂域（$x^2-t=(x-\\sqrt t)^2$），故 $E/\\mathbb F_2(t)$ 正规，但不可分，因而**不是** Galois 扩张；这提醒我们，在特征 $p$ 中“正规”与“Galois”不能混用。\n\n## Galois 基本定理\n\n> **定理（Galois 对应）** 设 $E/F$ 是有限 Galois 扩张，$G=\\operatorname{Gal}(E/F)$。则：\n> 1. 映射 $H\\mapsto E^H=\\{x\\in E:\\sigma(x)=x\\ \\forall\\sigma\\in H\\}$ 与 $M\\mapsto\\operatorname{Gal}(E/M)$ 是子群与中间域 $F\\subseteq M\\subseteq E$ 之间互逆的、反序的双射；\n> 2. 对 $H\\le G$，有 $[E:E^H]=|H|$、$[E^H:F]=[G:H]$；\n> 3. 对每个中间域 $M$，$E/M$ 都是 Galois 扩张；并且 $M/F$ 是 Galois 扩张当且仅当 $\\operatorname{Gal}(E/M)\\trianglelefteq G$，此时 $\\operatorname{Gal}(M/F)\\cong G/\\operatorname{Gal}(E/M)$。\n\n**证明思路.** 对有限子群 $H\\le\\operatorname{Aut}(E)$，Artin 引理断言 $[E:E^H]\\le|H|$。另一方面，$H\\le\\operatorname{Gal}(E/E^H)$，而对有限扩张 $|\\operatorname{Gal}(E/E^H)|\\le[E:E^H]$（自同构在基上的像唯一决定它）。于是 $|H|\\le|\\operatorname{Gal}(E/E^H)|\\le[E:E^H]\\le|H|$，故 $E/E^H$ 是 Galois 扩张且 $\\operatorname{Gal}(E/E^H)=H$、$[E:E^H]=|H|$。特别地，$E/E^H$ 可分且 $E^H=M$ 时 $E/M$ 是 Galois 扩张；而由塔律 $[E^H:F]=[G:H]$。互逆性：$\\operatorname{Gal}(E/E^H)=H$；又 $E/M$ 是 Galois 扩张，故 $E^{\\operatorname{Gal}(E/M)}=M$。最后，$M/F$ 是 Galois 扩张当且仅当它正规且可分（$M/F$ 的可分性自动成立，因为 $E/F$ 可分）；由正规性的等价刻画，这等价于 $M$ 是 $E$ 中稳定于 $G$ 的中间域，即对应的子群 $\\operatorname{Gal}(E/M)$ 在 $G$ 中正规。此时限制映射 $\\sigma\\mapsto\\sigma|_M$ 给出 $G\\to\\operatorname{Gal}(M/F)$ 的满同态，核为 $\\operatorname{Gal}(E/M)$，由第一同构定理得同构。$\\square$\n\n“反序”指 $H_1\\subseteq H_2\\Rightarrow E^{H_2}\\subseteq E^{H_1}$，以及 $M_1\\subseteq M_2\\Rightarrow\\operatorname{Gal}(E/M_2)\\subseteq\\operatorname{Gal}(E/M_1)$。这个对应把“域的问题”（中间域、正规性、次数）翻译成“群的问题”（子群、正规子群、指数），反之亦然。\n\n## 例题\n\n**例 1（$x^3-2$ 的分裂域与 Galois 群）** 设 $f(x)=x^3-2$，$\\alpha=\\sqrt[3]2$，$\\omega=e^{2\\pi i/3}$。求 $f$ 在 $\\mathbb Q$ 上的分裂域 $E$、次数 $[E:\\mathbb Q]$、Galois 群 $G$，并用 Galois 对应描述中间域。\n\n解：$f$ 在 $\\mathbb Q$ 上不可约（Eisenstein 判据，$p=2$），三个根为 $\\alpha,\\alpha\\omega,\\alpha\\omega^2$，故 $E=\\mathbb Q(\\alpha,\\omega)$。由于 $[\\mathbb Q(\\alpha):\\mathbb Q]=3$，且 $\\omega\\notin\\mathbb R\\supset\\mathbb Q(\\alpha)$，所以 $[E:\\mathbb Q(\\alpha)]=2$，塔律给出\n$$[E:\\mathbb Q]=[E:\\mathbb Q(\\alpha)]\\cdot[\\mathbb Q(\\alpha):\\mathbb Q]=2\\cdot3=6.$$\n$f$ 可分（特征 $0$），$E$ 是它的分裂域，所以 $E/\\mathbb Q$ 是 Galois 扩张，$|G|=6$。\n\n$G$ 中元素由 $\\alpha\\mapsto\\omega^k\\alpha$（$k=0,1,2$）与 $\\omega\\mapsto\\omega^j$（$j=0,1$）决定，至多 $6$ 个；由于 $|G|=6$，每个选择都确实给出一个自同构。取\n$$\\sigma:\\alpha\\mapsto\\omega\\alpha,\\ \\omega\\mapsto\\omega;\\qquad \\tau:\\alpha\\mapsto\\alpha,\\ \\omega\\mapsto\\omega^2.$$\n则 $\\sigma^3=\\tau^2=\\mathrm{id}$，且 $\\tau\\sigma\\tau^{-1}(\\alpha)=\\tau(\\omega\\alpha)=\\omega^2\\alpha=\\sigma^{-1}(\\alpha)$、$\\tau\\sigma\\tau^{-1}(\\omega)=\\omega=\\sigma^{-1}(\\omega)$，故 $\\tau\\sigma\\tau^{-1}=\\sigma^{-1}$。因此 $G=\\langle\\sigma,\\tau\\rangle$ 的阶为 $6$，同构于 $S_3$。\n\n中间域与子群对应如下：\n- $G\\leftrightarrow\\mathbb Q$；\n- 3 阶子群 $\\langle\\sigma\\rangle=A_3\\leftrightarrow\\mathbb Q(\\omega)$；$[\\mathbb Q(\\omega):\\mathbb Q]=2=[G:A_3]$，且 $A_3\\trianglelefteq S_3$，所以 $\\mathbb Q(\\omega)/\\mathbb Q$ 是 Galois 扩张（它正是 $x^2+x+1$ 的分裂域）；\n- 三个 2 阶子群对应三个共轭的 3 次子域 $\\mathbb Q(\\alpha),\\mathbb Q(\\alpha\\omega),\\mathbb Q(\\alpha\\omega^2)$。其中 $\\tau$ 是复共轭，固定 $\\alpha$，故 $E^{\\langle\\tau\\rangle}=\\mathbb Q(\\alpha)$；相应的子群在 $S_3$ 中不正规，所以 $\\mathbb Q(\\alpha)/\\mathbb Q$ 不是 Galois 扩张（它不正规，$x^3-2$ 的另外两个根不在其中）；\n- $\\{\\mathrm{id}\\}\\leftrightarrow E$。\n\n$S_3$ 是可解群，这预告了第二课：$x^3-2$ 可用根式求解。事实上 $\\alpha=\\sqrt[3]2$ 与 $\\omega=(-1+\\sqrt{-3})/2$ 都是根式，$E$ 自然包含在根式扩张中。\n\n**例 2（判别正规与可分）** 判断下列扩张的类型：(1) $\\mathbb Q(\\sqrt[3]2)/\\mathbb Q$；(2) $\\mathbb Q(\\sqrt[4]2)/\\mathbb Q$；(3) $\\mathbb Q(\\sqrt2,\\sqrt3)/\\mathbb Q$；(4) $\\mathbb F_2(t)(\\sqrt t)/\\mathbb F_2(t)$。\n\n解：(1) 不正规：$x^3-2$ 的复根 $\\alpha\\omega,\\alpha\\omega^2$ 不在实域 $\\mathbb Q(\\sqrt[3]2)$ 中；可分（特征 $0$）。故不是 Galois 扩张。\n(2) 不正规：$x^4-2$ 的根 $\\pm i\\sqrt[4]2$ 不在实域 $\\mathbb Q(\\sqrt[4]2)$ 中；可分。不是 Galois 扩张。\n(3) 正规：它是 $(x^2-2)(x^2-3)$ 的分裂域；可分（特征 $0$），故是 Galois 扩张。次数为 $4$：若 $\\sqrt3=a+b\\sqrt2$（$a,b\\in\\mathbb Q$），平方得 $3=a^2+2b^2+2ab\\sqrt2$，故 $ab=0$；但 $b=0$ 给 $a^2=3$、$a=0$ 给 $2b^2=3$，都与 $a,b\\in\\mathbb Q$ 矛盾，所以 $\\sqrt3\\notin\\mathbb Q(\\sqrt2)$，从而 $[\\mathbb Q(\\sqrt2,\\sqrt3):\\mathbb Q]=2\\cdot2=4$。\n(4) 正规但不完全可分：$E$ 是 $x^2-t$ 的分裂域（$x^2-t=(x-\\sqrt t)^2$），但 $(x^2-t)'=0$，且 $x^2-t$ 不可约（对 $t$ 用 Eisenstein 判据），所以 $\\sqrt t$ 的极小多项式不可分。因此 $E/\\mathbb F_2(t)$ 不是 Galois 扩张。\n\n这四例说明：Galois 扩张要求正规与可分同时成立；特征 $0$ 时只需检查正规性，特征 $p$ 时必须另外检查可分性。\n\n## 常见误区与联系\n\n- **“有限扩张都是正规或 Galois”**：错。$\\mathbb Q(\\sqrt[3]2)/\\mathbb Q$ 是有限可分扩张，却不正规；$\\mathbb F_2(t)(\\sqrt t)/\\mathbb F_2(t)$ 正规却不可分。\n- **“分裂域一定是 Galois 扩张”**：分裂域是正规扩张，但只有当多项式可分时才是 Galois 扩张；特征 $p$ 时必须额外验证可分性。\n- **“Galois 群就是多项式根的任意置换”**：$G$ 嵌入根集合的对称群，但通常不是整个对称群；如 $x^3-2$ 的群是 $S_3$（全部 $6$ 个置换），而 $x^4-2$ 的群是 $D_4$（不是 $S_4$）。\n- **“子群与中间域一一对应”**：仅在 $E/F$ 为 Galois 时成立；对非 Galois 扩张，$E^H$ 的反向对应仍是单射，但中间域 $M$ 未必满足 $E^{\\operatorname{Gal}(E/M)}=M$。例如 $\\mathbb Q(\\sqrt[3]2)/\\mathbb Q$ 的 Galois 群平凡，却存在真中间域 $\\mathbb Q$。\n- **“$M/F$ 正规等价于子群正规”**：在 Galois 对应下，这是第三条的核心；前提仍是 $E/F$ 为 Galois（$E/M$ 自动 Galois）。\n- **联系**：本课的域扩张与分裂域是第二课“根式可解性”的舞台；代数闭包在代数几何、模型论与数论中都会出现；Galois 对应是现代代数（Atiyah–Grothendieck 对应、覆盖空间分类、基本群与 Galois 群类比）的原型。后续学习交换代数与代数数论时，今天的“正规、可分、Galois”会以更几何的形式再次出现。",
      "checks": [
        {
          "type": "input",
          "question": "设 $\\alpha=\\sqrt[3]{2}$，$\\omega$ 是本原三次单位根。求分裂域 $\\mathbb Q(\\alpha,\\omega)$ 在 $\\mathbb Q$ 上的次数。",
          "accepted": [
            "6",
            "六"
          ],
          "placeholder": "输入一个正整数",
          "explanation": "$x^3-2$ 在 $\\mathbb Q$ 上不可约（Eisenstein 判据），故 $[\\mathbb Q(\\alpha):\\mathbb Q]=3$。$\\omega\\notin\\mathbb R$，而 $\\mathbb Q(\\alpha)\\subseteq\\mathbb R$，所以 $\\omega$ 在 $\\mathbb Q(\\alpha)$ 上的极小多项式是 $x^2+x+1$，次数为 $2$。由塔律，$[\\mathbb Q(\\alpha,\\omega):\\mathbb Q]=3\\cdot2=6$。",
          "id": "galois-1--check-1"
        },
        {
          "type": "single",
          "question": "下列哪个扩张是正规扩张？",
          "options": [
            "$\\mathbb Q(\\sqrt[3]{2})/\\mathbb Q$",
            "$\\mathbb Q(\\sqrt[4]{2})/\\mathbb Q$",
            "$\\mathbb Q(\\sqrt2,\\sqrt3)/\\mathbb Q$",
            "$\\mathbb Q(\\sqrt[3]{2},\\sqrt3)/\\mathbb Q$"
          ],
          "answer": 2,
          "explanation": "$\\mathbb Q(\\sqrt2,\\sqrt3)$ 是 $(x^2-2)(x^2-3)$ 的分裂域，所以正规。$\\mathbb Q(\\sqrt[3]{2})$ 是实域，不含 $x^3-2$ 的复根；$\\mathbb Q(\\sqrt[4]{2})$ 是实域，不含 $x^4-2$ 的复根；$\\mathbb Q(\\sqrt[3]{2},\\sqrt3)$ 也是实域，仍不含 $x^3-2$ 的复根。因此这三者都不正规。",
          "id": "galois-1--check-2"
        },
        {
          "type": "multiple",
          "question": "设 $E/F$ 是有限 Galois 扩张，$G=\\operatorname{Gal}(E/F)$。以下哪些说法正确？",
          "options": [
            "中间域 $M$ 与子群 $\\operatorname{Gal}(E/M)$ 一一对应",
            "$M/F$ 是 Galois 扩张当且仅当 $\\operatorname{Gal}(E/M)$ 是 $G$ 的正规子群",
            "$[E:E^H]=|H|$ 对每个子群 $H\\le G$ 成立",
            "每个中间域 $M$ 都满足 $M/F$ 是正规扩张",
            "若 $G$ 是交换群，则每个中间域 $M$ 都满足 $M/F$ 是 Galois 扩张"
          ],
          "answer": [
            0,
            1,
            2,
            4
          ],
          "explanation": "前三项是 Galois 基本定理的内容。第四项错误：例如 $E=\\mathbb Q(\\sqrt[3]{2},\\omega)$、$M=\\mathbb Q(\\sqrt[3]{2})$，对应子群为 2 阶子群，在 $S_3$ 中不正规，$M/\\mathbb Q$ 不正规。第五项正确：$G$ 交换时每个子群都正规，所以每个中间域 $M/F$ 都 Galois（可分性自动成立）。",
          "id": "galois-1--check-3"
        },
        {
          "type": "single",
          "question": "关于可分性，下列哪项正确？",
          "options": [
            "特征 $0$ 域上的每个不可约多项式都是可分的",
            "特征 $p$ 域上的每个不可约多项式都是可分的",
            "不可分现象只可能出现在代数闭域上",
            "多项式 $x^p-t$ 在 $\\mathbb F_p(t)$ 上是可分的"
          ],
          "answer": 0,
          "explanation": "特征 $0$ 时不可约 $f$ 的导数 $f'\\ne0$ 且次数小于 $\\deg f$，故 $\\gcd(f,f')=1$，$f$ 可分。特征 $p$ 时 $x^p-t\\in\\mathbb F_p(t)[x]$ 不可约但导数为 $0$，不可分，所以第二、四项错误。代数闭域上的不可约多项式只有一次多项式，都是可分的，故第三项错误。",
          "id": "galois-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $\\alpha=\\sqrt[3]{2}$。证明 $\\sqrt2$ 不属于 $\\mathbb Q(\\alpha)$，并求扩张次数 $[\\mathbb Q(\\sqrt2,\\alpha):\\mathbb Q]$。",
          "hint": "若 $\\sqrt2\\in\\mathbb Q(\\sqrt[3]{2})$，则 $\\mathbb Q(\\sqrt2)\\subseteq\\mathbb Q(\\sqrt[3]{2})$，用塔律比较次数 $2$ 与 $3$。",
          "solution": "由 $x^3-2$ 在 $\\mathbb Q$ 上不可约（Eisenstein 判据，$p=2$），$[\\mathbb Q(\\sqrt[3]{2}):\\mathbb Q]=3$；由 $x^2-2$ 不可约，$[\\mathbb Q(\\sqrt2):\\mathbb Q]=2$。\n\n反设 $\\sqrt2\\in\\mathbb Q(\\sqrt[3]{2})$，则 $\\mathbb Q(\\sqrt2)$ 是 $\\mathbb Q(\\sqrt[3]{2})$ 的中间域。由塔律，\n$$3=[\\mathbb Q(\\sqrt[3]{2}):\\mathbb Q]=[\\mathbb Q(\\sqrt[3]{2}):\\mathbb Q(\\sqrt2)]\\cdot[\\mathbb Q(\\sqrt2):\\mathbb Q]=2\\cdot[\\mathbb Q(\\sqrt[3]{2}):\\mathbb Q(\\sqrt2)],$$\n左边是奇数而右边是偶数，矛盾。所以 $\\sqrt2\\notin\\mathbb Q(\\sqrt[3]{2})$。\n\n于是 $x^2-2$ 在 $\\mathbb Q(\\sqrt[3]{2})$ 上没有根；二次多项式无根即不可约，所以 $[\\mathbb Q(\\sqrt2,\\sqrt[3]{2}):\\mathbb Q(\\sqrt[3]{2})]=2$。再由塔律，\n$$[\\mathbb Q(\\sqrt2,\\sqrt[3]{2}):\\mathbb Q]=2\\cdot3=6.$$",
          "id": "galois-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $E=\\mathbb Q(\\sqrt2,\\sqrt3)$。求 $\\operatorname{Gal}(E/\\mathbb Q)$、全部子群，以及每个子群对应的不动域；并指出哪些中间域在 $\\mathbb Q$ 上 Galois。",
          "hint": "每个自同构由 $\\sqrt2\\mapsto\\pm\\sqrt2$、$\\sqrt3\\mapsto\\pm\\sqrt3$ 决定，共有 $4$ 个；把它们写成 $\\sigma,\\tau$，并检查 $\\sigma\\tau$ 固定 $\\sqrt6$。",
          "solution": "$E$ 是 $(x^2-2)(x^2-3)$ 的分裂域，特征 $0$，故 $E/\\mathbb Q$ 是 Galois 扩张。由 $\\sqrt3\\notin\\mathbb Q(\\sqrt2)$（若 $\\sqrt3=a+b\\sqrt2$，平方比较可得 $ab=0$，再推出 $a^2=3$ 或 $2b^2=3$，无有理解），$[E:\\mathbb Q]=2\\cdot2=4$，故 $|G|=4$。\n\n自同构由 $\\sqrt2,\\sqrt3$ 的像决定。定义\n$$\\sigma:\\sqrt2\\mapsto-\\sqrt2,\\ \\sqrt3\\mapsto\\sqrt3;\\qquad \\tau:\\sqrt2\\mapsto\\sqrt2,\\ \\sqrt3\\mapsto-\\sqrt3.$$\n则 $\\sigma^2=\\tau^2=\\mathrm{id}$，且 $\\sigma\\tau=\\tau\\sigma$，故\n$$G=\\{1,\\sigma,\\tau,\\sigma\\tau\\}\\cong\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/2\\mathbb Z.$$\n\n子群与不动域（用 $[E^H:\\mathbb Q]=[G:H]$ 及“固定域包含显然被固定的元”确定等号）：\n- $G$ 的不动域：$\\mathbb Q$；\n- $\\langle\\sigma\\rangle$：$\\sigma$ 固定 $\\sqrt3$，故不动域为 $\\mathbb Q(\\sqrt3)$（次数 $[G:\\langle\\sigma\\rangle]=2$）；\n- $\\langle\\tau\\rangle$：不动域为 $\\mathbb Q(\\sqrt2)$；\n- $\\langle\\sigma\\tau\\rangle$：$\\sigma\\tau(\\sqrt6)=\\sqrt6$，故不动域为 $\\mathbb Q(\\sqrt6)$；\n- $\\{1\\}$ 的不动域为 $E$。\n\n$G$ 是交换群，所以每个子群都正规；由 Galois 对应，所有中间域 $\\mathbb Q(\\sqrt2),\\mathbb Q(\\sqrt3),\\mathbb Q(\\sqrt6)$ 都在 $\\mathbb Q$ 上 Galois。事实上它们分别是 $x^2-2$、$x^2-3$、$x^2-6$ 的分裂域，可直接验证。",
          "id": "galois-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $\\alpha=\\sqrt[4]{2}$，$E=\\mathbb Q(\\alpha,i)$。证明 $E/\\mathbb Q$ 是 Galois 扩张，且 $\\operatorname{Gal}(E/\\mathbb Q)\\cong D_4$（$8$ 阶二面体群）。",
          "hint": "先证 $[E:\\mathbb Q]=8$ 与 $E$ 是 $x^4-2$ 的分裂域。考虑 $\\sigma:\\alpha\\mapsto i\\alpha,\\ i\\mapsto i$ 与 $\\tau:\\alpha\\mapsto\\alpha,\\ i\\mapsto-i$，验证 $\\sigma^4=\\tau^2=\\mathrm{id}$、$\\tau\\sigma\\tau^{-1}=\\sigma^{-1}$。",
          "solution": "$x^4-2$ 在 $\\mathbb Q$ 上不可约（Eisenstein 判据，$p=2$），故 $[\\mathbb Q(\\alpha):\\mathbb Q]=4$。$\\mathbb Q(\\alpha)\\subseteq\\mathbb R$，而 $i\\notin\\mathbb R$，所以 $[E:\\mathbb Q(\\alpha)]=2$，从而\n$$[E:\\mathbb Q]=4\\cdot2=8.$$\n$x^4-2$ 的四个根为 $\\pm\\alpha,\\pm i\\alpha$，都在 $E$ 中，且 $E=\\mathbb Q(\\alpha,i)$ 由这些根生成，所以 $E$ 是 $x^4-2$ 的分裂域。特征 $0$ 时 $x^4-2$ 可分，故 $E/\\mathbb Q$ 是 Galois 扩张，$|G|=8$。\n\n定义 $\\sigma$：$\\sigma(\\alpha)=i\\alpha$，$\\sigma(i)=i$。由于 $E=\\mathbb Q(\\alpha,i)$，$\\alpha^4=2$、$i^2=-1$，而 $\\sigma$ 保持这两个关系（$(i\\alpha)^4=\\alpha^4=2$，$i^2+1=0$），它给出 $E$ 的自同构（更具体地，$x^4-2$ 不可约且 $i\\notin\\mathbb Q(\\alpha)$，故 $E\\cong\\mathbb Q[x,y]/(x^4-2,y^2+1)$；保持关系的指派给出域同态，其像包含 $i$ 与 $i\\alpha$，从而包含 $\\alpha=(i\\alpha)/i$，像是整个 $E$，故为自同构）。类似地，$\\tau$ 取复共轭：$\\tau(\\alpha)=\\alpha$，$\\tau(i)=-i$，它是自同构。\n\n计算阶：$\\sigma^2(\\alpha)=\\sigma(i\\alpha)=i\\cdot i\\alpha=-\\alpha$，$\\sigma^2(i)=i$，故 $\\sigma^4=\\mathrm{id}$ 且 $\\sigma$ 的阶为 $4$；$\\tau^2=\\mathrm{id}$。再算\n$$\\tau\\sigma\\tau^{-1}(\\alpha)=\\tau(\\sigma(\\alpha))=\\tau(i\\alpha)=-i\\alpha=\\sigma^{-1}(\\alpha),$$\n$$\\tau\\sigma\\tau^{-1}(i)=\\tau(\\sigma(-i))=\\tau(-i)=i=\\sigma^{-1}(i),$$\n故 $\\tau\\sigma\\tau^{-1}=\\sigma^{-1}$。又 $\\tau\\notin\\langle\\sigma\\rangle$（$\\tau$ 固定 $\\alpha$，而 $\\sigma^k(\\alpha)=i^k\\alpha$ 只有 $k=0$ 时等于 $\\alpha$，此时 $\\sigma^0=\\mathrm{id}$），所以 $\\langle\\sigma,\\tau\\rangle$ 有 $8$ 个元素，等于 $G$。因此\n$$G=\\langle\\sigma,\\tau\\mid\\sigma^4=\\tau^2=1,\\ \\tau\\sigma\\tau^{-1}=\\sigma^{-1}\\rangle\\cong D_4.$$",
          "id": "galois-1--exercise-3"
        }
      ],
      "takeaways": [
        "有限扩张 $K/F$ 的次数满足塔律；$\\alpha$ 的极小多项式给出 $F(\\alpha)\\cong F[x]/(m_\\alpha)$ 与次数 $\\deg m_\\alpha$。",
        "有限扩张必为代数扩张，反之不然；代数闭包存在且在 $F$-同构意义下唯一，所有不可约多项式在其中分裂。",
        "正规 = 不可约多项式有根就完全分裂（有限情形等价于分裂域）；可分 = 极小多项式无重根；特征 $0$ 时不可约多项式自动可分，特征 $p$ 时未必；有限 Galois 扩张 = 正规 + 可分，此时 $|\\operatorname{Gal}(E/F)|=[E:F]$。",
        "Galois 对应：子群 $H$ 对应不动域 $E^H$，$[E:E^H]=|H|$、$[E^H:F]=[G:H]$；$E^H/F$ Galois 当且仅当 $H\\trianglelefteq G$，此时 Galois 群为 $G/H$。",
        "x³-2 的分裂域次数为 $6$，Galois 群为 $S_3$；不正规的中间域对应不正规的子群，这体现对应把域的问题翻译成群的问题。"
      ],
      "furtherReading": [
        {
          "title": "Abstract Algebra",
          "author": "David S. Dummit, Richard M. Foote",
          "note": "域扩张、分裂域、可分性与 Galois 基本定理的标准参考，定理条件陈述严谨，习题丰富。"
        },
        {
          "title": "Galois Theory",
          "author": "David A. Cox",
          "note": "从古典问题引入 Galois 理论，例子丰富、动机清晰，适合在学完本课后继续深入。"
        },
        {
          "title": "Field and Galois Theory",
          "author": "Patrick Morandi",
          "note": "简洁的研究生入门教材，适合系统复习域论与 Galois 对应，并查阅更一般情形。"
        }
      ]
    },
    {
      "id": "galois-2",
      "courseId": "galois-theory",
      "order": 2,
      "title": "可解群、根式可解性与有限域",
      "summary": "定义可解群与根式扩张，陈述并解释 Galois 根式可解判据；证明 x^5-4x+2 的 Galois 群为 S_5 从而不可根式求解；系统讲解有限域的存在唯一性、循环乘法群、Frobenius 自同构与子域对应。",
      "estimatedMinutes": 65,
      "objectives": [
        "能判断常见群（S_3、S_4、A_5、D_4 等）是否可解，并用正规列证明可解性。",
        "能准确陈述 Galois 根式可解判据的条件，并解释两根式扩张与可解群之间的关系。",
        "能证明 x^5-4x+2 的 Galois 群是 S_5，并说明它为何不可根式求解。",
        "能证明有限域的存在唯一性、乘法群的循环性、Frobenius 自同构的阶与子域对应。"
      ],
      "content": "## 从一个问题开始\n\n二次、三次、四次方程都有求根公式；五次呢？Galois 的答案是：**一个多项式能否用根式求解，取决于它的 Galois 群是否可解。** 这不是关于“公式写得多复杂”的问题，而是关于根的对称群的结构。本课先定义可解群，说明它与根式扩张的关系；再用 $x^5-4x+2$ 展示一般五次方程为何不能根式求解；最后转向有限域，看 Frobenius 自同构如何给出最干净的 Galois 扩张例子。本课是导览：完整的 Kummer 理论与可解性证明需要更多工具，延伸阅读中有系统处理。\n\n## 可解群\n\n设 $G$ 为群。换位子 $[g,h]=ghg^{-1}h^{-1}$；由所有换位子生成的子群称为换位子群 $G'=[G,G]$，它是 $G$ 的正规子群，且 $G/G'$ 是交换群（$G$ 的“最大交换商”）。定义导出列\n$$\nG^{(0)}=G,\\qquad G^{(i+1)}=[G^{(i)},G^{(i)}].\n$$\n若存在 $n$ 使 $G^{(n)}=\\{e\\}$，则称 $G$ 为**可解群**。\n\n> **等价刻画** 群 $G$ 可解，当且仅当存在正规列 $G=G_0\\trianglerighteq G_1\\trianglerighteq\\cdots\\trianglerighteq G_n=\\{e\\}$，使每个商 $G_i/G_{i+1}$ 都是交换群；对有限群，还等价于存在正规列使每个商是素数阶循环群。\n\n从导出列可读出一个方向；反过来，若存在交换商的导出列，则由 $G'$ 的泛性质可归纳证明 $G^{(i)}\\le G_i$，故 $G^{(n)}=\\{e\\}$。有限群情形下，交换商可以继续细分为素数阶循环商的合成列，这就是最后一个等价。\n\n**例子.** 交换群都可解（$G'=\\{e\\}$）；有限 $p$-群可解；$S_3$ 可解，因为 $A_3\\trianglelefteq S_3$，且 $A_3\\cong\\mathbb Z/3\\mathbb Z$、$S_3/A_3\\cong\\mathbb Z/2\\mathbb Z$；$S_4$ 可解，因为\n$$1\\trianglelefteq V_4\\trianglelefteq A_4\\trianglelefteq S_4,\\qquad V_4\\cong\\mathbb Z/2\\times\\mathbb Z/2,\\quad A_4/V_4\\cong\\mathbb Z/3,\\quad S_4/A_4\\cong\\mathbb Z/2,$$\n其中 $V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}$。$D_4$ 可解（它是 $8$ 阶 $2$-群，也可写出正规列 $1\\trianglelefteq\\langle r^2\\rangle\\trianglelefteq\\langle r\\rangle\\trianglelefteq D_4$）。\n\n**不可解的例子.** $A_5$ 是单群且非交换，故不可解（单群的导出列要么停在 $\\{e\\}$，要么停在自身；$A_5$ 没有非平凡真正规子群，而 $A_5'$ 是正规子群，若 $A_5'=\\{e\\}$ 则 $A_5$ 交换，矛盾，所以导列停在 $A_5$）。由于 $A_5\\le A_n\\le S_n$（$n\\ge5$），而可解群的子群可解，所以 $S_n$（$n\\ge5$）不可解。可解性对子群、商群与扩张都封闭：若 $N\\trianglelefteq G$ 且 $N$、$G/N$ 都可解，则 $G$ 可解。这使“判断一个群是否可解”可以通过正规列逐层进行。\n\n## 根式可解性与 Galois 判据\n\n**根式扩张.** 域塔 $F=F_0\\subseteq F_1\\subseteq\\cdots\\subseteq F_m$ 若满足 $F_i=F_{i-1}(\\alpha_i)$ 且 $\\alpha_i^{n_i}\\in F_{i-1}$（$n_i$ 为正整数），称为根式扩张。若 $f\\in F[x]$ 的所有根都落在某个根式扩张中，则称 $f$ 可用根式求解。\n\n> **定理（Galois 根式可解判据）** 设 $F$ 是特征 $0$ 的域，$f\\in F[x]$，$E$ 是 $f$ 在 $F$ 上的分裂域。则 $f$ 可用根式求解，当且仅当 $\\operatorname{Gal}(E/F)$ 是可解群。\n\n**证明思路.** (“$\\Rightarrow$”) 设 $f$ 的根都在根式扩张 $M/F$ 中。取 $M$ 在 $F$ 上的 Galois 闭包 $N$。扩张 $N/F$ 的 Galois 群可解：根式塔的每一步在添入适当的单位根 $\\zeta_n$ 后变成循环扩张（这是 Kummer 理论的推论：若 $\\zeta_n\\in K$ 且 $L=K(\\alpha)$、$\\alpha^n\\in K$，则 $L/K$ 是循环扩张，阶整除 $n$），把所有这些循环扩张拼起来，得到 $N/F$ 的一个正规列，其商都是交换群。于是 $\\operatorname{Gal}(N/F)$ 可解；$E\\subseteq N$，而 $\\operatorname{Gal}(E/F)$ 是 $\\operatorname{Gal}(N/F)$ 的商群，故可解。\n(“$\\Leftarrow$”) 设 $G=\\operatorname{Gal}(E/F)$ 可解。取 $G$ 的合成列，得到正规列使每个商为 $p$ 阶循环群；由 Galois 对应，得到域塔\n$$F=K_0\\subseteq K_1\\subseteq\\cdots\\subseteq K_r=E,$$\n其中每个 $K_i/K_{i-1}$ 是 $p$ 阶循环扩张。先添入所有相关的 $p$ 次单位根；在含 $\\zeta_p$ 的域上，$p$ 阶循环扩张可由添入一个 $p$ 次根得到（Kummer 理论，或 Lagrange 预解式）；把各步的根逐个添入，就得到包含 $E$ 的根式扩张，故 $f$ 可用根式求解。$\\square$\n\n完整证明需要 Kummer 理论与 Hilbert 90，本课只给主线；但判据的用法很清楚：**求 Galois 群，判断它是否可解。**\n\n**次数不超过 $4$ 的多项式.** 若 $f$ 是 $n$ 次多项式，特征 $0$，则 $G=\\operatorname{Gal}(E/F)$ 嵌入 $n$ 个根的置换群 $S_n$（$G$ 在根上的作用忠实）。对 $n\\le4$，$S_2$ 交换，$S_3$、$S_4$ 可解，故 $G$ 可解，于是**所有次数不超过 $4$ 的多项式都可用根式求解**。这解释了为什么二次、三次、四次方程都有求根公式。\n\n**五次的反例：$f(x)=x^5-4x+2$.** 我们证明它的 Galois 群是 $S_5$，因而不可根式求解。\n\n- 不可约：对 $p=2$ 用 Eisenstein 判据（除首项外系数 $0,0,0,-4,2$ 都被 $2$ 整除，常数项 $2$ 不被 $4$ 整除），故 $f$ 在 $\\mathbb Q$ 上不可约。\n- 实根个数：$f'(x)=5x^4-4$，临界点为 $\\pm a$，$a=(4/5)^{1/4}$。$f(-a)=\\frac{16}{5}a+2>0$；$f(a)=2-\\frac{16}{5}a<0$（因 $a>5/8$，而 $(5/8)^4<4/5$）。结合 $f$ 在 $(-\\infty,-a)$、$(a,\\infty)$ 上递增，在 $(-a,a)$ 上递减，且 $x\\to\\pm\\infty$ 时 $f\\to\\pm\\infty$，可知 $f$ 恰有 $3$ 个实根，另有一对共轭复根。\n- 复共轭是分裂域上的自同构，固定 $3$ 个实根、交换那对非实根，所以 $G$ 含一个换位。\n- 不可约性保证 $G$ 在 $5$ 个根上传递，故 $5\\mid|G|$；由 Cauchy 定理 $G$ 含 $5$ 阶元，即一个 $5$-循环。\n- 设该换位为 $\\tau$，$5$-循环为 $c$。共轭 $c^k\\tau c^{-k}$（$k=0,\\dots,4$）给出 $5$ 个换位，它们对应 $5$ 个根上一个 $5$-圈的 $5$ 条边；连通图上边的换位生成整个对称群，故 $G=S_5$。（因为 $5$ 为素数，$\\tau$ 的共轭轨道恰有 $5$ 个元素，构成的 $2$-正则图是连通的 $5$-圈。）\n\n$S_5$ 不可解，所以 $f$ 不可用根式求解。因此“一般五次方程没有根式解”的准确含义是：**存在不能用根式求解的五次多项式**，而不是每一个五次多项式都不可解。\n\n## 有限域\n\n设 $q=p^n$，$p$ 为素数。**存在唯一的 $q$ 元域** $\\mathbb F_q$，且 $\\mathbb F_q$ 是 $x^q-x$ 在 $\\mathbb F_p$ 上的分裂域。\n\n**构造与唯一性.** 取 $x^{p^n}-x$ 在 $\\mathbb F_p$ 上的分裂域 $E$。其导数\n$$(x^{p^n}-x)'=p^nx^{p^n-1}-1=-1\\ne0,$$\n故 $x^{p^n}-x$ 无重根，共有 $p^n$ 个不同根。若 $a,b$ 是根，则 $(a+b)^{p^n}=a^{p^n}+b^{p^n}=a+b$（特征 $p$ 下 Frobenius 是加法同态），$(ab)^{p^n}=ab$，且 $a\\ne0$ 时 $(a^{-1})^{p^n}=a^{-1}$，所以全体根构成 $E$ 的一个子域，恰有 $p^n$ 个元素；由于它包含 $\\mathbb F_p$ 且含全部根，它就是 $E$。反之，若 $K$ 是 $q$ 元域，则 $K^\\times$ 有 $q-1$ 个元素，每个非零元满足 $x^{q-1}=1$，再加上 $0$ 满足 $x^q=x$，所以 $K$ 是 $x^q-x$ 的分裂域；分裂域在同构意义下唯一，故 $q$ 元域唯一。\n\n**乘法群是循环群.** $\\mathbb F_q^\\times$ 是 $q-1$ 阶循环群。证明思路：设 $a$ 在 $\\mathbb F_q^\\times$ 中的阶 $m$ 最大。有限交换群中任意两元素的阶的最小公倍数仍是某个元素的阶（对每个素数的准素分量取阶最大者再合并），所以每个元素的阶都整除 $m$，即所有元素满足 $x^m=1$。多项式 $x^m-1$ 在域中至多有 $m$ 个根，故 $q-1\\le m$；另一方面 $m\\mid q-1$（拉格朗日定理），故 $m=q-1$，于是 $a$ 生成整个乘法群。\n\n**Frobenius 自同构与子域.** 映射 $\\varphi:x\\mapsto x^p$ 是 $\\mathbb F_{p^n}$ 的自同构（特征 $p$ 下 $(a+b)^p=a^p+b^p$，且 $\\varphi$ 是单射，有限域上单射即满射），且固定 $\\mathbb F_p$。$\\varphi^d(x)=x^{p^d}$；当 $d<n$ 时 $x^{p^d}-x$ 至多有 $p^d<p^n$ 个根，故 $\\varphi^d\\ne\\mathrm{id}$，而 $\\varphi^n=\\mathrm{id}$，所以 $\\varphi$ 的阶为 $n$。由于 $\\mathbb F_{p^n}/\\mathbb F_p$ 是分裂域且可分，$|\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)|=n$，故\n$$\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)=\\langle\\varphi\\rangle\\cong\\mathbb Z/n\\mathbb Z.$$\n子域方面：$\\mathbb F_{p^d}\\subseteq\\mathbb F_{p^n}$ 当且仅当 $d\\mid n$；每个 $d\\mid n$ 恰有一个 $d$ 次子域 $\\mathbb F_{p^d}$。若 $d\\mid n$，则 $x^{p^d}-x\\mid x^{p^n}-x$（因 $p^d-1\\mid p^n-1$），根集包含关系成立；反之若 $\\mathbb F_{p^d}\\subseteq\\mathbb F_{p^n}$，塔律给出 $d\\mid n$。在 Galois 对应下，子群 $\\langle\\varphi^d\\rangle$（$d\\mid n$）的不动域是 $\\mathbb F_{p^d}$；所以有限域的 Galois 对应就是因子格：子域与 $n$ 的因子一一对应。\n\n**例子：$\\mathbb F_4$.** 由 $x^2+x+1$ 在 $\\mathbb F_2$ 上不可约，$K=\\mathbb F_2[x]/(x^2+x+1)$ 是 $4$ 元域。设 $\\alpha=[x]$，则 $\\alpha^2=\\alpha+1$，$\\alpha^3=1$，$\\mathbb F_4^\\times=\\{1,\\alpha,\\alpha^2\\}$。Frobenius $\\varphi(\\alpha)=\\alpha^2=\\alpha+1$，$\\varphi^2(\\alpha)=\\alpha$，阶为 $2$，固定域为 $\\mathbb F_2$。子域只有 $\\mathbb F_2$ 与 $\\mathbb F_4$，与 $2$ 的因子 $1,2$ 对应。\n\n## 例题\n\n**例 1（$S_4$ 可解）** 用正规列证明 $S_4$ 是可解群。\n\n解：令 $V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}$。$V_4$ 对乘法与取逆封闭（三个双换位两两相乘仍是双换位），且由三个双换位与恒等元组成，是子群，阶为 $4$，同构于 $\\mathbb Z/2\\times\\mathbb Z/2$。$S_4$ 中所有双换位构成一个共轭类（共 $3$ 个，加上恒等元恰为 $V_4$），故 $V_4\\trianglelefteq S_4$，从而 $V_4\\trianglelefteq A_4$。于是\n$$1\\trianglelefteq V_4\\trianglelefteq A_4\\trianglelefteq S_4.$$\n各商群：$V_4/1\\cong V_4$ 交换；$|A_4/V_4|=12/4=3$，阶为素数的群是循环群，故 $A_4/V_4\\cong\\mathbb Z/3$；$S_4/A_4\\cong\\mathbb Z/2$（符号同态的核为 $A_4$）。所有商都交换，所以 $S_4$ 可解。由根式可解判据，任何四次多项式（特征 $0$）都可用根式求解。\n\n**例 2（$x^5-4x+2$ 不可根式求解）** 见上一节；其要点归纳为：$f$ 不可约、恰有 $3$ 个实根、Galois 群含换位与 $5$-循环，故为 $S_5$，不可解。\n\n**例 3（有限域的 Galois 对应）** 对 $\\mathbb F_{2^6}$，写出它的全部子域、Galois 群及对应的子群。\n\n解：$\\mathbb F_{64}=\\mathbb F_{2^6}$，$\\operatorname{Gal}(\\mathbb F_{64}/\\mathbb F_2)=\\langle\\varphi\\rangle\\cong\\mathbb Z/6\\mathbb Z$，$\\varphi(x)=x^2$。$6$ 的因子为 $1,2,3,6$，故子域为\n$$\\mathbb F_2\\subset\\mathbb F_4\\subset\\mathbb F_{64},\\qquad \\mathbb F_2\\subset\\mathbb F_8\\subset\\mathbb F_{64},$$\n即 $\\mathbb F_2,\\mathbb F_4,\\mathbb F_8,\\mathbb F_{64}$ 四个子域。群 $\\mathbb Z/6\\mathbb Z$ 的子群有 $\\{0\\}$、$\\{0,3\\}$、$\\{0,2,4\\}$、$\\mathbb Z/6\\mathbb Z$，阶分别为 $1,2,3,6$；对应的不动域阶分别为 $2^6=64,2^3=8,2^2=4,2^1=2$。对应关系为\n$$\\langle\\varphi\\rangle\\leftrightarrow\\mathbb F_2,\\qquad \\langle\\varphi^2\\rangle\\leftrightarrow\\mathbb F_4,\\qquad \\langle\\varphi^3\\rangle\\leftrightarrow\\mathbb F_8,\\qquad \\{1\\}\\leftrightarrow\\mathbb F_{64},$$\n其中 $\\langle\\varphi^d\\rangle$ 的不动域是 $\\mathbb F_{2^d}$（$d\\mid6$）。验证：$\\varphi^2(x)=x^4$ 固定 $\\mathbb F_4$ 的元素（$x^4=x$），$\\varphi^3(x)=x^8$ 固定 $\\mathbb F_8$ 的元素（$x^8=x$）。\n\n## 常见误区与联系\n\n- **“五次方程都不可根式求解”**：错。有些五次多项式 Galois 群可解（例如 $x^5-2$ 的 Galois 群是可解群），因而可用根式求解；不可根式求解的只是那些 Galois 群不可解的五次多项式。\n- **“Galois 群可解就一定每个根都能写成简单根式”**：判据保证存在某个根式扩张包含全部根，但不承诺根的表达式简短；高次情形表达式可能非常复杂。\n- **“可解群就是交换群”**：错。$S_3$、$S_4$ 都非交换却可解；可解比交换宽松。$A_5$ 是单群中最小不可解的例子。\n- **“有限域的乘法群可能是非循环的”**：错。$\\mathbb F_q^\\times$ 总是循环群，它的每个子群也都是循环群。不要把 $\\mathbb F_q^\\times$ 与一般的 $(\\mathbb Z/n\\mathbb Z)^\\times$（可能不循环）混淆。\n- **“Frobenius 是 $\\mathbb F_{p^n}$ 的恒等映射”**：错。$\\varphi$ 的阶是 $n$；它只在 $\\mathbb F_p$ 上恒等。固定域恰为 $\\mathbb F_p$ 当且仅当 $\\varphi$ 生成整个 Galois 群（这里是的）。\n- **联系**：根式可解性把“解方程”化为“群是否可解”，是 Galois 理论的高潮；有限域的 Frobenius 是数论、编码理论与密码学的基本工具；$A_5$ 的不可解性与正二十面体的旋转对称、可解群与几何作图问题也有深刻联系。后续的代数数论与表示论会继续使用“群—域”对应的思想。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个群不是可解群？",
          "options": [
            "$S_3$",
            "$S_4$",
            "$A_5$",
            "$D_4$"
          ],
          "answer": 2,
          "explanation": "$A_5$ 是非交换单群，其换位子群是 $A_5$ 本身，导出列不终止于 $\\{e\\}$，故不可解。$S_3$ 有正规列 $1\\trianglelefteq A_3\\trianglelefteq S_3$；$S_4$ 有正规列 $1\\trianglelefteq V_4\\trianglelefteq A_4\\trianglelefteq S_4$，商分别为交换群；$D_4$ 是 $8$ 阶 $2$-群，可解。",
          "id": "galois-2--check-1"
        },
        {
          "type": "single",
          "question": "设 $F$ 是特征 $0$ 的域，$f\\in F[x]$ 的分裂域为 $E$。若 $\\operatorname{Gal}(E/F)$ 可解，下列哪项一定正确？",
          "options": [
            "$f$ 可用根式求解",
            "$f$ 的所有根都属于 $F$",
            "$f$ 在 $F$ 上不可约",
            "$\\deg f\\le4$"
          ],
          "answer": 0,
          "explanation": "由 Galois 根式可解判据，可解性等价于可用根式求解。其余都不一定：$x^2-2$ 的根不在 $\\mathbb Q$ 中；$f$ 也可以可约；$x^5-2$ 的 Galois 群是 $20$ 阶可解群，说明次数可以大于 $4$。",
          "id": "galois-2--check-2"
        },
        {
          "type": "input",
          "question": "求 $\\mathbb F_8^\\times$ 的阶（元素个数）。",
          "accepted": [
            "7"
          ],
          "placeholder": "输入一个正整数",
          "explanation": "$\\mathbb F_8$ 有 $8$ 个元素，去掉零元后剩下 $7$ 个非零元，它们对乘法封闭并构成群 $\\mathbb F_8^\\times$，其阶为 $8-1=7$。事实上这个群是 $7$ 阶循环群，例如在 $\\mathbb F_2[x]/(x^3+x+1)$ 中 $x$ 的阶就是 $7$。",
          "id": "galois-2--check-3"
        },
        {
          "type": "multiple",
          "question": "关于有限域 $\\mathbb F_{p^n}$，以下哪些说法正确？",
          "options": [
            "$\\mathbb F_{p^n}^\\times$ 是 $p^n-1$ 阶循环群",
            "Frobenius 自同构 $x\\mapsto x^p$ 生成 $\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)$，且阶为 $n$",
            "$\\mathbb F_{p^m}$ 是 $\\mathbb F_{p^n}$ 的子域当且仅当 $m\\mid n$",
            "$\\mathbb F_{p^n}$ 的每个子域都是某个 Frobenius 幂的不动域",
            "$\\mathbb F_{p^n}$ 的乘法群是 $n$ 阶循环群"
          ],
          "answer": [
            0,
            1,
            2,
            3
          ],
          "explanation": "第一项是有限域乘法群的结构；第二项是 Frobenius 的阶与 Galois 群的计算；第三项由塔律与 $x^{p^m}-x\\mid x^{p^n}-x$ 得到；第四项由子域恰好是 $\\mathbb F_{p^d}$（$d\\mid n$），且它是 $\\langle\\varphi^d\\rangle$ 的不动域得出。第五项错误：$\\mathbb F_{p^n}$ 的乘法群阶为 $p^n-1$，不是 $n$。",
          "id": "galois-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "用正规列证明对称群 $S_4$ 是可解群，并说明各商群为何是交换群。",
          "hint": "取 $V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}$，说明它正规于 $S_4$、$A_4$、$S_4$ 的阶与商群的阶，再用“素数阶群循环”。",
          "solution": "令 $V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}$。它是子群：三个双换位彼此相乘仍是双换位（例如 $(12)(34)\\cdot(13)(24)=(14)(23)$），阶为 $4$，同构于 $\\mathbb Z/2\\times\\mathbb Z/2$。\n\n正规性：$S_4$ 中恰有 $3$ 个双换位，它们构成一个共轭类；共轭保持元素类型，所以对任意 $g\\in S_4$，$gV_4g^{-1}=V_4$。因此 $V_4\\trianglelefteq S_4$，从而 $V_4\\trianglelefteq A_4$（$A_4\\le S_4$）。又 $A_4=\\ker(\\operatorname{sgn})\\trianglelefteq S_4$。于是\n$$1\\trianglelefteq V_4\\trianglelefteq A_4\\trianglelefteq S_4.$$\n逐个看商群：$V_4/1\\cong V_4\\cong\\mathbb Z/2\\times\\mathbb Z/2$ 是交换群；$|A_4/V_4|=12/4=3$，而素数阶群必为循环群，故 $A_4/V_4\\cong\\mathbb Z/3$；$S_4/A_4\\cong\\mathbb Z/2$（符号同态的像是 $\\{\\pm1\\}$，核为 $A_4$）。\n\n所有商群都交换，所以 $S_4$ 可解。由根式可解判据（特征 $0$），每个四次多项式都可用根式求解。",
          "id": "galois-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $K=\\mathbb F_2[x]/(x^3+x+1)$。证明 $K$ 是 $8$ 元域，$x$ 在 $K^\\times$ 中的阶为 $7$，并求 Frobenius 自同构 $\\varphi(y)=y^2$ 在 $K$ 上的全部轨道。",
          "hint": "先看 $x^3+x+1$ 在 $\\mathbb F_2$ 中有没有根；在 $K$ 中 $x^3=x+1$，依次计算 $x$ 的幂。Frobenius 轨道大小整除 $3$。",
          "solution": "$x^3+x+1$ 在 $\\mathbb F_2$ 中的取值：$0\\mapsto1$，$1\\mapsto1+1+1=1\\ne0$，故无一次因子；次数为 $3$，所以不可约。于是 $K$ 是域，元素为 $a+bx+cx^2$（$a,b,c\\in\\mathbb F_2$），共 $2^3=8$ 个；作为 $\\mathbb F_2$-向量空间维数为 $3$。\n\n在 $K$ 中 $x^3=x+1$。依次计算：\n$$x^1=x,\\quad x^2=x^2,\\quad x^3=x+1,\\quad x^4=x^2+x,\\quad x^5=x^2+x+1,\\quad x^6=x^2+1,\\quad x^7=1.$$\n这 $7$ 个幂互不相同，所以 $x$ 的阶为 $7$，$K^\\times=\\{1,x,x^2,\\dots,x^6\\}$ 是 $7$ 阶循环群。\n\nFrobenius：$\\varphi(a+bx+cx^2)=a+bx^2+cx^4=a+cx+(b+c)x^2$，因为 $x^4=x^2+x$。不动点满足 $b=0$、$c=0$（比较系数），即 $\\{0,1\\}=\\mathbb F_2$。其余轨道：\n$$\\{x,\\ x^2,\\ x^2+x\\},\\qquad \\{x+1,\\ x^2+1,\\ x^2+x+1\\}.$$\n直接验证：$\\varphi(x)=x^2$，$\\varphi(x^2)=x^4=x^2+x$，$\\varphi(x^2+x)=x^4+x^2=x$；以及 $\\varphi(x+1)=x^2+1$，$\\varphi(x^2+1)=x^4+1=x^2+x+1$，$\\varphi(x^2+x+1)=x+1$。连同两个不动点 $\\{0\\},\\{1\\}$，全部 $8$ 个元素恰好被分完。轨道大小 $1$ 或 $3$，与 $|\\operatorname{Gal}(K/\\mathbb F_2)|=3$ 一致。",
          "id": "galois-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $q=p^n$。证明乘法群 $\\mathbb F_q^\\times$ 是循环群。",
          "hint": "设 $a\\in\\mathbb F_q^\\times$ 的阶 $m$ 最大。用有限交换群中“两元素阶的最小公倍数仍是某元素的阶”证明每个元素的阶都整除 $m$；于是所有元素都满足 $x^m=1$。再用多项式根数上界与拉格朗日定理夹逼 $m$。",
          "solution": "记 $G=\\mathbb F_q^\\times$，$|G|=q-1$。取 $a\\in G$ 使 $m=\\operatorname{ord}(a)$ 最大。\n\n先证每个 $b\\in G$ 的阶都整除 $m$。有限交换群有一个标准性质：任意两个元素的阶的最小公倍数仍是某个元素的阶（证明思路：对每个素数 $p$，把两个元素分解到 $p$-准素分量，取 $p$-幂阶较大的那个；不同素数的分量再合并，就得到阶为最小公倍数的元素）。若 $b$ 的阶 $k$ 不整除 $m$，则 $\\operatorname{lcm}(m,k)>m$ 是某个元素的阶，与 $m$ 的最大性矛盾。因此 $k\\mid m$ 对所有 $b$ 成立。\n\n于是对每个 $b\\in G$ 有 $b^m=1$，即 $G$ 的 $q-1$ 个元素都是多项式 $x^m-1$ 的根。域中一个 $m$ 次多项式至多有 $m$ 个根，所以\n$$q-1\\le m.$$\n另一方面，由拉格朗日定理，$m=\\operatorname{ord}(a)\\mid|G|=q-1$，所以 $m\\le q-1$。两式合起来得 $m=q-1$。因此 $a$ 的阶为 $q-1$，$G=\\langle a\\rangle$ 是循环群。\n\n例如 $q=8$ 时 $\\mathbb F_8^\\times$ 是 $7$ 阶循环群；$q=9$ 时是 $8$ 阶循环群。一般 $\\mathbb F_q^\\times$ 的生成元称为本原元，它在编码、密码学与有限域上的离散对数问题中是核心对象。",
          "id": "galois-2--exercise-3"
        }
      ],
      "takeaways": [
        "可解群 = 有交换商的正规列（有限群等价于有素数阶循环商的合成列）；子群、商群与扩张保持可解，$A_5$ 与 $S_n$（$n\\ge5$）不可解。",
        "特征 $0$ 域上，$f$ 可用根式求解当且仅当分裂域的 Galois 群可解；次数不超过 $4$ 的多项式总是可根式求解。",
        "$x^5-4x+2$ 不可约、恰有三个实根，Galois 群含换位与 $5$-循环，故为 $S_5$，因而不可根式求解。",
        "有限域 $\\mathbb F_q$ 存在且唯一（$q=p^n$），是 $x^q-x$ 的分裂域；$\\mathbb F_q^\\times$ 是 $q-1$ 阶循环群。",
        "Frobenius $x\\mapsto x^p$ 生成 $\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)\\cong\\mathbb Z/n\\mathbb Z$；子域恰为 $\\mathbb F_{p^d}$（$d\\mid n$），Galois 对应就是因子格。"
      ],
      "furtherReading": [
        {
          "title": "Abstract Algebra",
          "author": "David S. Dummit, Richard M. Foote",
          "note": "可解群、Galois 理论、Kummer 理论与有限域章节标准且详细，适合作为本课的主教材。"
        },
        {
          "title": "Galois Theory",
          "author": "David A. Cox",
          "note": "从古典问题出发讲 Galois 理论，对根式可解性、Kummer 理论与五次方程有清晰处理。"
        },
        {
          "title": "Algebra",
          "author": "Serge Lang",
          "note": "研究生层次的系统参考，涵盖可解群、Kummer 理论与有限域；适合进阶查阅与补全证明细节。"
        }
      ]
    },
    {
      "id": "functional-analysis-1",
      "courseId": "functional-analysis",
      "order": 1,
      "title": "赋范空间、Banach 与 Hilbert 空间",
      "summary": "从有限维线性代数出发，引入赋范空间、Banach 空间与 Hilbert 空间，讲清完备性、正交投影与 Riesz 表示定理的主线，并阐明无限维中范数不等价、单位球不紧致等根本差异。",
      "estimatedMinutes": 60,
      "objectives": [
        "能写出范数、Banach 空间与 Hilbert 空间的定义，并判断常见序列空间与函数空间是否完备。",
        "能用平行四边形律判断一个赋范空间是否为内积空间，并计算常见空间的范数。",
        "能叙述并证明正交投影定理与 Riesz 表示定理的基本思路，解释正交分解。",
        "能说明无限维与有限维在范数等价性、单位球紧致性、线性泛函连续性上的本质差异。"
      ],
      "content": "## 从有限维到无限维\n\n在线性代数里，$\\mathbb R^n$ 上的每一把范数都等价，每个线性映射都有界，闭单位球紧致，闭有界集一定紧致。这些结论太好用，以至于容易让人以为它们“本来就该如此”。泛函分析的第一课，就是把这些结论逐条拿到无限维空间里检验：有的仍然成立（完备性可以保留），有的彻底失效（单位球不再紧致，线性泛函未必连续），有的需要新的结构（内积、投影、对偶）。\n\n为什么要在无限维里做线性代数？因为微分方程、积分方程、Fourier 分析、量子力学里的“向量”是函数，而不是有限个坐标。例如求解积分方程 $(I-K)f=g$，或把函数按 Fourier 级数展开，都是在无穷维空间里做线性运算；要谈极限与误差，就必须有范数和完备性。\n\n## 赋范空间与 Banach 空间\n\n> **定义（赋范空间）** 设 $X$ 是实或复向量空间。函数 $\\|\\cdot\\|:X\\to[0,\\infty)$ 若满足正定性、齐次性 $\\|\\lambda x\\|=|\\lambda|\\|x\\|$ 与三角不等式 $\\|x+y\\|\\le\\|x\\|+\\|y\\|$，称为范数；$(X,\\|\\cdot\\|)$ 称为赋范空间。若由 $d(x,y)=\\|x-y\\|$ 定义的度量完备，即每个 Cauchy 列都收敛，则称 $X$ 为 **Banach 空间**。\n\n最重要的例子有：\n\n- $\\mathbb R^n$ 或 $\\mathbb C^n$ 上的 $p$-范数 $\\|x\\|_p=(\\sum_{i=1}^n|x_i|^p)^{1/p}$（$1\\le p<\\infty$）与 $\\|x\\|_\\infty=\\max_i|x_i|$。\n- 序列空间 $\\ell^p=\\{(x_n):\\sum_{n\\ge1}|x_n|^p<\\infty\\}$（$1\\le p<\\infty$），范数 $\\|x\\|_p=(\\sum|x_n|^p)^{1/p}$；$\\ell^\\infty$ 为有界序列空间，范数 $\\|x\\|_\\infty=\\sup_n|x_n|$；$c_0$ 为趋于 $0$ 的序列，它是 $\\ell^\\infty$ 的闭子空间。\n- 连续函数空间 $C[0,1]$，范数 $\\|f\\|_\\infty=\\max_{[0,1]}|f|$；更一般地 $C(K)$，$K$ 紧致。\n- 测度空间上的 $L^p$ 空间（需要测度论），$1\\le p\\le\\infty$；$L^p$ 完备是 Riesz–Fischer 定理。\n\n$C[0,1]$ 在 sup 范数下完备的证明很典型：若 $(f_n)$ 是 sup 范数下的 Cauchy 列，则对每个 $x$，$(f_n(x))$ 是 Cauchy 实数列，逐点收敛到某 $f(x)$；由一致 Cauchy 性，$f_n\\to f$ 一致，而连续函数的一致极限连续，所以 $f\\in C[0,1]$ 且 $\\|f_n-f\\|_\\infty\\to0$。类似地，$\\ell^p$ 的完备性先用坐标极限再以 Fatou 引理或 Minkowski 不等式估计范数；$L^p$ 的完备性则依赖测度论中的 Riesz–Fischer 定理。\n\n有限维与无限维的第一个分水岭是**范数等价性**。在有限维向量空间上，任意两个范数等价：存在 $c,C>0$ 使 $c\\|x\\|_1\\le\\|x\\|_2\\le C\\|x\\|_1$。因此有限维赋范空间都完备，且只有一种 norm 拓扑。证明可先与 $\\ell^1$ 范数比较，利用单位球面紧致取得最小、最大值。在无限维，范数等价性一般失效。例如在 $C[0,1]$ 上，$\\|f\\|_1=\\int_0^1|f|\\,dx\\le\\|f\\|_\\infty$，但取 $f_n(x)=x^n$，则 $\\|f_n\\|_\\infty=1$ 而 $\\|f_n\\|_1=1/(n+1)\\to0$，所以不存在 $c>0$ 使 $\\|f\\|_\\infty\\le c\\|f\\|_1$。换句话说，sup 范数与 $L^1$ 范数给出不同的拓扑，尽管它们定义在同一个向量空间上。\n\n第二个分水岭是**紧致性**。有限维赋范空间中，单位球紧致（Heine–Borel），所以闭有界集紧致，有界序列有收敛子列。无限维中这一结论失效：$\\ell^2$ 中的标准基 $(e_n)$ 满足 $\\|e_n\\|=1$，但 $n\\ne m$ 时 $\\|e_n-e_m\\|_2=\\sqrt2$，没有任何收敛子列；在 $C[0,1]$ 中取 $f_n(x)=x^n$，则 $\\|f_n\\|_\\infty=1$，但它没有一致收敛子列（任何一致收敛子列的极限必须等于其逐点极限，而逐点极限在 $x=1$ 处跳跃，不连续）。事实上，**Riesz 定理**说：赋范空间是有限维的，当且仅当它的闭单位球紧致。证明用 Riesz 引理：若 $Y$ 是真闭子空间且 $0<\\theta<1$，存在 $\\|x\\|=1$ 使 $\\operatorname{dist}(x,Y)\\ge\\theta$；由此可在无限维空间里递归构造两两距离至少 $1/2$ 的单位向量列，它当然没有收敛子列。于是无限维赋范空间的单位球不是紧集，而它是有界闭集——这直接说明 Heine–Borel 定理不能推广到无限维。\n\n还要注意：**完备性是范数与空间共同决定的**。同一个向量空间可以赋以两个范数，一个完备、一个不完备。例如 $\\ell^1$（所有绝对可和序列）赋以 $\\|\\cdot\\|_2$ 时就不完备：部分和列 $x^{(N)}=(1,\\frac12,\\dots,\\frac1N,0,\\dots)$ 在 $\\|\\cdot\\|_2$ 下是 Cauchy 列，但其逐坐标极限 $(1/n)$ 不在 $\\ell^1$ 中（调和级数发散），因此它在 $\\ell^1$ 中没有 $\\ell^2$ 极限。这说明“完备”不是底层集合的性质，不能只检查 Cauchy 列的形式而忘记它是否在空间里收敛。\n\n## Hilbert 空间：重新拥有内积\n\n> **定义（Hilbert 空间）** 实或复向量空间 $H$ 上的内积 $\\langle\\cdot,\\cdot\\rangle$ 对第一个变量线性、对第二个变量共轭线性（实情形为对称双线性），满足正定性与共轭对称性。若 $\\|x\\|=\\sqrt{\\langle x,x\\rangle}$ 使 $H$ 完备，则称 $H$ 为 Hilbert 空间。\n\n本课约定内积对第一个变量线性。内积空间自动满足 Cauchy–Schwarz 不等式 $|\\langle x,y\\rangle|\\le\\|x\\|\\|y\\|$，以及**平行四边形律**\n$$\n\\|x+y\\|^2+\\|x-y\\|^2=2(\\|x\\|^2+\\|y\\|^2).\n$$\n反过来，若一个赋范空间的范数满足平行四边形律，则可由极化恒等式\n$$\n\\langle x,y\\rangle=\\frac14\\bigl(\\|x+y\\|^2-\\|x-y\\|^2\\bigr)\n$$\n（实情形）恢复内积，因此 Hilbert 空间正是范数满足平行四边形律的 Banach 空间。$\\ell^2$、$L^2$、有限维欧氏空间都是 Hilbert 空间；$\\ell^1$、$L^1$、$C[0,1]$（sup 范数）都不是：在 $\\ell^1$ 中取 $e_1,e_2$，在 $C[0,1]$ 中取 $f=1$、$g=x$，平行四边形律两边分别为 $8$ 与 $4$、$5$ 与 $4$，都不相等。$L^1$ 的反例可取 $f=\\mathbf 1_{[0,1/2]}$、$g=\\mathbf 1_{[1/2,1]}$。\n\nHilbert 空间最重要的几何性质是**正交投影定理**：若 $C\\subseteq H$ 非空、闭且凸，则对每个 $x\\in H$，存在唯一的 $y\\in C$ 使 $\\|x-y\\|=\\operatorname{dist}(x,C)$。若 $C$ 是闭线性子空间 $M$，则 $y=Px$ 由 $\\langle x-Px,m\\rangle=0$（对一切 $m\\in M$）刻画，并得到正交分解\n$$\nH=M\\oplus M^\\perp,\\qquad x=Px+(x-Px),\\qquad \\|x\\|^2=\\|Px\\|^2+\\|x-Px\\|^2.\n$$\n证明思路是：取 $y_n\\in C$ 使 $\\|x-y_n\\|\\to d$，把平行四边形律用于 $x-y_n$ 与 $x-y_m$，可推出 $(y_n)$ 是 Cauchy 列，完备性给出极限 $y\\in C$；严格凸性保证唯一。若 $C=M$ 是子空间，则对任意 $m\\in M$，函数 $t\\mapsto\\|x-y-tm\\|^2$ 在 $t=0$ 取最小值，求导得 $\\langle x-y,m\\rangle=0$。这个定理把有限维的“垂足”推广到无限维；它是 Riesz 表示定理、最小二乘与条件期望的几何基础。要注意，在一般的 Banach 空间（范数未必来自内积），闭凸集的最佳逼近点未必唯一；例如在 $(\\mathbb R^2,\\|\\cdot\\|_\\infty)$ 中，原点到线段 $\\{(1,t):-1\\le t\\le1\\}$ 的最近点就不唯一。\n\n由投影定理可证 **Riesz 表示定理**：$H$ 上每个有界线性泛函 $f$ 都可唯一写成 $f(x)=\\langle x,y\\rangle$，且 $\\|f\\|=\\|y\\|$。证明要点：若 $f\\ne0$，令 $M=\\ker f$，取 $z\\in M^\\perp\\setminus\\{0\\}$；对任意 $x$，向量 $x-\\frac{f(x)}{f(z)}z$ 属于 $M$，与 $z$ 正交，解出 $f(x)$ 即得 $y=\\frac{f(z)}{\\|z\\|^2}z$（实情形）。这说明 Hilbert 空间的对偶空间可与其自身等同（复情形为共轭线性同构），这是 Hilbert 空间比一般 Banach 空间“好用”的核心原因之一，也是下一课对偶理论的起点。\n\n最后，Hilbert 空间有**正交基**：一族两两正交的单位向量 $\\{e_\\alpha\\}$，若其张成子空间稠密，就称正交基。此时每个 $x$ 都满足 Bessel 不等式与 Parseval 等式\n$$\n\\sum_\\alpha|\\langle x,e_\\alpha\\rangle|^2\\le\\|x\\|^2,\\qquad\nx=\\sum_\\alpha\\langle x,e_\\alpha\\rangle e_\\alpha,\\qquad\n\\|x\\|^2=\\sum_\\alpha|\\langle x,e_\\alpha\\rangle|^2,\n$$\n其中展开按范数收敛。可分无限维 Hilbert 空间的正交基必可数，且空间等距同构于 $\\ell^2$；不可分的 Hilbert 空间也有正交基，但基不可数。$L^2([0,2\\pi])$ 上的 Fourier 展开正是取 $e^{int}/\\sqrt{2\\pi}$ 这组正交基。这里有一个无限维特有的提醒：正交基不是 Hamel 基，展开一般需要无穷级数，而不是有限线性组合；无限维可分 Banach 空间甚至不存在可数的 Hamel 基（这可由 Baire 纲定理推出）。\n\n## $C[0,1]$ 与 $L^2[0,1]$：两个范数的世界\n\n同一个函数空间上不同的范数可以给出很不同的分析。对 $C[0,1]$，有\n$$\n\\|f\\|_2=\\Bigl(\\int_0^1|f|^2\\,dx\\Bigr)^{1/2}\\le\\|f\\|_\\infty.\n$$\n所以 sup 收敛蕴含 $L^2$ 收敛。反过来不成立：$f_n(x)=x^n$ 满足 $\\|f_n\\|_\\infty=1$，但 $\\|f_n\\|_2^2=\\int_0^1x^{2n}dx=1/(2n+1)\\to0$。因此恒等映射\n$$\n(C[0,1],\\|\\cdot\\|_\\infty)\\longrightarrow(C[0,1],\\|\\cdot\\|_2)\n$$\n是连续双射，却不是同胚：其逆映射无界。更根本的是，$(C[0,1],\\|\\cdot\\|_2)$ 不完备，它的完备化是 $L^2[0,1]$；类似地，$(C[0,1],\\|\\cdot\\|_1)$ 的完备化是 $L^1[0,1]$。在 $L^2$ 中，改变函数在零测集上的值不影响元素，逐点取值一般不是有界线性泛函；而在 $C[0,1]$ 上，$\\delta_{x_0}(f)=f(x_0)$ 是有界线性泛函，范数为 $1$。同一个“函数”概念，在不同的范数与完备化下，会拥有完全不同的连续线性泛函与几何。\n\n## 例题\n\n**例 1（$\\ell^1$ 赋 $2$-范数不完备）** 设 $X=\\ell^1$，赋予 $\\|x\\|_2=(\\sum|x_n|^2)^{1/2}$。取 $x^{(N)}=(1,\\frac12,\\dots,\\frac1N,0,\\dots)$。对 $M>N$，\n$$\n\\|x^{(M)}-x^{(N)}\\|_2^2=\\sum_{n=N+1}^M\\frac1{n^2}\\le\\sum_{n>N}\\frac1{n^2}\\to0,\n$$\n故 $(x^{(N)})$ 是 $\\|\\cdot\\|_2$ 下的 Cauchy 列。若它在 $\\ell^1$ 中关于 $\\|\\cdot\\|_2$ 收敛到 $y$，则坐标极限给出 $y=(1/n)$；但 $\\sum1/n=\\infty$，$y\\notin\\ell^1$，矛盾。因此 $(\\ell^1,\\|\\cdot\\|_2)$ 不完备，而 $(\\ell^1,\\|\\cdot\\|_1)$ 是 Banach 空间。这个例子把“完备性是范数的性质”表现得最清楚。\n\n**例 2（$L^2$ 中的投影与平均）** 设 $H=L^2[0,1]$，$M$ 为常数函数子空间。$M$ 是闭子空间（$L^2$ 收敛到常数即均值收敛），其正交投影为\n$$\n(Pf)(x)=\\int_0^1 f(t)\\,dt,\\qquad f-Pf\\ \\perp\\ M.\n$$\n验证：对常数 $c$，$\\langle f-Pf,c\\rangle=c\\bigl(\\int f-\\int f\\bigr)=0$，故 $f-Pf\\in M^\\perp$；且 $M^\\perp$ 由均值零的函数组成。于是 $\\|f-Pf\\|_2$ 是 $f$ 的标准差，投影把函数分解为“平均值 + 波动”。这个简单例子说明了 Hilbert 投影如何把最佳逼近与统计分解统一起来。\n\n**例 3（$\\ell^2$ 上的 Riesz 表示）** 在 $\\ell^2$ 上定义 $f(x)=\\sum_{n\\ge1}x_n/n$。由 Cauchy–Schwarz，$|f(x)|\\le\\|x\\|_2(\\sum1/n^2)^{1/2}=\\frac{\\pi}{\\sqrt6}\\|x\\|_2$，故 $f$ 有界。取 $y=(1/n)$，则 $f(x)=\\langle x,y\\rangle$，且 $\\|y\\|_2=\\pi/\\sqrt6$，与 Riesz 表示定理一致。这里 $y\\in\\ell^2$ 是关键：如果系数取 $(1)$，级数 $\\sum x_n$ 在 $\\ell^2$ 上并不有界，不会给出有界泛函。\n\n## 常见误区\n\n- **“无限维中范数都等价”**：错。$C[0,1]$ 上的 sup 与 $L^1$ 范数就不等价；$\\ell^1$ 上的 $1$-范数与 $2$-范数也不等价。\n- **“完备性是底层向量空间的性质”**：错。同一个 $\\ell^1$ 在 $1$-范数下完备，在 $2$-范数下不完备；$(C[0,1],\\|\\cdot\\|_1)$ 的完备化是 $L^1$。\n- **“有界闭集在无限维也紧”**：错。无限维赋范空间的闭单位球不紧（Riesz 定理）；$\\ell^2$ 中的 $e_n$ 与 $C[0,1]$ 中的 $x^n$ 都是反例。\n- **“每个线性泛函都连续”**：错，这只在有限维成立。无限维空间中利用 Hamel 基与选择公理可以构造不连续线性泛函；Riesz 表示定理只适用于 Hilbert 空间上的有界线性泛函。\n- **“Hilbert 空间一定有可数正交基”**：错，不可分 Hilbert 空间的正交基不可数。可分无限维 Hilbert 空间才有可数正交基，并且等距同构于 $\\ell^2$。\n- **“正交基就是 Hamel 基”**：错。正交基下的展开是无穷级数；无限维可分 Banach 空间没有可数 Hamel 基。把两种基混为一谈会导致对“维数”和“展开”的错误理解。\n- **“$L^2$ 中可以谈论每一点的值”**：不严谨。$L^2$ 的元素是几乎处处相等的函数类，逐点取值一般不是有界线性泛函；在 $C[0,1]$ 上逐点取值才是有界的。\n- **“平行四边形律只是技术条件”**：它正是范数来自内积的充要条件；正是它保证了正交投影的唯一性与 Riesz 表示定理。\n\n本课是导览：我们建立了赋范空间、Banach 与 Hilbert 空间的基本语言，证明了几个核心定理的思路，但测度论下 $L^p$ 的完备性、正交基的存在性、Hilbert 空间的几何（如严格凸、一致凸）等并未展开。完整课程需要读教材并做大量关于不等式、收敛与投影的习题。下一课将讨论有界线性算子、对偶空间、弱拓扑、谱与紧算子。",
      "checks": [
        {
          "type": "single",
          "question": "下列赋范空间中，哪一个关于所给范数完备？",
          "options": [
            "$C[0,1]$ 赋 $L^1$ 范数 $\\|f\\|_1=\\int_0^1|f|\\,dx$",
            "$(\\ell^1,\\|\\cdot\\|_2)$",
            "$C[0,1]$ 赋 $\\sup$ 范数 $\\|f\\|_\\infty=\\sup_{[0,1]}|f|$",
            "多项式空间 $\\mathcal P[0,1]$ 赋 $\\sup$ 范数"
          ],
          "answer": 2,
          "explanation": "连续函数在 sup 范数下的一致极限连续，故 $C[0,1]$ 完备。A 不完备，其完备化是 $L^1[0,1]$（可用逼近阶跃函数的连续折线列说明）；B 不完备，部分和列在 $2$-范数下趋于 $(1/n)\\notin\\ell^1$；D 不完备，$e^x$ 的 Taylor 多项式的部分和一致收敛到 $e^x$，但 $e^x$ 不是多项式。",
          "id": "functional-analysis-1--check-1"
        },
        {
          "type": "single",
          "question": "下列哪一个在给定范数下是 Hilbert 空间？",
          "options": [
            "$\\ell^1$（$1$-范数）",
            "$C[0,1]$（sup 范数）",
            "$\\ell^2$（$2$-范数）",
            "$L^1[0,1]$（$L^1$ 范数）"
          ],
          "answer": 2,
          "explanation": "$\\ell^2$ 的内积 $\\langle x,y\\rangle=\\sum x_n\\overline{y_n}$ 诱导 $2$-范数且空间完备。$\\ell^1$ 取 $e_1,e_2$ 时平行四边形律两边为 $8$ 与 $4$；$L^1[0,1]$ 取两个不交半区间的示性函数时两边为 $2$ 与 $4$；$C[0,1]$ 取 $f=1$、$g=x$ 时两边为 $5$ 与 $4$。三者都不满足平行四边形律。",
          "id": "functional-analysis-1--check-2"
        },
        {
          "type": "multiple",
          "question": "关于无限维赋范空间，以下哪些命题正确？",
          "options": [
            "无限维赋范空间的闭单位球不是紧集。",
            "无限维赋范空间中存在有界闭集不紧致。",
            "无限维赋范空间上的每个线性泛函都有界。",
            "赋范空间的每个有限维子空间都是闭的。",
            "同一个向量空间上的任意两个范数都等价。"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "由 Riesz 定理，赋范空间有限维当且仅当闭单位球紧致，故第一项正确；单位球本身是有界闭集却不紧，第二项正确。无限维空间上利用 Hamel 基与选择公理可构造无界线性泛函，第三项错。有限维子空间在任意赋范空间中都是闭的，第四项正确。无限维中范数未必等价，例如 $C[0,1]$ 上的 sup 范数与 $L^1$ 范数，第五项错。",
          "id": "functional-analysis-1--check-3"
        },
        {
          "type": "input",
          "question": "在 $\\ell^2$ 中，设 $x=(1,\\tfrac12,\\tfrac14,\\dots)$，即 $x_n=2^{-(n-1)}$。求 $\\|x\\|^2$。",
          "accepted": [
            "4/3",
            "1.3333",
            "1.333333"
          ],
          "placeholder": "输入分数或小数",
          "explanation": "$\\|x\\|^2=\\sum_{n=1}^\\infty 4^{-(n-1)}=\\frac{1}{1-1/4}=\\frac43$。",
          "id": "functional-analysis-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "证明 $x=(1/n)_{n\\ge1}$ 属于 $\\ell^2$ 但不属于 $\\ell^1$；并说明这个现象在有限维中为什么不会发生。",
          "hint": "用 $p$-级数的收敛性；有限维中所有范数等价，$\\ell^1$ 与 $\\ell^2$ 作为集合都是整个 $\\mathbb R^n$。",
          "solution": "$\\sum_{n=1}^\\infty (1/n)^2=\\pi^2/6<\\infty$，所以 $x\\in\\ell^2$；但 $\\sum_{n=1}^\\infty 1/n$ 调和级数发散，所以 $x\\notin\\ell^1$。在有限维 $\\mathbb R^n$ 中，每个向量都只有有限个坐标，故 $\\mathbb R^n$ 上 $1$-范数与 $2$-范数都有限且等价（存在 $c,C>0$ 使 $c\\|x\\|_2\\le\\|x\\|_1\\le C\\|x\\|_2$），并且 $\\ell^p(\\mathbb N)$ 的有限维类比就是 $\\mathbb R^n$ 本身，不存在“$2$-范数有限而 $1$-范数无限”的向量。这个例子说明在无限维中 $\\ell^p$ 之间的包含关系 $\\ell^p\\subsetneq\\ell^q$（$p<q$）可以是真的。",
          "id": "functional-analysis-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在 $C[0,1]$ 上定义 $\\|f\\|_1=\\int_0^1|f(x)|\\,dx$。构造一个在 $\\|\\cdot\\|_1$ 下为 Cauchy 列、但在 $C[0,1]$ 中不收敛的序列，从而证明 $(C[0,1],\\|\\cdot\\|_1)$ 不完备；并指出其 $L^1$ 极限是什么函数。",
          "hint": "用一条从 $0$ 爬升到 $1$ 的连续折线逼近阶跃函数 $\\mathbf 1_{(1/2,1]}$；证明它 Cauchy 后，假设存在连续极限 $g$，分别考察 $[0,1/2]$ 与 $[1/2,1]$ 上的积分。",
          "solution": "令 $f_n(x)=0$（$0\\le x\\le1/2$），$f_n(x)=n(x-1/2)$（$1/2\\le x\\le1/2+1/n$），$f_n(x)=1$（$1/2+1/n\\le x\\le1$）。每个 $f_n$ 连续。若 $m>n$，则 $f_m-f_n$ 只在 $(1/2,1/2+1/m)$ 上可能非零且绝对值不超过 $1$，故 $\\|f_m-f_n\\|_1\\le1/m\\to0$，所以 $(f_n)$ 是 $\\|\\cdot\\|_1$ 下的 Cauchy 列。反设存在 $g\\in C[0,1]$ 使 $\\|f_n-g\\|_1\\to0$。因为 $f_n=0$ 在 $[0,1/2]$ 上，$\\int_0^{1/2}|g|\\le\\|f_n-g\\|_1\\to0$，故 $g=0$ 在 $[0,1/2]$ 上（连续性）；又 $\\int_{1/2}^1|1-g|\\le\\int_{1/2}^{1/2+1/n}|1-g|+\\|f_n-g\\|_1\\le (1+\\|g\\|_\\infty)/n+\\|f_n-g\\|_1\\to0$，故 $g=1$ 在 $[1/2,1]$ 上。于是 $g(1/2)=0$ 且 $g(1/2)=1$，矛盾。所以该 Cauchy 列在 $C[0,1]$ 中没有极限，$(C[0,1],\\|\\cdot\\|_1)$ 不完备；它在 $L^1[0,1]$ 中的极限是阶跃函数 $\\mathbf 1_{(1/2,1]}$，而 $L^1[0,1]$ 正是这个空间的完备化。",
          "id": "functional-analysis-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $H$ 为实 Hilbert 空间，$f:H\\to\\mathbb R$ 为非零有界线性泛函。证明：存在唯一的 $y\\in H$ 使 $f(x)=\\langle x,y\\rangle$ 对所有 $x\\in H$ 成立，并且 $\\|f\\|=\\|y\\|$。",
          "hint": "令 $M=\\ker f$，用正交投影定理取 $z\\in M^\\perp\\setminus\\{0\\}$；对任意 $x$，把 $x-\\frac{f(x)}{f(z)}z$ 放入 $M$，再利用它与 $z$ 正交。",
          "solution": "因为 $f$ 有界（连续），$M=\\ker f$ 是闭子空间。$f\\ne0$ 故 $M\\ne H$；由投影定理 $H=M\\oplus M^\\perp$，所以 $M^\\perp\\ne\\{0\\}$。取 $z\\in M^\\perp$，$z\\ne0$。若 $f(z)=0$，则 $z\\in M\\cap M^\\perp=\\{0\\}$，矛盾，故 $f(z)\\ne0$。对任意 $x\\in H$，有 $x-\\frac{f(x)}{f(z)}z\\in\\ker f=M$，于是它与 $z$ 正交：$\\langle x,z\\rangle-\\frac{f(x)}{f(z)}\\|z\\|^2=0$。解得 $f(x)=\\frac{f(z)}{\\|z\\|^2}\\langle x,z\\rangle=\\langle x,y\\rangle$，其中 $y=\\frac{f(z)}{\\|z\\|^2}z$。唯一性：若 $\\langle x,y\\rangle=\\langle x,y'\\rangle$ 对所有 $x$ 成立，则对一切 $x$ 有 $\\langle x,y-y'\\rangle=0$，取 $x=y-y'$ 得 $y=y'$。最后，由 Cauchy–Schwarz，$|f(x)|=|\\langle x,y\\rangle|\\le\\|x\\|\\|y\\|$，故 $\\|f\\|\\le\\|y\\|$；若 $y\\ne0$，取 $x=y/\\|y\\|$ 得 $f(x)=\\|y\\|$，故 $\\|f\\|\\ge\\|y\\|$。于是 $\\|f\\|=\\|y\\|$。（复 Hilbert 空间情形，$y=\\overline{f(z)}/\\|z\\|^2\\,z$，并把 $\\langle\\cdot,\\cdot\\rangle$ 视为对第二变量共轭线性。）",
          "id": "functional-analysis-1--exercise-3"
        }
      ],
      "takeaways": [
        "赋范空间用范数度量大小，Banach 空间要求完备；范数等价性在有限维自动成立，在无限维通常失效。",
        "无限维赋范空间的闭单位球不紧致（Riesz 定理），因此有界闭集未必紧，有界序列未必有收敛子列。",
        "Hilbert 空间是范数满足平行四边形律的 Banach 空间；正交投影定理给出闭凸集的最佳逼近与 $H=M\\oplus M^\\perp$。",
        "Riesz 表示定理把 Hilbert 空间上的有界线性泛函等同于与某个 $y$ 的内积，且 $\\|f\\|=\\|y\\|$；这是对偶理论的基础。",
        "同一个向量空间上的不同范数可以有不同的完备化：$(C[0,1],\\|\\cdot\\|_1)$ 的完备化是 $L^1$，sup 范数与 $L^2$ 范数也不等价。"
      ],
      "furtherReading": [
        {
          "title": "Functional Analysis, Sobolev Spaces and Partial Differential Equations",
          "author": "Haim Brezis",
          "note": "现代且友好的泛函分析教材，Hilbert 空间、Hahn–Banach、弱拓扑与算子理论的主线清晰，前几章与本课及下一课对应。"
        },
        {
          "title": "Functional Analysis (2nd Edition)",
          "author": "Walter Rudin",
          "note": "研究生标准教材，内容凝练而完整；适合作为第二本参考，查阅 Banach 空间、Hilbert 空间与对偶理论的相关章节。"
        },
        {
          "title": "泛函分析讲义",
          "author": "张恭庆、郭懋正",
          "note": "中文系统教材，Hilbert 空间、线性算子与谱理论部分可与本课和下一课对照阅读。"
        }
      ]
    },
    {
      "id": "functional-analysis-2",
      "courseId": "functional-analysis",
      "order": 2,
      "title": "线性算子、对偶、谱与紧算子",
      "summary": "把有限维矩阵理论推广到无限维：有界算子与三个基本定理、对偶空间与弱拓扑、谱理论、紧算子与 Fredholm 二择一；以右移算子、乘法算子和 Volterra 算子说明无限维的谱现象。",
      "estimatedMinutes": 70,
      "objectives": [
        "能判断具体算子是否有界、计算算子范数，并说明三个基本定理中完备性假设为何必要。",
        "能叙述 Hahn–Banach、Banach–Alaoglu 与弱/弱-* 收敛的基本事实，并比较有限维与无限维的拓扑差异。",
        "能计算右移、乘法、对角等算子的谱，并区分谱点与特征值。",
        "能识别紧算子，叙述紧自伴算子的谱定理与 Fredholm 二择一，并说明其条件。"
      ],
      "content": "## 算子：无限维的“矩阵”\n\n有限维线性代数把线性算子等同于矩阵，谱就是特征值，可逆就是行列式不为零。到了无限维，算子仍然要做同样的事——解方程 $Tx=y$、研究特征值、判断可逆——但每一件都需要加上“有界”“完备”“紧”等条件才成立。微分算子是一个醒目的信号：在 $C[0,1]$ 的 sup 范数下，求导 $D$ 无界，因此不能指望它像矩阵那样“连续地”工作；但若把定义域取成 $C^1[0,1]$ 并赋以 $C^1$ 范数，$D$ 又变成有界算子。定义域与范数的选取，是算子理论的第一道关口。\n\n本课在复 Banach 空间与复 Hilbert 空间上工作（实情形是特例），并保持上一课的内积约定：对第一个变量线性、第二个变量共轭线性。\n\n## 有界线性算子与三个基本定理\n\n> **定义（有界线性算子）** 线性算子 $T:X\\to Y$ 称为有界的，若存在 $C>0$ 使 $\\|Tx\\|_Y\\le C\\|x\\|_X$。此时\n> $$\n> \\|T\\|=\\sup_{\\|x\\|_X\\le1}\\|Tx\\|_Y=\\sup_{x\\ne0}\\frac{\\|Tx\\|_Y}{\\|x\\|_X}\n> $$\n> 称为算子范数。\n\n对线性映射，有界、连续、Lipschitz 是等价的（在 $0$ 处连续即可推出全局有界）。所有有界线性算子构成空间 $B(X,Y)$；当 $Y$ 完备时，$B(X,Y)$ 在算子范数下是 Banach 空间；$B(X)=B(X,X)$ 还是 Banach 代数（乘法是复合）。例子包括：有限维矩阵、$\\ell^2$ 上的右移 $S(x_1,x_2,\\dots)=(0,x_1,x_2,\\dots)$（$\\|S\\|=1$）、有界序列 $(a_n)$ 给出的对角算子 $D e_n=a_n e_n$（$\\|D\\|=\\sup|a_n|$）、乘法算子 $M_af=af$、Volterra 积分算子 $(Vf)(x)=\\int_0^x f(t)\\,dt$（在 $C[0,1]$ 上 $\\|V\\|=1$）。有限维中每个线性算子都有界；无限维则不然：$D:C^1[0,1]\\to C[0,1]$，$Df=f'$，若定义域与值域都用 sup 范数，取 $f_n(x)=x^n$，则 $\\|f_n\\|_\\infty=1$ 而 $\\|Df_n\\|_\\infty=n$，所以 $D$ 无界。注意 $C^1[0,1]$ 在 sup 范数下不完备，这正说明了完备性假设在下面的定理中有多重要。\n\n无限维算子论的三个支柱是：\n\n- **一致有界原理（Banach–Steinhaus）**：设 $X$ 是 Banach 空间，$Y$ 是赋范空间，$\\mathcal F\\subseteq B(X,Y)$。若对每个 $x\\in X$ 都有 $\\sup_{T\\in\\mathcal F}\\|Tx\\|<\\infty$，则 $\\sup_{T\\in\\mathcal F}\\|T\\|<\\infty$。\n- **开映射定理**：设 $X,Y$ 是 Banach 空间，$T\\in B(X,Y)$ 是满射，则 $T$ 是开映射（开集的像开）。\n- **闭图像定理**：设 $X,Y$ 是 Banach 空间，$T:X\\to Y$ 是线性映射，若其图像 $\\{(x,Tx):x\\in X\\}$ 在 $X\\times Y$ 中闭，则 $T$ 有界。等价地，若 $x_n\\to x$ 且 $Tx_n\\to y$，则 $y=Tx$。\n\n它们都可由 **Baire 纲定理**推出：完备度量空间不能写成可数个无处稠密闭集之并。一致有界原理用“某个球上算子族一致有界”作文章；开映射定理用“某个像中的球包含一个开球”并平移；闭图像定理把图像视为 Banach 空间再用开映射定理。由此得到**有界逆定理**：Banach 空间之间的有界双射，其逆也有界。\n\n去掉完备性，三个定理都会失效。例如在 $c_{00}$（有限支撑序列，赋 sup 范数）上定义 $T_n(x)=n x_n$：对每个固定的 $x$，$x_n$ 最终为零，故 $\\{T_n(x)\\}$ 有界；但 $\\|T_n\\|=n$ 无界，这不违反一致有界原理，因为 $c_{00}$ 不完备。又如 $D:C^1[0,1]\\to C[0,1]$（两处都用 sup 范数）有闭图像：若 $f_n\\to f$ 一致且 $f_n'\\to g$ 一致，则 $f$ 可微且 $f'=g$；但 $D$ 无界，原因正是定义域 $C^1[0,1]$ 在 sup 范数下不完备。再如恒等映射\n$$\n(C[0,1],\\|\\cdot\\|_\\infty)\\longrightarrow(C[0,1],\\|\\cdot\\|_1)\n$$\n是有界双射（$\\|f\\|_1\\le\\|f\\|_\\infty$），其逆无界（取 $f_n(x)=x^n$）；这也不违反有界逆定理，因为目标空间 $(C[0,1],\\|\\cdot\\|_1)$ 不完备。这些反例说明：定理中的“Banach”不是装饰，而是证明的支点。\n\n## 对偶空间、Hahn–Banach 与弱拓扑\n\n> **定义（对偶空间）** 赋范空间 $X$ 上有界线性泛函的全体构成 Banach 空间 $X^*=B(X,\\mathbb F)$，称为对偶空间。\n\n典型对偶如下：Hilbert 空间由 Riesz 表示定理有 $H^*\\cong H$（复情形为共轭线性）；对 $1<p<\\infty$，$(\\ell^p)^*\\cong\\ell^q$，$(\\ell^1)^*\\cong\\ell^\\infty$，$(c_0)^*\\cong\\ell^1$，其中 $1/p+1/q=1$；但 $(\\ell^\\infty)^*$ 严格大于 $\\ell^1$。函数空间方面，$L^p[0,1]$ 的对偶在 $1<p<\\infty$ 时是 $L^q[0,1]$，$(L^1)^*\\cong L^\\infty$，而 $(L^\\infty)^*$ 严格大于 $L^1$；对紧 Hausdorff 空间 $K$，$(C(K))^*$ 是 $K$ 上的正则带号 Borel 测度空间（Riesz–Markov–Kakutani 定理）。这些“对偶对”是泛函分析中划分空间类型的坐标。\n\n**Hahn–Banach 定理**（解析形式）：设 $X$ 为赋范空间，$Y\\subseteq X$ 为子空间，$f\\in Y^*$，则存在 $F\\in X^*$ 使 $F|_Y=f$ 且 $\\|F\\|=\\|f\\|$。它有几何形式：不相交的凸集（在适当条件下）可由超平面分离。由 Hahn–Banach 可推出：$X^*$ 分离点；对每个 $x$，存在 $\\|f\\|=1$（或 $\\le1$）使 $f(x)=\\|x\\|$；因此 $X\\to X^{**}$ 是等距嵌入。Hahn–Banach 只保证延拓与分离，并不保证每个有界泛函都达到范数；例如在 $c_0$ 上，$f(x)=\\sum x_n/2^n$ 的范数为 $1$，但等号成立要求 $|x_n|=1$ 对所有 $n$ 成立且各项同号，即 $x_n\\equiv1$ 或 $x_n\\equiv-1$；这两种序列都不属于 $c_0$。这说明存在性定理只保证“有”，不保证“达到”。\n\n**弱拓扑** $\\sigma(X,X^*)$ 是使所有 $f\\in X^*$ 都连续的最弱拓扑；**弱-* 拓扑** $\\sigma(X^*,X)$ 是使所有求值映射 $f\\mapsto f(x)$（$x\\in X$）连续的最弱拓扑。弱收敛 $x_n\\rightharpoonup x$ 指 $f(x_n)\\to f(x)$ 对一切 $f\\in X^*$ 成立。强收敛蕴含弱收敛，反之不成立：在 $\\ell^2$ 中 $e_n\\rightharpoonup0$（因为对 $y\\in\\ell^2$，$\\langle e_n,y\\rangle=y_n\\to0$），但 $\\|e_n\\|=1$ 不趋于零。注意在 $\\ell^1$ 中 $e_n$ 并不弱收敛到 $0$（$\\ell^1$ 具有 Schur 性质：弱收敛的序列必强收敛），所以“坐标趋于零”不等于弱收敛。有限维时弱拓扑与范数拓扑一致；无限维时严格更弱。\n\n**Banach–Alaoglu 定理**：$X^*$ 的闭单位球在弱-* 拓扑下紧致。证明思路是用 Tychonoff 定理把 $B_{X^*}$ 嵌入紧空间 $\\prod_{x\\in X}[-\\|x\\|,\\|x\\|]$，其像在逐点收敛拓扑（即弱-* 拓扑）下闭。若 $X$ 可分，则 $B_{X^*}$ 在弱-* 拓扑下可度量化。若 $X$ 自反（自然映射 $J:X\\to X^{**}$ 为满射），则 $B_X$ 在弱拓扑下紧；反之由 Kakutani 定理，闭单位球弱紧也蕴含自反。$\\ell^p$ 与 $L^p$（$1<p<\\infty$）以及 Hilbert 空间自反；$\\ell^1$、$c_0$、$L^1$、$L^\\infty$、$C[0,1]$ 不自反。这里最值得注意的是对比：无限维中 $B_X$ 在范数拓扑下不紧，但 $X^*$ 的闭单位球在弱-* 拓扑下总是紧；弱拓扑正是为了“恢复紧致性”而付出的代价——它比范数拓扑弱得多。\n\n## 谱与紧算子\n\n> **定义（谱）** 设 $X$ 为复 Banach 空间，$T\\in B(X)$。称 $\\lambda\\in\\mathbb C$ 为 $T$ 的谱点，若 $T-\\lambda I$ 不可逆；全体谱点记作 $\\sigma(T)$。补集 $\\rho(T)$ 称为预解集。\n\n谱是特征值的推广：有限维时 $\\sigma(T)$ 就是特征值的集合；无限维时，$T-\\lambda I$ 不可逆当且仅当它不是双射，即可能不单射或不满射（二者可以只发生其一）。基本事实是：$\\sigma(T)$ 是 $\\mathbb C$ 的非空紧集，包含于 $\\{|\\lambda|\\le\\|T\\|\\}$；谱半径满足\n$$\nr(T)=\\sup_{\\lambda\\in\\sigma(T)}|\\lambda|=\\lim_{n\\to\\infty}\\|T^n\\|^{1/n}.\n$$\n非空性来自复分析（预解式在无穷远附近的行为）；紧性来自预解集的开性。这里“复”很重要：实空间上的旋转 $90^\\circ$ 在实意义下没有实特征值，但复化后谱为 $\\{\\pm i\\}$。\n\n例子：\n- **右移算子** $S(x_1,x_2,\\dots)=(0,x_1,x_2,\\dots)$：$\\|S\\|=1$，$S$ 没有特征值（$Sx=\\lambda x$ 迫使 $x_1=0$，进而所有坐标为 $0$），但 $\\sigma(S)$ 是整个闭单位圆盘。验证：$\\sigma(S)\\subseteq\\{|\\lambda|\\le1\\}$；对 $|\\lambda|\\le1$，$e_1$ 不在 $S-\\lambda I$ 的像中（直接解方程可知无 $\\ell^2$ 解），故这些 $\\lambda$ 都在谱中。这个例子把“谱点不等于特征值”表现得最清楚。\n- **乘法算子** $M_x$ 在 $L^2[0,1]$ 上，$(M_xf)(t)=tf(t)$：$\\sigma(M_x)=[0,1]$，且没有任何特征值。若 $\\lambda\\notin[0,1]$，乘以 $1/(t-\\lambda)$ 是有界逆；若 $\\lambda\\in[0,1]$，$M_x-\\lambda I$ 不满射（$1$ 不在值域中，因为 $1/(t-\\lambda)\\notin L^2$）；若 $(t-\\lambda)f=0$ a.e.，则 $f=0$ a.e.。这是一个自伴算子，其谱是连续的。\n- **对角算子** $D e_n=\\frac1n e_n$ 是紧算子，谱为 $\\{0\\}\\cup\\{1/n:n\\ge1\\}$，且 $D$ 没有特征值 $0$（$D$ 单射）。\n\n> **定义（紧算子）** $K:X\\to Y$ 称为紧算子，若它将有界集映为相对紧集；等价地，$X$ 中每个有界序列的像都有收敛子列。记紧算子全体为 $\\mathcal K(X,Y)$。\n\n有限秩算子紧；紧算子有界；紧算子在算子范数下闭，并与有界算子复合仍紧；$\\mathcal K(X)$ 是 $B(X)$ 的闭双侧理想。对角算子 $D e_n=a_n e_n$ 紧当且仅当 $a_n\\to0$；在 Hilbert 空间中，紧算子正是有限秩算子的范数极限。Volterra 算子 $V$ 在 $C[0,1]$ 上紧（由 Arzelà–Ascoli：有界集的像一致有界且等度连续），其谱为 $\\{0\\}$，且 $0$ 不是特征值。无限维恒等算子不是紧算子；右移算子也不是紧算子，因为 $e_n$ 的像仍是标准正交列，没有收敛子列。紧算子把弱收敛“加强”为强收敛：若 $x_n\\rightharpoonup0$，则 $Kx_n\\to0$；当 $X$ 自反时，这也可作为紧性的刻画。\n\n**紧自伴算子的谱定理**是无限维中最接近有限维对角化的结果：设 $K$ 是复 Hilbert 空间 $H$ 上的紧自伴算子，则 $\\sigma(K)\\subseteq\\mathbb R$，非零特征值至多可数，唯一可能的聚点是 $0$；每个非零特征值的特征空间有限维；$H$ 存在由 $K$ 的特征向量组成的正交基，且\n$$\nKx=\\sum_n\\lambda_n\\langle x,e_n\\rangle e_n,\\qquad \\|K\\|=\\max_n|\\lambda_n|,\n$$\n其中 $\\lambda_n$ 为特征值（$0$ 特征值可能重数无穷）。更一般地，**有界自伴算子的谱定理**给出谱测度 $E$ 与\n$$\nT=\\int_{\\sigma(T)}\\lambda\\,dE(\\lambda),\n$$\n即使没有特征向量，也可以“连续地对角化”（乘法算子 $M_x$ 是典型例子）。自伴算子的谱落在实轴上；酉算子的谱落在单位圆上；有界正规算子都有谱测度。对无界自伴算子（如 $L^2(0,1)$ 上带 Dirichlet 边界的 $-d^2/dx^2$，特征值与特征函数为 $n^2\\pi^2$ 与 $\\sin(n\\pi x)$），谱定理需要定义域与自伴扩张的理论，是量子力学数学基础的核心内容。\n\n**Fredholm 二择一**：设 $K$ 是 Banach 空间 $X$ 上的紧算子，$\\lambda\\ne0$。则 $\\lambda I-K$ 要么可逆，要么 $\\lambda$ 是 $K$ 的特征值且 $\\dim\\ker(\\lambda I-K)=\\dim\\operatorname{coker}(\\lambda I-K)<\\infty$；换言之，$\\lambda I-K$ 是指标为 $0$ 的 Fredholm 算子。在 Hilbert 空间中，若 $K$ 自伴且 $\\lambda\\ne0$，则方程 $(\\lambda I-K)x=y$ 可解当且仅当 $y\\perp\\ker(\\lambda I-K)$。证明思路是：特征空间有限维（单位球紧且位于有限维空间），值域闭，再用 Riesz 引理与紧性建立指标为 $0$。\n\n更一般地，**Fredholm 算子**是核与余核都有限维、值域闭的有界算子，其指标 $\\operatorname{ind}(T)=\\dim\\ker T-\\dim\\operatorname{coker}T$。紧扰动不改变 Fredholm 性与指标；这是处理椭圆微分方程与积分方程的基本工具。指标是否可由拓扑数据计算？Atiyah–Singer 指标定理给出了深刻回答，那属于更后面的课程。\n\n## 例题\n\n**例 1（右移算子的谱）** 设 $S$ 为 $\\ell^2$ 上的右移算子。如前所述，$\\|S\\|=1$ 给出 $\\sigma(S)\\subseteq\\overline{\\mathbb D}$，$S$ 无特征值。任取 $|\\lambda|\\le1$。若 $\\lambda=0$，$Sx=e_1$ 无解；若 $\\lambda\\ne0$，由 $(S-\\lambda I)x=e_1$ 的前两个坐标得 $-\\lambda x_1=1$、$x_1-\\lambda x_2=0$，递推得 $x_n=-\\lambda^{-n}$，其模不小于 $1$，故 $x\\notin\\ell^2$。所以 $e_1\\notin\\operatorname{ran}(S-\\lambda I)$，$S-\\lambda I$ 不满射，$\\lambda\\in\\sigma(S)$。于是 $\\sigma(S)=\\overline{\\mathbb D}$。这里 $S$ 是单射但不是满射，$0$ 在谱中却不是特征值；有限维中“谱 = 特征值”的图景完全失效。\n\n**例 2（乘法算子的谱）** 在 $L^2[0,1]$ 上考虑 $(M_xf)(t)=tf(t)$。若 $\\lambda\\notin[0,1]$，则 $1/(t-\\lambda)$ 在 $[0,1]$ 上有界，乘以它给出 $M_x-\\lambda I$ 的有界逆，故 $\\lambda\\in\\rho(M_x)$。若 $\\lambda\\in[0,1]$，函数 $g(t)=1/(t-\\lambda)$ 不属于 $L^2[0,1]$（在 $\\lambda$ 附近平方不可积），因此 $1$ 不在 $M_x-\\lambda I$ 的值域中，$\\lambda\\in\\sigma(M_x)$。又若 $tf(t)=\\lambda f(t)$ a.e.，则 $(t-\\lambda)f(t)=0$ a.e.；由于 $t=\\lambda$ 是零测集，$f=0$ a.e.。所以 $\\sigma(M_x)=[0,1]$ 且没有特征值。这个例子说明自伴算子的谱可以全是连续谱；有限维的“正交对角化”必须推广为谱测度。\n\n**例 3（紧对角算子）** 设 $D e_n=\\frac1n e_n$。前 $N$ 项截断 $D_N=\\sum_{n\\le N}\\frac1n\\langle\\cdot,e_n\\rangle e_n$ 是有限秩算子，且\n$$\n\\|D-D_N\\|=\\sup_{n>N}\\frac1n=\\frac1{N+1}\\to0.\n$$\n有限秩算子紧，紧算子在范数下闭，所以 $D$ 紧。它的谱为 $\\{0\\}\\cup\\{1/n\\}$，0 是唯一聚点；$D$ 单射，0 不是特征值。这个例子同时展示了“紧算子谱定理”与“紧算子可由有限秩逼近”。\n\n## 常见误区\n\n- **“谱就是特征值的集合”**：只在有限维成立。无限维中 $S-\\lambda I$ 可以单射而不满射（右移），或满射而不单射（左移），或既非单射也非满射；右移与乘法算子的谱点都不是特征值。\n- **“有界逆定理说明单射有界算子都可逆”**：需要双射（满射也必不可少）。右移算子单射、有界、范数为 $1$，但不是满射，所以不可逆。\n- **“闭图像定理对任何闭算子都适用”**：需要定义域与值域都是 Banach 空间。导数 $D:C^1[0,1]\\to C[0,1]$ 在 sup 范数下闭而无界，正是因为 $C^1[0,1]$ 在 sup 范数下不完备。\n- **“一致有界原理不需要完备性”**：$c_{00}$ 上的 $T_n(x)=n x_n$ 逐点有界而算子范数无界，说明 $X$ 完备不可省。\n- **“紧算子就是有限秩算子”**：Volterra 算子是无限秩的紧算子；紧算子是有限秩算子的范数极限（在 Hilbert 空间中）。\n- **“紧算子的谱只含特征值”**：$\\{0\\}$ 可能不是特征值（Volterra、$D e_n=e_n/n$）；0 还可能是唯一聚点。紧自伴算子的非零特征值虽可对角化，但“谱 = 非零特征值 + 0”需把 0 单独处理。\n- **“弱收敛可以由坐标收敛判断”**：在 $\\ell^2$ 中 $e_n\\rightharpoonup0$，但在 $\\ell^1$ 中 $e_n$ 不弱收敛到 $0$；弱收敛必须对所有有界泛函验证（Schur 性质说明 $\\ell^1$ 中弱收敛强于坐标收敛）。\n- **“Banach–Alaoglu 说明 $X$ 的单位球范数紧”**：它说的是 $X^*$ 的闭单位球在弱-* 拓扑下紧；$X$ 的闭单位球在范数拓扑下不紧（无限维），自反时在弱拓扑下紧。\n- **“Hahn–Banach 保证每个有界泛函达到范数”**：不。Hahn–Banach 保证延拓与分离；$c_0$ 上 $f(x)=\\sum x_n/2^n$ 范数为 $1$ 却达不到。\n- **“Fredholm 二择一对任意算子成立”**：它针对紧算子扰动恒等（或更一般的 Fredholm 算子）；一般的算子 $T$ 的值域可能既不闭也不有限余维。\n\n本课是导览：我们给出了算子论的基本框架和许多例子，但一致有界原理、开映射定理、Fredholm 二择一、紧自伴谱定理的完整证明需要实分析、Baire 纲与 Riesz 引理等工具；弱拓扑、对偶空间的深入理论（如 Eberlein–Šmulian、Goldstine、James 定理）与无界自伴算子的定义域理论也未展开。请配合教材完成证明并演算例子。下一门课（代数拓扑）将换一种方式，用基本群与同调来“听见”空间的形状。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个算子是 $\\ell^2$ 上的紧算子？",
          "options": [
            "恒等算子 $I$",
            "右移算子 $S$",
            "对角算子 $D e_n=\\frac1n e_n$",
            "左移算子 $S^*$"
          ],
          "answer": 2,
          "explanation": "$D$ 是有限秩截断 $D_N$ 的范数极限，且 $\\|D-D_N\\|=1/(N+1)\\to0$，故 $D$ 紧。$I$、$S$、$S^*$ 都不是紧算子：$S e_n=e_{n+1}$、$S^*e_{n+1}=e_n$，它们把标准正交列送成正交列（或零），没有收敛子列；$I e_n=e_n$ 同样如此。",
          "id": "functional-analysis-2--check-1"
        },
        {
          "type": "single",
          "question": "设 $H$ 为复 Hilbert 空间，$K$ 为紧自伴算子。下列关于 $\\sigma(K)$ 的说法哪项正确？",
          "options": [
            "$\\sigma(K)$ 一定是有限集。",
            "$\\sigma(K)\\subset\\mathbb R$，非零特征值至多可数，唯一可能的聚点是 $0$，且每个非零特征值的特征空间有限维。",
            "$\\sigma(K)$ 一定等于单位圆周。",
            "$\\sigma(K)$ 中每个点都是 $K$ 的特征值。"
          ],
          "answer": 1,
          "explanation": "紧自伴算子的非零特征值都是实数，至多可数且只能以 $0$ 为聚点；非零特征空间有限维，且存在由特征向量组成的正交基；谱可能无限（如 $D e_n=e_n/n$），故第一项错。$0$ 可以属于谱但不是特征值（$D$ 单射），故第四项错。单位圆周是酉算子的典型谱，不是紧自伴算子的普遍情形，第三项错。",
          "id": "functional-analysis-2--check-2"
        },
        {
          "type": "multiple",
          "question": "以下哪些命题正确？",
          "options": [
            "$(c_0)^*\\cong\\ell^1$。",
            "$(\\ell^\\infty)^*=\\ell^1$（在等距同构意义下）。",
            "在 $\\ell^2$ 中，$e_n\\rightharpoonup0$ 但 $e_n$ 不强收敛到 $0$。",
            "Banach–Alaoglu 定理说 $X$ 的闭单位球在范数拓扑下紧。",
            "一致有界原理不需要 $X$ 完备。"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "$(c_0)^*\\cong\\ell^1$ 是标准对偶；$(\\ell^\\infty)^*$ 严格大于 $\\ell^1$，第二项错。在 $\\ell^2$ 中 $\\langle e_n,y\\rangle=y_n\\to0$ 对一切 $y\\in\\ell^2$ 成立，但 $\\|e_n\\|=1$，第三项正确。Banach–Alaoglu 说的是 $X^*$ 的闭单位球在弱-* 拓扑下紧，第四项错。一致有界原理需要 $X$ 是 Banach 空间，$c_{00}$ 上的 $T_n(x)=n x_n$ 是反例，第五项错。",
          "id": "functional-analysis-2--check-3"
        },
        {
          "type": "input",
          "question": "设 $V:C[0,1]\\to C[0,1]$ 定义为 $(Vf)(x)=\\int_0^x f(t)\\,dt$，两处均取 $\\sup$ 范数。求 $\\|V\\|$。",
          "accepted": [
            "1",
            "1.0",
            "一"
          ],
          "placeholder": "输入数值",
          "explanation": "对 $\\|f\\|_\\infty\\le1$，$|(Vf)(x)|\\le\\int_0^x1\\,dt=x\\le1$，故 $\\|V\\|\\le1$；取 $f\\equiv1$，则 $(Vf)(x)=x$，$\\|Vf\\|_\\infty=1$，故 $\\|V\\|=1$。",
          "id": "functional-analysis-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "证明 Volterra 算子 $V:C[0,1]\\to C[0,1]$，$(Vf)(x)=\\int_0^x f(t)\\,dt$ 是紧算子（两处均取 $\\sup$ 范数）。",
          "hint": "对有界集 $B$ 证明 $V(B)$ 一致有界且等度连续，再用 Arzelà–Ascoli 定理。",
          "solution": "设 $B\\subseteq C[0,1]$ 有界，$\\|f\\|_\\infty\\le M$ 对一切 $f\\in B$ 成立。则对 $x\\in[0,1]$，$|(Vf)(x)|\\le\\int_0^x M\\,dt\\le M$，故 $V(B)$ 一致有界。又对 $0\\le x<y\\le1$，$|(Vf)(y)-(Vf)(x)|=|\\int_x^y f(t)\\,dt|\\le M|y-x|$，所以 $V(B)$ 等度连续。由 Arzelà–Ascoli 定理，$V(B)$ 在 $C[0,1]$ 中相对紧。因此 $V$ 把有界集映为相对紧集，是紧算子。",
          "id": "functional-analysis-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在 $\\ell^2$ 上设右移算子 $S(x_1,x_2,\\dots)=(0,x_1,x_2,\\dots)$。证明：$S$ 没有特征值，且 $\\sigma(S)=\\{\\lambda\\in\\mathbb C:|\\lambda|\\le1\\}$。",
          "hint": "由 $\\|S\\|=1$ 得谱在闭单位圆盘内；对 $|\\lambda|\\le1$，证明 $e_1$ 不在 $S-\\lambda I$ 的值域中。",
          "solution": "首先 $\\|Sx\\|_2=\\|x\\|_2$，故 $\\|S\\|=1$，于是 $\\sigma(S)\\subseteq\\{|\\lambda|\\le\\|S\\|=1\\}$。若 $Sx=\\lambda x$，则第一个坐标为 $0=\\lambda x_1$。当 $\\lambda\\ne0$ 时 $x_1=0$，再由第 $n$ 个坐标 $x_{n-1}=\\lambda x_n$ 递推得所有 $x_n=0$；当 $\\lambda=0$ 时 $Sx=0$ 直接给出 $x=0$。所以 $S$ 没有特征值。其次任取 $|\\lambda|\\le1$，证明 $e_1\\notin\\operatorname{ran}(S-\\lambda I)$。若 $\\lambda=0$，则 $Sx$ 的第一个坐标恒为 $0$，不能等于 $e_1$。若 $\\lambda\\ne0$，由 $(S-\\lambda I)x=e_1$ 得 $-\\lambda x_1=1$、$x_{n-1}-\\lambda x_n=0$（$n\\ge2$），解得 $x_n=-\\lambda^{-n}$；因 $|\\lambda|\\le1$，$|x_n|\\ge1$，故 $x\\notin\\ell^2$，矛盾。所以 $S-\\lambda I$ 不满射，$\\lambda\\in\\sigma(S)$。于是闭单位圆盘包含于 $\\sigma(S)$，结合反向包含即得 $\\sigma(S)=\\{|\\lambda|\\le1\\}$。",
          "id": "functional-analysis-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $c_{00}$ 为有限支撑序列空间，赋 $\\sup$ 范数。定义 $T_n:c_{00}\\to\\mathbb R$，$T_n(x)=n x_n$。(1) 证明对每个 $x\\in c_{00}$，数列 $\\{T_n(x)\\}$ 有界；(2) 证明 $\\|T_n\\|=n$，因此算子族不一致有界；(3) 说明为何这不违反一致有界原理，并证明 $c_{00}$ 在该范数下不完备。",
          "hint": "每个 $x\\in c_{00}$ 只有有限个非零坐标；取 $x=e_n$ 估计 $\\|T_n\\|$；再取 Cauchy 列 $(1,1/2,\\dots,1/N,0,\\dots)$ 考察其逐坐标极限。",
          "solution": "(1) 对 $x\\in c_{00}$，存在 $N$ 使 $x_n=0$ 对所有 $n>N$ 成立；于是 $T_n(x)=0$ 对 $n>N$ 成立，有限多个值当然有界。(2) 对 $\\|x\\|_\\infty\\le1$，$|T_n(x)|=n|x_n|\\le n$，故 $\\|T_n\\|\\le n$；取 $x=e_n\\in c_{00}$，$\\|e_n\\|_\\infty=1$，$T_n(e_n)=n$，故 $\\|T_n\\|\\ge n$。所以 $\\|T_n\\|=n$，$\\sup_n\\|T_n\\|=\\infty$。(3) 一致有界原理要求 $X$ 是 Banach 空间，而 $c_{00}$ 不是。事实上 $x^{(N)}=(1,1/2,\\dots,1/N,0,\\dots)$ 满足 $\\|x^{(M)}-x^{(N)}\\|_\\infty=1/(N+1)\\to0$（$M>N$），故为 Cauchy 列；若它在 $c_{00}$ 中收敛到 $x$，则逐坐标必有 $x=(1/n)$，但 $(1/n)$ 有无穷多个非零坐标，不属于 $c_{00}$，矛盾。因此 $c_{00}$ 不完备，一致有界原理的假设不满足，点态有界而范数无界并不矛盾。",
          "id": "functional-analysis-2--exercise-3"
        }
      ],
      "takeaways": [
        "有界线性算子构成 Banach 空间；无限维中导数等自然算子可以无界，定义域与范数的选取至关重要。",
        "一致有界原理、开映射定理、闭图像定理都依赖完备性；去掉 Banach 假设会出现 $c_{00}$、$C^1[0,1]$ 等反例。",
        "$X^*$ 分离点但不必等于 $X$；$H^*\\cong H$，$(\\ell^p)^*\\cong\\ell^q$，$(\\ell^\\infty)^*$ 严格大于 $\\ell^1$；Hahn–Banach 不保证范数达到。",
        "弱拓扑使 $X^*$ 的闭单位球弱-* 紧（Banach–Alaoglu）；无限维中弱收敛严格弱于强收敛（$\\ell^2$ 中的 $e_n$）。",
        "无限维中谱不等于特征值：右移算子的谱是闭单位圆盘却无特征值；紧自伴算子有正交特征基，Fredholm 二择一刻画了紧扰动下方程的求解。"
      ],
      "furtherReading": [
        {
          "title": "A Course in Functional Analysis (2nd Edition)",
          "author": "John B. Conway",
          "note": "标准研究生教材，Banach 空间、对偶、弱拓扑、谱理论与紧算子的主线完整，适合配合本课系统阅读。"
        },
        {
          "title": "Methods of Modern Mathematical Physics I: Functional Analysis",
          "author": "Michael Reed、Barry Simon",
          "note": "面向数学物理的泛函分析，算子、谱定理与紧算子的处理清晰，适合查看自伴算子与谱定理的物理背景。"
        },
        {
          "title": "Functional Analysis (2nd Edition)",
          "author": "Walter Rudin",
          "note": "若已读上一课推荐的 Brezis，可用 Rudin 查阅更一般的 Banach 空间与算子理论；语言凝练，适合作为参考书。"
        }
      ]
    },
    {
      "id": "algebraic-topology-1",
      "courseId": "algebraic-topology",
      "order": 1,
      "title": "同伦、基本群与覆盖空间",
      "summary": "从绳圈的连续变形出发引入同伦与基本群，用 Van Kampen 定理计算球面、环面与圆周楔积的基本群，并通过覆盖空间、道路提升与万有覆盖理解基本群与覆叠变换群的关系。",
      "estimatedMinutes": 65,
      "objectives": [
        "能解释同伦、同伦等价、形变收缩与可缩，并判断常见空间的同伦型。",
        "能写出基本群的定义与函子性，计算圆周、球面、环面、楔积与实射影空间的基本群。",
        "能叙述 Van Kampen 定理的条件，并用于计算具体空间的基本群。",
        "能解释覆盖空间、道路提升与万有覆盖的分类，并说明覆叠变换群与基本群的关系。"
      ],
      "content": "## 用代数听见形状\n\n圆周与圆盘都是连通的常见空间，但圆周中间有一个洞，圆盘没有。怎样把“洞”变成可以计算的对象？一个办法是：让一根闭合的绳子在空间里滑动，看它能不能缩成一个点。在圆周上，绕一圈的绳子缩不掉；在圆盘里，任何闭合绳圈都可以缩成一点。把所有“绳圈”按连续变形分类，得到的代数结构就是**基本群** $\\pi_1$。它把拓扑问题翻译成群论问题，使“洞”成为可计算、可比较的量。\n\n本课的目标是建立基本群、同伦、Van Kampen 定理与覆盖空间这条主线，并计算若干典型空间。本课是导览：完整理论（同伦群、覆叠空间的分类、覆盖变换、纤维化等）需要读教材并做习题。\n\n## 同伦与形变收缩\n\n> **定义（同伦）** 设 $f,g:X\\to Y$ 连续。若存在连续映射 $H:X\\times[0,1]\\to Y$ 使 $H(x,0)=f(x)$、$H(x,1)=g(x)$，则称 $f$ 与 $g$ **同伦**，记作 $f\\simeq g$。若 $A\\subseteq X$ 且对所有 $a\\in A$ 有 $H(a,t)=f(a)=g(a)$，则称 $H$ 是相对于 $A$ 的同伦。对道路而言，“相对于端点”的同伦就是固定起点与终点的连续变形。\n\n同伦是“连续变形”的精确说法：$H(\\cdot,t)$ 可以看作把 $f$ 连续地变成 $g$ 的一族映射。若 $f:X\\to Y$ 有同伦逆 $g:Y\\to X$，即 $g\\circ f\\simeq\\operatorname{id}_X$、$f\\circ g\\simeq\\operatorname{id}_Y$，则称 $f$ 是**同伦等价**，$X$ 与 $Y$ 同伦等价。同伦等价比同胚弱：一个圆周与一个圆环（annulus）不同胚，却同伦等价；$\\mathbb R^2$ 与一个点同伦等价（可缩）。\n\n若 $A\\subseteq X$，$r:X\\to A$ 连续、$r|_A=\\operatorname{id}_A$，且存在同伦 $H:X\\times[0,1]\\to X$ 使 $H(x,0)=x$、$H(x,1)=r(x)$、$H(a,t)=a$（$a\\in A$），则称 $A$ 是 $X$ 的**形变收缩核**，$r$ 为形变收缩。例如圆环 $A=\\{z\\in\\mathbb C:1<|z|<2\\}$ 通过 $H(z,t)=(1-t)z+t\\frac{z}{|z|}$ 形变收缩到 $S^1$：对固定的 $z=re^{i\\theta}$，$H$ 沿半径从 $r$ 拉回 $1$，始终留在圆环内。又如 $\\mathbb R^2\\setminus\\{0\\}$ 形变收缩到 $S^1$，$\\mathbb R^3\\setminus\\{0\\}$ 形变收缩到 $S^2$；莫比乌斯带形变收缩到其中央圆周；连通图形变收缩到由若干圆周组成的楔积。同伦等价的空间具有相同的“洞”，这正是我们想要的不变量。\n\n空腔的维数也重要：$\\mathbb R^3\\setminus\\{0\\}$ 的“洞”是二维球面，用基本群（一维绳圈）看不到它；需要下一课的同调群或更高阶同伦群。基本群捕捉的是“一维洞”和“绕行方式”。\n\n## 基本群\n\n固定基点 $x_0\\in X$。以 $x_0$ 为起终点的道路称为以 $x_0$ 为基点的**回路**。两个回路 $\\alpha,\\beta$ 若存在相对于 $\\{0,1\\}$ 的同伦相联系，则称它们同伦（相对端点）。把所有回路的相对端点同伦类收集起来，定义乘法为“先走 $\\alpha$ 再走 $\\beta$”：\n$$\n(\\alpha*\\beta)(t)=\\begin{cases}\\alpha(2t),&0\\le t\\le\\frac12,\\\\\\beta(2t-1),&\\frac12\\le t\\le1,\\end{cases}\n\\qquad \\alpha^{-1}(t)=\\alpha(1-t).\n$$\n在这些同伦类上，乘法满足结合律（差一个重新参数化的同伦），单位元是常值回路，逆元是逆向回路。因此得到以 $x_0$ 为基点的**基本群** $\\pi_1(X,x_0)$。\n\n若 $X$ 道路连通，不同基点给出的基本群同构。具体地，取从 $x_0$ 到 $x_1$ 的道路 $\\gamma$，映射\n$$\n[\\alpha]\\longmapsto[\\gamma^{-1}*\\alpha*\\gamma]\n$$\n是从 $\\pi_1(X,x_0)$ 到 $\\pi_1(X,x_1)$ 的群同构（这里 $\\alpha$ 是 $x_0$ 处的回路）。因此道路连通时我们常省略基点，写 $\\pi_1(X)$；但“同构”不是“相等”，涉及具体映射时仍需跟踪基点。称 $X$ **单连通**，若 $X$ 道路连通且 $\\pi_1(X)=0$。例如 $\\mathbb R^n$ 单连通（直线同伦把每个回路缩成常值回路），$S^1$ 不是单连通的。\n\n基本群是**函子**：连续映射 $f:(X,x_0)\\to(Y,f(x_0))$ 诱导群同态\n$$\nf_*:\\pi_1(X,x_0)\\to\\pi_1(Y,f(x_0)),\\qquad [\\alpha]\\mapsto[f\\circ\\alpha],\n$$\n并且 $(g\\circ f)_*=g_*\\circ f_*$、$(\\operatorname{id})_*=\\operatorname{id}$。同伦的映射诱导相同的群同态（若同伦保持基点）；一般的同伦只给出相差共轭的同态，因为基点可能被移动。由函子性，同伦等价诱导基本群的同构；因此基本群只能看到同伦型，不能区分同伦等价但不同胚的空间。\n\n几个基本计算：\n\n- **$\\pi_1(S^1)\\cong\\mathbb Z$**。证明用通用覆盖 $\\exp:\\mathbb R\\to S^1$，$e(t)=e^{2\\pi it}$。任何以 $1$ 为基点的回路 $\\alpha$ 有唯一提升 $\\tilde\\alpha:[0,1]\\to\\mathbb R$，满足 $\\tilde\\alpha(0)=0$、$e\\circ\\tilde\\alpha=\\alpha$。由于 $e(\\tilde\\alpha(1))=\\alpha(1)=1$，必有 $\\tilde\\alpha(1)\\in\\mathbb Z$；定义 $\\deg(\\alpha)=\\tilde\\alpha(1)$。同伦提升说明同伦的回路有相同的终点；提升的拼接说明 $\\deg$ 是群同态；$t\\mapsto e^{2\\pi int}$ 的提升是 $t\\mapsto nt$，故 $\\deg$ 满射；若 $\\deg=0$，提升是从 $0$ 到 $0$ 的 $\\mathbb R$ 中道路，而 $\\mathbb R$ 可缩，把提升缩为常值道路再投影，就得到原回路的零伦。因此 $\\deg:\\pi_1(S^1,1)\\to\\mathbb Z$ 是同构。\n- **乘积公式**：$\\pi_1(X\\times Y,(x_0,y_0))\\cong\\pi_1(X,x_0)\\times\\pi_1(Y,y_0)$。因为乘积中的回路和同伦就是两个分量中的回路和同伦配对。于是 $\\pi_1(T^2)=\\pi_1(S^1\\times S^1)\\cong\\mathbb Z^2$。\n- **$S^n$（$n\\ge2$）单连通**。用 Van Kampen 定理（见下节）：把 $S^n$ 写成两个开集之并，每个都是去一点的球面、同胚于 $\\mathbb R^n$，因而可缩；它们的交叠同伦等价于 $S^{n-1}$，当 $n\\ge2$ 时道路连通。两个平凡群沿一个道路连通交叠的融合积是平凡群。$n=1$ 时两个弧段的交叠是两个点，不道路连通，定理不适用，而事实上 $\\pi_1(S^1)=\\mathbb Z$；这个对比说明“交叠连通”的假设不能省。\n- **楔积**：$\\pi_1(S^1\\vee S^1)\\cong F_2$，两个圆周的楔积的基本群是二元自由群。它不是 $\\mathbb Z^2$：自由群中 $ab\\ne ba$。证明用 Van Kampen（见下节）。\n- **连通图**：若连通图有 $V$ 个顶点、$E$ 条边，则 $\\pi_1$ 是秩为 $E-V+1$ 的自由群。取一棵生成树，把不属于树的边依次添加，每条边产生一个独立回路；图形变收缩到 $E-V+1$ 个圆周的楔积。\n- **实射影空间**：对 $n\\ge2$，$\\pi_1(\\mathbb R P^n)\\cong\\mathbb Z/2$。因为 $S^n\\to\\mathbb R P^n$ 是二叶万有覆盖，覆叠变换群由对径映射生成，阶为 $2$；而万有覆盖的覆叠变换群同构于基本群。$n=1$ 时 $\\mathbb R P^1\\cong S^1$，基本群为 $\\mathbb Z$。\n\n## Van Kampen 定理\n\n> **定理（Van Kampen）** 设 $X=U\\cup V$，$U,V$ 是道路连通的开集，$U\\cap V$ 道路连通，$x_0\\in U\\cap V$。则\n> $$\n> \\pi_1(X,x_0)\\cong \\pi_1(U,x_0)*_{\\pi_1(U\\cap V,x_0)}\\pi_1(V,x_0),\n> $$\n> 右边是沿 $\\pi_1(U\\cap V,x_0)$ 的融合自由积。直观上：取 $U,V$ 的生成元作为 $X$ 的生成元，把来自 $U$ 与来自 $V$ 的关系都加上，并令 $U\\cap V$ 中的每个回路在两边代表同一个元素。\n\n定理的证明思路是：任一回路 $\\alpha:[0,1]\\to X$ 的像紧致，可以被有限个小时间段分割，使每段都落在 $U$ 或 $V$ 中（用 Lebesgue 数引理）；把这些小段拼成 $U$-回路与 $V$-回路的乘积。不同的分割方式只差 $U\\cap V$ 中的回路，于是得到满射与关系；再证明关系完备，即得融合自由积。若 $U,V$ 都单连通且交叠道路连通，融合自由积是平凡群，故 $X$ 单连通；这给出了 $S^n$（$n\\ge2$）单连通的统一证明。\n\n以 $X=S^1\\vee S^1$ 为例。设 $a$ 在第一圆周上、$b$ 在第二圆周上，令 $U=X\\setminus\\{a\\}$、$V=X\\setminus\\{b\\}$。它们都是开集，$U\\cup V=X$。$U$ 中第一圆周去掉一点变成开区间，可缩；$U$ 形变收缩到第二圆周，故 $\\pi_1(U)\\cong\\mathbb Z$；同理 $\\pi_1(V)\\cong\\mathbb Z$。而 $U\\cap V=X\\setminus\\{a,b\\}$ 是两段开弧在楔点处粘成的树，可缩，故 $\\pi_1(U\\cap V)=0$。于是\n$$\n\\pi_1(S^1\\vee S^1)\\cong \\mathbb Z*\\mathbb Z=F_2=\\langle a,b\\mid\\ \\rangle.\n$$\n注意 $ab$ 与 $ba$ 在 $F_2$ 中不相等；因此 $\\pi_1$ 非交换。这一点在下一课会以“交换化”的方式重新出现：$H_1(S^1\\vee S^1;\\mathbb Z)\\cong\\mathbb Z^2$，交换化丢失了 $F_2$ 的非交换信息。而 $S^1$ 本身不能用“两个可缩开集的连通交叠”来套 Van Kampen：任意两个真开弧段的交叠必不连通，所以必须借助覆盖空间才能算出 $\\pi_1(S^1)=\\mathbb Z$。\n\n## 覆盖空间与万有覆盖\n\n> **定义（覆盖空间）** 设 $p:E\\to B$ 连续满射。若每个 $b\\in B$ 有邻域 $U$，使 $p^{-1}(U)$ 是若干两两不交的开集之并，且 $p$ 在每个开集上同胚地映到 $U$，则称 $p$ 为**覆盖映射**，$E$ 为 $B$ 的覆盖空间。$b$ 的原像基数称为叶数（可以是无限）。\n\n标准例子：$\\exp:\\mathbb R\\to S^1$ 是万有覆盖；对每个 $n\\ge1$，$z\\mapsto z^n$（$S^1\\to S^1$）是 $n$ 叶覆盖；$S^n\\to\\mathbb R P^n$ 是二叶覆盖；$\\mathbb R^2\\to T^2=\\mathbb R^2/\\mathbb Z^2$ 是万有覆盖。覆盖映射有**道路提升**与**同伦提升**性质：给定起点，$B$ 中任何道路唯一提升为 $E$ 中的道路；同伦也可以提升。由此得到提升判别法：对道路连通、局部道路连通的空间 $Y$，映射 $f:Y\\to B$ 能提升为 $\\tilde f:Y\\to E$（即 $p\\circ\\tilde f=f$），当且仅当在适当基点下\n$$\nf_*(\\pi_1(Y,y_0))\\subseteq p_*(\\pi_1(E,e_0)).\n$$\n这正是 $\\pi_1(S^1)=\\mathbb Z$ 的证明中“回路提升后终点是整数”的抽象版本。\n\n在 $B$ 道路连通、局部道路连通且**半局部单连通**（每一点有邻域 $U$ 使 $\\pi_1(U)\\to\\pi_1(B)$ 平凡）的条件下，有覆盖空间的分类定理：\n\n- 带基点的连通覆盖空间（同构意义下）与 $\\pi_1(B,b_0)$ 的子群一一对应；\n- 不带基点的连通覆盖空间与子群的共轭类一一对应；\n- 单连通覆盖（万有覆盖）对应于平凡子群；正规（正则）覆盖对应于正规子群；\n- 若 $p:(E,e_0)\\to(B,b_0)$ 是连通覆盖，对应子群 $H\\le\\pi_1(B,b_0)$，则覆叠变换群同构于 $N(H)/H$；特别地，万有覆盖的覆叠变换群同构于 $\\pi_1(B,b_0)$。\n\n于是 $S^1$ 的连通覆盖（作为空间）只有 $\\mathbb R$ 与 $S^1$：子群 $n\\mathbb Z$ 给出 $n$ 叶覆盖 $z\\mapsto z^n$（$n\\ge1$），子群 $\\{0\\}$ 给出万有覆盖 $\\mathbb R$。万有覆盖的覆叠变换是整数平移，群为 $\\mathbb Z$，与 $\\pi_1(S^1)$ 一致。半局部单连通不可省：没有这个条件，万有覆盖未必存在（例如在楔点处“无限多小圆”挤在一起的 Hawaiian 耳环，局部基本群并不平凡）。这套“覆盖 $\\leftrightarrow$ 子群、正规覆盖 $\\leftrightarrow$ 正规子群、万有覆盖 $\\leftrightarrow$ 平凡子群”的对应，与 Galois 理论中线扩张与子群的对应形式相似，因此常被称为拓扑版的 Galois 对应；它不是字面上的 Galois 理论，但思想相通。\n\n## 例题\n\n**例 1（平面去掉一点）** $\\mathbb R^2\\setminus\\{0\\}$ 通过径向收缩形变收缩到 $S^1$，故 $\\pi_1(\\mathbb R^2\\setminus\\{0\\})\\cong\\mathbb Z$。生成元是逆时针绕原点的圆周；绕 $n$ 圈的回路对应整数 $n$，负整数对应顺时针。这个整数就是绕数（winding number），它可以通过把回路形变到 $S^1$ 后提升到 $\\mathbb R$ 的终点读出，也可以通过积分 $\\frac1{2\\pi i}\\oint\\frac{dz}{z}$ 计算。复分析中的辐角原理与绕数、留数定理，正是在用这个基本群的信息。\n\n**例 2（环面）** 由乘积公式，$\\pi_1(T^2)\\cong\\mathbb Z^2$，生成元是经线与纬线两个回路。注意环面上的回路都交换（因为 $T^2$ 是乘积），而楔积 $S^1\\vee S^1$ 的基本群是自由群 $F_2$，并不交换；所以“两个圆周粘在一起”与“两个圆周的乘积”虽然都有两个基本方向，基本群却完全不同。这是代数拓扑中“粘合方式决定群”的典型例子。\n\n**例 3（实射影平面）** $S^2\\to\\mathbb R P^2$ 是二叶万有覆盖。$S^2$ 单连通，覆叠变换群由对径映射 $x\\mapsto-x$ 生成，阶为 $2$；由万有覆盖的覆叠变换群同构于基本群，得 $\\pi_1(\\mathbb R P^2)\\cong\\mathbb Z/2$。这个非平凡的有限群说明射影平面上的不可缩回路绕两圈就可以缩掉。类似地，$\\mathbb R P^3$ 的基本群也是 $\\mathbb Z/2$，但它的“洞”维度更高；基本群只描述了其中一维的部分。\n\n## 常见误区\n\n- **“$\\pi_1=0$ 就意味着空间可缩”**：错。$S^2$ 单连通却不可缩（它的 $\\pi_2(S^2)\\cong\\mathbb Z$ 非零，下一课的同调也给出 $H_2(S^2)\\cong\\mathbb Z$）。单连通只排除了一个维度的洞。\n- **“同伦等价就是同胚”**：错。圆环与 $S^1$ 同伦等价但维数不同；$\\mathbb R^2$ 与一点同伦等价却不同胚。同伦等价保持的是同伦不变量，比同胚分类粗。\n- **“楔积的基本群是直积”**：错。$\\pi_1(S^1\\vee S^1)\\cong F_2$ 非交换；乘积才是直积：$\\pi_1(S^1\\times S^1)\\cong\\mathbb Z^2$。“楔积”与“乘积”只差把交点还是整条轴粘起来，基本群却差很多。\n- **“Van Kampen 定理可以随便用”**：需要 $U,V$ 开、道路连通且交叠道路连通。$S^1$ 用两个弧段覆盖时交叠是两个点，不道路连通，所以定理不能直接给出 $\\pi_1(S^1)$；这不是定理错了，而是假设不满足。\n- **“每个覆盖都是正规的”**：不是。正规（正则）覆盖才对应正规子群；一般连通覆盖对应的子群未必正规，覆叠变换群未必在纤维上传递。$S^1$ 的覆盖由于 $\\mathbb Z$ 交换，所有覆盖都正规，这容易造成错觉。\n- **“每个空间都有万有覆盖”**：需要道路连通、局部道路连通、半局部单连通等条件。没有这些条件，未必存在单连通的覆盖空间。\n- **“$\\pi_1(\\mathbb R P^n)=\\mathbb Z/2$ 对所有 $n$”**：$n=1$ 时 $\\mathbb R P^1\\cong S^1$，基本群是 $\\mathbb Z$；$n\\ge2$ 才是 $\\mathbb Z/2$。\n- **“同伦的映射总是诱导相同的群同态”**：只有保持基点的同伦才保证 $f_*=g_*$；一般同伦可能移动基点，同态只差一个共轭。讨论 $f_*$ 前要明确基点，否则只能说“共轭意义下相等”。\n\n本课是导览：我们给出了同伦、基本群、Van Kampen 定理与覆盖空间的主线，并计算了圆周、球面、环面、楔积与实射影空间的基本群。但高阶同伦群、覆盖空间的完整证明、纤维化与阻碍理论等没有展开；基本群的非交换性也促使下一课引入同调——把基本群交换化，得到更易计算、且能推广到高维的不变量。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个空间是单连通的？",
          "options": [
            "$S^1$",
            "$S^2$",
            "$T^2$",
            "$\\mathbb{RP}^2$"
          ],
          "answer": 1,
          "explanation": "$S^2$ 单连通（$n\\ge2$ 时 $S^n$ 单连通）。$S^1$ 的基本群是 $\\mathbb Z$，$T^2$ 的是 $\\mathbb Z^2$，$\\mathbb{RP}^2$ 的是 $\\mathbb Z/2$，都不平凡。",
          "id": "algebraic-topology-1--check-1"
        },
        {
          "type": "single",
          "question": "$\\pi_1(S^1\\vee S^1)$ 同构于？",
          "options": [
            "$\\mathbb Z$",
            "$\\mathbb Z^2$",
            "$F_2$（二元自由群）",
            "平凡群"
          ],
          "answer": 2,
          "explanation": "取覆盖 $U=X\\setminus\\{a\\}$、$V=X\\setminus\\{b\\}$（$a,b$ 分别在两个圆周上），则 $U,V$ 分别同伦等价于一个圆周，$U\\cap V$ 可缩。由 Van Kampen 定理，$\\pi_1\\cong\\mathbb Z*\\mathbb Z=F_2$。它非交换，而 $\\mathbb Z^2$ 交换；$F_2$ 的交换化才是 $\\mathbb Z^2$，与下一课的同调 $H_1$ 一致。",
          "id": "algebraic-topology-1--check-2"
        },
        {
          "type": "multiple",
          "question": "关于覆盖空间，以下哪些命题正确？",
          "options": [
            "$p:\\mathbb R\\to S^1,\\ t\\mapsto e^{2\\pi it}$ 是覆盖映射。",
            "作为拓扑空间，$S^1$ 的连通覆盖空间只有 $\\mathbb R$ 与 $S^1$。",
            "在覆盖分类的适用条件下，万有覆盖的覆叠变换群与基本群同构。",
            "覆盖映射一定是有限叶的。",
            "每个道路连通、局部道路连通的空间都存在万有覆盖。"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "$t\\mapsto e^{2\\pi it}$ 是万有覆盖，第一项正确。$S^1$ 的连通覆盖由 $\\mathbb Z$ 的子群分类：$\\{0\\}$ 给出 $\\mathbb R$，$n\\mathbb Z$ 给出 $n$ 叶覆盖，其总空间都同胚于 $S^1$（不同 $n$ 是不同的覆盖映射），第二项正确。万有覆盖的覆叠变换群同构于 $\\pi_1$，第三项正确。$\\mathbb R\\to S^1$ 是无限叶覆盖，第四项错。万有覆盖的存在还需要半局部单连通（以及局部道路连通）等条件，Hawaiian 耳环是反例，第五项错。",
          "id": "algebraic-topology-1--check-3"
        },
        {
          "type": "input",
          "question": "设 $X$ 是连通的有限图，有 $5$ 个顶点、$6$ 条边。求 $\\pi_1(X)$ 的自由秩（生成元个数）。",
          "accepted": [
            "2",
            "二",
            "2个"
          ],
          "placeholder": "输入整数",
          "explanation": "连通图的生成树有 $V-1=4$ 条边，每加入一条非树边产生一个独立回路；自由秩为 $E-V+1=6-5+1=2$。",
          "id": "algebraic-topology-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $A=\\{z\\in\\mathbb C:1<|z|<2\\}$。写出 $A$ 到 $S^1$ 的形变收缩，证明 $\\pi_1(A)\\cong\\mathbb Z$；并说明 $A$ 与 $S^1$ 同伦等价但不同胚。",
          "hint": "令 $H(z,t)=(1-t)z+t\\,z/|z|$，验证它始终留在 $A$ 中，且在 $S^1$ 上固定每一点；同伦不变性给出基本群，维数与边界性质可区分同胚。",
          "solution": "令 $H:A\\times[0,1]\\to A$，$H(z,t)=(1-t)z+t\\frac{z}{|z|}$。写 $z=re^{i\\theta}$（$1<r<2$），则 $H(z,t)=((1-t)r+t)e^{i\\theta}$，其模介于 $1$ 与 $r$ 之间，故仍在 $A$ 中。并且 $H(z,0)=z$；$H(z,1)=z/|z|\\in S^1$；当 $z\\in S^1$ 时 $H(z,t)=z$ 对所有 $t$ 成立。因此 $r(z)=z/|z|$ 是一个形变收缩，$S^1$ 是 $A$ 的形变收缩核，包含映射 $S^1\\hookrightarrow A$ 与 $r$ 互相同伦逆，故 $A$ 与 $S^1$ 同伦等价。由基本群的同伦不变性，$\\pi_1(A)\\cong\\pi_1(S^1)\\cong\\mathbb Z$。但 $A$ 是带边界的二维流形（边界为 $|z|=1$ 与 $|z|=2$ 两个圆周），而 $S^1$ 是无边界的一维流形；维数与边界性质都是拓扑不变量，故二者不同胚。",
          "id": "algebraic-topology-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用 Van Kampen 定理计算 $\\pi_1(S^1\\vee S^1)$，说明它是自由群 $F_2$ 而不是 $\\mathbb Z^2$；再求它的交换化。",
          "hint": "在两条圆周上分别取点 $a,b$，令 $U=X\\setminus\\{a\\}$、$V=X\\setminus\\{b\\}$；分析 $U,V,U\\cap V$ 的同伦型，并写出融合自由积。",
          "solution": "令 $X=S^1\\vee S^1$，$a$ 在第一圆周上，$b$ 在第二圆周上。取 $U=X\\setminus\\{a\\}$、$V=X\\setminus\\{b\\}$。它们都是开集，且 $U\\cup V=X$。$U$ 中第一圆周去掉一点后是开区间，可缩，因此 $U$ 形变收缩到第二圆周，$\\pi_1(U)\\cong\\mathbb Z$；同理 $\\pi_1(V)\\cong\\mathbb Z$。$U\\cap V=X\\setminus\\{a,b\\}$ 是两段开弧在楔点处粘成的树，可缩，故 $\\pi_1(U\\cap V)=0$。由 Van Kampen 定理，$\\pi_1(X)\\cong\\mathbb Z*\\mathbb Z=F_2=\\langle a,b\\mid\\ \\rangle$。$F_2$ 中 $ab\\ne ba$（例如可用自由群的约化字证明），所以它不同构于交换群 $\\mathbb Z^2$；$\\mathbb Z^2$ 只是 $F_2$ 的交换化：$F_2^{\\mathrm{ab}}\\cong\\mathbb Z^2$。这也预示下一课的 $H_1(S^1\\vee S^1;\\mathbb Z)\\cong\\mathbb Z^2$ 会丢失 $F_2$ 的非交换信息。",
          "id": "algebraic-topology-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "用覆盖空间 $\\exp:\\mathbb R\\to S^1$，$e(t)=e^{2\\pi it}$ 证明 $\\pi_1(S^1,1)\\cong\\mathbb Z$。",
          "hint": "对以 $1$ 为基点的回路 $\\alpha$，取唯一提升 $\\tilde\\alpha$ 使 $\\tilde\\alpha(0)=0$，定义 $\\deg(\\alpha)=\\tilde\\alpha(1)$；依次证明良定义、同态、满射与单射。",
          "solution": "对 $S^1$ 中以 $1$ 为基点的回路 $\\alpha:[0,1]\\to S^1$，由道路提升存在唯一连续提升 $\\tilde\\alpha:[0,1]\\to\\mathbb R$ 使 $\\tilde\\alpha(0)=0$、$e\\circ\\tilde\\alpha=\\alpha$。因为 $e(\\tilde\\alpha(1))=\\alpha(1)=1$，所以 $\\tilde\\alpha(1)\\in\\mathbb Z$。定义 $\\deg(\\alpha)=\\tilde\\alpha(1)$。先验证良定义：若 $\\alpha\\simeq\\beta$（相对端点），由同伦提升，提升 $\\tilde\\alpha$ 与 $\\tilde\\beta$ 也同伦（相对端点）；它们的终点都在 $\\mathbb Z$ 中且随同伦连续变化，故必相等。再验证同态：$\\alpha*\\beta$ 的提升是先沿 $\\tilde\\alpha$ 从 $0$ 走到 $\\deg(\\alpha)$，再沿 $\\beta$ 从 $\\deg(\\alpha)$ 起的提升；后者的终点是 $\\deg(\\alpha)+\\deg(\\beta)$，所以 $\\deg(\\alpha*\\beta)=\\deg(\\alpha)+\\deg(\\beta)$。满射：对任意 $n\\in\\mathbb Z$，取 $\\alpha_n(t)=e^{2\\pi int}$，其提升为 $\\tilde\\alpha_n(t)=nt$，故 $\\deg(\\alpha_n)=n$。单射：若 $\\deg(\\alpha)=0$，则 $\\tilde\\alpha$ 是 $\\mathbb R$ 中从 $0$ 回到 $0$ 的回路。由 $\\mathbb R$ 可缩，$\\tilde H(s,t)=(1-t)\\tilde\\alpha(s)$ 把 $\\tilde\\alpha$ 缩为常值道路 $0$；投影 $H=e\\circ\\tilde H$ 给出 $\\alpha$ 到常值回路（基点 $1$）的相对于端点的同伦，故 $[\\alpha]$ 是单位元。因此 $\\deg:\\pi_1(S^1,1)\\to\\mathbb Z$ 是双射群同态，即同构。",
          "id": "algebraic-topology-1--exercise-3"
        }
      ],
      "takeaways": [
        "同伦等价比同胚粗：圆环与 $S^1$、$\\mathbb R^2$ 与一点都同伦等价但不同胚；形变收缩是证明同伦等价的常用方式。",
        "基本群 $\\pi_1$ 是回路的相对端点同伦类构成的群；它函子性、同伦不变，道路连通时只依赖同伦型。",
        "$\\pi_1(S^1)\\cong\\mathbb Z$ 由通用覆盖 $\\mathbb R\\to S^1$ 与提升得到；$\\pi_1(S^n)=0$（$n\\ge2$）；$\\pi_1(T^2)\\cong\\mathbb Z^2$；$\\pi_1(S^1\\vee S^1)\\cong F_2$ 非交换。",
        "Van Kampen 定理把空间拆成两个开集，沿道路连通的交叠做融合自由积；交叠连通的条件不可省（$S^1$ 是反例）。",
        "覆盖空间由基本群的子群分类：万有覆盖对应平凡子群，其覆叠变换群同构于基本群；$\\mathbb{RP}^n$（$n\\ge2$）的基本群为 $\\mathbb Z/2$。"
      ],
      "furtherReading": [
        {
          "title": "Algebraic Topology",
          "author": "Allen Hatcher",
          "note": "第 1 章（基本群、Van Kampen 定理、覆盖空间）与本课完全对应，例子与图示丰富，是代数拓扑的标准入门教材。"
        },
        {
          "title": "Topology (2nd Edition)",
          "author": "James R. Munkres",
          "note": "基本群与覆盖空间分类的讲解细致，适合在 Hatcher 之前或并行阅读；可与本课的点集拓扑部分衔接。"
        },
        {
          "title": "基础拓扑学讲义",
          "author": "尤承业",
          "note": "中文教材，基本群与覆盖空间部分适合中文读者系统学习，可作为本课的中文对照。"
        }
      ]
    },
    {
      "id": "algebraic-topology-2",
      "courseId": "algebraic-topology",
      "order": 2,
      "title": "同调、上同调与 Euler 示性数",
      "summary": "从奇异同调与链复形出发，介绍 Mayer–Vietoris、胞腔同调、上同调与杯积、de Rham 上同调，并用 Euler 示性数把 Betti 数、胞腔计数与曲率积分联系起来。",
      "estimatedMinutes": 70,
      "objectives": [
        "能写出奇异同调与约化同调的定义，说明同调的同伦不变性与 $H_1\\cong\\pi_1^{\\mathrm{ab}}$。",
        "能使用 Mayer–Vietoris 序列与胞腔链复形计算球面、环面、楔积、实射影空间等空间的同调。",
        "能区分整系数与域系数上同调，叙述万有系数定理、杯积的分次交换律与 de Rham 定理。",
        "能计算常见空间的 Euler 示性数，并用它和 Gauss–Bonnet 或曲面分类讨论拓扑限制。"
      ],
      "content": "## 当基本群不够用\n\n上一课的基本群能听见一维的洞，却是非交换的，计算也往往很困难；高阶同伦群 $\\pi_n$ 更复杂（例如 $\\pi_3(S^2)\\cong\\mathbb Z$，而一般 $\\pi_n(S^m)$ 至今没有统一算法）。同调换一种思路：不直接记录回路的拼接方式，而是把“闭链”按“边缘链”作商，得到一个交换群。交换性带来了可加性、长正合列与胞腔计算，使高维的洞第一次可以被系统计算。代价是丢失非交换信息；$H_1$ 恰好是 $\\pi_1$ 的交换化，所以它仍然保留了“一维洞的个数”，却看不见绕行的先后次序。\n\n本课的主线是：链复形 $\\to$ 奇异同调 $\\to$ Mayer–Vietoris 与胞腔计算 $\\to$ 上同调与杯积 $\\to$ Euler 示性数。它是导览，完整的链同伦、切除定理证明、万有系数定理与 de Rham 定理需要同调代数与光滑流形课程。\n\n## 链复形与奇异同调\n\n> **定义（链复形与同调）** 一列 Abel 群与同态\n> $$\n> \\cdots\\longrightarrow C_{n+1}\\xrightarrow{\\partial_{n+1}}C_n\\xrightarrow{\\partial_n}C_{n-1}\\longrightarrow\\cdots\n> $$\n> 若 $\\partial_n\\circ\\partial_{n+1}=0$，称为链复形。称 $Z_n=\\ker\\partial_n$ 为 $n$-闭链，$B_n=\\operatorname{im}\\partial_{n+1}$ 为 $n$-边缘链，定义 $H_n=Z_n/B_n$。\n\n对拓扑空间 $X$，令 $\\Delta^n$ 为标准 $n$-单纯形，$C_n(X)$ 为所有连续映射 $\\sigma:\\Delta^n\\to X$ 生成的自由 Abel 群（基为所有奇异 $n$-单纯形）。边缘算子由\n$$\n\\partial_n(\\sigma)=\\sum_{i=0}^n(-1)^i\\sigma\\big|_{[v_0,\\dots,\\widehat v_i,\\dots,v_n]}\n$$\n定义，即在第 $i$ 个顶点处取面并带上交错符号。直接可见 $\\partial^2=0$：每个 $(n-2)$-维面在两次取面中恰好出现两次，符号相反。由此得到**奇异同调群** $H_n(X;\\mathbb Z)$；把系数换成 Abel 群 $G$ 就得到 $H_n(X;G)$。若用组合的 $\\Delta$-复形（把空间剖分为单纯形）代替所有奇异单纯形，得到单纯同调；对 $CW$ 复形还可以用胞腔链复形计算。\n\n链映射诱导同调群同态，因此同调是函子；同伦的映射诱导相同的同态（链同伦），所以同调是**同伦不变量**。证明同伦不变性的工具是棱柱算子 $P$：它满足 $\\partial P+P\\partial=f_\\#-g_\\#$，于是同伦的两个映射在同调层面相等。这个证明只用到链的代数操作，是代数拓扑“用代数替代拓扑变形”的典型例子。\n\n几个基本事实：\n- $H_0(X;\\mathbb Z)$ 是 $X$ 的道路连通分支生成的自由 Abel 群；道路连通时 $H_0\\cong\\mathbb Z$。约化同调 $\\tilde H_n$ 约定 $\\tilde H_n=H_n$（$n>0$）、$\\tilde H_0=\\ker(H_0\\to\\mathbb Z)$；非空道路连通空间有 $\\tilde H_0=0$。\n- 单点空间的所有正次同调为零；$S^n$ 的 $H_0=H_n=\\mathbb Z$，其余为零。$T^2=S^1\\times S^1$ 有 $H_0=\\mathbb Z$、$H_1=\\mathbb Z^2$、$H_2=\\mathbb Z$；$\\mathbb R P^2$ 有 $H_0=\\mathbb Z$、$H_1=\\mathbb Z/2$、$H_2=0$（整系数）；$S^1\\vee S^1$ 有 $H_0=\\mathbb Z$、$H_1=\\mathbb Z^2$，其余为零。\n- 对道路连通空间，Hurewicz 定理给出 $H_1(X;\\mathbb Z)\\cong\\pi_1(X)^{\\mathrm{ab}}$。若 $X$ 单连通，则 $\\pi_2(X)\\cong H_2(X)$。更高阶则不能把同调等同于同伦群；同调丢掉了大量非交换与高阶信息。\n- $S^1\\vee S^1$ 与 $T^2$ 的 $H_0,H_1$ 相同，但 $H_2$ 不同（前者为零，后者为 $\\mathbb Z$），而基本群也不同（$F_2$ 与 $\\mathbb Z^2$）；可见同调与基本群各自看到不同的侧面。$\\mathbb R P^2$ 的 $H_1=\\mathbb Z/2$ 是挠元：它被有理系数同调“看不见”（$\\mathbb R P^2$ 的有理同调在正次数为零），但整系数同调能看见它。\n\n## Mayer–Vietoris、切除与胞腔同调\n\n要把空间拆成两块来算，需要**切除定理**与 **Mayer–Vietoris 序列**。切除定理说：若 $Z\\subseteq A\\subseteq X$ 且 $\\overline Z\\subseteq\\operatorname{int}A$，则把 $Z$ 从 $X$ 与 $A$ 中同时挖掉不改变相对同调：$H_n(X\\setminus Z,A\\setminus Z)\\cong H_n(X,A)$。它保证同调是“局部可拼”的。\n\n> **定理（Mayer–Vietoris）** 设 $X=U\\cup V$，$U,V$ 为开集。则存在长正合列\n> $$\n> \\cdots\\to H_n(U\\cap V)\\to H_n(U)\\oplus H_n(V)\\to H_n(X)\\to H_{n-1}(U\\cap V)\\to\\cdots\n> $$\n> 其中 $i,j$ 是 $U\\cap V$ 到 $U,V$ 的包含，$k,l$ 是 $U,V$ 到 $X$ 的包含；第一个箭头为 $(i_*,-j_*)$，第二个为 $k_*+l_*$。对约化同调也有同样结论。\n\n证明思路是：把奇异链作重心重分，使每个小单纯形完全落在 $U$ 或 $V$ 中；取由这种“小单纯形”生成的子复形 $C_*^{\\mathcal U}(X)$，它与 $C_*(X)$ 链同伦等价，于是有短正合列 $0\\to C_*(U\\cap V)\\to C_*(U)\\oplus C_*(V)\\to C_*^{\\mathcal U}(X)\\to0$；再用蛇引理取长正合列。这里“重心重分”与“小链复形”正是切除定理的技术核心，完整细节需要较长的链论证。\n\nMayer–Vietoris 的典型应用：\n- **球面**：$S^1$ 由两个开弧覆盖，$U,V$ 都可缩，$U\\cap V$ 是两个点；约化 MV 给出 $0\\to\\tilde H_1(S^1)\\to\\tilde H_0(U\\cap V)\\cong\\mathbb Z\\to0$，故 $\\tilde H_1(S^1)\\cong\\mathbb Z$。对 $n\\ge2$，把 $S^n$ 写成两个“去一点”的开集，它们都可缩，交叠同伦等价于 $S^{n-1}$；归纳得到 $\\tilde H_n(S^n)\\cong\\mathbb Z$，其余约化同调为零。\n- **环面**：取 $U=T^2\\setminus D$（$D$ 为小闭圆盘）、$V$ 为包含 $D$ 的开圆盘。$U$ 形变收缩到挖去一点的环面 $S^1\\vee S^1$，$V$ 可缩，$U\\cap V$ 是圆环、同伦等价于 $S^1$。边界圆周在 $U$ 中代表换位子 $[a,b]$，在 $H_1(U)$ 中为零，因此 MV 给出 $H_2(T^2;\\mathbb Z)\\cong\\mathbb Z$ 与 $H_1(T^2;\\mathbb Z)\\cong\\mathbb Z^2$。这和乘积公式、Künneth 公式的结果一致。\n- **楔积**：对带基点的 CW 复形，有约化同调直和公式 $\\tilde H_n(X\\vee Y)\\cong\\tilde H_n(X)\\oplus\\tilde H_n(Y)$。于是 $H_1(S^1\\vee S^1)=\\mathbb Z^2$，与基本群 $F_2$ 的交换化吻合。\n- **连通图**：$H_1$ 是自由 Abel 群，秩为 $E-V+1$；$H_0=\\mathbb Z$。这是“树的边不产生洞”的代数表达。\n\n**胞腔同调**把空间按胞腔分解来算：对有限 CW 复形，令 $C_n^{\\mathrm{cell}}$ 为由 $n$-胞腔生成的自由 Abel 群，边缘映射 $d_n$ 由胞腔粘合的度数与符号决定，则 $H_n\\cong\\ker d_n/\\operatorname{im}d_{n+1}$。对 $\\mathbb R P^2$，一个 $0$-胞腔、一个 $1$-胞腔、一个 $2$-胞腔组成链复形\n$$\n0\\longrightarrow\\mathbb Z\\xrightarrow{\\ \\times2\\ }\\mathbb Z\\xrightarrow{\\ 0\\ }\\mathbb Z\\longrightarrow0.\n$$\n这里 $2$-胞腔以度 $2$ 贴到 $1$-胞腔上，所以 $d_2$ 是乘以 $2$；$d_1=0$。由此立即得到\n$$\nH_2(\\mathbb R P^2;\\mathbb Z)=\\ker(\\times2)=0,\\qquad\nH_1(\\mathbb R P^2;\\mathbb Z)=\\mathbb Z/2\\mathbb Z,\\qquad H_0=\\mathbb Z.\n$$\n把系数换成 $\\mathbb Z/2$，$\\times2$ 变成零映射，于是 $H_2(\\mathbb R P^2;\\mathbb Z/2)=\\mathbb Z/2$、$H_1(\\mathbb R P^2;\\mathbb Z/2)=\\mathbb Z/2$。同一个空间，不同系数的同调不同：挠元在 $\\mathbb Z$ 系数下藏在 $H_1$，在 $\\mathbb Z/2$ 系数下则同时出现在 $H_1$ 与 $H_2$。这说明**系数是数据的一部分**，不能只写 $H_n(X)$ 而忘记系数。\n\n## 上同调与杯积\n\n同调把“闭链模边缘链”作为对象；对偶地，把链上的线性函数收集起来就得到上同调。令 $C^n(X;G)=\\operatorname{Hom}(C_n(X),G)$，上边缘 $\\delta=\\partial^*$，定义 $H^n(X;G)=\\ker\\delta/\\operatorname{im}\\delta$。上同调有自然的环结构——**杯积** $\\smile:H^p\\times H^q\\to H^{p+q}$，它在链层面由 $\\alpha\\smile\\beta(\\sigma)=\\alpha(\\sigma|_{[v_0,\\dots,v_p]})\\beta(\\sigma|_{[v_p,\\dots,v_{p+q}]})$ 给出，满足结合律与单位元；它诱导上同调上的杯积，后者满足**分次交换律**\n$$\n\\alpha\\smile\\beta=(-1)^{pq}\\beta\\smile\\alpha.\n$$\n当系数是 $\\mathbb Z/2$ 时符号消失，杯积严格交换。杯积把上同调从一群 Abel 群变成一个分次环，能区分同调群相同但乘法不同的空间（例如复射影空间 $H^*(\\mathbb C P^2;\\mathbb Z)\\cong\\mathbb Z[\\alpha]/(\\alpha^3)$，$|\\alpha|=2$）。\n\n**万有系数定理**联系同调与上同调：存在短正合列\n$$\n0\\to\\operatorname{Ext}_{\\mathbb Z}^1(H_{n-1}(X;\\mathbb Z),G)\\to H^n(X;G)\\to\\operatorname{Hom}(H_n(X;\\mathbb Z),G)\\to0,\n$$\n它分裂（但不自然）。若使用 $\\mathbb F$-系数链复形（$\\mathbb F$ 为域），域上的 $\\operatorname{Ext}$ 项为零，于是\n$$\nH^n(X;\\mathbb F)\\cong\\operatorname{Hom}_{\\mathbb F}(H_n(X;\\mathbb F),\\mathbb F).\n$$\n若 $G$ 是特征 $0$ 的域（如 $\\mathbb Q,\\mathbb R,\\mathbb C$），整系数 UCT 中的 $\\operatorname{Ext}$ 项也为零，此时可直接用整系数同调。所以域系数上同调（取与同调相同的系数域）是同调的线性对偶；整系数上同调则多出 $\\operatorname{Ext}$ 项，这正是 $\\mathbb R P^2$ 的 $H^2(\\mathbb R P^2;\\mathbb Z)\\cong\\mathbb Z/2$（尽管 $H_2=0$）的来源。典型计算包括：$H^*(S^n;\\mathbb Z)$ 在 $0,n$ 次为 $\\mathbb Z$；$H^*(T^2;\\mathbb Z)\\cong\\Lambda_{\\mathbb Z}(x,y)$，$|x|=|y|=1$；$H^*(\\mathbb R P^2;\\mathbb Z/2)\\cong\\mathbb Z/2[\\alpha]/(\\alpha^3)$，$|\\alpha|=1$；$H^*(\\mathbb C P^2;\\mathbb Z)\\cong\\mathbb Z[\\alpha]/(\\alpha^3)$，$|\\alpha|=2$。\n\n对光滑流形，**de Rham 上同调**给出另一条完全解析的路线：令 $\\Omega^k(M)$ 为 $k$-形式，$d$ 为外微分，$H^k_{dR}(M)=\\ker d/\\operatorname{im}d$。Poincaré 引理说 $\\mathbb R^n$ 上正次闭形式都恰当；**de Rham 定理**说对光滑流形\n$$\nH^k_{dR}(M)\\cong H^k(M;\\mathbb R),\n$$\n并且杯积对应楔积 $\\wedge$，积分配对对应 Stokes 公式。以 $T^2=\\mathbb R^2/\\mathbb Z^2$ 为例，$dx,dy$ 是整体定义的一次闭形式，它们沿两个基本方向的周期不同，因而在 $H^1_{dR}$ 中线性无关；$dx\\wedge dy$ 是体积形式，在 $T^2$ 上积分为 $1$，故给出 $H^2_{dR}\\cong\\mathbb R$ 的生成元。于是\n$$\n[dx]\\smile[dy]=[dx\\wedge dy]\\ne0,\\qquad [dx]\\smile[dx]=0,\\qquad [dy]\\smile[dy]=0.\n$$\n对偶地，$H^1(T^2;\\mathbb R)\\cong\\mathbb R^2$，$H^2\\cong\\mathbb R$；高阶项为零。de Rham 上同调只看见实系数（也就是 Betti 数），看不见 $\\mathbb Z/2$ 这样的挠元；这是它与整系数奇异上同调的重要区别。更进一步，**Poincaré 对偶**对闭可定向 $n$ 维流形给出 $H^k(M;\\mathbb Z)\\cong H_{n-k}(M;\\mathbb Z)$，杯积在实系数下于中间维数给出非退化的配对（交形式）；非可定向情形需改用 $\\mathbb Z/2$ 系数或扭曲系数。\n\n## Euler 示性数\n\n> **定义（Euler 示性数）** 对具有有限型同调的空间 $X$（例如有限 CW 复形），定义\n> $$\n> \\chi(X)=\\sum_{n\\ge0}(-1)^n\\operatorname{rank}H_n(X;\\mathbb Z)\n> =\\sum_{n\\ge0}(-1)^n\\dim_{\\mathbb F}H_n(X;\\mathbb F)\n> $$\n> （$\\mathbb F$ 为任意域）。这里的相等是两个交错和相等，而不是逐项相等：$\\mathbb F_p$ 系数会看到挠元。对有限 CW 复形，若 $c_n$ 为 $n$-胞腔个数，则 $\\chi(X)=\\sum_n(-1)^nc_n$。\n\nEuler 示性数是同伦不变量，其基本性质有：$\\chi(X\\times Y)=\\chi(X)\\chi(Y)$；对连通闭曲面，$\\chi(M\\#N)=\\chi(M)+\\chi(N)-2$；对有限 CW 复形，它等于交错胞腔计数；对链复形，它等于同调群秩的交错和（因为有限维线性映射的核、像与余核的维数交错抵消）。典型值：\n- $\\chi(S^n)=1+(-1)^n$；$\\chi(T^2)=0$；$\\chi(\\mathbb R P^2)=1$；$\\chi(\\text{Klein 瓶})=0$。\n- 可定向闭曲面 $\\Sigma_g$ 有 $\\chi=2-2g$；不可定向闭曲面 $N_k$ 有 $\\chi=2-k$。\n- 有限连通图 $\\chi=V-E=1-\\operatorname{rank}H_1$；$S^1\\vee S^1$ 有 $\\chi=1-2=-1$。\n- 闭奇数维流形的 $\\chi=0$（可定向情形由 Poincaré 对偶得到；不可定向情形可由可定向二重覆盖或 $\\mathbb Z/2$ 对偶得到）。\n\n以 $\\mathbb R P^2$ 为例：$H_0=\\mathbb Z$、$H_1=\\mathbb Z/2$、$H_2=0$，故按秩 $\\chi=1-0+0=1$；用 $\\mathbb Z/2$ 系数则 $H_0,H_1,H_2$ 的维数都是 $1$，$\\chi=1-1+1=1$，结果相同。注意挠元不贡献秩，但它在 $\\mathbb Z/2$ 同调中会贡献维数；交错和仍然一致，这正是 Euler 示性数“稳健”的地方。另一方面，Euler 示性数只取交替和，当然不能完整决定同调群（更不用说基本群）：$\\mathbb R P^2$ 与单点有相同的 $\\chi=1$，但两者完全不同。Euler 示性数用于曲面的分类（配合可定向性），也出现在 Gauss–Bonnet 定理中：$\\int_MK\\,dA=2\\pi\\chi(M)$，把几何曲率与这个拓扑量连在一起。\n\n## 例题\n\n**例 1（$\\mathbb R P^2$ 的同调与上同调）** 用上节的胞腔链复形，$H_1(\\mathbb R P^2;\\mathbb Z)=\\mathbb Z/2$、$H_2(\\mathbb R P^2;\\mathbb Z)=0$。由万有系数定理，$H^1(\\mathbb R P^2;\\mathbb Z)=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0$，而 $H^2(\\mathbb R P^2;\\mathbb Z)\\cong\\operatorname{Ext}^1(\\mathbb Z/2,\\mathbb Z)\\cong\\mathbb Z/2$。若取 $\\mathbb Z/2$ 系数，则 $H_1$ 与 $H_2$ 都是 $\\mathbb Z/2$，且杯积由 $H^1$ 的生成元 $\\alpha$ 满足 $\\alpha^2\\ne0$、$\\alpha^3=0$。同一个空间在不同系数下呈现不同的同调与上同调，这是初学最容易忽略的一点。\n\n**例 2（$T^2$ 的 de Rham 上同调与杯积）** 如上一节所述，$H^1_{dR}(T^2)$ 由 $[dx],[dy]$ 生成，$H^2_{dR}(T^2)$ 由 $[dx\\wedge dy]$ 生成；杯积满足 $[dx]\\smile[dy]=[dx\\wedge dy]$，而 $[dx]\\smile[dx]=[dy]\\smile[dy]=0$。因此 $H^*_{dR}(T^2)$ 作为分次代数同构于外代数 $\\Lambda_{\\mathbb R}(x,y)$。从 $dx\\wedge dy\\ne0$ 可以看出 $H^2\\ne0$，即环面有二维的洞；这与 $H_1=\\mathbb R^2$、$H_2=\\mathbb R$ 的 Betti 数一致。若用 $S^2$ 代替 $T^2$，$H^2_{dR}(S^2)\\cong\\mathbb R$，但 $H^1=0$，所以 $H^2$ 的生成元不能写成两个一次类的乘积；上同调环的结构比 Betti 数更细。\n\n**例 3（球面与环面的 Euler 示性数）** $\\chi(S^2)=2$，$\\chi(T^2)=0$；若把环面等分成一个顶点、两条边、一个面，则 $V-E+F=1-2+1=0$，与同调计算一致。亏格 $g$ 的可定向曲面有 $2-2g$：球面 $2$、环面 $0$、双环面 $-2$。由 Gauss–Bonnet，$\\int K\\,dA=2\\pi(2-2g)$；例如双环面上任何黎曼度量的总曲率都是 $-4\\pi$。可见 Euler 示性数把“洞的个数”与“曲率的积分”精确地联系起来。\n\n## 常见误区\n\n- **“同调只依赖空间，不依赖系数”**：错。$\\mathbb R P^2$ 的整系数 $H_1=\\mathbb Z/2,H_2=0$，而 $\\mathbb Z/2$ 系数下 $H_1=H_2=\\mathbb Z/2$；de Rham 上同调又只看实系数。写 $H_n(X)$ 时务必注明系数。\n- **“$H_1$ 就是 $\\pi_1$”**：只有交换化相等：$H_1(X;\\mathbb Z)\\cong\\pi_1(X)^{\\mathrm{ab}}$。$S^1\\vee S^1$ 的 $\\pi_1=F_2$ 非交换，而 $H_1=\\mathbb Z^2$；$H_1$ 丢失了换位子信息。\n- **“所有同调群为零就可缩”**：错。同调不是完备不变量。Poincaré 同调球面 $P$ 与 $S^3$ 有相同的整系数同调，但 $\\pi_1(P)$ 是非平凡的完美群，故 $P$ 不同伦等价于 $S^3$。把 $P$ 挖去一点后，所有约化整系数同调为零，基本群却仍非平凡，因此它不可缩。更一般地，同调相同只说明“线性化后的洞的计数”相同，不能决定同伦型。\n- **“$H_n=0$ 就没有 $n$ 维洞”**：在整系数下要小心挠元；$\\mathbb R P^2$ 的 $H_2=0$，但它在 $\\mathbb Z/2$ 系数下有二维同调；$H_1(\\mathbb R P^2;\\mathbb Z)=\\mathbb Z/2$ 也说明一维的挠信息不能被忽略。\n- **“上同调就是把同调取对偶”**：只有域系数时才是线性对偶；整系数有 $\\operatorname{Ext}$ 项，$\\mathbb R P^2$ 的 $H^2(\\mathbb R P^2;\\mathbb Z)=\\mathbb Z/2$ 正是例子。上同调还有杯积，这是同调群本身没有的乘法结构。\n- **“杯积总是交换的”**：上同调杯积是分次交换的，$\\alpha\\smile\\beta=(-1)^{pq}\\beta\\smile\\alpha$；奇数维类之间可能反交换。只有 $\\mathbb Z/2$ 系数时符号消失。\n- **“de Rham 上同调能看到所有同调信息”**：它只对应实系数上同调，看不到像 $\\mathbb Z/2$ 这样的挠元；要研究挠元必须用整系数（或有限域系数）奇异上同调。\n- **“Poincaré 对偶对不可定向闭流形的整系数也成立”**：不。可定向性是前提；不可定向情形要用 $\\mathbb Z/2$ 系数或扭曲系数。带边流形则要使用相对上同调。\n- **“Euler 示性数能决定空间”**：不能。它只是一个整数；球面 $\\chi=2$、$\\mathbb R P^2$ 也有 $\\chi=1$ 却与单点不同。分类曲面需要欧拉示性数加可定向性（或基本群等更多数据）。\n- **“Mayer–Vietoris 对任意开覆盖都直接给出分裂的短正合列”**：MV 给出的是一般的长正合列，并不总分裂；把它误当成短正合列会导致错误计算。只有特定情形（如交叠可缩、系数为域且有额外结构）才可简化。\n\n本课是导览：我们给出了奇异同调、上同调、Mayer–Vietoris、胞腔同调、de Rham 定理与 Euler 示性数的主线。链同伦的完整构造、切除定理与万有系数定理的证明、Poincaré 对偶、谱序列与广义上同调理论，都需要后续课程（同调代数、代数拓扑与微分几何）。建议在读完本课后，用 Hatcher 的相应章节把长正合列与切除定理的细节补上，并独立计算几个有限 CW 复形的同调。",
      "checks": [
        {
          "type": "single",
          "question": "实射影平面 $\\mathbb{RP}^2$ 的整系数同调群 $H_1$ 与 $H_2$ 分别是？",
          "options": [
            "$(\\mathbb Z/2,0)$",
            "$(\\mathbb Z/2,\\mathbb Z/2)$",
            "$(0,\\mathbb Z/2)$",
            "$(\\mathbb Z,0)$"
          ],
          "answer": 0,
          "explanation": "$\\mathbb{RP}^2$ 的胞腔链复形为 $0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\xrightarrow{0}\\mathbb Z\\to0$。整系数下 $H_2=\\ker(\\times2)=0$，$H_1=\\ker0/\\operatorname{im}(\\times2)=\\mathbb Z/2$。若换成 $\\mathbb Z/2$ 系数，则两个微分都为零，$H_1=H_2=\\mathbb Z/2$，所以 B 对应的是 $\\mathbb Z/2$ 系数而非整系数。",
          "id": "algebraic-topology-2--check-1"
        },
        {
          "type": "multiple",
          "question": "以下哪些命题正确？",
          "options": [
            "对道路连通空间，$H_1(X;\\mathbb Z)\\cong\\pi_1(X)^{\\mathrm{ab}}$。",
            "对域 $\\mathbb F$，$H^n(X;\\mathbb F)\\cong\\operatorname{Hom}_{\\mathbb F}(H_n(X;\\mathbb F),\\mathbb F)$。",
            "$H_2(\\mathbb{RP}^2;\\mathbb Z/2)\\cong\\mathbb Z/2$。",
            "若 $X$ 的所有约化整系数同调群为零，则 $X$ 可缩。",
            "对光滑流形，de Rham 上同调 $H^*_{dR}(M)\\cong H^*(M;\\mathbb R)$。"
          ],
          "answer": [
            0,
            1,
            2,
            4
          ],
          "explanation": "第一项是 Hurewicz 定理的 $n=1$ 情形；第二项是域系数下的万有系数定理（在同系数域的链复形上取对偶）；第三项由 $\\mathbb{RP}^2$ 的 $\\mathbb Z/2$ 系数胞腔计算得到。第四项错：同调不是完备不变量，Poincaré 同调球面挖去一点后约化整系数同调全为零，但基本群仍非平凡，因而不可缩。第五项是 de Rham 定理。",
          "id": "algebraic-topology-2--check-2"
        },
        {
          "type": "single",
          "question": "下列哪个空间与 $T^2$ 有相同的 Euler 示性数？",
          "options": [
            "$S^2$",
            "$\\mathbb{RP}^2$",
            "Klein 瓶",
            "$S^1\\vee S^1$"
          ],
          "answer": 2,
          "explanation": "$\\chi(T^2)=0$，Klein 瓶也有 $\\chi=0$。$\\chi(S^2)=2$，$\\chi(\\mathbb{RP}^2)=1$，$\\chi(S^1\\vee S^1)=1-2=-1$。",
          "id": "algebraic-topology-2--check-3"
        },
        {
          "type": "input",
          "question": "设有限 CW 复形 $X$ 的有理同调 Betti 数为 $b_0=1$、$b_1=2$、$b_2=1$，其余为 $0$。求 $\\chi(X)$。",
          "accepted": [
            "0",
            "零",
            "0.0"
          ],
          "placeholder": "输入整数",
          "explanation": "$\\chi(X)=\\sum_n(-1)^nb_n=1-2+1=0$。",
          "id": "algebraic-topology-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "计算 $X=S^1\\vee S^1$ 的整系数同调群 $H_n(X;\\mathbb Z)$，求 $\\chi(X)$，并与 $\\pi_1(X)^{\\mathrm{ab}}$ 比较。",
          "hint": "对带基点的 CW 复形，约化同调满足直和公式；也可把两个圆周的楔积看成两个圆的约化同调直和。",
          "solution": "由楔积的约化同调直和公式，$\\tilde H_n(S^1\\vee S^1)\\cong\\tilde H_n(S^1)\\oplus\\tilde H_n(S^1)$。而 $\\tilde H_1(S^1)\\cong\\mathbb Z$、其余约化同调为零，故 $\\tilde H_1(X)\\cong\\mathbb Z^2$，$\\tilde H_n(X)=0$（$n\\ne1$）。还原为普通同调：$H_0(X)=\\mathbb Z$、$H_1(X)=\\mathbb Z^2$、$H_n(X)=0$（$n\\ge2$）。于是 $\\chi(X)=1-2+0=-1$。另一方面 $\\pi_1(X)=F_2$，其交换化为 $F_2^{\\mathrm{ab}}\\cong\\mathbb Z^2$，与 $H_1$ 一致；基本的非交换信息（例如 $ab\\ne ba$）在 $H_1$ 中丢失。",
          "id": "algebraic-topology-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $T^2=\\mathbb R^2/\\mathbb Z^2$。求 de Rham 上同调 $H^*_{dR}(T^2)$，并写出 $H^1_{dR}(T^2)$ 的一组基，计算基类的杯积与自乘积，说明得到的杯积代数。",
          "hint": "坐标一次形式 $dx,dy$ 在环面上整体定义且闭；用它们沿两个基本方向的周期说明它们不恰当。$dx\\wedge dy$ 的体积积分为 $1$，故不恰当。",
          "solution": "在 $\\mathbb R^2/\\mathbb Z^2$ 上，$dx,dy$ 是整体定义的闭 $1$-形式；它们沿 $x$ 方向与 $y$ 方向基本回路的周期分别为 $(1,0)$ 与 $(0,1)$，因此都不是恰当形式（恰当形式的周期为零），且线性无关。由 de Rham 定理与 $H_1(T^2;\\mathbb R)\\cong\\mathbb R^2$，得 $H^1_{dR}(T^2)=\\operatorname{span}\\{[dx],[dy]\\}\\cong\\mathbb R^2$。$dx\\wedge dy$ 是整体体积形式，$\\int_{T^2}dx\\wedge dy=1\\ne0$，故不恰当；由 de Rham 定理与 $H_2(T^2;\\mathbb R)\\cong\\mathbb R$，$H^2_{dR}(T^2)=\\operatorname{span}\\{[dx\\wedge dy]\\}\\cong\\mathbb R$。更高次为零。杯积由楔积给出：$[dx]\\smile[dy]=[dx\\wedge dy]$ 是 $H^2$ 的生成元，$[dx]\\smile[dx]=[dx\\wedge dx]=0$，$[dy]\\smile[dy]=0$。因此 $H^*_{dR}(T^2)\\cong\\Lambda_{\\mathbb R}(x,y)$（$|x|=|y|=1$），是分次交换代数，并且两个一次类的乘积非零刻画出环面的二维洞。",
          "id": "algebraic-topology-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "实射影平面 $\\mathbb{RP}^2$ 有胞腔链复形 $0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\xrightarrow{0}\\mathbb Z\\to0$（次数分别为 $2,1,0$）。(1) 分别计算整系数与 $\\mathbb Z/2$ 系数的同调；(2) 用万有系数定理求整系数上同调 $H^1(\\mathbb{RP}^2;\\mathbb Z)$ 与 $H^2(\\mathbb{RP}^2;\\mathbb Z)$；(3) 说明为什么“系数是数据的一部分”。",
          "hint": "整系数下 $\\times2$ 是单射，故 $H_2=0$、$H_1=\\mathbb Z/2$；$\\mathbb Z/2$ 下 $\\times2=0$，所有微分都为零。UCT：$H^1$ 由 $\\operatorname{Hom}(H_1,\\mathbb Z)$ 与 $\\operatorname{Ext}(H_0,\\mathbb Z)$ 给出，$H^2$ 由 $\\operatorname{Hom}(H_2,\\mathbb Z)$ 与 $\\operatorname{Ext}(H_1,\\mathbb Z)$ 给出。",
          "solution": "(1) 整系数：$d_2=\\times2$ 为单射，$d_1=0$，故 $H_2=\\ker d_2=0$；$H_1=\\ker d_1/\\operatorname{im}d_2=\\mathbb Z/2\\mathbb Z$；$H_0=\\mathbb Z$。$\\mathbb Z/2$ 系数：$\\times2$ 在 $\\mathbb Z/2$ 上是零映射，$d_2=d_1=0$，故 $H_2=H_1=H_0=\\mathbb Z/2$。(2) 整系数万有系数定理给出短正合列 $0\\to\\operatorname{Ext}^1(H_{n-1},\\mathbb Z)\\to H^n\\to\\operatorname{Hom}(H_n,\\mathbb Z)\\to0$。对 $n=1$：$H^1$ 夹在 $\\operatorname{Ext}^1(H_0,\\mathbb Z)=0$ 与 $\\operatorname{Hom}(H_1,\\mathbb Z)=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0$ 之间，故 $H^1=0$。对 $n=2$：$H^2$ 夹在 $\\operatorname{Ext}^1(H_1,\\mathbb Z)=\\operatorname{Ext}^1(\\mathbb Z/2,\\mathbb Z)\\cong\\mathbb Z/2$ 与 $\\operatorname{Hom}(H_2,\\mathbb Z)=0$ 之间，故 $H^2\\cong\\mathbb Z/2$。(3) 同一个空间在整系数下有 $H_1=\\mathbb Z/2,H_2=0$，在 $\\mathbb Z/2$ 系数下有 $H_1=H_2=\\mathbb Z/2$，而实系数（或 de Rham）同调只看到 Betti 数：$H_0=\\mathbb R$、正次数为零。$H^2(\\mathbb{RP}^2;\\mathbb Z)=\\mathbb Z/2$ 完全来自 $H_1$ 的挠元，通过 $\\operatorname{Ext}$ 项出现，不能由 $H_2=0$ 直接读出。因此同调与上同调都必须连同系数一起写，才能确定所计算的对象。",
          "id": "algebraic-topology-2--exercise-3"
        }
      ],
      "takeaways": [
        "奇异同调用奇异单纯形的自由 Abel 群作链复形，同伦的映射诱导同调上的相同映射；$H_0$ 数道路连通分支，$H_1\\cong\\pi_1^{\\mathrm{ab}}$。",
        "Mayer–Vietoris 序列与胞腔链复形是两种主要计算工具；$S^n$、$T^2$、$S^1\\vee S^1$ 与 $\\mathbb{RP}^2$ 的同调可用它们系统算出。",
        "整系数上同调受万有系数定理控制，可能含 $\\operatorname{Ext}$ 项（如 $H^2(\\mathbb{RP}^2;\\mathbb Z)=\\mathbb Z/2$）；域系数上同调则是同调的线性对偶。",
        "杯积使上同调成为分次交换环；de Rham 定理把实系数上同调与微分形式的 $d$ 上同调等同，并把杯积对应到楔积。",
        "Euler 示性数 $\\chi=\\sum(-1)^n\\operatorname{rank}H_n$ 可由同调、胞腔计数或曲面组合计算，且满足 $\\chi(M\\#N)=\\chi(M)+\\chi(N)-2$，并通过 Gauss–Bonnet 与曲率积分相连。"
      ],
      "furtherReading": [
        {
          "title": "Algebraic Topology",
          "author": "Allen Hatcher",
          "note": "第 2 章（同调、Mayer–Vietoris、胞腔同调）与第 3 章（上同调、杯积、Poincaré 对偶）与本课对应，例子与图示丰富。"
        },
        {
          "title": "Elements of Algebraic Topology",
          "author": "James R. Munkres",
          "note": "以单纯同调与链复形为主线，Mayer–Vietoris、万有系数定理与上同调讲得系统；适合作为本课的计算型配套教材。"
        },
        {
          "title": "Differential Forms in Algebraic Topology",
          "author": "Raoul Bott、Loring W. Tu",
          "note": "de Rham 上同调、Poincaré 对偶与谱序列的经典入门；本课的 de Rham 部分可从此书的相关章节继续深入。"
        }
      ]
    },
    {
      "id": "numerical-analysis-1",
      "courseId": "numerical-analysis",
      "order": 1,
      "title": "浮点、方程求解、插值、数值积分与稳定性",
      "summary": "理解有限精度下误差的来源与传播，区分条件数与算法稳定性，掌握求根、线性系统、插值、数值积分与 ODE 数值解的基本方法、收敛阶和适用边界。",
      "estimatedMinutes": 70,
      "objectives": [
        "解释浮点舍入、灾难性相消，并区分问题的条件数与算法的稳定性。",
        "比较二分法、不动点迭代、Newton 法与割线法的收敛条件与阶。",
        "说明插值中的 Runge 现象，以及正规方程、QR 与样条的选择理由。",
        "计算复化梯形/Simpson 的误差阶，理解 Gauss 求积与 Richardson 外推。",
        "判断显式/隐式方法在刚性问题中的稳定性与精度，并用数值实验估计收敛阶。"
      ],
      "content": "## 数值分析研究什么\n\n在纸上，$\\sqrt2$ 是一个精确的记号；在计算机里，它只能被近似成一个有限位的二进制数。数值分析研究的是：**当计算必须在有限精度、有限时间、有限存储下完成时，数学算法还剩下多少可靠性，为什么，以及如何改进**。\n\n三个问题贯穿始终：\n\n1. **误差从哪来？** 模型近似、数据测量、离散化（截断）与浮点舍入都会产生误差。\n2. **误差如何传播？** 一个很小的输入扰动，会不会被问题本身放大？这由**条件数**刻画。\n3. **算法是否稳定、是否收敛、收敛多快、代价多大？** 这由**稳定性**与**收敛阶**刻画。\n\n一个直观的例子是：在双精度浮点中计算 `0.1 + 0.2`，结果并不精确等于 `0.3`；再如 `1 + 1e-16` 在双精度中等于 `1`。这不是软件“坏了”，而是二进制浮点数只能表示有限个有理数。数值分析的目标不是消除这些误差，而是理解它们、控制它们，并给出可以检验的误差估计。\n\n## 浮点、误差与条件数\n\n### 浮点数的基本事实\n\nIEEE 754 双精度（binary64）用 $64$ 位表示一个数：$1$ 位符号、$11$ 位指数、$52$ 位小数部分，有效位数共 $53$ 位。因此：\n\n- 在 $1$ 附近的相邻两数间距为 $2^{-52}\\approx2.22\\times10^{-16}$，这个数常称为**机器 epsilon** $\\varepsilon_{\\mathrm{mach}}$；\n- 一次四则运算的相对舍入误差至多为 $u=2^{-53}\\approx1.11\\times10^{-16}$（单位舍入误差，roundoff unit）；\n- 可以表示约 $\\pm1.8\\times10^{308}$ 以内的数；溢出得到 $\\infty$，下溢得到 $0$ 或次正规数；$0/0$、$\\infty-\\infty$ 等产生 NaN。\n\n浮点加法不满足结合律：$(a+b)+c$ 与 $a+(b+c)$ 可能不同；求和顺序会影响误差。对 $n$ 个数做朴素求和，误差界通常形如 $O(nu)\\sum|x_i|$，而不是 $O(u)\\sum|x_i|$。把小数先加、使用补偿求和（Kahan summation）或分块并行求和，可以显著改善精度；但任何算法都无法突破浮点数本身的表示限制。\n\n### 相消与稳定算法\n\n“大数相减得到小数”会放大相对误差，这叫**灾难性相消**（catastrophic cancellation）。考虑\n\n$$\nf(x)=\\sqrt{1+x}-1,\\qquad x=10^{-12}.\n$$\n\n真实值约为 $4.99999999999875\\times10^{-13}$。在双精度下直接计算 $\\sqrt{1+x}$ 时，$1+10^{-12}$ 只能保留约 $5.0004445\\times10^{-13}$ 的增量；再减去 $1$，这个增量本身就带着 $O(10^{-16})$ 的绝对误差。相对于 $5\\times10^{-13}$ 的结果，相对误差约为 $9\\times10^{-5}$，损失了约四位有效数字。\n\n而代数恒等式\n\n$$\n\\sqrt{1+x}-1=\\frac{x}{\\sqrt{1+x}+1}\n$$\n\n把减法换成了加法，避开了相消。计算右边时，分子 $x$ 的相对误差是 $O(u)$，分母约为 $2$，结果的相对误差回到 $O(u)$ 的量级。注意：**原问题本身是良态的**——在 $x=10^{-12}$ 附近，$f$ 的相对条件数 $|xf'(x)/f(x)|\\approx1$；不稳定的是“直接相减”这个算法。换一个等价公式就修好了。\n\n类似地，$1-\\cos x$ 在 $x\\to0$ 时直接相减会丢精度，可改写为 $2\\sin^2(x/2)$；二次方程求根时，若 $b^2\\gg4ac$，其中一个根用 $-b+\\sqrt{b^2-4ac}$ 会有相消，应改用稳定公式或利用 $x_1x_2=c/a$。\n\n### 条件数：问题本身有多敏感\n\n对一个可微函数 $f$，计算 $f(x)$ 的相对条件数可以近似为\n\n$$\n\\kappa_f(x)=\\Big|\\frac{x f'(x)}{f(x)}\\Big|.\n$$\n\n它衡量“$x$ 的相对扰动被放大多少倍传到 $f(x)$”。对线性方程组 $Ax=b$（$A$ 可逆），**条件数**定义为\n\n$$\n\\kappa(A)=\\|A\\|\\,\\|A^{-1}\\|.\n$$\n\n它与范数的选取有关，常用 $2$-范数。条件数有以下含义：若 $b$ 有相对扰动 $\\|\\delta b\\|/\\|b\\|$，则解的相对扰动满足\n\n$$\n\\frac{\\|\\delta x\\|}{\\|x\\|}\\le\\kappa(A)\\frac{\\|\\delta b\\|}{\\|b\\|}\n$$\n\n（在相容范数下）；对 $A$ 的扰动也有类似但更复杂的估计。条件数越大，问题越“病态”：输入中任何不可避免的误差都会被放大。\n\n> **例（一个 $2\\times2$ 病态系统）** 取\n> $$A=\\begin{pmatrix}1&1\\\\1&1+10^{-8}\\end{pmatrix},\\qquad b=\\begin{pmatrix}2\\\\2\\end{pmatrix}.$$\n> 由第二式减第一式得 $10^{-8}x_2=0$，所以 $x=(2,0)$。若把 $b$ 改为 $b'=(2,\\,2+10^{-8})$，则同样相减得 $x'=(1,1)$。输入的相对变化约为 $\\frac{10^{-8}}{\\sqrt8}\\approx3.5\\times10^{-9}$，输出却从 $(2,0)$ 变成了 $(1,1)$，相对变化约 $0.7$。这个矩阵的条件数约为\n> $$\\kappa(A)\\approx\\frac{2}{10^{-8}/2}=\\frac{4}{10^{-8}}=4\\times10^{8}.$$\n> 条件数告诉我们：即使使用完美的求解算法，只保留 $16$ 位双精度输入也不足以保证解有很多位有效数字。病态来自问题本身，不能靠“换一个更聪明的算法”消除；只能通过重新表述、正则化、提高精度或增加数据来缓解。\n\n与之相对，**稳定性**是算法的性质。若一个算法对输入的小扰动只产生小的“向后误差”——即它给出的解是某个微小扰动后问题的精确解——称其**向后稳定**。向后稳定的算法把大误差的来源归结为问题的条件数：前向误差大致不超过 $\\kappa$ 乘以向后误差。求解线性方程组时，带部分主元的高斯消元是向后稳定的，但若 $\\kappa(A)=10^{12}$，解的精度仍然堪忧；这正是“稳定算法 + 病态问题”的典型情形。\n\n## 方程求根与线性系统\n\n### 二分法\n\n若 $f$ 在 $[a,b]$ 上连续且 $f(a)f(b)<0$，由介值定理，区间内至少有一个根。二分法每次取中点，保留使函数值变号的那一半。它只要求连续性，**保证收敛**，但需要端点上函数值异号；对偶重根（函数在根两侧不变号）不能直接使用，且收敛是线性的：每次迭代区间长度减半，$n$ 次后区间长度为 $(b-a)/2^n$，中点误差不超过 $(b-a)/2^{n+1}$。要用 $n$ 次迭代达到精度 $\\varepsilon$，需要 $n\\gtrsim\\log_2\\frac{b-a}{\\varepsilon}$。二分法稳健但慢，常用于给 Newton 法提供安全初值或作为收敛失败时的后备。\n\n### 不动点迭代与 Newton 法\n\n解 $f(x)=0$ 等价于求不动点 $x=g(x)$。若 $g$ 在根 $x^*$ 附近连续可微且 $|g'(x^*)|<1$，迭代 $x_{n+1}=g(x_n)$ 局部收敛，误差按 $|e_{n+1}|\\approx|g'(x^*)|\\,|e_n|$ 线性下降；$|g'(x^*)|$ 越接近 $1$，越慢。\n\nNewton 法由切线近似导出：在 $x_n$ 处用切线代替曲线，\n\n$$\nx_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}.\n$$\n\n若 $x^*$ 是**单根**（$f'(x^*)\\neq0$），$f$ 二阶连续可微，且初值足够接近 $x^*$，则 Newton 法局部**二阶收敛**：\n\n$$\ne_{n+1}\\approx\\frac{f''(x^*)}{2f'(x^*)}e_n^2.\n$$\n\n也就是说，误差的平方级别地缩小，有效数字大致每步翻倍。若根是 $m$ 重根（$m\\ge2$），收敛退化为线性，例如 $f(x)=x^2$ 时 $x_{n+1}=x_n/2$。此时可用重根修正或先对 $f/f'$ 使用 Newton 法。若初值离根太远，Newton 法可能发散、跳到别的根或进入循环；实际实现应采用阻尼（步长回溯、要求残差下降）并与二分法混合。**割线法**用差商代替导数，不需要 $f'$，收敛阶为黄金比 $\\varphi=(1+\\sqrt5)/2\\approx1.618$，介于线性与二阶之间。\n\n> **例（$\\sqrt2$ 的 Newton 迭代）** 解 $f(x)=x^2-2=0$，Newton 格式为\n> $$x_{n+1}=\\frac12\\Big(x_n+\\frac{2}{x_n}\\Big).$$\n> 从 $x_0=1.5$ 出发，依次得到\n> $$1.5,\\quad1.4166666667,\\quad1.4142156863,\\quad1.4142135624,\\quad1.414213562373095.$$\n> 误差依次约为 $8.6\\times10^{-2}$、$2.5\\times10^{-3}$、$2.1\\times10^{-6}$、$1.6\\times10^{-12}$；误差平方后再乘 $1/(2\\sqrt2)\\approx0.354$，正好与下一步误差同阶。不到 $5$ 次迭代就达到双精度极限；但若进一步迭代，误差会停在 $10^{-16}$ 附近甚至因舍入而不再下降——数值方法总有一个由机器精度决定的“地板”。\n\n收敛阶可以这样定义：若 $e_{n+1}\\approx C e_n^p$（$p>0$），称 $p$ 为收敛阶。二分法 $p=1$ 且 $C=\\frac12$，Newton 法 $p=2$，割线法 $p=\\varphi\\approx1.618$。收敛阶高不代表总代价低：Newton 法每步要算 $f$ 与 $f'$，还可能不收敛；二分法每步只算一次 $f$，且对初值没有要求。选方法时要同时看稳健性、每步代价与问题结构。\n\n### 线性方程组\n\n直接法以 LU 分解为核心：对 $A$ 做带部分主元的三角分解 $PA=LU$，再解两个三角方程组；运算量约为 $\\frac23n^3$，适合中小规模稠密问题。部分主元通过行交换控制增长因子，是实践标准；但稳定性仍受 $\\kappa(A)$ 制约。稀疏矩阵可用稀疏 LU、Cholesky（对称正定）或其他分解。\n\n迭代法把 $A$ 拆成 $D-L-U$，产生 Jacobi、Gauss–Seidel、SOR 等格式。它们适合大规模稀疏系统；Jacobi 与 Gauss–Seidel 在严格对角占优时保证收敛；对对称正定矩阵，Gauss–Seidel 也收敛。共轭梯度法（CG）适用于对称正定系统，只用到矩阵—向量乘法，误差在 $A$-范数下收敛，迭代次数大致按 $\\sqrt{\\kappa(A)}$ 增长；因此**预处理**（寻找近似逆、降低有效条件数）是实际求解器的关键。迭代法停止时不能只看残差 $\\|Ax-b\\|$：当 $\\kappa$ 很大时，小残差也可能对应很大的误差，应同时估计误差界或检查解的物理合理性。\n\n## 插值、最小二乘与数值积分\n\n### 多项式插值\n\n给定 $n+1$ 个互异节点 $x_0,\\dots,x_n$ 与函数值，存在唯一的次数不超过 $n$ 的插值多项式。Lagrange 形式\n\n$$\np_n(x)=\\sum_{k=0}^n f(x_k)\\prod_{j\\ne k}\\frac{x-x_j}{x_k-x_j}\n$$\n\n便于理论分析；Newton 形式用差商，便于逐个加点。插值误差为\n\n$$\nf(x)-p_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{k=0}^n(x-x_k),\n$$\n\n其中 $\\xi$ 位于包含 $x,x_0,\\dots,x_n$ 的最小区间内。误差由“$n+1$ 阶导数”与“节点乘积”两部分决定。\n\n一个重要的警告是：**节点越多、次数越高，并不一定越准**。对 Runge 函数 $f(x)=1/(1+25x^2)$ 在 $[-1,1]$ 上取等距节点，随着次数增加，端点附近会出现剧烈振荡，最大误差不降反升，这就是 **Runge 现象**。改用 Chebyshev 节点（例如 $x_k=\\cos\\frac{(2k+1)\\pi}{2(n+1)}$，$k=0,\\dots,n$）可以抑制节点乘积的最大值、避免振荡；或者使用分段低次插值：分段线性、三次样条（局部、稳定、$C^2$ 光滑）等。三次样条在适当端点条件下通常有 $O(h^4)$ 的误差阶，而高次等距插值可能在端点附近完全不可靠。\n\n### 最小二乘与病态\n\n拟合 $m$ 个数据点、选定 $p$ 个基函数（如多项式 $1,x,\\dots,x^{p-1}$）时，要求最小化 $\\|A\\beta-y\\|_2^2$，正规方程为\n\n$$\nA^{\\top}A\\beta=A^{\\top}y.\n$$\n\n它们的条件数是 $\\kappa(A)^2$，因此高次多项式拟合或多重共线性会使**正规方程**非常不稳定；更好的做法是直接对 $A$ 做 QR 分解求解，或用 SVD、岭回归、正交多项式基。这也解释了“为什么拟合一个次数很高的多项式看起来残差很小，却对数据的小扰动极敏感”：高次单项式基近似线性相关，设计矩阵病态；此外还有过拟合问题，需要交叉验证或正则化。\n\n### 数值积分\n\n对 $\\int_a^b f(x)\\,dx$，梯形公式与 Simpson 公式是最基本的 Newton–Cotes 公式。单区间时：\n\n$$\nT=\\frac{b-a}{2}\\big(f(a)+f(b)\\big),\\qquad\nS=\\frac{b-a}{6}\\Big(f(a)+4f\\Big(\\frac{a+b}{2}\\Big)+f(b)\\Big).\n$$\n\n把 $[a,b]$ 等分 $n$ 段、步长 $h=(b-a)/n$，得到复化公式（Simpson 要求 $n$ 为偶数）：\n\n$$\nT_n=\\text{各小区间梯形之和},\\qquad S_n=\\text{各两段区间上的 Simpson 公式之和},\n$$\n\n对足够光滑的 $f$，有误差估计\n\n$$\n\\int_a^b f\\,dx-T_n=-\\frac{(b-a)h^2}{12}f''(\\xi),\\qquad\n\\int_a^b f\\,dx-S_n=-\\frac{(b-a)h^4}{180}f^{(4)}(\\xi),\n$$\n\n其中 $\\xi\\in(a,b)$ 依赖于 $n$。所以复化梯形是 $O(h^2)$，复化 Simpson 是 $O(h^4)$。Simpson 公式对次数不超过 $3$ 的多项式精确（事实上，单区间 Simpson 的误差项含 $f^{(4)}$）。例如 $\\int_0^1x^4\\,dx=1/5$，单区间 Simpson 给出 $\\frac16(0+4\\cdot\\frac1{16}+1)=\\frac5{24}\\approx0.208333$；按“积分值减近似值”定义的误差为 $\\frac15-\\frac5{24}=-\\frac1{120}$，与公式 $-\\frac{1}{2880}\\cdot24=-\\frac1{120}$ 完全吻合（即近似值比真值大 $1/120$）。\n\n更高精度可用 **Gauss 求积**：$n$ 个节点的 Gauss–Legendre 公式对次数不超过 $2n-1$ 的多项式精确。例如两点公式\n\n$$\n\\int_{-1}^{1}f(x)\\,dx\\approx f\\Big(-\\frac1{\\sqrt3}\\Big)+f\\Big(\\frac1{\\sqrt3}\\Big)\n$$\n\n对三次多项式精确。Gauss 求积用更少的函数值达到更高的代数精度，但节点与权重需要预先计算；对不光滑（如只连续、有尖点）的被积函数，高阶公式的优势会消失，此时应使用自适应细分或分段低阶公式。\n\n**Richardson 外推**利用误差的已知幂次结构：若 $T(h)$ 的误差为 $c_2h^2+c_4h^4+\\cdots$，则\n\n$$\n\\frac{4T(h/2)-T(h)}{3}\n$$\n\n消去 $h^2$ 项，把精度提高到 $O(h^4)$；对 Simpson 公式做同样的外推可得到 $O(h^6)$。Romberg 积分就是把这一想法系统化。外推的前提是误差确实按预期的光滑性渐近展开；对被积函数不光滑或 $h$ 太小、舍入误差占优时，外推可能失效。实际计算应比较 $T(h)$、$T(h/2)$ 的差与机器精度，避免“把舍入噪声外推”。\n\n### 常微分方程初值问题\n\n对 $y'=f(t,y)$，$y(t_0)=y_0$，最简单的是显式 Euler 法\n\n$$\ny_{n+1}=y_n+hf(t_n,y_n),\n$$\n\n其局部截断误差为 $O(h^2)$，全局误差为 $O(h)$。经典四阶 Runge–Kutta 法（RK4）用四个函数值与加权平均，局部误差 $O(h^5)$、全局误差 $O(h^4)$，是通用非刚性问题的常用选择。高阶方法并非总是更好：函数光滑性不足、步长过小导致舍入累积、或方程刚性时，高阶格式可能不划算。\n\n**刚性**（stiffness）是另一个独立问题。以 $y'=-1000y$，$y(0)=1$ 为例，精确解 $y=e^{-1000t}$ 在 $t\\approx0.005$ 后已几乎为 $0$，但显式 Euler 的递推因子是 $1-1000h$；为保持稳定，需要\n\n$$\n|1-1000h|\\le1\\quad\\Longrightarrow\\quad h\\le0.002.\n$$\n\n这个步长上限来自**稳定性**，而不是精度需求：解早已衰减，却仍被逼着用极小步长推进。若取 $h=0.0025$，数值解会指数增长并振荡发散。**隐式 Euler 法** $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$ 的稳定性函数为 $1/(1+1000h)$，对任意 $h>0$ 都有 $|1/(1+1000h)|<1$，因此是无条件稳定的（$A$-稳定）。但稳定不等于精确：取 $h=0.01$，隐式 Euler 给出 $y_1=1/11\\approx0.0909$，而精确值 $e^{-10}\\approx4.5\\times10^{-5}$，第一步在快速瞬态上误差很大。实际中应使用自适应步长、隐式方法（如 BDF、隐式 RK、梯形法）或解析处理快速瞬态，而不是盲目增大步长。**“稳定”解决的是数值解不爆炸，“精度”解决的是离真值多近，二者要分开评估。**\n\n## 用数值实验验证误差阶\n\n数值分析不是“算完就算”。一个可靠的流程是：构造有已知解的测试问题；取 $h,h/2,h/4$ 或不同迭代次数；记录误差；用\n\n$$\np\\approx\\frac{\\log(e_h/e_{h/2})}{\\log2}\n$$\n\n估计收敛阶；检查它是否与理论一致，并观察误差何时因浮点舍入而停止下降。对没有精确解的问题，可以用残差、网格加密比较、守恒量与不同算法的交叉验证来评估可信度。代码、步长、停止准则与机器精度都应记录，否则结果不可复现。\n\n## 常见误区与适用边界\n\n- **“病态与不稳定是同一件事”**：不是。病态是问题对输入扰动的敏感性（由条件数刻画），不稳定是算法引入额外误差。良态问题可能因为相消而不稳定，病态问题即使算法稳定也会失去精度。\n- **“步长越小越准确”**：截断误差随 $h$ 减小而下降，但舍入误差会随运算次数增加、有效数字减少而上升；总误差通常有一个最优步长。外推与停止准则都要考虑这一点。\n- **“Newton 法总能很快收敛”**：需要靠近单根、导数不为零、函数足够光滑；初值差、重根、导数接近零或进入循环都可能失败。稳健实现应结合区间保护与阻尼。\n- **“节点越多、插值多项式次数越高越精确”**：等距高次插值会触发 Runge 现象；应根据问题选择 Chebyshev 节点、分段插值或样条，并检查误差而不是盲目加次数。\n- **“Simpson 总是比梯形好”**：对光滑函数，Simpson 阶数更高；对被积函数不光滑或数据带噪，高阶公式的优势可能消失，分段/自适应策略更可靠。\n- **“刚性就是不稳定”**：刚性描述的是方程本身存在差异很大的时间尺度；显式方法受稳定性限制，隐式方法稳定，但步长仍要满足精度与瞬态分辨率的要求。\n- **“小残差就是准确解”**：对病态系统，残差小不保证误差小；应同时看条件数或误差估计。\n\n这一课覆盖了数值分析的主干，但每一节都可以展开成一门课。真正掌握的方法是：对每个算法，既能说出它的假设与误差阶，也能动手实现、在测试问题上测出误差，并解释它与理论是否相符。",
      "checks": [
        {
          "type": "multiple",
          "question": "对足够光滑的函数与适当步长，以下关于全局误差阶的说法哪些正确？",
          "options": [
            "A. 复化梯形公式的误差为 $O(h^2)$",
            "B. 复化 Simpson 公式的误差为 $O(h^4)$",
            "C. 经典四阶 Runge–Kutta 法的全局误差为 $O(h^4)$",
            "D. 显式 Euler 法的全局误差为 $O(h^2)$"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explanation": "复化梯形误差为 $-\\frac{(b-a)h^2}{12}f''(\\xi)$，是 $O(h^2)$；复化 Simpson 误差为 $-\\frac{(b-a)h^4}{180}f^{(4)}(\\xi)$，是 $O(h^4)$；RK4 局部截断误差 $O(h^5)$、全局误差 $O(h^4)$；显式 Euler 局部 $O(h^2)$、全局 $O(h)$，所以 D 错。",
          "id": "numerical-analysis-1--check-1"
        },
        {
          "type": "single",
          "question": "设 $A=\\begin{pmatrix}1&1\\\\1&1+10^{-8}\\end{pmatrix}$，用 $2$-范数估计其条件数 $\\kappa(A)$，最接近下列哪个值？",
          "options": [
            "A. $1$",
            "B. $4$",
            "C. $4\\times10^{8}$",
            "D. $10^{-8}$"
          ],
          "answer": 2,
          "explanation": "$A$ 的最小特征值约为 $10^{-8}/2$，最大特征值约为 $2$，故 $\\|A\\|_2\\approx2$、$\\|A^{-1}\\|_2\\approx2\\times10^{8}$，$\\kappa(A)\\approx4\\times10^{8}$。直观上，$b=(2,2)$ 与 $b'=(2,2+10^{-8})$ 对应的解分别为 $(2,0)$ 与 $(1,1)$，输入的小扰动被放大了约 $10^{8}$ 倍。",
          "id": "numerical-analysis-1--check-2"
        },
        {
          "type": "input",
          "question": "用 Newton 法解 $f(x)=x^2-2=0$，从 $x_0=1.5$ 出发，求 $x_1$（保留四位小数）。",
          "accepted": [
            "1.4167",
            "1.41667",
            "1.416667",
            "1.4166667"
          ],
          "placeholder": "输入小数，例如 1.2345",
          "explanation": "$x_1=x_0-\\frac{x_0^2-2}{2x_0}=1.5-\\frac{0.25}{3}=1.416666\\cdots$，保留四位小数为 $1.4167$。",
          "id": "numerical-analysis-1--check-3"
        },
        {
          "type": "single",
          "question": "用双精度求解 $Ax=b$ 时发现条件数 $\\kappa(A)\\approx10^{12}$。下列判断最合理的是：",
          "options": [
            "A. 只要使用部分主元 LU 分解，就一定能得到 $12$ 位有效数字",
            "B. 一定是程序有 bug",
            "C. 问题本身病态，应重新表述、正则化或提高精度，并检查残差与误差界",
            "D. 换用迭代法一定比直接法更准确"
          ],
          "answer": 2,
          "explanation": "条件数刻画问题对输入扰动的敏感性，原则上任何算法都会受到它的限制。双精度只有约 $16$ 位有效数字，$\\kappa\\approx10^{12}$ 时最多只能期望约 $4$ 位可靠数字，具体还取决于右端项与误差方向。部分主元 LU 是向后稳定的，但不能“修复”病态问题；迭代法也受同一条件数制约。",
          "id": "numerical-analysis-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "在 IEEE 754 双精度下，计算 $x=10^{-12}$ 时的 $\\sqrt{1+x}-1$。(1) 用直接相减的公式计算，给出近似结果与相对误差；(2) 用恒等式 $\\frac{x}{\\sqrt{1+x}+1}$ 计算，比较相对误差；(3) 说明这个例子中“问题的条件数”与“算法的稳定性”分别如何。",
          "hint": "双精度在 $1$ 附近的间距是 $2^{-52}\\approx2.22\\times10^{-16}$；先估计 $\\sqrt{1+10^{-12}}$ 的增量 $5\\times10^{-13}$ 需要乘以多少倍的间距才能被表示。真实值约为 $4.99999999999875\\times10^{-13}$。",
          "solution": "(1) 真实值为 $\\sqrt{1+10^{-12}}-1\\approx4.99999999999875\\times10^{-13}$。双精度在 $1$ 附近的间距为 $2^{-52}\\approx2.22\\times10^{-16}$，增量 $5\\times10^{-13}$ 约为 $2251.8$ 个间距，舍入到 $2252$ 个间距后，$\\sqrt{1+10^{-12}}$ 被存成约 $1+5.0004445\\times10^{-13}$。再减去 $1$（这一步由 Sterbenz 引理是精确的），得到约 $5.0004445\\times10^{-13}$。绝对误差约 $4.4\\times10^{-17}$，相对误差约 $8.9\\times10^{-5}$，损失了约四位有效数字。(2) 改写后，分母 $\\sqrt{1+10^{-12}}+1\\approx2.0000000000005$，没有相减；计算得约 $4.99999999999875\\times10^{-13}$，相对误差在 $10^{-16}$ 量级，接近双精度极限。(3) $f(x)=\\sqrt{1+x}-1$ 在 $x=10^{-12}$ 处的相对条件数 $|xf'(x)/f(x)|\\approx\\frac{x/(2\\sqrt{1+x})}{x/2}\\approx1$，所以求函数值这个问题本身是良态的；直接相减之所以损失精度，是因为两个几乎相等的数相减，绝对误差被结果的小量级放大，这是算法的不稳定。换用有理化恒等式得到稳定算法后，精度恢复到机器水平。",
          "id": "numerical-analysis-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "用复化 Simpson 公式计算 $\\int_0^1 e^x\\,dx$，分别取 $n=2$ 与 $n=4$ 个子区间。(1) 写出两个近似值 $S_2,S_4$ 与精确值 $e-1$，计算误差；(2) 由误差之比估计收敛阶，并与理论比较；(3) 用 Richardson 外推 $R=(16S_4-S_2)/15$ 改进结果，计算其误差。",
          "hint": "复化 Simpson 公式为 $S_n=\\frac h3\\big[f(x_0)+f(x_n)+4\\sum_{\\text{奇}}f(x_i)+2\\sum_{\\text{偶}}f(x_i)\\big]$，$h=(b-a)/n$，$n$ 为偶数。",
          "solution": "(1) 精确值 $e-1\\approx1.718281828459045$。$n=2$，$h=0.5$：$S_2=\\frac{0.5}{3}[f(0)+4f(0.5)+f(1)]=\\frac16[1+4(1.6487212707)+2.7182818285]\\approx1.718861151877$，误差约 $5.7932\\times10^{-4}$。$n=4$，$h=0.25$：$S_4=\\frac{0.25}{3}[f(0)+f(1)+4(f(0.25)+f(0.75))+2f(0.5)]\\approx1.718318841922$，误差约 $3.7013\\times10^{-5}$。(2) 误差之比约为 $5.7932\\times10^{-4}/3.7013\\times10^{-5}\\approx15.65$，接近 $2^4=16$；步长减半时误差约缩小为 $1/16$，与复化 Simpson 的 $O(h^4)$ 相符（误差比值略小于 $16$ 是因为高阶项与 $f^{(4)}$ 的变化）。(3) $R=(16\\times1.718318841922-1.718861151877)/15\\approx1.718282687925$，误差约为 $8.59\\times10^{-7}$，比 $S_4$ 的误差小约 $43$ 倍（一个多数量级），符合外推消去 $h^4$ 项、提高到 $O(h^6)$ 的预期。",
          "id": "numerical-analysis-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "考虑刚性初值问题 $y'=-1000y$，$y(0)=1$。(1) 写出显式 Euler 的递推式与稳定性条件，并判断 $h=0.002$、$h=0.0025$ 时是否稳定；(2) 写出隐式 Euler 的递推式，说明它对任意 $h>0$ 稳定；(3) 取 $h=0.01$，比较隐式 Euler 第一步与精确值 $e^{-10}$，并讨论“稳定”与“精确”的区别；(4) 实际求解这类问题可以采取什么策略？",
          "hint": "显式 Euler 的放大因子是 $1-1000h$，隐式 Euler 的放大因子是 $1/(1+1000h)$；稳定性要求放大因子的绝对值不超过 $1$。",
          "solution": "(1) 显式 Euler：$y_{n+1}=(1-1000h)y_n$，故 $y_n=(1-1000h)^n$（$y_0=1$）。稳定性要求 $|1-1000h|\\le1$，即 $0<h\\le0.002$。$h=0.002$ 时放大因子为 $-1$，数值解在 $\\pm1$ 间振荡，虽不增长但完全不衰减；$h=0.0025$ 时放大因子为 $-1.5$，$|y_n|=(1.5)^n\\to\\infty$，不稳定。(2) 隐式 Euler：$y_{n+1}=y_n+h(-1000y_{n+1})$，解得 $y_{n+1}=y_n/(1+1000h)$，放大因子为 $1/(1+1000h)$。对任意 $h>0$，该因子在 $(0,1)$ 内，故数值解始终衰减，方法 $A$-稳定，无稳定性步长限制。(3) $h=0.01$ 时，隐式 Euler 给出 $y_1=1/(1+10)=1/11\\approx0.0909$，而精确值 $y(0.01)=e^{-10}\\approx4.54\\times10^{-5}$，相差约三个数量级。方法虽然稳定，却没有分辨出快速衰减的瞬态。反过来，若为了精度取 $h\\approx10^{-4}$，显式 Euler 的稳定性条件又要求 $h\\le0.002$，其实反而满足；但步数会很多。可见稳定只保证不爆炸，精确还要求步长足够小或方法具有足够的精度阶。(4) 可用隐式方法（隐式 Euler、梯形法、BDF、隐式 Runge–Kutta）配合自适应步长，在快速瞬态区域用小步长、在慢变区域放大步长；对线性刚性系统可考虑矩阵指数或指数积分；也可先解析分离快慢变量，或在允许的误差范围内使用较小固定步长的显式方法。关键是同时检查稳定性、局部误差估计与整体误差，而不是只看“有没有发散”。",
          "id": "numerical-analysis-1--exercise-3"
        }
      ],
      "takeaways": [
        "误差来自模型、数据、离散化与舍入；病态是问题对扰动的敏感性，不稳定是算法引入额外误差，两者要分开诊断。",
        "浮点运算不满足结合律，相近数相减会造成灾难性相消；等价变形（有理化、$1-\\cos x$ 改写）可以恢复稳定性。",
        "二分法稳健但线性收敛，Newton 法对单根二阶收敛但依赖初值与光滑性，重根时退化为线性。",
        "高次等距插值会出现 Runge 现象；Chebyshev 节点与样条是更可靠的选择，最小二乘应避免直接解病态的正规方程。",
        "复化梯形/Simpson 分别为 $O(h^2)$/$O(h^4)$，Gauss 求积以代数精度取胜；RK4 为 $O(h^4)$，刚性方程需要隐式或自适应方法；数值结果必须用加密与误差估计验证。"
      ],
      "furtherReading": [
        {
          "title": "Numerical Analysis",
          "author": "Richard L. Burden, J. Douglas Faires",
          "note": "覆盖误差分析、求根、插值、数值积分与常微分方程数值解的标准入门教材，例题与习题适合配合本课动手实践。"
        },
        {
          "title": "Numerical Linear Algebra",
          "author": "Lloyd N. Trefethen, David Bau III",
          "note": "以条件数、稳定性、QR、最小二乘与迭代法为主线的经典小书，对理解线性系统与最小二乘的数值行为特别有帮助。"
        },
        {
          "title": "Accuracy and Stability of Numerical Algorithms",
          "author": "Nicholas J. Higham",
          "note": "系统讨论浮点误差、舍入分析、线性系统与矩阵计算的稳定性，适合想深入理解“误差为何这样传播”的读者查阅。"
        }
      ]
    },
    {
      "id": "optimization-1",
      "courseId": "optimization",
      "order": 1,
      "title": "凸优化、KKT 条件、对偶与梯度方法",
      "summary": "从“在约束中寻找最优”出发，理解凸集、凸函数与局部即全局的性质，推导并解释 KKT 条件与拉格朗日对偶，掌握梯度下降、近端梯度与 ADMM 等算法的直觉和适用边界。",
      "estimatedMinutes": 65,
      "objectives": [
        "判断集合与函数的凸性，说明凸优化中局部最优即全局最优的原因。",
        "写出并解释 KKT 条件，说明约束规范与互补松弛的作用。",
        "推导弱对偶、说明 Slater 条件下强对偶的含义，并用对偶解释线性规划的下界。",
        "分析梯度下降的收敛速度与条件数的关系，理解近端梯度、软阈值与 ADMM 的直觉。",
        "识别非凸问题、缺约束规范与不满足强对偶条件时的常见误区。"
      ],
      "content": "## 在约束中寻找最优\n\n投资组合要在风险约束下最大化收益；训练分类器要在准确率与正则化之间取舍；工程设计要在材料、成本与安全标准之间平衡。这些问题的共同形式是\n\n$$\n\\min_{x\\in\\mathbb{R}^n}\\ f_0(x)\\quad\\text{s.t.}\\quad f_i(x)\\le0\\ (i=1,\\dots,m),\\quad h_j(x)=0\\ (j=1,\\dots,p).\n$$\n\n其中 $x$ 是决策变量，$f_0$ 是目标函数，$f_i$ 是不等式约束，$h_j$ 是等式约束。最优化研究三件事：**什么时候局部最优就是全局最优**（凸性），**最优解满足什么条件**（KKT 与对偶），**怎样可靠、快速地找到它**（算法与收敛保证）。\n\n本课的主线是凸优化。一句值得先记住的话是：凸性把“难以验证的局部性质”变成“可证明的全局性质”，但这并不意味着所有凸问题在实际中都容易求解；算法、规模与数值条件同样重要。\n\n## 凸集与凸函数\n\n> **定义（凸集）** 集合 $C\\subseteq\\mathbb{R}^n$ 称为凸集，若对任意 $x,y\\in C$ 与 $0\\le\\theta\\le1$，都有 $\\theta x+(1-\\theta)y\\in C$。\n\n线性子空间、仿射集、半空间、多面体、球、椭球、正半定矩阵锥都是凸集；两个凸集的交、凸集在线性映射下的像与原像、凸集的 Cartesian 积都仍是凸集。凸集在凸组合下封闭，这是“没有凹进去的洞”的代数表达。\n\n> **定义（凸函数）** 定义在凸集 $C$ 上的函数 $f$ 称为凸函数，若对任意 $x,y\\in C$ 与 $0\\le\\theta\\le1$，\n> $$f\\big(\\theta x+(1-\\theta)y\\big)\\le\\theta f(x)+(1-\\theta)f(y).$$\n> 若 $f$ 可微，这等价于对任意 $x,y\\in C$，$f(y)\\ge f(x)+\\nabla f(x)^{\\top}(y-x)$：函数图像始终在每一点切平面的上方。若 $f$ 二阶可微，则在开凸集上凸等价于 Hessian 半正定：$\\nabla^2f(x)\\succeq0$。\n\n常见的凸函数：仿射函数、$f(x)=\\frac12x^{\\top}Px+q^{\\top}x+c$（$P\\succeq0$）、任意范数、$e^{ax}$、$-\\log x$（$x>0$）、$x\\log x$（$x>0$）、逐点最大值 $\\max_i f_i(x)$（各 $f_i$ 凸）、对数求和指数 $\\log\\sum_ie^{a_i^{\\top}x+b_i}$、$-\\log\\det X$（$X$ 正定）。判断凸性的常用操作：\n\n- 非负线性组合保持凸性；\n- $f(Ax+b)$ 在 $f$ 凸时凸；\n- 若 $h$ 凸且单调不减、$g$ 凸，则 $h\\circ g$ 凸；\n- 逐点上确界保持凸性；\n- 部分最小化保持凸性：若 $g(x,y)$ 关于 $(x,y)$ 凸，则 $f(x)=\\inf_yg(x,y)$ 凸。\n\n$\\log(1+e^x)$、$\\max_i(a_i^{\\top}x+b_i)$、$\\|x\\|_1$、$\\|x\\|_2$ 都是凸的；$\\sin x$、$x^3$、$-x^2$ 在 $\\mathbb{R}$ 上不是凸函数；$\\log x$ 是凹函数，$-\\log x$ 才是凸函数。这些判断在建模时直接决定问题是否“凸”。\n\n**强凸性**是更强的条件：存在 $\\mu>0$ 使\n\n$$\nf(y)\\ge f(x)+\\nabla f(x)^{\\top}(y-x)+\\frac{\\mu}{2}\\|y-x\\|^2.\n$$\n\n它保证函数有唯一的极小点，并给出“离最优还能有多远”的二次下界。若梯度还是 $L$-Lipschitz 的（等价于 $\\nabla^2f\\preceq LI$），称 $f$ 是 $L$-光滑的；条件数 $\\kappa=L/\\mu$ 控制一阶方法的收敛速度。凸二次函数 $\\frac12x^{\\top}Qx$ 的 $\\mu,L$ 就是 $Q$ 的最小、最大特征值，$\\kappa$ 就是 $Q$ 的条件数。\n\n> **凸优化的基本性质** 在凸集上最小化凸函数、并满足凸不等式约束与仿射等式约束的问题，称为凸优化问题。它的任一局部最优解都是全局最优解。对无约束可微凸函数，$\\nabla f(x^*)=0$ 是 $x^*$ 为全局最优的充要条件；对不可微凸函数，$0\\in\\partial f(x^*)$（次微分）是充要条件。\n\n为什么“局部即全局”如此重要？因为数值算法通常只能保证找到一个梯度为零或满足某类最优性条件的点；在非凸问题中，这样的点可能是局部极小、鞍点，甚至只是驻点。凸性排除了这些歧义，使算法输出的驻点自动成为全局最优。但要注意：凸问题仍可能没有最优解（例如 $\\min_xe^x$ 在 $\\mathbb{R}$ 上下确界为 $0$ 但取不到），也可能数值条件很差（Hessian 接近奇异、约束接近线性相关）。\n\n**分离定理**是凸分析的另一个支柱：若 $C$ 是闭凸集且 $x\\notin C$，则存在超平面把 $x$ 与 $C$ 严格分离；对闭凸集边界上的点，存在支撑超平面。它是凸优化对偶理论的几何来源：对偶变量可以理解为“把可行域与目标函数分开”的支撑超平面的法向，后面的拉格朗日乘子与影子价格都来自这种几何直觉。\n\n## KKT 条件与拉格朗日对偶\n\n### 拉格朗日函数与 KKT 条件\n\n对一般约束问题，定义拉格朗日函数\n\n$$\nL(x,\\lambda,\\mu)=f_0(x)+\\sum_{i=1}^m\\lambda_if_i(x)+\\sum_{j=1}^p\\mu_jh_j(x),\\qquad \\lambda_i\\ge0.\n$$\n\n> **KKT 条件** 若 $x^*$ 是局部最优解，并在 $x^*$ 处满足适当的约束规范（constraint qualification），则存在 $\\lambda^*\\ge0$、$\\mu^*$，使：\n> 1. **原始可行性**：$f_i(x^*)\\le0$，$h_j(x^*)=0$；\n> 2. **对偶可行性**：$\\lambda_i^*\\ge0$；\n> 3. **互补松弛**：$\\lambda_i^*f_i(x^*)=0$；\n> 4. **稳定性**：$\\nabla f_0(x^*)+\\sum_i\\lambda_i^*\\nabla f_i(x^*)+\\sum_j\\mu_j^*\\nabla h_j(x^*)=0$。\n\n最常用的约束规范是 **LICQ**：所有起作用的不等式约束（$f_i(x^*)=0$）与等式约束的梯度线性无关。LICQ 不成立时，KKT 条件可能失效。经典反例是\n\n$$\n\\min_x\\ x\\quad\\text{s.t.}\\quad x^2\\le0.\n$$\n\n可行域只有 $\\{0\\}$，$x^*=0$ 是全局最优；但 $L=x+\\lambda x^2$ 的稳定性条件是 $1+2\\lambda\\cdot0=0$，即 $1=0$，无解。这里起作用约束的梯度为零，LICQ 不成立，而且 Slater 条件（存在严格可行点）也不成立。**因此“最优解一定满足 KKT”这句话必须带上约束规范。**\n\n反过来，对凸优化问题（$f_0,f_i$ 凸、$h_j$ 仿射），若 $x^*$ 与 $(\\lambda^*,\\mu^*)$ 满足 KKT 条件，则 $x^*$ 是全局最优解。证明只需用凸性与稳定性：对任一可行 $x$，\n\n$$\n\\begin{aligned}\nf_0(x)&\\ge f_0(x^*)+\\nabla f_0(x^*)^{\\top}(x-x^*)\\\\\n&=f_0(x^*)-\\sum_i\\lambda_i^*\\nabla f_i(x^*)^{\\top}(x-x^*)-\\sum_j\\mu_j^*\\nabla h_j(x^*)^{\\top}(x-x^*)\\\\\n&=f_0(x^*)-\\sum_i\\lambda_i^*\\nabla f_i(x^*)^{\\top}(x-x^*)\\\\\n&\\ge f_0(x^*)+\\sum_i\\lambda_i^*\\big(f_i(x^*)-f_i(x)\\big)\\\\\n&=f_0(x^*)-\\sum_i\\lambda_i^*f_i(x)\\ge f_0(x^*).\n\\end{aligned}\n$$\n\n其中第一步用了 $f_0$ 的凸性，第二步用了 KKT 的稳定性条件（$\\nabla f_0(x^*)+\\sum_i\\lambda_i^*\\nabla f_i(x^*)+\\sum_j\\mu_j^*\\nabla h_j(x^*)=0$），第三步用了 $h_j$ 是仿射函数且 $x,x^*$ 都可行，故 $\\nabla h_j(x^*)^{\\top}(x-x^*)=h_j(x)-h_j(x^*)=0$，第四步用了 $f_i$ 的凸性与 $\\lambda_i^*\\ge0$（$-\\nabla f_i(x^*)^{\\top}(x-x^*)\\ge f_i(x^*)-f_i(x)$），最后一步用了互补松弛 $\\lambda_i^*f_i(x^*)=0$ 与 $f_i(x)\\le0$。因此对凸问题，KKT 是“充分”的；在有约束规范时它也是“必要”的。**凸性 + KKT 是最优化中最常用的一套证书。**\n\n> **例（带等式约束的二次优化）** 求 $\\min\\ x_1^2+x_2^2$ s.t. $x_1+x_2=2$。拉格朗日函数 $L=x_1^2+x_2^2+\\mu(x_1+x_2-2)$，稳定性给出 $2x_1+\\mu=0$、$2x_2+\\mu=0$，故 $x_1=x_2=1$，$\\mu=-2$，最优值为 $2$。几何上这是把原点投影到直线 $x_1+x_2=2$ 上，乘子 $\\mu=-2$ 反映了约束边界移动时最优值的变化率。\n\n> **例（投影到概率单纯形）** 求\n> $$\\min_{x}\\ \\frac12\\|x-y\\|^2\\quad\\text{s.t.}\\quad \\sum_{i=1}^nx_i=1,\\quad x_i\\ge0.$$\n> 这是把向量 $y$ 投影到概率单纯形上。写成 $x\\ge0$ 的不等式约束，拉格朗日函数为 $\\frac12\\|x-y\\|^2+\\mu(\\sum_ix_i-1)-\\sum_i\\nu_ix_i$（$\\nu_i\\ge0$）。稳定性给出 $x_i=y_i-\\mu+\\nu_i$；互补松弛说明：若 $x_i>0$ 则 $\\nu_i=0$，从而 $x_i=y_i-\\mu$；若 $x_i=0$ 则 $\\nu_i=\\mu-y_i\\ge0$，即 $\\mu\\ge y_i$。合起来\n> $$x_i=\\max\\{y_i-\\mu,0\\},$$\n> 其中 $\\mu$ 由 $\\sum_i\\max\\{y_i-\\mu,0\\}=1$ 唯一确定。因此只需把 $y$ 的分量按从大到小排序，找到活跃集合与阈值 $\\mu$，即可在 $O(n\\log n)$ 时间内完成投影——KKT 条件直接给出了算法。\n>\n> 例如 $y=(0.8,0.5,-0.1)$。若前两个分量活跃，则 $\\mu=(0.8+0.5-1)/2=0.15$，投影为 $(0.65,0.35,0)$；检查 $0.5\\ge0.15\\ge-0.1$，活跃集合正确，且分量和为 $1$。这也可以看作“水位线”方法：给定总水量 $1$，在高度 $\\mu$ 处把 $y$ 的柱体上方多余部分削平。\n\n### 拉格朗日对偶\n\n对任意 $\\lambda\\ge0,\\mu$，定义对偶函数\n\n$$\ng(\\lambda,\\mu)=\\inf_{x\\in\\mathbb{R}^n}L(x,\\lambda,\\mu).\n$$\n\n它是 $(\\lambda,\\mu)$ 的凹函数（逐点下确界保持凹性）。对任意可行的 $x$，由 $\\lambda\\ge0$、$f_i(x)\\le0$、$h_j(x)=0$ 得 $L(x,\\lambda,\\mu)\\le f_0(x)$，所以\n\n$$\ng(\\lambda,\\mu)\\le f_0(x),\\qquad\\text{对所有可行 }x.\n$$\n\n于是对偶问题\n\n$$\n\\max_{\\lambda\\ge0,\\mu}\\ g(\\lambda,\\mu)\n$$\n\n的最优值 $d^*$ 总满足**弱对偶** $d^*\\le p^*$：任何对偶可行点都给出原问题最优值的一个下界。这个下界非常有用：它可以用来估计最优值的范围、构造停止准则，甚至在某些组合优化问题中证明近似比。\n\n**强对偶** $d^*=p^*$ 并不总成立。对凸问题，**Slater 条件**（存在可行点使所有不等式约束严格成立，$f_i(x)<0$；等式约束为仿射）是强对偶的充分条件。线性规划还有更强的结论：若原问题与对偶问题都可行，则最优值相等（线性规划强对偶）。对非凸问题，对偶通常只能给出下界，间隙可能非零。\n\n当强对偶成立且最优解满足 KKT 时，**互补松弛** $\\lambda_i^*f_i(x^*)=0$ 说明：乘子只可能非零于起作用约束；反过来，非起作用约束的乘子为零。对偶变量还有“影子价格”的解释：在适当可微性下，它度量最优值对约束右端项变化的敏感程度，可用于评估放松某项约束的价值。\n\n> **例（线性规划的对偶）** 原问题 $\\min\\{c^{\\top}x:Ax=b,\\ x\\ge0\\}$ 的拉格朗日函数为\n> $$L(x,y,\\nu)=c^{\\top}x+y^{\\top}(b-Ax)-\\nu^{\\top}x=b^{\\top}y+(c-A^{\\top}y-\\nu)^{\\top}x,$$\n> 其中 $\\nu\\ge0$。对 $x\\ge0$ 取下确界有限当且仅当 $c-A^{\\top}y-\\nu\\ge0$，即 $A^{\\top}y+\\nu\\le c$；此时下确界为 $b^{\\top}y$。因为 $\\nu\\ge0$ 可以自由选择，对给定的 $y$ 存在这样的 $\\nu$ 当且仅当 $A^{\\top}y\\le c$（此时可取 $\\nu=c-A^{\\top}y\\ge0$）；于是对偶问题为 $\\max\\{b^{\\top}y:A^{\\top}y\\le c\\}$。弱对偶在这里就是 $b^{\\top}y\\le c^{\\top}x$ 对任意可行 $x,y$ 成立。直接验证：由 $x\\ge0$ 与 $A^{\\top}y\\le c$ 得 $(A^{\\top}y)^{\\top}x\\le c^{\\top}x$，于是\n> $$b^{\\top}y-c^{\\top}x\\le b^{\\top}y-(A^{\\top}y)^{\\top}x=y^{\\top}(b-Ax)=0,$$\n> 所以 $b^{\\top}y\\le c^{\\top}x$。这就是线性规划对偶的初等证明。\n\n**对偶间隙** $p^*-d^*\\ge0$ 是衡量“对偶下界有多紧”的指标。对凸问题，若 Slater 条件不成立，间隙仍可能为零；若问题非凸，间隙通常为正。数值算法常用原始残差与对偶残差（KKT 残差）来判断是否接近最优，而不是只看目标函数的变化。\n\n## 求解算法：从梯度下降到近端方法\n\n### 无约束光滑优化\n\n**梯度下降**是最基本的算法：\n\n$$\nx_{k+1}=x_k-t_k\\nabla f(x_k).\n$$\n\n若 $f$ 凸且 $L$-光滑，取 $t_k=1/L$，有\n\n$$\nf(x_k)-f^*\\le\\frac{L}{2k}\\|x_0-x^*\\|^2,\n$$\n\n即 $O(1/k)$ 的次线性收敛。若 $f$ 还是 $\\mu$-强凸的，取 $t=1/L$ 有线性收敛\n\n$$\nf(x_k)-f^*\\le\\Big(1-\\frac{\\mu}{L}\\Big)^k\\big(f(x_0)-f^*\\big),\n$$\n\n收敛速度由条件数 $\\kappa=L/\\mu$ 控制：$\\kappa$ 越大，等值线越“狭长”，梯度方向越容易来回振荡。实际中步长不能太大（否则发散），也不能太小（否则太慢）；可用 Armijo 回溯线搜索保证目标函数充分下降。**Nesterov 加速**通过动量项把凸情形的 $O(1/k)$ 改进为 $O(1/k^2)$，把强凸情形的因子从 $1-\\mu/L$ 改进为 $1-1/\\sqrt\\kappa$；这是“为什么动量有效”的严格版本。\n\n**Newton 法**用二阶信息：\n\n$$\nx_{k+1}=x_k-\\big(\\nabla^2f(x_k)\\big)^{-1}\\nabla f(x_k).\n$$\n\n在最优解附近，若 Hessian 正定且光滑，它具有局部二次收敛；但每步要解线性方程组（稠密情形 $O(n^3)$），Hessian 未必正定，初值不好时可能不收敛。阻尼 Newton（线搜索）与拟 Newton 方法（如 BFGS、L-BFGS，用梯度差近似 Hessian 的逆）在大规模问题中更实用。选梯度法还是 Newton 法，要看问题维数、精度要求、每步代价与条件数：Newton 每步更贵但迭代次数少；一阶方法每步便宜、内存友好，但条件数差时可能很慢。\n\n> **例（二次函数的梯度下降）** 取 $f(x)=\\frac12(x_1^2+100x_2^2)$，$x^*=0$，$L=100$，$\\mu=1$，$\\kappa=100$。取 $t=1/L=0.01$，则 $x_{k+1}=(0.99x_{1,k},\\,0)$：第二坐标一步就被消掉，第一坐标每步只缩小 $1\\%$，需要约 $700$ 步才能使误差降到 $0.1\\%$。这就是条件数的影响：最大的特征值限制了步长，最小的特征值决定了最慢的方向。由于该问题是二次的，对 $f$ 的收敛界为 $\\big(1-\\frac1{100}\\big)^k$ 量级，与实际（更快的）第二坐标行为相比是保守的，因为界是按所有方向统一估计的。\n\n### 约束与非光滑优化\n\n对凸集 $C$ 上的约束问题，**投影梯度法** $x_{k+1}=\\mathrm{Proj}_C(x_k-t\\nabla f(x_k))$ 在凸集上可行且保留 $O(1/k)$ 的收敛直觉；投影到简单集合（箱约束、球、单纯形）通常可以像上面那样用 KKT 条件高效计算。\n\n许多现代问题带有非光滑正则项，例如 Lasso：\n\n$$\n\\min_\\beta\\ \\frac1{2n}\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|_1.\n$$\n\n直接把梯度法用于 $\\|\\beta\\|_1$ 会失败（在零点不可微）。**近端梯度法**（proximal gradient）把目标写成 $f(\\beta)=g(\\beta)+h(\\beta)$，其中 $g$ 光滑、$h$ 凸但可能非光滑，迭代为\n\n$$\n\\beta_{k+1}=\\mathrm{prox}_{t h}\\big(\\beta_k-t\\nabla g(\\beta_k)\\big),\\qquad\n\\mathrm{prox}_{t h}(v)=\\arg\\min_u\\Big\\{h(u)+\\frac1{2t}\\|u-v\\|^2\\Big\\}.\n$$\n\n对 $h=\\lambda\\|\\cdot\\|_1$，近端算子就是**软阈值**：\n\n$$\n\\mathrm{prox}_{t\\lambda\\|\\cdot\\|_1}(v)_i=\\operatorname{sign}(v_i)\\max\\{|v_i|-t\\lambda,0\\}.\n$$\n\n于是 ISTA 迭代“先做一步梯度，再逐坐标软阈值”；FISTA 加动量后达到 $O(1/k^2)$。软阈值把小幅系数直接压到零，这正是 Lasso 产生稀疏解的原因。对更复杂的 $h$（如组稀疏、核范数、总变差）需要专门计算近端算子，但算法框架不变。\n\n**ADMM** 适用于可分离结构：\n\n$$\n\\min_{x,z}\\ f(x)+g(z)\\quad\\text{s.t.}\\quad Ax+Bz=c.\n$$\n\n它交替更新 $x$、$z$ 与对偶变量 $u$，每步只需解决较简单的子问题；收敛理论主要针对凸问题，对非凸问题的收敛保证通常更弱、更依赖调参。**随机梯度法**（SGD）用少量样本的梯度估计代替全梯度，适合大规模有限和问题；固定步长会在最优点附近震荡，常用递减步长或方差缩减技术（如 SVRG）来平衡偏差与方差。\n\n### 非凸问题的边界\n\n非凸优化中，梯度为零只是驻点条件；它可能是局部极小、局部极大、鞍点或平台。即使目标是“找到全局最优”，在高维非凸问题上通常也没有多项式时间的保证；实际算法依赖好的初始化、多次重启、随机扰动、凸松弛、连续化（homotopy）与问题结构。深度学习的训练就是典型的高维非凸优化：梯度下降/Adam 找到的解通常足够好，但理论上的全局最优保证并不存在，且对学习率、批大小、初始化与数据分布敏感。**不要把凸优化的收敛结论直接搬到非凸问题上。**\n\n## 常见误区与适用边界\n\n- **“梯度为零 ⇒ 全局最优”**：仅在凸性（或更强结构）下成立；非凸问题中驻点可能是鞍点或局部极小。\n- **“最优解一定满足 KKT”**：需要约束规范（如 LICQ）；$\\min x$ s.t. $x^2\\le0$ 说明缺少规范时 KKT 可能无解。\n- **“强对偶总是成立”**：弱对偶总成立；强对偶需要凸性与 Slater 型条件（或线性规划的相对内点条件），非凸问题可能有正的对偶间隙。\n- **“凸优化一定容易”**：凸性给出全局最优与多项式时间算法（如内点法）的理论基础，但大规模、病态、非光滑、分布式计算仍可能困难；实践中要选合适的算法与预处理。\n- **“学习率越大收敛越快”**：过大会发散或振荡；过小则慢。步长需与光滑常数 $L$ 匹配，或使用线搜索/自适应方法。\n- **“Newton 永远优于梯度下降”**：Newton 每步代价高、需要正定 Hessian 与好初值；非光滑或大规模问题中拟 Newton、一阶方法或近端方法更合适。\n- **“对偶变量越大越好”**：乘子由最优解决定，不是可任意调节的超参数；增广拉格朗日中的惩罚参数才需要调节。\n- **“ADMM/SGD 对非凸问题也有同样的收敛保证”**：相关理论通常需要 convexity、步长条件或其他结构假设；应用前要核对假设，并用实验验证。\n\n最优化是一门“建模—条件—算法—验证”合一的学科。遇到一个实际问题，先问它是否凸、约束规范是否成立、对偶间隙能否为零；再根据光滑性、规模与精度需求选择算法；最后用 KKT 残差、原始/对偶可行性、多初值实验与敏感性分析验证结果。只有把这三层都打通，结论才可信。",
      "checks": [
        {
          "type": "single",
          "question": "下列函数中，在指定区间上是凸函数的是：",
          "options": [
            "A. $e^{-x}$，$x\\in\\mathbb{R}$",
            "B. $\\log x$，$x\\in(0,\\infty)$",
            "C. $\\sin x$，$x\\in(0,\\pi)$",
            "D. $x^3$，$x\\in\\mathbb{R}$"
          ],
          "answer": 0,
          "explanation": "$e^{-x}$ 的二阶导数为 $e^{-x}>0$，是凸函数。$\\log x$ 的二阶导数为 $-1/x^2<0$，是凹函数；$\\sin x$ 在 $(0,\\pi)$ 上的二阶导数为 $-\\sin x<0$，是凹函数；$x^3$ 的二阶导数 $6x$ 在实数上变号，不是凸函数。",
          "id": "optimization-1--check-1"
        },
        {
          "type": "single",
          "question": "对于凸优化问题，若 Slater 条件成立，则下列哪项一定成立？",
          "options": [
            "A. 强对偶成立，即原问题最优值等于对偶问题最优值",
            "B. 原问题一定有最优解（最小值取到）",
            "C. 任意可行点都满足 KKT 条件",
            "D. 对偶问题一定不可行"
          ],
          "answer": 0,
          "explanation": "Slater 条件是凸问题强对偶的充分条件。它不保证原问题的最优解取到（例如 $\\min_x e^x$ 的下确界为 $0$ 但没有极小点，无不等式约束时 Slater 条件空泛成立）；KKT 只对最优解且在约束规范下成立，不是任意可行点；对偶问题通常可行。",
          "id": "optimization-1--check-2"
        },
        {
          "type": "input",
          "question": "求 $\\min\\ x_1^2+x_2^2$ 满足 $x_1+x_2=2$ 的最优值。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "由对称性或拉格朗日乘子法，最优解为 $x_1=x_2=1$，最优值为 $1^2+1^2=2$。拉格朗日函数 $L=x_1^2+x_2^2+\\mu(x_1+x_2-2)$ 给出 $2x_1+\\mu=0$、$2x_2+\\mu=0$，故 $x_1=x_2$，再结合约束得 $x=(1,1)$。",
          "id": "optimization-1--check-3"
        },
        {
          "type": "multiple",
          "question": "以下哪些说法正确？",
          "options": [
            "A. 凸优化问题的任一局部最优解都是全局最优解",
            "B. 非凸可微函数中，梯度为零的点一定是局部极小点",
            "C. 对无约束可微凸函数，$\\nabla f(x^*)=0$ 是 $x^*$ 为全局最优点的充要条件",
            "D. 对任意约束优化问题，最优解一定满足 KKT 条件"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "A 对：这是凸优化的基本性质。B 错：驻点可能是鞍点、局部极大或非极值点。C 对：凸性给出一阶最优性条件；必要性来自局部最优，充分性来自 $f(y)\\ge f(x^*)+\\nabla f(x^*)^{\\top}(y-x^*)$。D 错：需要约束规范；$\\min x$ s.t. $x^2\\le0$ 的最优解 $x=0$ 不满足 KKT（稳定性条件化为 $1=0$），因为该点的约束梯度为零、LICQ 与 Slater 条件均不成立。",
          "id": "optimization-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "证明 $f(x)=\\log(1+e^x)$ 在 $\\mathbb{R}$ 上是凸函数，并求 $f'(x)$ 与 $f''(x)$。",
          "hint": "直接求一阶、二阶导数，判断 $f''(x)$ 的符号；也可以把 $f$ 写成 $\\log$ 与 $1+e^x$ 的复合，检查复合规则。",
          "solution": "令 $\\sigma(x)=\\frac{e^x}{1+e^x}$，则 $f'(x)=\\frac{e^x}{1+e^x}=\\sigma(x)$。再求导：$f''(x)=\\frac{e^x(1+e^x)-e^{2x}}{(1+e^x)^2}=\\frac{e^x}{(1+e^x)^2}>0$。因为 $f$ 在 $\\mathbb{R}$ 上二阶可微且 $f''(x)>0$ 处处成立，所以 $f$ 严格凸。补充：$f'(x)=\\sigma(x)\\in(0,1)$，$f''(x)=\\sigma(x)(1-\\sigma(x))\\in(0,1/4]$，这也是 logistic 函数“光滑且曲率有界”的来源。",
          "id": "optimization-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "考虑投影问题 $\\min_x\\frac12\\|x-y\\|^2$ s.t. $\\sum_{i=1}^n x_i=1$，$x_i\\ge0$。取 $y=(0.8,0.5,-0.1)$。(1) 由 KKT 条件推导 $x_i=\\max\\{y_i-\\mu,0\\}$；(2) 求出阈值 $\\mu$ 与投影 $x^*$；(3) 验证互补松弛与可行性，并说明如何用排序实现一般情形。",
          "hint": "对 $x_i\\ge0$ 引入乘子 $\\nu_i\\ge0$，写出稳定性与互补松弛；分 $x_i>0$ 与 $x_i=0$ 两种情况讨论。",
          "solution": "(1) 拉格朗日函数为 $L=\\frac12\\sum(x_i-y_i)^2+\\mu(\\sum x_i-1)-\\sum\\nu_ix_i$，其中 $\\nu_i\\ge0$。稳定性：$x_i-y_i+\\mu-\\nu_i=0$，即 $x_i=y_i-\\mu+\\nu_i$。互补松弛：$\\nu_ix_i=0$。若 $x_i>0$，则 $\\nu_i=0$，$x_i=y_i-\\mu$；若 $x_i=0$，则 $\\nu_i=\\mu-y_i\\ge0$，即 $\\mu\\ge y_i$。合并得 $x_i=\\max\\{y_i-\\mu,0\\}$，且 $\\mu$ 由 $\\sum_i\\max\\{y_i-\\mu,0\\}=1$ 确定。(2) 对 $y=(0.8,0.5,-0.1)$，先假设前两个分量活跃。则 $(0.8-\\mu)+(0.5-\\mu)=1$，得 $\\mu=0.15$。此时 $x=(0.65,0.35,0)$：第三分量满足 $-0.1-0.15<0$，被压到 $0$；$0.5\\ge0.15\\ge-0.1$，活跃集合判断一致。(3) 可行性：$x_i\\ge0$，$0.65+0.35+0=1$。互补松弛：$x_1,x_2>0$ 对应 $\\nu_1=\\nu_2=0$；$x_3=0$ 对应 $\\nu_3=\\mu-y_3=0.25>0$。稳定性也满足。一般实现：把 $y$ 的分量降序排列，逐个假设前 $k$ 个活跃，令 $\\mu=(\\sum_{i=1}^k y_{(i)}-1)/k$，检验 $y_{(k)}\\ge\\mu\\ge y_{(k+1)}$（约定 $y_{(n+1)}=-\\infty$），找到满足条件的 $k$ 后取 $x_i=\\max\\{y_i-\\mu,0\\}$；排序耗时 $O(n\\log n)$，线性扫描也可。",
          "id": "optimization-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $Q$ 为 $n\\times n$ 对称正定矩阵，特征值满足 $0<\\mu\\le\\lambda_i\\le L$，$f(x)=\\frac12x^{\\top}Qx$。梯度下降取步长 $t=1/L$，$x_{k+1}=x_k-tQx_k$，$x^*=0$。(1) 证明 $\\|x_k\\|^2\\le(1-\\mu/L)^k\\|x_0\\|^2$，并由此给出 $f(x_k)$ 的收敛界；(2) 取 $Q=\\operatorname{diag}(1,100)$，$x_0=(1,1)$，求 $x_k$ 与 $f(x_k)$（$k\\ge1$），并与上面的界比较；(3) 解释条件数 $\\kappa=L/\\mu$ 在其中的作用，以及为什么这个界可能偏松。",
          "hint": "在 $Q$ 的标准正交特征基下把 $x_k$ 展开：$x_k=(I-Q/L)^kx_0=\\sum_i(1-\\lambda_i/L)^kz_iv_i$；利用 $0\\le1-\\lambda_i/L\\le1-\\mu/L$ 以及 $f(x)\\le\\frac L2\\|x\\|^2$。",
          "solution": "(1) 在标准正交特征基 $v_1,\\dots,v_n$ 下写 $x_0=\\sum z_iv_i$，其中 $\\|x_0\\|^2=\\sum z_i^2$，$Qv_i=\\lambda_iv_i$。则 $x_k=\\sum_i(1-\\lambda_i/L)^kz_iv_i$。由于 $0<\\mu\\le\\lambda_i\\le L$，有 $0\\le1-\\lambda_i/L\\le1-\\mu/L<1$，于是 $\\|x_k\\|^2=\\sum_i(1-\\lambda_i/L)^{2k}z_i^2\\le(1-\\mu/L)^{2k}\\|x_0\\|^2\\le(1-\\mu/L)^k\\|x_0\\|^2$。又 $f(x)=\\frac12x^{\\top}Qx\\le\\frac L2\\|x\\|^2$，故 $f(x_k)\\le\\frac L2(1-\\mu/L)^{2k}\\|x_0\\|^2\\le\\frac L2(1-\\mu/L)^k\\|x_0\\|^2$。(2) $L=100$，$\\mu=1$，$t=0.01$，$I-Q/L=\\operatorname{diag}(0.99,0)$。故对 $k\\ge1$，$x_k=(0.99^k,0)$，$f(x_k)=\\frac12(0.99^k)^2=0.5\\times0.99^{2k}$。例如 $k=1$ 时 $x_1=(0.99,0)$，$f(x_1)=0.49005$。而界给出 $f(x_k)\\le\\frac{100}{2}(0.99)^k\\|(1,1)\\|^2=100\\times0.99^k$：$k=1$ 时界为 $99$，远大于实际值 $0.49$。(3) $\\kappa=100$：曲率最大的 $x_2$ 方向被一步消去，但步长受 $L=100$ 限制；曲率最小的 $x_1$ 方向每步只衰减 $1-\\mu/L=0.99$，成为瓶颈。条件数越大，$1-\\mu/L$ 越接近 $1$，一阶方法越慢。界偏松的原因：它用 $L$ 估计所有方向的能量，并假设初始能量全部集中在最慢方向；本例中初始能量主要在高曲率方向，被一步消掉，实际收敛比统一界快得多。",
          "id": "optimization-1--exercise-3"
        }
      ],
      "takeaways": [
        "凸集与凸函数使“局部最优即全局最优”；无约束可微凸问题的最优性条件是 $\\nabla f=0$。",
        "KKT 条件包含原始/对偶可行性、互补松弛与稳定性；必要性需要 LICQ 等约束规范，凸性加上 KKT 则可保证全局最优。",
        "弱对偶总成立，对偶函数给出最优值的下界；凸问题在 Slater 条件下强对偶，线性规划在可行时强对偶。",
        "梯度下降的收敛速度受条件数控制；Nesterov 加速改善依赖，Newton 法局部二次收敛但每步更贵。",
        "近端梯度与软阈值处理 $\\ell_1$ 等非光滑正则项，ADMM 适用于可分离结构；非凸问题不能套用同样的全局保证。"
      ],
      "furtherReading": [
        {
          "title": "Convex Optimization",
          "author": "Stephen Boyd, Lieven Vandenberghe",
          "note": "凸优化的标准教材，凸集与凸函数、KKT、对偶、梯度法与内点法讲解清晰，并配有大量例子与在线习题。"
        },
        {
          "title": "Numerical Optimization",
          "author": "Jorge Nocedal, Stephen J. Wright",
          "note": "无约束与约束数值优化的权威参考，线搜索、信赖域、拟牛顿法与 KKT 系统的数值处理都很系统。"
        },
        {
          "title": "First-Order Methods in Optimization",
          "author": "Amir Beck",
          "note": "系统讲解梯度法、加速方法、近端梯度、ADMM 与随机一阶方法，适合本课之后深入算法与收敛证明。"
        }
      ]
    },
    {
      "id": "stochastic-processes-1",
      "courseId": "stochastic-processes",
      "order": 1,
      "title": "马尔可夫链、Poisson 过程与鞅",
      "summary": "从“现在如何影响未来”出发，理解马尔可夫性、状态分类与平稳分布收敛定理，掌握 Poisson 过程的计数、间隔与稀疏性质，并用鞅和可选停时分析赌徒破产与分支过程。",
      "estimatedMinutes": 65,
      "objectives": [
        "陈述马尔可夫性并写出转移矩阵，判断不可约性、周期性与常返性。",
        "求两状态链与可逆链的平稳分布，说明收敛定理为何需要有限、不可约、非周期。",
        "推导 Poisson 过程的计数分布与到达间隔，应用叠加、稀疏与条件次序统计量。",
        "验证鞅并陈述可选停时定理，识别一致可积条件失效的反例。",
        "用鞅方法求公平赌徒破产的吸收概率与期望时长，并分析分支过程的灭绝概率。"
      ],
      "content": "## 随机性随时间展开\n\n前面的课程研究的是单个随机变量或有限维随机向量。现实中我们常关心一串随时间演化的随机量：排队人数、股票价格、设备是否故障、传染病在人群中的传播。随机过程就是一族定义在概率空间上的随机变量 $\\{X_t\\}_{t\\in T}$，$T$ 可以是离散时间 $\\mathbb{N}$ 或连续时间 $[0,\\infty)$。\n\n描述这类过程需要两条主线：**时间上的依赖结构**（现在如何影响未来）与**随机性在时间中的累积方式**。本课聚焦三个最基本的模型：离散时间马尔可夫链、Poisson 过程与鞅。它们分别对应“状态转移”“随机到达”和“公平游戏”三种直觉，也是后续 Brown 运动与随机微分方程的起点。\n\n固定一个概率空间与递增的信息流（滤子，filtration）$\\mathcal{F}_0\\subseteq\\mathcal{F}_1\\subseteq\\cdots$；$\\mathcal{F}_n$ 表示到时刻 $n$ 为止可用的信息。若 $X_n$ 是 $\\mathcal{F}_n$ 可测的，称过程适应于该滤子。\n\n> **定义（马尔可夫性）** 设 $\\{X_n\\}$ 是取值于可数状态空间 $S$ 的随机过程。若对任意 $n$ 与状态 $i,j$，\n> $$P(X_{n+1}=j\\mid\\mathcal{F}_n)=P(X_{n+1}=j\\mid X_n)\\qquad\\text{几乎处处},$$\n> 称 $\\{X_n\\}$ 为（时齐）马尔可夫链。若等式中的右端只依赖 $X_n$ 的值而与时间 $n$ 无关，记 $p_{ij}=P(X_{n+1}=j\\mid X_n=i)$，矩阵 $P=(p_{ij})$ 称为转移矩阵。\n\n马尔可夫性说的是“给定现在，未来与过去条件独立”。注意这是关于**信息**的陈述，不是“未来与过去无关”：$X_n$ 本身就承载了过去的影响。若过程不满足马尔可夫性，通常需要把更多历史信息并入状态（例如把“已排队人数”和“过去到达间隔”一起作为状态），才能重新得到马尔可夫结构。\n\n转移矩阵每行非负且行和为 $1$（行随机矩阵）。$n$ 步转移概率是 $P^n$ 的元素，满足 Chapman–Kolmogorov 方程 $P^{m+n}=P^mP^n$；若初始分布为行向量 $\\mu_0$，则 $\\mu_n=\\mu_0P^n$。实际计算长期行为，就是研究 $P^n$ 当 $n\\to\\infty$ 时的极限。\n\n## 马尔可夫链的长期行为\n\n### 状态分类\n\n从状态 $i$ 出发，若存在 $n\\ge0$ 使 $p_{ij}^{(n)}>0$，记 $i\\to j$（$i$ 可到达 $j$）。若 $i\\to j$ 且 $j\\to i$，称 $i,j$ 互通。互通关系把状态分成若干**互通类**；若只有一个类，称链**不可约**。\n\n对状态 $i$，首返时间 $T_i=\\inf\\{n\\ge1:X_n=i\\}$，首达时间 $T_j=\\inf\\{n\\ge0:X_n=j\\}$。称 $i$ **常返**（recurrent），若 $P_i(T_i<\\infty)=1$；否则称**非常返**（transient）。常返状态若还满足 $E_iT_i<\\infty$，称**正常返**（positive recurrent）；若 $E_iT_i=\\infty$，称**零常返**（null recurrent）。有限状态链不会出现零常返：有限不可约链的所有状态都是正常返。无限状态则可能零常返，例如直线上的对称随机游走：它必定回到原点，但平均返回时间是无穷大，而且它没有平稳分布。\n\n### 平稳分布与收敛定理\n\n若概率分布 $\\pi$ 满足\n\n$$\n\\pi=\\pi P,\\qquad\\text{即}\\quad \\pi_j=\\sum_i\\pi_ip_{ij},\n$$\n\n称 $\\pi$ 为平稳分布（stationary distribution）。若初始分布 $\\mu_0=\\pi$，则任意时刻 $X_n$ 的边际分布都是 $\\pi$——分布不随时间变化，但样本路径仍然在随机跳动；“平稳”描述的是分布，不是路径。\n\n> **基本定理** 有限状态、不可约、非周期的马尔可夫链有唯一的平稳分布 $\\pi$，并且对任意初始分布，\n> $$\\lim_{n\\to\\infty}p_{ij}^{(n)}=\\pi_j,\\qquad\\text{即}\\quad P^n\\to\\mathbf{1}\\pi^{\\top}.$$\n> 此外 $\\pi_j=1/E_jT_j>0$。若链不可约但周期为 $d>1$，则 $P^n$ 不收敛，而是在 $d$ 个周期类之间循环；不可约链的平稳分布仍唯一，但极限分布依赖初始状态的周期位置。\n\n**周期**定义为 $d(i)=\\gcd\\{n\\ge1:p_{ii}^{(n)}>0\\}$；有限不可约链中所有状态的周期相同。若 $d=1$，称非周期（aperiodic）。一个充分条件是存在某个 $i$ 使 $p_{ii}>0$（自环）；更一般地，只要某个 $n$ 使 $P^n$ 的所有元素都为正即可。\n\n**可逆性**是构造平稳分布最方便的工具：若存在 $\\pi$ 使\n\n$$\n\\pi_ip_{ij}=\\pi_jp_{ji}\\qquad\\text{对所有 }i,j,\n$$\n\n称链关于 $\\pi$ 可逆（detailed balance）。此时对 $j$ 求和立即得到 $\\pi=\\pi P$，即 $\\pi$ 是平稳分布。例如粒子在图上随机游走：从顶点 $i$ 等概率走到相邻顶点，则平稳分布在每个顶点的权重正比于其度数；把“粒子数”除以总度数就是概率。PageRank 的随机冲浪者模型也是这个思路：以概率 $\\alpha$ 随机跳到全网任一页面、以概率 $1-\\alpha$ 沿链接前进，等价于把转移矩阵改为 $P_\\alpha=(1-\\alpha)P+\\alpha\\frac1n\\mathbf{1}\\mathbf{1}^{\\top}$。加入“随机跳转”使链不可约且非周期，从而保证平稳分布存在唯一；用幂迭代 $\\mu_{k+1}=\\mu_kP_\\alpha$ 即可近似计算。\n\n> **例（两状态链）** 设\n> $$P=\\begin{pmatrix}1-a&a\\\\b&1-b\\end{pmatrix},\\qquad 0<a,b\\le1.$$\n> 平稳方程 $\\pi_1=\\pi_1(1-a)+\\pi_2b$ 给出 $\\pi_1a=\\pi_2b$，结合 $\\pi_1+\\pi_2=1$ 得\n> $$\\pi=\\Big(\\frac{b}{a+b},\\ \\frac{a}{a+b}\\Big).$$\n> 例如 $a=0.2$、$b=0.3$ 时，$\\pi=(0.6,0.4)$：状态 $2$ 离开得更快（$b=0.3>a=0.2$），所以平稳时更常停留在状态 $1$。$P$ 的特征值为 $1$ 与 $1-a-b$；当 $a+b<2$ 时 $|1-a-b|<1$，链非周期并收敛，收敛速度由 $|1-a-b|$ 控制。若 $a=b=1$，链确定性地在两状态间交替，周期为 $2$，$P^n$ 永不收敛到 $\\mathbf{1}\\pi^{\\top}$，尽管 $\\pi=(1/2,1/2)$ 仍是平稳分布。这个例子精确地展示了“有平稳分布”与“分布收敛”不是一回事。\n\n> **例（赌徒破产问题）** 公平随机游走 $S_n$，每步以 $1/2$ 加 $1$ 或减 $1$，在 $0$ 与 $N$ 处吸收。设初始为 $i\\in\\{0,\\dots,N\\}$，吸收时刻 $T=\\inf\\{n:S_n\\in\\{0,N\\}\\}$。下一节的鞅工具会给出\n> $$P_i(S_T=N)=\\frac{i}{N},\\qquad E_iT=i(N-i).$$\n> 例如 $N=10$、$i=3$：到达 $10$ 的概率为 $0.3$，平均要玩 $21$ 步。这个结论说明“公平游戏”中长期期望不赚不亏，但吸收概率与初始资金成正比；若 $p\\ne1/2$，则\n> $$P_i(S_T=N)=\\frac{1-(q/p)^i}{1-(q/p)^N},$$\n> 而期望时长也有相应的显示公式。这里的边界条件与公平性假设都很关键。\n\n## Poisson 过程：随机到达的计数\n\nPoisson 过程是描述“在时间轴上随机到达”的连续时间过程。设 $N(t)$ 表示到时刻 $t$ 为止的到达次数。一个常用公理化定义是：\n\n1. $N(0)=0$，样本路径为右连续、取非负整数值的阶梯函数，每次跳 $1$；\n2. **独立增量**：对 $0\\le t_0<t_1<\\cdots<t_k$，增量 $N(t_1)-N(t_0),\\dots,N(t_k)-N(t_{k-1})$ 相互独立；\n3. **平稳增量**：$N(t+h)-N(t)$ 的分布只依赖 $h$；\n4. 存在 $\\lambda>0$ 使\n   $$P(N(t+h)-N(t)=1)=\\lambda h+o(h),\\qquad P(N(t+h)-N(t)\\ge2)=o(h).$$\n\n由这些条件可以推出 $N(t)\\sim\\mathrm{Poisson}(\\lambda t)$。证明思路是：令 $p_k(t)=P(N(t)=k)$，对小时段 $h$ 做一步条件分解，\n\n$$\np_k(t+h)=p_k(t)(1-\\lambda h+o(h))+p_{k-1}(t)(\\lambda h+o(h))+o(h),\n$$\n\n于是 $p_k'(t)=\\lambda(p_{k-1}(t)-p_k(t))$（$k\\ge1$），$p_0'(t)=-\\lambda p_0(t)$。由 $p_0(0)=1$ 得 $p_0(t)=e^{-\\lambda t}$，再对 $k$ 归纳得 $p_k(t)=e^{-\\lambda t}(\\lambda t)^k/k!$。因此 $E N(t)=\\lambda t$，$\\operatorname{Var}(N(t))=\\lambda t$。\n\n**到达间隔** $T_n=S_n-S_{n-1}$（$S_n$ 为第 $n$ 次到达时刻）独立同分布于 $\\mathrm{Exp}(\\lambda)$：由 $N(t)$ 的 Poisson 分布，$P(T_1>t)=P(N(t)=0)=e^{-\\lambda t}$；无记忆性使后续间隔与过去独立。反过来，从 iid $\\mathrm{Exp}(\\lambda)$ 间隔出发，令 $S_n=\\sum_{k=1}^nT_k$、$N(t)=\\max\\{n:S_n\\le t\\}$，也得到 Poisson 过程。这两种描述（计数分布与间隔分布）在应用中经常交替使用。\n\nPoisson 过程有几条重要操作：\n\n- **叠加**：两个独立 Poisson 过程（强度 $\\lambda_1,\\lambda_2$）的到达合并后仍是 Poisson 过程，强度 $\\lambda_1+\\lambda_2$。\n- **稀疏（thinning）**：每个到达独立地以概率 $p$ 标为第 $1$ 类、以 $1-p$ 标为第 $2$ 类，则两类到达分别是相互独立的 Poisson 过程，强度为 $\\lambda p$ 与 $\\lambda(1-p)$。直观上，“随机挑选一部分到达”仍保持无记忆与独立。\n- **条件分布**：给定 $N(t)=n$，前 $n$ 个到达时刻的联合分布与 $n$ 个独立 $\\mathrm{Uniform}(0,t)$ 的次序统计量相同，即在该条件下到达时刻“均匀散布”在 $[0,t]$ 上；联合密度在 $0<s_1<\\cdots<s_n<t$ 上为 $n!/t^n$。\n- **复合 Poisson 过程**：$S(t)=\\sum_{i=1}^{N(t)}Y_i$，其中 $N(t)$ 是强度 $\\lambda$ 的 Poisson 过程，$Y_i$ 独立同分布且与 $N$ 独立。则\n  $$E S(t)=\\lambda t\\,E Y_1,\\qquad \\operatorname{Var}(S(t))=\\lambda t\\,E[Y_1^2].$$\n  保险理赔总额、累计交易额等常用它建模。由于 $N$ 有独立平稳增量且 $Y_i$ 独立同分布并与 $N$ 独立，$S(t)$ 仍有**独立增量与平稳增量**（它是复合 Poisson 过程，属于 Lévy 过程）；若 $Y_i$ 为正，$S(t)$ 是跳增过程，跳跃大小随机、分布为复合 Poisson，不再是单位跳跃的计数过程。\n\n若强度随时间变化，可用**非齐次 Poisson 过程**：$N(t)-N(s)\\sim\\mathrm{Poisson}\\big(\\int_s^t\\lambda(u)\\,du\\big)$，增量仍独立但不再平稳；当 $\\lambda(t)$ 可积时，经过时间变换可化为齐次情形。若强度本身是随机过程，则得到 Cox 过程（双重随机 Poisson 过程）；这类模型能刻画聚集性与过度分散，但独立性、无记忆性等简单性质不再成立。\n\n> **例（条件下到达时刻）** 给定 $N(2)=3$，求第一次到达时刻 $T_1$ 的期望。由条件分布，$T_1,T_2,T_3$ 在给定 $N(2)=3$ 下是三个独立 $\\mathrm{Uniform}(0,2)$ 的次序统计量，其联合分布在 $(0,2)$ 上均匀。第一次到达时刻的期望就是三个均匀样本的最小值期望，即 $2/(3+1)=0.5$。这一结论只依赖“给定 $N(2)=3$”，不需要知道 $\\lambda$。\n\n## 鞅：公平游戏的严格版本\n\n> **定义（鞅）** 设 $(X_n)$ 适应于滤子 $(\\mathcal{F}_n)$，每个 $X_n$ 可积。若\n> $$E[X_{n+1}\\mid\\mathcal{F}_n]=X_n\\qquad\\text{几乎处处},$$\n> 称 $(X_n)$ 为鞅；若取 $\\le$ 或 $\\ge$，分别称为上鞅（supermartingale）与下鞅（submartingale）。\n\n鞅的期望恒为常数：$E X_n=E X_0$。最典型的例子：\n\n- 公平随机游走 $S_n=\\sum_{i=1}^n\\xi_i$，$P(\\xi_i=\\pm1)=1/2$，则 $S_n$ 是鞅；\n- $S_n^2-n$ 也是鞅：$E[S_{n+1}^2\\mid\\mathcal{F}_n]=S_n^2+1$；\n- 对有偏随机游走 $P(\\xi_i=1)=p$、$P(\\xi_i=-1)=q$，$(q/p)^{S_n}$ 是鞅（$p\\ne q$）；更一般地，对独立同分布增量的随机游走，$e^{\\theta S_n-n\\psi(\\theta)}$ 在 $\\psi(\\theta)=\\log E e^{\\theta\\xi_1}$ 有限时是鞅；\n- 若 $Z$ 可积，$X_n=E[Z\\mid\\mathcal{F}_n]$ 是鞅（Doob 鞅），这是“信息逐渐揭示”的模型；\n- 若 $(X_n)$ 是鞅、$\\varphi$ 凸，则 $\\varphi(X_n)$ 是下鞅（Jensen 不等式）；因此 $|X_n|$ 是下鞅，可应用 Doob 不等式。\n\n**可选停时定理**是鞅理论的核心工具。停时（stopping time）是“到时刻 $n$ 是否停止”只依赖 $\\mathcal{F}_n$ 的随机时刻；直观上它不能偷看未来。若 $\\tau$ 是停时，则过程 $X_{n\\wedge\\tau}$ 仍是鞅。\n\n> **定理（可选停时）** 设 $(X_n)$ 是鞅，$\\tau$ 是停时。若 $\\{X_{n\\wedge\\tau}\\}_{n\\ge0}$ 一致可积（例如 $\\tau$ 有界，或 $|X_{n+1}-X_n|\\le C$ 且 $E\\tau<\\infty$），则\n> $$E X_\\tau=E X_0.$$\n> 若 $\\tau$ 几乎处处有限但 $E\\tau=\\infty$，结论未必成立：公平随机游走首次到达 $1$ 的时刻 $\\tau$ 几乎处处有限，$E\\tau=\\infty$，而 $E S_\\tau=1\\ne0$。\n\n这说明“停时几乎必然有限”本身不足以保证能使用可选停时定理；需要一致可积性控制尾部。对非负下鞅，**Doob 极大不等式**给出\n\n$$\nP\\Big(\\max_{0\\le k\\le n}X_k\\ge a\\Big)\\le\\frac{E X_n}{a},\n$$\n\n它把路径的最大值用终点的期望控制住。鞅收敛定理则断言：若 $(X_n)$ 一致可积，则存在可积的 $X_\\infty$ 使 $X_n\\to X_\\infty$ 几乎处处且 $L^1$ 收敛；若仅有 $\\sup_nE|X_n|<\\infty$，则只能保证几乎处处收敛到一个可积的极限，**不能**由该条件推出 $L^1$ 收敛。例如公平随机游走首次到达 $1$ 的停止过程 $X_n=S_{n\\wedge\\tau}$（从 $0$ 出发）满足 $\\sup_nE|X_n|<\\infty$、$X_n\\to1$ 几乎处处，但 $E X_n=0\\not\\to1$。若还有 $\\sup_nE[|X_n|^p]<\\infty$（$p>1$），则 $(X_n)$ 一致可积，并可得 $L^p$ 收敛（$p>1$ 的 $L^p$ 有界性给出更强的控制）。这些定理是证明强大数定律、分支过程灭绝概率与许多极限结果的标准工具。\n\n**Wald 恒等式**：设 $Y_1,Y_2,\\dots$ 独立同分布、$E|Y_1|<\\infty$，$\\tau$ 是关于 $Y_i$ 的停时且 $E\\tau<\\infty$，则\n\n$$\nE\\Big[\\sum_{i=1}^\\tau Y_i\\Big]=E\\tau\\cdot E Y_1.\n$$\n\n证明的要点是令 $M_n=\\sum_{i=1}^n(Y_i-EY_1)$，它是鞅；对 $n\\wedge\\tau$ 应用可选停时定理，再令 $n\\to\\infty$，用 $E\\tau<\\infty$ 与控制收敛处理极限。它把“随机多次独立试验的总收益”化为“平均次数乘以单次均值”；注意两个可积性条件缺一不可。\n\n> **例（赌徒破产的鞅证明）** 对公平随机游走 $S_n$ 在 $\\{0,\\dots,N\\}$ 上吸收，$T$ 为吸收时刻。有限状态吸收链的 $T$ 几乎处处有限且 $E T<\\infty$（可由有限状态吸收链的标准结论或一阶方程得到），并且 $S_{n\\wedge T}\\in[0,N]$ 有界。对 $S_{n\\wedge T}$ 用可选停时（$n\\wedge T\\le n$ 有界）：\n> $$i=E S_0=E S_{n\\wedge T}\\xrightarrow{n\\to\\infty}E S_T=N\\cdot P_i(S_T=N)+0\\cdot P_i(S_T=0),$$\n> 其中极限由有界收敛得到，所以 $P_i(S_T=N)=i/N$。对鞅 $S_{n\\wedge T}^2-(n\\wedge T)$ 用可选停时：\n> $$i^2=E[S_0^2]=E[S_{n\\wedge T}^2-(n\\wedge T)].$$\n> 令 $n\\to\\infty$：$S_{n\\wedge T}^2$ 有界且收敛到 $S_T^2$，故 $E S_{n\\wedge T}^2\\to E S_T^2=N^2\\cdot\\frac{i}{N}=iN$；而 $n\\wedge T\\uparrow T$，由单调收敛 $E[n\\wedge T]\\to E T$。于是 $i^2=iN-E T$，即 $E T=iN-i^2=i(N-i)$。这里的关键是 $S_{n\\wedge T}$ 与 $S_{n\\wedge T}^2$ 有界、$n\\wedge T\\uparrow T$，因此可以取极限；若没有这些控制，不能直接交换极限与期望。\n\n## 常见误区与适用边界\n\n- **“有平稳分布就一定会收敛”**：不一定。周期链的 $P^n$ 不收敛；可约链的极限依赖初始状态；无限状态链可能没有平稳分布（如对称随机游走的零常返）。有限、不可约、非周期是保证 $P^n\\to\\mathbf{1}\\pi^{\\top}$ 的一套常用充分条件，缺一不可。\n- **“平稳过程就是常数路径”**：平稳描述边际分布不随时间变化，路径仍然可以随机演化；平稳分布也可能只是某个给定初始分布的极限，而不是任意初始分布下的短期限分布。\n- **“马尔可夫性只由当前数值决定”**：取决于所选状态是否携带足够的历史信息。若过程有记忆而状态只记录部分信息，就不能直接套用转移矩阵。\n- **“Poisson 过程的到达是均匀的”**：不带条件的到达时刻不是独立均匀的；只有给定 $N(t)=n$ 后，$n$ 个到达时刻才与 $n$ 个独立均匀样本的次序统计量同分布。且均匀性只在条件分布意义上成立，不能据此做与到达次数无关的预测。\n- **“到达间隔无记忆，所以次数过程什么都可以”**：Poisson 假设的独立增量、平稳增量与稀有跳条件都很强。过度分散（方差大于均值）的计数数据往往需要负二项、Cox 或 Hawkes 过程等模型；把它们当 Poisson 会低估不确定性。\n- **“鞅就是一直上涨”**：鞅的期望不变，路径可以上下波动；鞅也不保证非负。可选停时定理的条件（一致可积性、停时、可积性）不能省略；加倍下注之类“必胜策略”恰恰是利用了停时期望无穷大或不可积的漏洞。\n\n随机过程的主干在这里已经出现：状态如何转移、到达如何累积、信息如何进入条件期望。下一课将把这些工具推进到连续时间：Brown 运动、Itô 积分以及随机微分方程；届时“鞅”与“二次变差”会成为理解随机微积分的关键词。",
      "checks": [
        {
          "type": "single",
          "question": "设两状态马尔可夫链的转移矩阵为 $P=\\begin{pmatrix}0.8&0.2\\\\0.3&0.7\\end{pmatrix}$。其平稳分布 $\\pi=(\\pi_1,\\pi_2)$ 为：",
          "options": [
            "A. $(0.4,0.6)$",
            "B. $(0.5,0.5)$",
            "C. $(0.6,0.4)$",
            "D. $(0.2,0.3)$"
          ],
          "answer": 2,
          "explanation": "解 $\\pi P=\\pi$：$\\pi_1=0.8\\pi_1+0.3\\pi_2$，即 $0.2\\pi_1=0.3\\pi_2$，所以 $\\pi_1:\\pi_2=3:2$。结合 $\\pi_1+\\pi_2=1$ 得 $\\pi=(0.6,0.4)$。该链不可约且 $a+b=0.5<2$，非周期，$P^n$ 收敛到平稳分布。",
          "id": "stochastic-processes-1--check-1"
        },
        {
          "type": "multiple",
          "question": "设 $N(t)$ 是强度为 $\\lambda>0$ 的 Poisson 过程。以下哪些说法正确？",
          "options": [
            "A. $N(t)\\sim\\mathrm{Poisson}(\\lambda t)$",
            "B. 到达间隔独立同分布，服从参数为 $\\lambda$ 的指数分布",
            "C. 具有独立增量与平稳增量",
            "D. 样本路径几乎处处连续",
            "E. $N(t)-\\lambda t$ 是关于自然滤子的鞅"
          ],
          "answer": [
            0,
            1,
            2,
            4
          ],
          "explanation": "A、B、C 是 Poisson 过程的基本性质。D 错：$N(t)$ 是跳跃计数过程，路径不连续，每次跳跃高度为 $1$。E 对：对 $s<t$，$E[N(t)-N(s)\\mid\\mathcal{F}_s]=\\lambda(t-s)$，故 $E[N(t)-\\lambda t\\mid\\mathcal{F}_s]=N(s)-\\lambda s$。",
          "id": "stochastic-processes-1--check-2"
        },
        {
          "type": "input",
          "question": "公平随机游走从状态 $i=3$ 出发，在状态 $0$ 与 $N=10$ 处吸收。求到达边界前所需步数的期望。",
          "accepted": [
            "21"
          ],
          "placeholder": "输入一个数",
          "explanation": "由可选停时定理，$E_iT=i(N-i)=3\\times(10-3)=21$。也可由一阶方程 $E_i=1+\\frac12E_{i-1}+\\frac12E_{i+1}$（$E_0=E_N=0$）解出。",
          "id": "stochastic-processes-1--check-3"
        },
        {
          "type": "single",
          "question": "设 $(X_n)$ 是鞅，$T$ 是停时。下列哪个条件足以保证 $E X_T=E X_0$？",
          "options": [
            "A. $T$ 是停时且 $P(T<\\infty)=1$",
            "B. $T$ 有界",
            "C. $X_n$ 非负",
            "D. $T$ 的期望为无穷大"
          ],
          "answer": 1,
          "explanation": "当 $T$ 有界时，$n\\wedge T$ 最终等于 $T$，且 $X_{n\\wedge T}$ 一致可积，可选停时定理直接给出结论。A 不够：公平随机游走首次到达 $1$ 的时刻几乎处处有限，但 $E T=\\infty$、$E S_T=1\\ne0$。C 不够：非负鞅未必一致可积，仍可能需要额外条件。D 与结论方向相反，不能保证。",
          "id": "stochastic-processes-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $\\xi_1,\\xi_2,\\dots$ 独立同分布，$P(\\xi_i=1)=P(\\xi_i=-1)=1/2$，$S_n=\\xi_1+\\cdots+\\xi_n$，$\\mathcal{F}_n=\\sigma(\\xi_1,\\dots,\\xi_n)$。证明 $S_n^2-n$ 是关于 $\\mathcal{F}_n$ 的鞅，并求 $E[S_n^2]$ 与 $\\operatorname{Var}(S_n)$。",
          "hint": "写出 $S_{n+1}=S_n+\\xi_{n+1}$，平方展开后用 $E[\\xi_{n+1}\\mid\\mathcal{F}_n]=0$、$E[\\xi_{n+1}^2]=1$，并注意 $S_n$ 是 $\\mathcal{F}_n$ 可测的。",
          "solution": "先验证 $S_n$ 是鞅：$E[S_{n+1}\\mid\\mathcal{F}_n]=S_n+E[\\xi_{n+1}\\mid\\mathcal{F}_n]=S_n$，且 $S_n$ 可积、适应。再计算 $S_{n+1}^2=(S_n+\\xi_{n+1})^2=S_n^2+2S_n\\xi_{n+1}+\\xi_{n+1}^2$。由 $S_n$ 是 $\\mathcal{F}_n$ 可测的，$E[2S_n\\xi_{n+1}\\mid\\mathcal{F}_n]=2S_nE[\\xi_{n+1}]=0$；而 $E[\\xi_{n+1}^2\\mid\\mathcal{F}_n]=1$。所以 $E[S_{n+1}^2\\mid\\mathcal{F}_n]=S_n^2+1$，即 $E[S_{n+1}^2-(n+1)\\mid\\mathcal{F}_n]=S_n^2+1-(n+1)=S_n^2-n$。因此 $S_n^2-n$ 是鞅，且 $E[S_n^2]=E[S_0^2]+n=n$。又 $E S_n=0$，故 $\\operatorname{Var}(S_n)=E S_n^2=n$。这个“方差随时间线性增长”的性质与下一课的 Brown 运动 $\\operatorname{Var}(B_t)=t$ 相呼应。",
          "id": "stochastic-processes-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设公平随机游走 $S_n$ 在 $\\{0,1,\\dots,N\\}$ 上运动，$S_0=i$，$T=\\inf\\{n:S_n\\in\\{0,N\\}\\}$。(1) 证明 $P_i(S_T=N)=i/N$；(2) 证明 $E_iT=i(N-i)$；(3) 取 $i=3$、$N=10$ 计算这两个数，并说明论证中哪些地方用到了有界性与取极限。",
          "hint": "$S_n$ 与 $S_n^2-n$ 都是鞅；$T$ 是有界状态吸收链的吸收时刻，$S_{n\\wedge T}\\in[0,N]$ 有界，$n\\wedge T\\uparrow T$。",
          "solution": "(1) $S_n$ 是鞅，$n\\wedge T$ 有界，故可选停时定理给出 $E S_{n\\wedge T}=E S_0=i$。令 $n\\to\\infty$，$S_{n\\wedge T}\\to S_T$ 且被 $N$ 控制，由有界收敛 $E S_{n\\wedge T}\\to E S_T$。而 $S_T$ 只取 $0$ 或 $N$，故 $E S_T=N\\cdot P_i(S_T=N)$，从而 $P_i(S_T=N)=i/N$。(2) $S_n^2-n$ 是鞅，同理对 $n\\wedge T$ 用可选停时得 $E[S_{n\\wedge T}^2-(n\\wedge T)]=E[S_0^2]=i^2$。令 $n\\to\\infty$：由有界收敛，$E S_{n\\wedge T}^2\\to E S_T^2=N^2\\cdot\\frac{i}{N}=iN$；由单调收敛，$E[n\\wedge T]\\to E T$。因此 $iN-E T=i^2$，即 $E T=iN-i^2=i(N-i)$。(3) $i=3,N=10$：$P_3(S_T=10)=3/10=0.3$，$E_3T=3\\times7=21$。论证中用 $S_{n\\wedge T}$ 有界来保证可取极限（有界收敛），用 $n\\wedge T\\uparrow T$ 与单调收敛处理时间项；若 $T$ 的期望无穷（如无限状态空间上的首次到达 $1$），这些步骤就不再成立。",
          "id": "stochastic-processes-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设某支系延续的分支过程中，每个个体的后代数 $Z$ 满足 $P(Z=0)=1/4$、$P(Z=2)=3/4$，各代后代数独立同分布，$Z_0=1$。(1) 写出概率生成函数 $G(s)=E[s^Z]$，求灭绝概率 $q$；(2) 求从 $1$ 个个体与从 $2$ 个个体出发的存活概率；(3) 求 $E Z_n$，并解释为什么 $q=1$ 不是灭绝概率；(4) 讨论平均后代数 $m=E Z$ 的作用。",
          "hint": "灭绝概率是 $G(s)=s$ 在 $[0,1]$ 中的最小不动点；$E Z_n=m^n$。",
          "solution": "(1) $G(s)=\\frac14+\\frac34s^2$。灭绝概率 $q$ 是 $q=G(q)$ 的最小解：$q=\\frac14+\\frac34q^2$，即 $3q^2-4q+1=0$，解得 $q=1/3$ 或 $q=1$。取最小解 $q=1/3$。(2) 从 $1$ 个个体出发，存活概率为 $1-q=2/3$；从 $2$ 个独立支系出发，全部灭绝的概率为 $q^2=1/9$，故存活概率为 $1-q^2=8/9$。(3) $m=E Z=0\\cdot\\frac14+2\\cdot\\frac34=\\frac32$，所以 $E Z_n=m^n=(3/2)^n$。这说明即使每个支系有 $1/3$ 的概率最终灭绝，种群规模的期望仍指数增长（少数“大爆发”的路径拉高了均值）。(4) $q=1$ 虽然也满足 $q=G(q)$，但它是较大的不动点，不是灭绝概率；灭绝概率取最小不动点，因为从 $0$ 个个体开始（$s=0$）迭代 $G$ 得到的极限就是灭绝概率。平均后代数 $m=3/2>1$ 是超临界情形，此时在 $P(Z=0)>0$ 的条件下有 $q<1$；若 $m\\le1$（且非退化），灭绝概率通常为 $1$。$m>1$ 只说明期望增长，不保证每个实现存活；q 与存活概率由整个分布而不只是均值决定。",
          "id": "stochastic-processes-1--exercise-3"
        }
      ],
      "takeaways": [
        "马尔可夫性是“给定现在，未来与过去条件独立”；转移矩阵、Chapman–Kolmogorov 方程与 $P^n$ 描述其演化。",
        "有限不可约非周期链有唯一平稳分布且 $P^n\\to\\mathbf{1}\\pi^{\\top}$；周期性、可约性与无限状态会破坏收敛或存在性。",
        "Poisson 过程的计数分布、指数间隔、独立增量与条件次序统计量是最常用的四件工具；稀疏与叠加保持 Poisson 结构。",
        "鞅满足 $E[X_{n+1}\\mid\\mathcal{F}_n]=X_n$；可选停时定理需要一致可积或“有界 + 可积时长期望”等条件，仅 $T<\\infty$ a.s. 不够。",
        "公平赌徒破产的吸收概率与期望时长可用 $S_n$、$S_n^2-n$ 两个鞅直接推出；分支过程灭绝概率是生成函数的最小不动点。"
      ],
      "furtherReading": [
        {
          "title": "Introduction to Probability Models",
          "author": "Sheldon M. Ross",
          "note": "马尔可夫链、Poisson 过程、鞅与排队模型的标准入门教材，例题丰富，适合把本课概念与计算练习结合起来。"
        },
        {
          "title": "Essentials of Stochastic Processes",
          "author": "Rick Durrett",
          "note": "篇幅适中，覆盖马尔可夫链、Poisson 过程、更新过程与鞅，适合作为第一本随机过程教材。"
        },
        {
          "title": "Probability with Martingales",
          "author": "David Williams",
          "note": "以条件期望与鞅为主线，可选停时定理、鞅收敛及其条件的处理非常清晰，适合在概率论之后夯实严格基础。"
        }
      ]
    },
    {
      "id": "stochastic-processes-2",
      "courseId": "stochastic-processes",
      "order": 2,
      "title": "Brown 运动、随机积分与随机微分方程初步",
      "summary": "从随机游走的连续极限出发理解 Brown 运动的路径与二次变差，掌握 Itô 积分、Itô 公式及与 Stratonovich 积分的区别，并求解几何 Brown 运动、OU 过程，初步认识 Girsanov 与 Black–Scholes。",
      "estimatedMinutes": 70,
      "objectives": [
        "陈述 Brown 运动的定义，说明连续路径、独立增量与二次变差 $[B]_t=t$ 的含义。",
        "解释 Itô 积分为何不是路径意义下的 Riemann–Stieltjes 积分，并计算基本随机积分。",
        "运用 Itô 公式求解 $B_t^2$、$B_t^3$、几何 Brown 运动与 OU 过程。",
        "区分 Itô 与 Stratonovich 积分，说明转换时的修正项。",
        "说明 Girsanov 定理与 Black–Scholes 公式的条件、用途与模型局限，了解 Euler–Maruyama 的收敛阶。"
      ],
      "content": "## 从随机游走到 Brown 运动\n\n把简单对称随机游走的步长缩小、频率加快：取 $n$ 步，每步 $\\pm1/\\sqrt n$，在时间段 $[0,t]$ 内走 $\\lfloor nt\\rfloor$ 步。由中心极限定理，每个固定时刻的位置近似正态；更精细的 Donsker 不变原理说，整条路径（适当插值后）在分布上收敛到同一个连续过程——**Brown 运动**（Brownian motion，也称 Wiener 过程）。\n\n> **定义（标准 Brown 运动）** 连续时间随机过程 $\\{B_t\\}_{t\\ge0}$ 称为标准 Brown 运动，如果：\n> 1. $B_0=0$；\n> 2. 样本路径 $t\\mapsto B_t$ 几乎处处连续；\n> 3. 对 $0\\le s<t$，$B_t-B_s\\sim N(0,t-s)$；\n> 4. 增量独立：对 $0\\le t_0<t_1<\\cdots<t_k$，$B_{t_1}-B_{t_0},\\dots,B_{t_k}-B_{t_{k-1}}$ 相互独立。\n\n这四条虽然简短，却确定了一个非常“粗糙”的过程。它也可以由 Kolmogorov 扩张定理加连续性修正构造：给定一致性条件，存在概率空间与满足增量、Gaussian 性、连续路径的版本。连续性是定义的一部分；如果只要求有限维分布一致而不要求路径连续性，Kolmogorov 扩张定理只保证有限维分布，不能保证路径的正则性；Brown 运动通常取连续的版本。带漂移与波动率的版本是 $X_t=\\mu t+\\sigma B_t$。\n\n由定义立即得到：$E B_t=0$，$\\operatorname{Var}(B_t)=t$，$\\operatorname{Cov}(B_s,B_t)=\\min(s,t)$，且 $B$ 是 Gaussian 过程。\n\n几条核心性质：\n\n- **鞅**：$B_t$ 关于自然滤子是鞅；$B_t^2-t$ 也是鞅；更一般地，对任意 $\\theta\\in\\mathbb R$，$\\exp(\\theta B_t-\\frac12\\theta^2t)$ 是鞅。\n- **路径性质**：$B$ 的样本路径几乎处处无处可微（即对几乎所有 $\\omega$，$t\\mapsto B_t(\\omega)$ 在任何点都不可微）；在任意区间上总变差为无穷大；对任意 $\\alpha<1/2$，$B$ 几乎处处局部 $\\alpha$-Hölder 连续，但 1/2 阶 Hölder 不成立。这些性质说明 $B$ 的路径不是“普通的光滑函数”，不能按经典微积分处理。\n- **二次变差**：对 $[0,t]$ 的分割 $\\Pi$（网格趋于 $0$），\n  $$\\sum_{t_i\\in\\Pi}(B_{t_{i+1}}-B_{t_i})^2\\longrightarrow t\\quad\\text{依概率（在适当的分割序列下几乎处处）}.$$\n  记作 $[B]_t=t$。这是 Brown 运动与**连续**有限变差函数最本质的区别：后者的二次变差为 $0$。不过，有跳跃的有限变差过程（例如 Poisson 计数过程）的二次变差是跳跃平方之和，一般不为 $0$（见下文与上一课的对比）。直观上，$B$ 的增量大小约为 $\\sqrt{\\Delta t}$，平方后约为 $\\Delta t$，累加得到 $t$；而光滑函数的增量是 $O(\\Delta t)$，平方后为 $O((\\Delta t)^2)$，累加为 $0$。“$(dB)^2=dt$”正是这一事实的缩写。\n- **反射原理与首达时间**：对 $a>0$，令 $\\tau_a=\\inf\\{t\\ge0:B_t=a\\}$。反射原理给出\n  $$P(\\tau_a\\le t)=P\\Big(\\max_{0\\le s\\le t}B_s\\ge a\\Big)=2P(B_t\\ge a)=2\\Big(1-\\Phi\\Big(\\frac{a}{\\sqrt t}\\Big)\\Big).$$\n  于是 $\\tau_a$ 几乎处处有限，但 $E\\tau_a=\\infty$（尾部约按 $t^{-1/2}$ 衰减，积分发散）。Brown 运动的一大特点是“必然会到达，但平均等待时间无穷”。由反射原理还可得到 $\\tau_a$ 的密度 $a(2\\pi t^3)^{-1/2}e^{-a^2/(2t)}$。\n- **Markov 性与自相似性**：$B$ 是时齐 Markov 过程，转移密度为 $p_t(x,y)=(2\\pi t)^{-1/2}e^{-(y-x)^2/(2t)}$；其生成元为 $\\frac12\\frac{d^2}{dx^2}$。缩放 $B_{ct}/\\sqrt c$ 与 $B_t$ 同分布；给定终点值的 Brown 桥也是常见对象。\n\n与上一课对比：Poisson 过程是“跳跃—等待”的计数过程，路径不连续、有有限变差，但其二次变差为 $[N]_t=N(t)$（每次单位跳跃贡献 $1$，可料二次变差为 $\\langle N\\rangle_t=\\lambda t$），并非 $0$；Brown 运动是“无穷多次微小波动”的扩散过程，路径连续但几乎处处无处可微、二次变差为 $[B]_t=t$。二者都有独立平稳增量，但路径的正则性与变差结构完全不同；它们是随机过程的两大基本原型。\n\n## Itô 积分与 Itô 公式\n\n### 为什么需要新的积分\n\n在经典微积分里，$\\int_0^t f(s)\\,dB_s$ 可以理解为 Riemann–Stieltjes 积分；但它要求 $B$ 有有限变差，而 Brown 运动的路径总变差无穷大，所以路径逐点的 Riemann–Stieltjes 定义会失效。即使形式地取分割和 $\\sum f(t_i)(B_{t_{i+1}}-B_{t_i})$，当分割加密时，极限取决于取值点（左端点、右端点或中点），没有唯一答案。\n\nItô 积分的做法是：固定取**左端点**，在 $L^2$ 中取极限。设 $H_s$ 是适应（更一般地，可料）过程，且 $E\\int_0^tH_s^2\\,ds<\\infty$。先对简单过程 $H_s=\\sum_{i}\\xi_i\\mathbf{1}_{(t_i,t_{i+1}]}(s)$（$\\xi_i$ 是 $\\mathcal{F}_{t_i}$ 可测的）定义\n\n$$\n\\int_0^tH_s\\,dB_s=\\sum_i\\xi_i\\big(B_{t_{i+1}\\wedge t}-B_{t_i\\wedge t}\\big),\n$$\n\n再由 Itô 等距\n\n$$\nE\\Big[\\Big(\\int_0^tH_s\\,dB_s\\Big)^2\\Big]=E\\int_0^tH_s^2\\,ds\n$$\n\n把定义连续延拓到一般可料过程。这个积分是 $L^2$ 极限，不是逐条路径的 Stieltjes 积分；它的样本路径可以与积分号的选取有关，但 $L^2$ 极限唯一。\n\n基本性质：$\\int_0^tH_s\\,dB_s$ 是鞅（期望为 $0$）；对 $t$ 连续（在 $L^2$ 意义下）；二次变差为\n\n$$\n\\Big[\\int_0^\\cdot H_s\\,dB_s\\Big]_t=\\int_0^tH_s^2\\,ds;\n$$\n\n两个 Itô 积分之间的协变差为 $\\int_0^tH_sK_s\\,ds$。当 $E\\int H_s^2ds=\\infty$ 时，通过局部化可定义局部鞅，但“鞅”与“可积”的结论需重新检查。\n\n### Itô 公式\n\n若 $f(t,x)$ 对 $t$ 一阶连续可微、对 $x$ 二阶连续可微，则\n\n$$\nf(t,B_t)=f(0,0)+\\int_0^t\\partial_tf(s,B_s)\\,ds+\\int_0^t\\partial_xf(s,B_s)\\,dB_s+\\frac12\\int_0^t\\partial_{xx}f(s,B_s)\\,ds.\n$$\n\n写成微分形式就是\n\n$$\ndf(t,B_t)=\\partial_tf\\,dt+\\partial_xf\\,dB_t+\\frac12\\partial_{xx}f\\,dt.\n$$\n\n最后一项 $\\frac12f_{xx}\\,dt$ 来自“$(dB)^2=dt$”，是 Itô 公式与经典链式法则的本质差别。更一般地，若 $X$ 满足 $dX_t=\\mu_t\\,dt+\\sigma_t\\,dB_t$，则\n\n$$\ndf(t,X_t)=\\Big(\\partial_tf+\\mu_t\\partial_xf+\\frac12\\sigma_t^2\\partial_{xx}f\\Big)dt+\\sigma_t\\partial_xf\\,dB_t.\n$$\n\n乘积法则变为 $d(X_tY_t)=X_t\\,dY_t+Y_t\\,dX_t+d[X,Y]_t$，其中 $d[X,Y]_t=\\sigma^X_t\\sigma^Y_t\\,dt$；对两个 Itô 积分，$d[X,Y]_t=H_tK_t\\,dt$。注意多了协变差项，这也是经典乘积法则的修正。\n\n几个基本例子：\n\n- $f(x)=x^2$：$dB_t^2=2B_t\\,dB_t+dt$，所以\n  $$\\int_0^tB_s\\,dB_s=\\frac12\\big(B_t^2-t\\big).$$\n  它不同于 Stratonovich 积分的 $\\frac12B_t^2$，差额 $\\frac12t$ 正是二次变差带来的“Itô 修正”。这个积分是鞅，期望为 $0$，故 $E[B_t^2]=t$。\n- $f(x)=x^3$：$d(B_t^3)=3B_t^2\\,dB_t+3B_t\\,dt$。\n- $f(t,x)=e^{\\theta x-\\frac12\\theta^2t}$：得到指数鞅 $e^{\\theta B_t-\\frac12\\theta^2t}$。\n- $f(x)=x^4$：$d(B_t^4)=4B_t^3\\,dB_t+6B_t^2\\,dt$，取期望并用 $E[B_s^2]=s$ 得 $E[B_t^4]=6\\int_0^ts\\,ds=3t^2$。\n\n**Stratonovich 积分**用中点（或等价的对称近似）定义分割和；它的链式法则与经典微积分一致，例如 $\\int_0^tB_s\\circ dB_s=\\frac12B_t^2$。代价是它不再是鞅积分，对鞅理论不那么友好。两者可以互相转换：若 Stratonovich 方程 $dX=b\\,dt+\\sigma(X)\\circ dB$，则等价的 Itô 方程为\n\n$$\ndX=\\Big(b+\\frac12\\sigma'(X)\\sigma(X)\\Big)dt+\\sigma(X)\\,dB.\n$$\n\n选择哪种积分取决于建模：金融与鞅论通常用 Itô；某些物理模型（噪声作为光滑近似的极限）用 Stratonovich 更自然。**关键是前后一致，并记住转换项。**\n\n## 随机微分方程初步\n\n随机微分方程（SDE）的一般形式为\n\n$$\ndX_t=b(t,X_t)\\,dt+\\sigma(t,X_t)\\,dB_t,\\qquad X_0=x_0,\n$$\n\n等价的积分形式为 $X_t=x_0+\\int_0^tb(s,X_s)\\,ds+\\int_0^t\\sigma(s,X_s)\\,dB_s$。在系数满足 Lipschitz 条件与线性增长条件、初值可积时，存在唯一的强解（路径由给定的 Brown 运动驱动）；更一般的系数可能只有弱解，甚至无解。实际计算常用 Euler–Maruyama 近似。\n\n### 几何 Brown 运动\n\n股票价格常用的模型是\n\n$$\ndS_t=\\mu S_t\\,dt+\\sigma S_t\\,dB_t.\n$$\n\n令 $Y_t=\\log S_t$，用 Itô 公式（$f(x)=\\log x$）：\n\n$$\ndY_t=\\frac1{S_t}dS_t-\\frac1{2S_t^2}d[S]_t=\\Big(\\mu-\\frac12\\sigma^2\\Big)dt+\\sigma\\,dB_t.\n$$\n\n积分得\n\n$$\nS_t=S_0\\exp\\Big(\\Big(\\mu-\\frac12\\sigma^2\\Big)t+\\sigma B_t\\Big).\n$$\n\n由此 $S_t$ 服从对数正态分布：$E S_t=S_0e^{\\mu t}$，$\\operatorname{Var}(S_t)=S_0^2e^{2\\mu t}(e^{\\sigma^2t}-1)$，中位数为 $S_0e^{(\\mu-\\frac12\\sigma^2)t}$。注意**期望增长率 $\\mu$ 大于中位数增长率 $\\mu-\\frac12\\sigma^2$**：波动越大，典型路径与均值路径的差距越大，这就是“波动拖累”（volatility drag）。若只看 $E S_t$ 会高估典型投资者的收益；$S_t$ 的分布右偏，少数极端路径拉高了均值。这也是“几何平均收益率低于算术平均收益率”的连续时间版本。\n\n### Ornstein–Uhlenbeck 过程\n\n$$\ndX_t=-\\theta X_t\\,dt+\\sigma\\,dB_t,\\qquad \\theta>0.\n$$\n\n用积分因子 $e^{\\theta t}$，或用 Itô 公式作用于 $e^{\\theta t}X_t$，得\n\n$$\nX_t=e^{-\\theta t}x_0+\\sigma\\int_0^te^{-\\theta(t-s)}\\,dB_s.\n$$\n\n于是（$x_0$ 确定时）$E X_t=e^{-\\theta t}x_0$，$\\operatorname{Var}(X_t)=\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t})$；当 $t\\to\\infty$ 时分布收敛到 $N(0,\\frac{\\sigma^2}{2\\theta})$。OU 过程是均值回复的典型模型：偏离越大，回拉越强；它是 Gauss–Markov 过程，常用于利率、温度、速度等有回复倾向的量。若 $X_0$ 随机且与 $B$ 独立，方差还要加上 $e^{-2\\theta t}\\operatorname{Var}(X_0)$。\n\n### 生成元、Girsanov 与 Black–Scholes 预览\n\n对扩散 $dX=b(t,X)dt+\\sigma(t,X)dB$，其无穷小生成元作用于光滑函数 $f$：\n\n$$\n\\mathcal L_tf=b\\,f_x+\\frac12\\sigma^2f_{xx}.\n$$\n\n由 Itô 公式，$f(t,X_t)-\\int_0^t(\\partial_s+\\mathcal L_s)f(s,X_s)\\,ds$ 是局部鞅；取 $f(x)=x$ 与 $f(x)=x^2$ 即可得到漂移与二阶矩的 ODE。Feynman–Kac 公式把抛物型 PDE 的解写成扩散路径的期望：例如 $u(t,x)=E_{t,x}[e^{-r(T-t)}g(X_T)]$ 在适当条件下满足 $\\partial_tu+\\mathcal Lu-ru=0$、$u(T,x)=g(x)$。这桥接了 SDE、PDE 与数值方法（有限差分、蒙特卡洛）。\n\n**Girsanov 定理**描述漂移的测度变换：若 $\\theta$ 满足 Novikov 条件，则\n\n$$\n\\frac{dQ}{dP}\\Big|_{\\mathcal F_t}=\\exp\\Big(\\int_0^t\\theta_s\\,dB_s-\\frac12\\int_0^t\\theta_s^2\\,ds\\Big)\n$$\n\n定义了一个与 $P$ 等价的概率测度 $Q$，且在 $Q$ 下 $\\tilde B_t=B_t-\\int_0^t\\theta_s\\,ds$ 是 Brown 运动。直观上，改变漂移不改变“波动结构”；这在金融中允许把真实测度下的漂移换成无风险利率。例如对 $dS=\\mu Sdt+\\sigma SdB$，取 $\\theta=(\\mu-r)/\\sigma$，在风险中性测度 $Q$ 下 $dS=rSdt+\\sigma Sd\\tilde B$。于是欧式看涨期权价格可由风险中性定价得到\n\n$$\nC=S_0\\Phi(d_1)-Ke^{-rT}\\Phi(d_2),\\quad d_1=\\frac{\\log(S_0/K)+(r+\\frac12\\sigma^2)T}{\\sigma\\sqrt T},\\quad d_2=d_1-\\sigma\\sqrt T,\n$$\n\n这正是 Black–Scholes 公式（无分红、连续交易、无摩擦、常数 $\\sigma$ 与 $r$ 等假设下）。它展示了随机分析如何把“无套利定价”变成一个可计算的期望，但**模型假设非常强**：常数波动率与实际市场的“波动率微笑”、跳跃、交易成本、流动性、离散对冲等都有偏差。Girsanov 定理也不是无条件可用：需要 Novikov 条件或等价的可积性保证，且变换后的过程要在相应滤子下保持半鞅结构；否则“换测度”可能改变鞅性。\n\n### 数值与推广\n\n- **Euler–Maruyama**：$X_{n+1}=X_n+b(t_n,X_n)h+\\sigma(t_n,X_n)\\Delta B_n$，$\\Delta B_n\\sim N(0,h)$。对一般 Lipschitz 系数，强收敛阶为 $1/2$、弱收敛阶为 $1$；对加性噪声（$\\sigma$ 不依赖 $X$）强收敛阶可提高到 $1$。**Milstein 方法**加入 $\\frac12\\sigma\\sigma'(\\Delta B_n^2-h)$，对光滑乘性噪声达到强收敛阶 $1$。\n- **蒙特卡洛**：用 $N$ 条路径估计期望，标准误按 $N^{-1/2}$ 下降；误差有两个来源：时间离散偏差（由强/弱收敛阶控制）与采样方差（由路径数控制）。路径数增加到 100 倍，标准误只降到 $1/10$；因此方差缩减（对偶变量、重要性采样、控制变量）很重要。\n- **跳跃与 Lévy 过程**：Poisson 驱动的 SDE 可以描述跳跃风险（如 $dX=b\\,dt+\\sigma\\,dB+dJ$，$J$ 为复合 Poisson 跳）；更一般的 Lévy 过程允许无穷活动的小跳。它们能解释 Black–Scholes 难以覆盖的厚尾与跳跃现象，但参数估计、数值模拟与套利定价都更复杂。\n- **高维与路径依赖**：多维 Brown 运动、相关噪声、随机波动率模型（如 Heston）、带延迟或反射的 SDE、倒向随机微分方程（BSDE）等，都是本课之外的专门方向。\n\n## 常见误区与适用边界\n\n- **“Brown 运动是可导的，只是导数随机”**：样本路径几乎处处不可微；形式上的“白噪声”不是普通随机变量，而是广义过程。二次变差 $[B]_t=t$ 与路径不可微性是同一件事的两个侧面。\n- **“Itô 积分就是逐条路径的 Riemann–Stieltjes 积分”**：不是。它是 $L^2$（或局部化意义下）的极限；换取值点会改变结果，需用 Stratonovich 或 Itô 的约定来区分。计算时不要漏掉 Itô 公式中的 $\\frac12f_{xx}\\,dt$ 项。\n- **“Itô 与 Stratonovich 只是记号差异”**：二者数值不同，且转换时 SDE 的漂移要修正 $\\frac12\\sigma'\\sigma$；混用会导致错误的模型与定价。\n- **“Girsanov 可以随意改变漂移而不付代价”**：需要 Novikov 条件（或等价条件）与适当的滤子/可积性；否则指数鞅可能只是严格局部鞅，测度变换不成立。\n- **“Black–Scholes 给出资产的‘真实价格’”**：它是在一组理想化假设下、通过无套利复制得到的模型价格；波动率微笑、跳跃、交易成本、流动性、模型风险与参数不确定性都会使实际价格偏离。把它当作精确真理会低估风险。\n- **“Euler 方法的强收敛阶总是 1/2，所以取小步长就行”**：强收敛阶描述路径平均误差，弱收敛阶描述期望的误差；两者不同，且步长受计算成本限制。对高维、刚性、跳跃或路径依赖问题，需要更合适的方法与误差控制。\n\n连续时间随机分析是现代概率、金融数学、统计物理与工程控制共同的语言。本课只给出 Brown 运动、Itô 积分与几个核心 SDE 的入口；真正掌握它需要配合教材做大量计算（尤其是 Itô 公式、Girsanov 与 SDE 解的存在唯一性证明），并清楚每个结论背后的滤子、可积性与模型假设。",
      "checks": [
        {
          "type": "single",
          "question": "下列哪个过程是关于 Brown 运动自然滤子的鞅？",
          "options": [
            "A. $B_t^2$",
            "B. $B_t^2-t$",
            "C. $B_t^3$",
            "D. $tB_t$"
          ],
          "answer": 1,
          "explanation": "由 Itô 公式，$dB_t^2=2B_t\\,dB_t+dt$，故 $E[B_t^2\\mid\\mathcal{F}_s]=B_s^2+(t-s)$，$B_t^2$ 不是鞅，而 $B_t^2-t$ 是鞅。$B_t^3$ 的漂移为 $3B_t$，$tB_t$ 的条件期望为 $tB_s\\ne sB_s$，都不是鞅。",
          "id": "stochastic-processes-2--check-1"
        },
        {
          "type": "multiple",
          "question": "关于标准 Brown 运动 $B$，以下哪些说法正确？",
          "options": [
            "A. 样本路径几乎处处连续",
            "B. 样本路径几乎处处可微",
            "C. 具有独立增量与平稳增量",
            "D. 二次变差 $[B]_t=t$",
            "E. 对 $t>s$，$B_t-B_s\\sim N(0,t-s)$"
          ],
          "answer": [
            0,
            2,
            3,
            4
          ],
          "explanation": "A、C、D、E 是标准 Brown 运动的基本性质。B 错：Brown 运动的样本路径几乎处处无处可微，且在任意区间上总变差为无穷大；其二次变差为 $t$。",
          "id": "stochastic-processes-2--check-2"
        },
        {
          "type": "input",
          "question": "设 $B$ 为标准 Brown 运动。求 $E[B_1^4]$。",
          "accepted": [
            "3",
            "3.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "由 Itô 公式 $d(B_t^4)=4B_t^3\\,dB_t+6B_t^2\\,dt$。取期望得 $E[B_t^4]=6\\int_0^tE[B_s^2]\\,ds=6\\int_0^ts\\,ds=3t^2$。取 $t=1$ 得 $3$。",
          "id": "stochastic-processes-2--check-3"
        },
        {
          "type": "single",
          "question": "设 $S$ 满足 $dS_t=\\mu S_t\\,dt+\\sigma S_t\\,dB_t$，$S_0>0$。则 $S_t$ 的解为：",
          "options": [
            "A. $S_0\\exp(\\mu t+\\sigma B_t)$",
            "B. $S_0\\exp\\big((\\mu-\\frac12\\sigma^2)t+\\sigma B_t\\big)$",
            "C. $S_0\\exp\\big((\\mu+\\frac12\\sigma^2)t+\\sigma B_t\\big)$",
            "D. $S_0(1+\\mu t+\\sigma B_t)$"
          ],
          "answer": 1,
          "explanation": "令 $Y=\\log S$，Itô 公式给出 $dY=(\\mu-\\frac12\\sigma^2)dt+\\sigma dB$，积分得 $S_t=S_0\\exp((\\mu-\\frac12\\sigma^2)t+\\sigma B_t)$。若漏掉 Itô 修正项会得到 A；C 的漂移符号与实际相反；D 不满足 SDE。",
          "id": "stochastic-processes-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $B$ 为标准 Brown 运动。(1) 用 Itô 公式证明 $B_t^3=3\\int_0^tB_s^2\\,dB_s+3\\int_0^tB_s\\,ds$；(2) 证明 $E[B_t^3]=0$；(3) 用 Itô 公式证明 $E[B_t^6]=15t^3$。",
          "hint": "对 $f(x)=x^3$ 与 $f(x)=x^6$ 用 Itô 公式；$\\int_0^tB_s^2\\,dB_s$ 与 $\\int_0^tB_s^5\\,dB_s$ 是鞅，期望为 $0$；可用 $E[B_s^4]=3s^2$。",
          "solution": "(1) $f(x)=x^3$，$f'(x)=3x^2$，$f''(x)=6x$。Itô 公式给出 $d(B_t^3)=3B_t^2\\,dB_t+\\frac12\\cdot6B_t\\,dt=3B_t^2\\,dB_t+3B_t\\,dt$，积分即得 $B_t^3=3\\int_0^tB_s^2\\,dB_s+3\\int_0^tB_s\\,ds$。(2) 因为 $E\\int_0^tB_s^4\\,ds<\\infty$，$\\int_0^tB_s^2\\,dB_s$ 是鞅，期望为 $0$；又 $E[B_s]=0$，所以 $E[B_t^3]=3\\int_0^tE[B_s]\\,ds=0$。也可由对称性 $B_t\\stackrel{d}{=}-B_t$ 直接得到。(3) $f(x)=x^6$，$f'(x)=6x^5$，$f''(x)=30x^4$，故 $d(B_t^6)=6B_t^5\\,dB_t+15B_t^4\\,dt$。取期望，积分项的期望为 $0$，得 $E[B_t^6]=15\\int_0^tE[B_s^4]\\,ds$。由 $d(B_s^4)=4B_s^3\\,dB_s+6B_s^2\\,ds$ 取期望得 $E[B_s^4]=6\\int_0^sE[B_u^2]\\,du=6\\int_0^su\\,du=3s^2$。所以 $E[B_t^6]=15\\int_0^t3s^2\\,ds=45\\cdot\\frac{t^3}{3}=15t^3$。这与标准正态的六阶矩 $15t^3$（$(0,t)$ 分布）一致，说明 Itô 计算与分布计算相互印证。",
          "id": "stochastic-processes-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $X$ 满足 $dX_t=-\\theta X_t\\,dt+\\sigma\\,dB_t$，$X_0=x_0$ 为常数，$\\theta>0$。(1) 令 $Y_t=e^{\\theta t}X_t$，用 Itô 公式求 $X_t$ 的显式解；(2) 求 $E X_t$ 与 $\\operatorname{Var}(X_t)$；(3) 求 $t\\to\\infty$ 时的极限分布，并说明“均值回复”的含义；(4) 求 $t\\ge s$ 时的 $\\operatorname{Cov}(X_s,X_t)$。",
          "hint": "$d(e^{\\theta t}X_t)=e^{\\theta t}(dX_t+\\theta X_t\\,dt)=e^{\\theta t}\\sigma\\,dB_t$；Itô 等距给出方差；$X_t=e^{-\\theta(t-s)}X_s+\\sigma\\int_s^te^{-\\theta(t-u)}dB_u$，后者与 $\\mathcal{F}_s$ 独立。",
          "solution": "(1) 由乘积法则（$e^{\\theta t}$ 是有限变差函数），$d(e^{\\theta t}X_t)=\\theta e^{\\theta t}X_t\\,dt+e^{\\theta t}dX_t=e^{\\theta t}\\sigma\\,dB_t$。积分得 $e^{\\theta t}X_t=x_0+\\sigma\\int_0^te^{\\theta s}\\,dB_s$，所以 $X_t=e^{-\\theta t}x_0+\\sigma\\int_0^te^{-\\theta(t-s)}\\,dB_s$。(2) 随机积分是均值为 $0$ 的鞅，故 $E X_t=e^{-\\theta t}x_0$。由 Itô 等距，$\\operatorname{Var}(X_t)=\\sigma^2\\int_0^te^{-2\\theta(t-s)}\\,ds=\\frac{\\sigma^2}{2\\theta}(1-e^{-2\\theta t})$。(3) 当 $t\\to\\infty$ 时 $E X_t\\to0$，$\\operatorname{Var}(X_t)\\to\\sigma^2/(2\\theta)$；$X_t$ 是 Gauss 过程（随机积分的极限），故 $X_t\\xrightarrow{d}N(0,\\frac{\\sigma^2}{2\\theta})$。均值回复指漂移 $-\\theta X$ 把 $X$ 拉回 $0$：$X>0$ 时有负漂移，$X<0$ 时有正漂移；但噪声持续注入，过程不会停在 $0$，而是趋于一个非退化的平稳分布。(4) 对 $t\\ge s$，把解从 $s$ 写起：$X_t=e^{-\\theta(t-s)}X_s+\\sigma\\int_s^te^{-\\theta(t-u)}\\,dB_u$。第二项与 $\\mathcal{F}_s$ 独立、均值为 $0$，故 $\\operatorname{Cov}(X_s,X_t)=e^{-\\theta(t-s)}\\operatorname{Var}(X_s)=\\frac{\\sigma^2}{2\\theta}e^{-\\theta(t-s)}(1-e^{-2\\theta s})$。若 $X_0$ 本身是平稳分布 $N(0,\\sigma^2/(2\\theta))$ 且与 $B$ 独立，则协方差简化为 $\\frac{\\sigma^2}{2\\theta}e^{-\\theta(t-s)}$。",
          "id": "stochastic-processes-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $dS_t=\\mu S_t\\,dt+\\sigma S_t\\,dB_t$，$S_0>0$。(1) 用 Itô 公式作用于 $\\log S_t$ 求 $S_t$ 的显式解；(2) 求 $E S_t$、$\\operatorname{Var}(S_t)$ 与 $S_t$ 的中位数；(3) 取 $\\mu=0.08$、$\\sigma=0.2$、$t=1$（年），计算 $E S_1/S_0$、中位数 $S_1/S_0$ 与标准差 $\\operatorname{SD}(S_1)/S_0$；(4) 解释“波动拖累”，为什么均值大于中位数。",
          "hint": "$d(\\log S)=\\frac1S dS-\\frac{1}{2S^2}d[S]$，$d[S]_t=\\sigma^2S_t^2\\,dt$；$E S_t=S_0e^{\\mu t}$；$E S_t^2=S_0^2e^{(2\\mu+\\sigma^2)t}$；中位数为 $S_0e^{(\\mu-\\frac12\\sigma^2)t}$。",
          "solution": "(1) $Y=\\log S$，$f'(S)=1/S$，$f''(S)=-1/S^2$。由 Itô 公式，$dY=\\frac1S dS+\\frac12(-\\frac1{S^2})d[S]=\\frac1S(\\mu Sdt+\\sigma SdB)-\\frac12\\frac1{S^2}\\sigma^2S^2dt=(\\mu-\\frac12\\sigma^2)dt+\\sigma dB$。积分得 $S_t=S_0\\exp((\\mu-\\frac12\\sigma^2)t+\\sigma B_t)$。(2) $S_t$ 是对数正态：$E S_t=S_0e^{\\mu t}$。由 $S_t^2=S_0^2\\exp((2\\mu-\\sigma^2)t+2\\sigma B_t)$ 且 $E e^{2\\sigma B_t}=e^{2\\sigma^2t}$，得 $E S_t^2=S_0^2e^{(2\\mu+\\sigma^2)t}$，故 $\\operatorname{Var}(S_t)=S_0^2e^{2\\mu t}(e^{\\sigma^2t}-1)$。$\\log S_t$ 的均值为 $\\log S_0+(\\mu-\\frac12\\sigma^2)t$，故 $S_t$ 的中位数为 $S_0e^{(\\mu-\\frac12\\sigma^2)t}$。(3) $\\mu=0.08$，$\\sigma=0.2$，$t=1$：$E S_1/S_0=e^{0.08}\\approx1.0833$，中位数 $=e^{0.08-0.02}=e^{0.06}\\approx1.0618$，$\\operatorname{Var}(S_1)/S_0^2=e^{0.16}(e^{0.04}-1)\\approx1.1735\\times0.04081\\approx0.0479$，标准差约为 $0.2188$。也就是说，期望收益约 $8.3\\%$，但典型（中位）路径只增长约 $6.2\\%$，波动带来的不确定性约 $22\\%$。(4) 因为 $e^{\\sigma B_t-\\frac12\\sigma^2t}$ 的期望为 $1$ 而中位数为 $e^{-\\frac12\\sigma^2t}<1$，$S_t$ 的分布右偏：少数大涨的路径拉高了均值，多数路径的增长率更接近 $\\mu-\\frac12\\sigma^2$。这就是波动拖累：波动越大，$\\mu-\\frac12\\sigma^2$ 与 $\\mu$ 的差距越大，均值与中位数的差距也越大。它不意味着 $E S_t$ 算错了，而是提醒我们：谈论“平均收益”时要区分算术平均与典型路径（几何平均），并关注风险与分布。",
          "id": "stochastic-processes-2--exercise-3"
        }
      ],
      "takeaways": [
        "Brown 运动具有连续路径、独立平稳 Gaussian 增量与二次变差 $[B]_t=t$，路径几乎处处不可微、总变差无穷。",
        "Itô 积分是 $L^2$ 极限且取左端点；$(dB)^2=dt$ 导致 Itô 公式多出 $\\frac12f_{xx}\\,dt$ 项，随机积分是鞅、其二次变差为 $\\int H^2ds$。",
        "Stratonovich 积分保持经典链式法则，但与 Itô 积分相差 $\\frac12\\sigma'\\sigma$ 的漂移修正；建模时必须在两种约定间保持一致的转换。",
        "几何 Brown 运动 $S_t=S_0e^{(\\mu-\\frac12\\sigma^2)t+\\sigma B_t}$ 是对数正态的，均值增长 $\\mu$、中位数增长 $\\mu-\\frac12\\sigma^2$；OU 过程是均值回复的 Gauss–Markov 过程。",
        "Girsanov 定理需要 Novikov 型条件；Black–Scholes 是理想化模型下的定价公式，常数波动率、连续交易、无摩擦等假设在现实中会被打破。"
      ],
      "furtherReading": [
        {
          "title": "Stochastic Differential Equations: An Introduction with Applications",
          "author": "Bernt Øksendal",
          "note": "SDE 的经典入门教材，Brown 运动、Itô 积分、Itô 公式、Girsanov 定理与随机控制都以清晰的动机展开，适合作为本课后的第一本系统读物。"
        },
        {
          "title": "Brownian Motion and Stochastic Calculus",
          "author": "Ioannis Karatzas, Steven E. Shreve",
          "note": "连续时间随机分析的权威研究生教材；鞅、Brown 运动、Itô 积分与 Girsanov 的理论条件非常完整，适合查阅严格证明。"
        },
        {
          "title": "Brownian Motion",
          "author": "Peter Mörters, Yuval Peres",
          "note": "专注于 Brown 运动本身的性质、构造与路径行为，反射原理、首达时间与二次变差等内容有直观而严谨的处理。"
        }
      ]
    },
    {
      "id": "modeling-1",
      "courseId": "mathematical-modeling",
      "order": 1,
      "title": "从现实到数学：建模流程与综合案例",
      "summary": "以建模循环为主线，用量纲分析、假设管理与敏感性分析训练建模全流程，并用 SIR 传染病模型与 Logistic 增长完整演示从问题界定到检验修正的案例。",
      "estimatedMinutes": 60,
      "objectives": [
        "按“问题—假设—变量—模型—求解—检验—报告”流程组织一个建模问题。",
        "进行基本量纲分析，检查模型方程的单位一致性并推断依赖关系。",
        "建立 SIR 模型，推导基本再生数、峰值条件、最终规模方程与群体免疫阈值。",
        "用早期增长率或最终规模估计参数，说明可识别性与数据质量的影响。",
        "设计校准/验证分离、敏感性与不确定性分析，并诚实报告模型局限。"
      ],
      "content": "## 建模是一种有目的的简化\n\n数学建模不是把现实“翻译”成尽可能复杂的方程，而是围绕一个明确的问题，构造一个**足够简单、又能回答该问题**的数学结构。统计学家 George Box 有一句被广泛引用的话：所有模型都是错的，但有些是有用的。这里的“错”指模型必然省略了现实的细节；“有用”则取决于它是否在声称的范围内给出了可靠的结论，以及我们是否清楚它的适用边界。\n\n一个完整的建模循环通常包括七步：\n\n1. **界定问题**：要回答什么？预测、解释、比较方案，还是估计风险？目标决定了模型该多复杂、要输出什么。\n2. **明确假设**：哪些因素保留、哪些忽略？假设要可检验、可讨论，而不是隐藏在手稿里。\n3. **定义变量与参数**：写清含义、单位与取值范围。\n4. **建立关系**：用方程、概率分布、算法或图示把变量联系起来；优先选择最简单的可行结构。\n5. **求解与分析**：解析解、数值解、模拟、定性分析（平衡点、稳定性、阈值）；同时检查量纲与极限情形。\n6. **检验与修正**：用数据校准参数，用独立数据验证；做敏感性分析、残差分析与不确定性量化；若系统性偏差明显，回到假设。\n7. **沟通与局限**：报告假设、参数来源、不确定性、适用条件与失败模式；区分“情景分析”与“预测”。\n\n**量纲分析**是第 3–4 步的廉价保险。物理量有基本量纲（长度 $L$、时间 $T$、质量 $M$ 等）；方程两边量纲必须一致，指数、对数的自变量必须无量纲。若一个物理关系只涉及 $n$ 个有量纲的量，而这些量的量纲矩阵秩为 $r$，则最多有 $n-r$ 个独立的无量纲组合，这给出了关系的强约束。例如单摆周期 $T$ 若只依赖摆长 $L$ 与重力加速度 $g$（假设与小角度和质量无关），量纲分析给出 $T=C\\sqrt{L/g}$，其中 $C$ 是一个无量纲常数，只能由力学分析或实验确定。量纲分析不能替代动力学，但能排除大量错误形式、检验结果是否合理。\n\n建模问题还可分为：确定性与随机性、静态与动态、连续与离散。选择取决于问题：预测大规模人口趋势时，确定性微分方程可能足够；研究小规模暴发、稀有事件或个体异质性时，随机模型更合适；当数据只在离散时间采集时，差分方程或状态空间模型更自然。\n\n## 完整案例：SIR 传染病模型\n\n### 第一步：界定问题\n\n某封闭社区有 $N=1000$ 人，最初有 $1$ 名感染者，其余易感。假设不采取干预。我们想回答：\n\n- 疫情最终会感染多大比例的人？\n- 感染人数峰值大约是多少？\n- 需要多高的疫苗接种率（假设疫苗完全有效）才能阻断传播？\n- 如果改变传染率或平均传染期，结论会怎样变化？\n\n目标不是给出精确到个人的预测，而是理解传播机制与关键参数的作用，为情景比较提供依据。\n\n### 第二步：假设与变量\n\n模型假设：\n\n1. 人口封闭，$N$ 保持常数（忽略出生、死亡与迁移）。\n2. 人群充分混合，任意感染者与任意易感者接触的机会相同。\n3. 接触导致的感染率与 $S$、$I$ 的乘积成正比（质量作用律），比例系数为 $\\beta>0$，单位为“时间的倒数”。\n4. 感染者以恒定速率 $\\gamma>0$ 康复并获得永久免疫；平均传染期为 $1/\\gamma$。\n5. 没有潜伏期、没有年龄结构、没有行为变化、没有干预，参数不随时间变化。\n6. 不考虑随机性，用确定性近似描述大数意义上的平均行为。\n\n这些假设都是可讨论的边界：例如“没有潜伏期”在流感、新冠等疾病中显然过强，后面需要扩展为 SEIR；“充分混合”忽略空间与社交网络；“参数不变”忽略干预与行为反馈。\n\n变量：$S(t)$ 易感人数，$I(t)$ 感染人数，$R(t)$ 康复（免疫）人数，单位都是“人”；$N=S+I+R$。参数：$\\beta$ 与 $\\gamma$，单位都是时间$^{-1}$（若采用不除以 $N$ 的写法 $\\beta SI$，$\\beta$ 会带 $N^{-1}$ 的量纲；本课统一采用标准形式 $\\beta SI/N$，以免混淆）。\n\n### 第三步：建立方程\n\n$$\n\\frac{dS}{dt}=-\\beta\\frac{SI}{N},\\qquad\n\\frac{dI}{dt}=\\beta\\frac{SI}{N}-\\gamma I,\\qquad\n\\frac{dR}{dt}=\\gamma I.\n$$\n\n第一式表示易感者被感染的速率；第二式表示感染者由新感染补充、以 $\\gamma$ 的速率离开；第三式表示康复者累积。三式相加得 $d(S+I+R)/dt=0$，与 $N$ 为常数一致。初始条件取 $S(0)=999$、$I(0)=1$、$R(0)=0$。\n\n归一化 $s=S/N$、$i=I/N$、$r=R/N$，得到\n\n$$\n\\frac{ds}{dt}=-\\beta si,\\qquad\n\\frac{di}{dt}=(\\beta s-\\gamma)i,\\qquad\n\\frac{dr}{dt}=\\gamma i.\n$$\n\n量纲检查：$s,i,r$ 无量纲，$\\beta s$ 与 $\\gamma$ 的量纲都是时间$^{-1}$，方程两边一致。定义\n\n$$\n\\mathcal R_0=\\frac{\\beta}{\\gamma},\n$$\n\n它是**基本再生数**：在完全易感的人群中，一个感染者在平均传染期内平均能传染的人数。在本模型中 $\\mathcal R_0$ 无量纲。注意 $\\mathcal R_0$ 是**模型与情境相关的量**，不是病原体的固有常数：接触率、人群行为、年龄结构、防疫措施都会改变它。\n\n### 第四步：求解与分析\n\n**早期增长**：疫情初期 $s\\approx1$，$di/dt\\approx(\\beta-\\gamma)i$，故 $i(t)\\approx i(0)e^{rt}$，$r=\\beta-\\gamma=\\gamma(\\mathcal R_0-1)$。$\\mathcal R_0>1$ 时感染人数指数增长，$\\mathcal R_0<1$ 时下降。若观察到病例数每 $T_d$ 天翻倍，则 $r=\\ln2/T_d$，于是\n\n$$\n\\mathcal R_0=1+\\frac{r}{\\gamma}.\n$$\n\n**峰值条件**：$\\frac{di}{dt}=0$ 当且仅当 $s=1/\\mathcal R_0$（或 $i=0$）。当 $\\mathcal R_0>1$ 且初始 $s>1/\\mathcal R_0$ 时，感染人数先上升，直到易感比例降到 $1/\\mathcal R_0$，之后下降。峰值高度可由下面的不变量计算。\n\n**不变量与最终规模**：由 $di/ds=-1+1/(\\mathcal R_0s)$ 积分得\n\n$$\ni(s)=i(0)+\\big(s(0)-s\\big)+\\frac1{\\mathcal R_0}\\ln\\frac{s}{s(0)}.\n$$\n\n当 $t\\to\\infty$ 时 $i\\to0$，设最终易感比例为 $s_\\infty$，并记最终感染比例 $z=1-s_\\infty$（$s(0)\\approx1$、$i(0)\\approx0$），得到**最终规模方程**\n\n$$\nz=1-e^{-\\mathcal R_0z}.\n$$\n\n这是一个超越方程，除 $z=0$ 外还有唯一正解（当 $\\mathcal R_0>1$）。它表明：即使 $\\mathcal R_0$ 只略大于 $1$，也可能有相当比例的最终感染；而 $\\mathcal R_0$ 较大时，最终规模会接近 $1$。\n\n**群体免疫阈值**：若疫苗完全有效、接种比例为 $v$，则易感比例降为 $1-v$，有效再生数为 $\\mathcal R_0(1-v)$。要让其小于 $1$，需要\n\n$$\nv>1-\\frac1{\\mathcal R_0}.\n$$\n\n例如 $\\mathcal R_0=2.5$ 时，阈值是 $60\\%$。注意这是“完美疫苗 + 均匀混合”下的模型阈值，不是现实中的精确数字；疫苗有效性、传播异质性、免疫持续时间都会改变它。\n\n**数值情景**：取 $\\beta=0.5\\ \\text{天}^{-1}$、$\\gamma=0.2\\ \\text{天}^{-1}$，则 $\\mathcal R_0=2.5$，平均传染期 $5$ 天，早期增长率 $r=0.3\\ \\text{天}^{-1}$，翻倍时间约 $2.31$ 天。由不变量，峰值出现在 $s=1/2.5=0.4$ 时：\n\n$$\nI_{\\text{peak}}\\approx1+1000(0.999-0.4)+\\frac{1000}{2.5}\\ln\\frac{0.4}{0.999}\\approx234,\n$$\n\n即峰值约 $234$ 人（占总人口 $23.4\\%$）。最终规模方程 $z=1-e^{-2.5z}$ 的正解约为 $z\\approx0.893$，即约 $89.3\\%$ 的人最终被感染，最终易感者约 $107$ 人；群体免疫阈值约 $60\\%$，最终感染比例高于阈值，这就是“超调”（overshoot）：感染在越过阈值后仍会持续一段时间。若 $\\mathcal R_0=1.5$，可算得 $z\\approx0.583$、阈值约 $33\\%$；若 $\\mathcal R_0=3$，则 $z\\approx0.941$、阈值约 $67\\%$。$\\mathcal R_0$ 的小变化会显著改变最终规模与所需接种率，因此参数估计的误差必须被认真对待。\n\n**干预的含义**：降低 $\\beta$（减少接触、口罩、通风）或缩短平均传染期（早发现、早隔离）都能降低 $\\mathcal R_0$；疫苗则降低 $s(0)$。但 $\\mathcal R_0$ 是模型内的综合量，现实干预会改变接触网络与行为，可能使参数随时间变化，需要动态模型。\n\n### 第五步：用数据检验与修正\n\n模型本身不是数据拟合的终点。可做的检验包括：\n\n- **早期拟合**：用疫情早期的对数病例数对时间做回归，估计 $r$；但早期数据少、报告延迟、检测能力变化会带来偏差。\n- **参数可识别性**：早期增长率只给出 $r=\\beta-\\gamma$；要分别估计 $\\beta$ 与 $\\gamma$，还需要关于平均传染期（代际间隔）的独立信息。仅凭一条早期曲线，$\\beta$ 与 $\\gamma$ 不能同时唯一确定。用最终规模或血清学调查可给出 $\\mathcal R_0$ 的另一估计：由 $z=1-e^{-\\mathcal R_0z}$ 反解 $\\mathcal R_0=-\\ln(1-z)/z$；两种估计的差异可以提示模型假设有问题。\n- **校准与验证分离**：用一部分数据（或早期数据）校准参数，在另一段时间、另一地区或独立血清学数据上验证。若模型在验证集上系统性高估或低估，应检查报告率、潜伏期、年龄结构与行为变化。\n- **随机模拟**：确定性模型给出的是“平均轨迹”；在感染人数很少时，随机性会导致早期灭绝。例如 $\\mathcal R_0>1$ 时，从一个感染者开始的随机疫情仍可能因首代传播失败而消失；确定性模型无法刻画这种概率。可用分支过程或随机 SIR 模拟评估“暴发概率”和“峰值分布”。\n- **敏感性分析**：对 $\\beta,\\gamma$、初始感染数、报告率、疫苗有效性做局部（弹性系数）与全局（如 Latin hypercube 采样）分析，报告哪些参数最影响输出。参数的不确定性与模型的“结构性不确定性”要分开讨论。\n\n**修正方向**：加入潜伏期得到 SEIR；按年龄分层、按接触网络建模；让 $\\beta$ 随行为与干预变化；加入免疫衰减、重复感染、疫苗接种；对报告人数加观测模型（延迟、漏报、无症状比例）。每增加一层结构都需要新数据与新参数，必须权衡可识别性与预测收益。\n\n### 第六步：报告与局限\n\n一份合格的建模报告应包含：问题与目标、假设清单、变量与单位、方程推导、参数来源与校准方法、求解方法与数值误差、验证结果、敏感性/不确定性分析、情景对比、局限与失败模式、代码与数据以便复现。**不要把“拟合得好”当成“预测得准”**，也不要把单个确定性轨迹当成确定的未来；合理的做法是给出带不确定性区间的情景，并说明在什么条件下结论会反转。\n\n本案例的局限包括：封闭人口与均匀混合、恒定参数、无潜伏期、永久免疫、确定性近似、未考虑年龄与空间结构、未建模检测与报告过程。这些限制不使模型“无用”，但决定了它的结论只能作为机制性理解与情景比较的起点。\n\n## 第二个短案例：Logistic 增长与模型修正\n\n最简单的种群模型是 Malthus 方程 $N'=rN$，其解为指数增长 $N(t)=N_0e^{rt}$。它适合短期、资源充足的情形，却无法描述长期饱和。引入密度制约后得到 Logistic 方程\n\n$$\n\\frac{dN}{dt}=rN\\Big(1-\\frac NK\\Big),\n$$\n\n其中 $r>0$ 是内禀增长率（时间$^{-1}$），$K>0$ 是环境容纳量（与 $N$ 同单位）。令 $x=N/K$，方程化为 $\\dot x=rx(1-x)$，说明 $K$ 只是尺度：$N/K$ 无量纲。平衡点为 $N=0$（不稳定）与 $N=K$（稳定）；解为\n\n$$\nN(t)=\\frac{K}{1+\\big(\\frac{K-N_0}{N_0}\\big)e^{-rt}},\n$$\n\n当 $N_0<K$ 时曲线呈“S”形，在 $N=K/2$ 处增长最快（拐点）。参数 $r$、$K$ 可以从观测数据估计，但模型假设“单位个体的增长率随密度线性下降、环境不变、无时滞、无随机性、无年龄结构”；这些假设在现实中常常不成立。于是模型可能被修正为：加入 Allee 效应（低密度时增长更慢，出现阈值）、加入时滞（资源恢复与繁殖延迟，导致振荡）、加入环境随机性（随机 Logistic 或状态空间模型）、按年龄/阶段结构细分。修正不是“越复杂越好”，而是针对验证中发现的系统性偏差，并确保新参数可估计。\n\n## 常见误区与适用边界\n\n- **“模型越复杂越准确”**：复杂模型参数更多、更易过拟合、可识别性更差；应选能回答目标问题的最简模型，并在验证中检验它是否足够。\n- **“拟合历史数据好就能预测未来”**：拟合优度不等于外推能力；结构变化、参数漂移、未观测的混杂因素都会让历史关系失效。必须用独立数据验证，并报告不确定性。\n- **“$\\mathcal R_0$ 是固定的病原体属性”**：$\\mathcal R_0$ 依赖人群接触模式、行为、年龄结构与模型定义；同一病原体在不同情境下可有不同 $\\mathcal R_0$。\n- **“确定性模型给出必然结局”**：确定性模型描述平均或大数近似；小规模、早期、临界附近的情形需要随机模型，暴发可能因随机性而消失或延迟。\n- **“敏感性分析就是给出误差棒”**：敏感性分析研究输出对参数/假设的依赖；不确定性量化还涉及参数估计误差、模型结构误差与观测误差。二者要分别说明。\n- **“量纲分析能决定一切”**：量纲分析只能排除不可能的依赖形式，不能给出无量纲函数的具体形状；它需要与动力学、实验或数据结合。\n- **“数据多就一定能拟合出所有参数”**：参数可识别性取决于模型结构与观测方式；潜伏期、报告率、传染率等可能相互混淆，需要额外信息或实验设计。\n\n数学建模的核心能力不是记住某个模型，而是：把问题说清楚、把假设摆到桌面上、把数学推导做严格、把结果放回数据与不确定性中检验。完整的建模报告应当让读者看清：在什么假设下，结论成立；在什么条件下，结论会失效。",
      "checks": [
        {
          "type": "input",
          "question": "在 SIR 模型中，若传染率参数 $\\beta=0.4\\ \\text{天}^{-1}$，康复率 $\\gamma=0.2\\ \\text{天}^{-1}$，求基本再生数 $\\mathcal R_0$。",
          "accepted": [
            "2",
            "2.0"
          ],
          "placeholder": "输入一个数",
          "explanation": "在标准 SIR 形式 $dI/dt=\\beta SI/N-\\gamma I$ 中，$\\mathcal R_0=\\beta/\\gamma=0.4/0.2=2$。它表示在完全易感的人群中，一个感染者在平均传染期 $1/\\gamma=5$ 天内平均传染 $2$ 人。",
          "id": "modeling-1--check-1"
        },
        {
          "type": "single",
          "question": "在均匀混合的 SIR 模型中，若 $\\mathcal R_0=3$，完美疫苗需要覆盖至少多大比例的人口才能阻断传播？",
          "options": [
            "A. $33\\%$",
            "B. $50\\%$",
            "C. $67\\%$",
            "D. $90\\%$"
          ],
          "answer": 2,
          "explanation": "接种比例 $v$ 后有效再生数为 $\\mathcal R_0(1-v)$，要求 $\\mathcal R_0(1-v)<1$，即 $v>1-1/\\mathcal R_0=1-1/3\\approx66.7\\%$。选项 $33\\%$ 对应 $1/\\mathcal R_0$，是容易混淆的量；它不是阈值。",
          "id": "modeling-1--check-2"
        },
        {
          "type": "multiple",
          "question": "下列哪些做法符合建模中“检验与报告”的良好实践？",
          "options": [
            "A. 用拟合模型参数的数据直接作为唯一验证，$R^2$ 高就说明外推可靠",
            "B. 保留一部分数据或使用另一个地区/时间段的数据做独立验证",
            "C. 对关键参数做敏感性分析，并说明哪些参数最影响结论",
            "D. 在报告中列出假设、参数来源、不确定性与适用局限",
            "E. 模型能拟合历史数据，因此一定可以准确预测未来"
          ],
          "answer": [
            1,
            2,
            3
          ],
          "explanation": "A、E 错：拟合优度不等于外推能力，结构变化、参数漂移与未观测因素都会使历史关系失效；用同一批数据既校准又“验证”会高估模型可信度。B、C、D 是标准做法：校准与验证分离、敏感性分析、透明报告假设与局限，才使建模结果可讨论、可复现。",
          "id": "modeling-1--check-3"
        },
        {
          "type": "single",
          "question": "关于基本再生数 $\\mathcal R_0$，下列说法最准确的是：",
          "options": [
            "A. $\\mathcal R_0$ 是病原体的固有常数，与人群行为无关",
            "B. $\\mathcal R_0$ 由病原体特性、人群接触模式与模型定义共同决定，不同情境下可以不同",
            "C. $\\mathcal R_0$ 等于病死率",
            "D. 只要 $\\mathcal R_0>1$，就必然发生大规模流行，无需考虑随机性"
          ],
          "answer": 1,
          "explanation": "$\\mathcal R_0$ 是在特定人群、接触模式与模型假设下定义的量；行为改变、干预、年龄结构与网络异质性都会改变它。它不是病死率；$\\mathcal R_0>1$ 时确定性模型预测增长，但随机模型允许早期灭绝，且异质性可能使实际传播低于同质混合模型的预测。",
          "id": "modeling-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "单摆的周期 $T$ 依赖摆长 $L$ 与重力加速度 $g$。假定量纲分析中质量不影响周期，且忽略摆角的影响。(1) 用量纲分析确定 $T$ 与 $L,g$ 的关系；(2) 若摆长变为原来的 $4$ 倍，周期变为原来的多少倍？(3) 说明这一结论依赖哪些假设。",
          "hint": "设 $T=C L^a g^b$，$C$ 为无量纲常数；量纲 $[T]=T$、$[L]=L$、$[g]=L T^{-2}$，比较两边的量纲指数。",
          "solution": "(1) 设 $T=C L^a g^b$，其中 $C$ 无量纲。两边量纲为 $T = L^{a+b}T^{-2b}$。比较 $T$ 的指数：$1=-2b$，故 $b=-1/2$；比较 $L$ 的指数：$0=a+b$，故 $a=1/2$。于是 $T=C\\sqrt{L/g}$，无量纲常数 $C$ 需要由动力学或实验确定（小角度单摆的 $C\\approx2\\pi$）。(2) $L\\to4L$ 时 $T\\to C\\sqrt{4L/g}=2C\\sqrt{L/g}$，周期变为 $2$ 倍。(3) 结论依赖：质量不影响周期（等效质量抵消）、摆角足够小（否则 $C$ 还依赖振幅）、重力场均匀、忽略空气阻力与摆线质量等。量纲分析只给出函数形式，不决定 $C$，也不能替代动力学推导；若振幅不可忽略，$T=\\sqrt{L/g}\\,\\phi(\\theta_0)$，其中 $\\phi$ 是无量纲振幅函数。",
          "id": "modeling-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在标准 SIR 模型中，取 $\\mathcal R_0=2.5$，$s(0)\\approx1$、$i(0)\\approx0$。记最终感染比例为 $z=1-s_\\infty$。(1) 从 $i(s)=i(0)+(s(0)-s)+\\frac1{\\mathcal R_0}\\ln\\frac{s}{s(0)}$ 出发，推导最终规模方程；(2) 用不动点迭代求 $z$（保留三位小数）；(3) 解释结果的流行病学含义，并说明 $z$ 与群体免疫阈值为何不同；(4) 若 $\\mathcal R_0=3$，估计 $z$ 的变化。",
          "hint": "最终 $i\\to0$、$s_\\infty=1-z$、$s(0)=1$；方程化为 $z=1-e^{-\\mathcal R_0z}$。迭代 $z_{k+1}=1-e^{-2.5z_k}$ 从 $z_0=0.9$ 开始。",
          "solution": "(1) 令 $t\\to\\infty$，$i_\\infty=0$，$s_\\infty=1-z$，$s(0)=1$，$i(0)=0$。代入得 $0=0+(1-(1-z))+\\frac1{\\mathcal R_0}\\ln(1-z)=z+\\frac1{\\mathcal R_0}\\ln(1-z)$，所以 $z=-\\frac1{\\mathcal R_0}\\ln(1-z)$，即 $1-z=e^{-\\mathcal R_0z}$，$z=1-e^{-\\mathcal R_0z}$。(2) 取 $\\mathcal R_0=2.5$，迭代 $z_{k+1}=1-e^{-2.5z_k}$：$z_0=0.9$；$z_1=1-e^{-2.25}\\approx0.8946$；$z_2=1-e^{-2.2365}\\approx0.8932$；$z_3\\approx0.8928$；$z_4\\approx0.8927$。收敛到 $z\\approx0.893$（约 $89.3\\%$）。(3) 含义：不干预时约 $89\\%$ 的人最终被感染，最终易感者约 $11\\%$。群体免疫阈值是 $1-1/\\mathcal R_0=60\\%$，它指把有效再生数压到 $1$ 以下所需的免疫比例，而不是最终感染比例；由于感染在越过阈值后仍会持续（超调），最终规模可以高于阈值。若用 $60\\%$ 接种率“刚好”压住传播，需要模型、疫苗有效性等假设都理想成立。(4) $\\mathcal R_0=3$ 时方程 $z=1-e^{-3z}$ 的解约为 $z\\approx0.941$（约 $94.1\\%$），群体免疫阈值升到约 $67\\%$。这显示 $\\mathcal R_0$ 的估计误差会显著影响结论；若 $\\mathcal R_0$ 从 $2.5$ 降到 $1.5$，则 $z\\approx0.583$、阈值约 $33\\%$。",
          "id": "modeling-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "某地疫情早期病例数约每 $3$ 天翻倍，平均传染期估计为 $5$ 天。假设早期增长近似指数增长、人群均匀混合，且 $\\mathcal R_0=\\beta/\\gamma$、$r=\\beta-\\gamma$。(1) 估计增长率 $r$；(2) 估计 $\\mathcal R_0$ 与群体免疫阈值；(3) 估计最终感染比例 $z$；(4) 若平均传染期实际为 $4$ 天，重新估计 $\\mathcal R_0$ 与阈值，并讨论这一敏感性；(5) 列出至少三个使该估计不可靠的因素。",
          "hint": "翻倍时间 $T_d$ 满足 $e^{rT_d}=2$，即 $r=\\ln2/T_d$；$\\gamma=1/$平均传染期；$\\mathcal R_0=1+r/\\gamma$；最终规模解 $z=1-e^{-\\mathcal R_0z}$。",
          "solution": "(1) $T_d=3$ 天，故 $r=\\ln2/3\\approx0.231\\ \\text{天}^{-1}$。(2) 平均传染期 $5$ 天，$\\gamma=0.2\\ \\text{天}^{-1}$；由 $r=\\beta-\\gamma$ 与 $\\mathcal R_0=\\beta/\\gamma$，得 $\\mathcal R_0=1+r/\\gamma=1+0.231/0.2\\approx2.155$。群体免疫阈值为 $1-1/\\mathcal R_0\\approx1-0.464=0.536$，即约 $53.6\\%$。(3) 解 $z=1-e^{-2.155z}$，数值解约为 $z\\approx0.835$（约 $83.5\\%$）；与 $\\mathcal R_0=2.5$ 时的 $89.3\\%$ 相比更低，体现 $\\mathcal R_0$ 对最终规模的影响。(4) 若平均传染期为 $4$ 天，$\\gamma=0.25$，则 $\\mathcal R_0=1+0.231/0.25\\approx1.924$，阈值 $1-1/1.924\\approx0.480$（约 $48.0\\%$）；最终规模方程给出 $z\\approx0.78$。传染期只从 $5$ 天变为 $4$ 天，$\\mathcal R_0$ 就从 $2.16$ 降到 $1.92$、阈值从 $54\\%$ 降到 $48\\%$，说明 $\\gamma$ 的估计对结论非常关键；早期增长率本身并不能分离 $\\beta$ 与 $\\gamma$。(5) 不可靠因素包括：早期病例数受检测能力、报告延迟与漏报影响，翻倍时间估计噪声大；用“病例数翻倍”代替真实感染增长，未校正无症状与未就诊；平均传染期不等于代际间隔，且随疾病阶段、隔离措施变化；均匀混合假设忽略年龄、空间、社交网络与超级传播；行为和干预会随时间改变接触率；$\\mathcal R_0$ 本身依赖情境；此外确定性模型忽略早期随机灭绝。改进方向：用独立数据估计代际间隔、结合血清学调查估计最终规模、建立带报告过程的随机模型，并做敏感性/不确定性分析。",
          "id": "modeling-1--exercise-3"
        }
      ],
      "takeaways": [
        "建模是有目的的简化：围绕问题界定假设、变量、关系与验证标准；模型的价值取决于适用边界，而非复杂度。",
        "量纲一致性是方程的必要条件；量纲分析能排除错误形式，但不能替代机制推导与实验定常数。",
        "SIR 模型的核心量是 $\\mathcal R_0=\\beta/\\gamma$：$\\mathcal R_0>1$ 时早期增长，峰值在 $s=1/\\mathcal R_0$，最终规模满足 $z=1-e^{-\\mathcal R_0z}$，群体免疫阈值为 $1-1/\\mathcal R_0$。",
        "从数据估计参数要区分可识别性：早期增长率只给出 $\\beta-\\gamma$，需要独立信息估计 $\\gamma$ 或最终规模。",
        "校准与验证分离、敏感性/不确定性分析、随机模拟与诚实报告局限，是把数学模型变成可信决策工具的必要步骤。"
      ],
      "furtherReading": [
        {
          "title": "A First Course in Mathematical Modeling",
          "author": "Frank R. Giordano, William P. Fox, Steven B. Horton",
          "note": "以建模流程为主线，包含人口、传染病、交通与优化等案例，适合配合本课练习完整的建模报告。"
        },
        {
          "title": "Mathematical Models in Biology",
          "author": "Leah Edelstein-Keshet",
          "note": "系统讲解种群、传染病与生态模型，对 SIR、Logistic、稳定性与模型修正有清晰的数学处理。"
        },
        {
          "title": "Mathematical Models in Epidemiology",
          "author": "Fred Brauer, Pauline van den Driessche, Jianhong Wu",
          "note": "传染病建模的专门教材，基本再生数、最终规模、群体免疫与更复杂的年龄/结构模型都有系统讨论。"
        }
      ]
    },
    {
      "id": "modern-topics-1",
      "courseId": "modern-topics",
      "order": 1,
      "title": "表示论、代数数论与 Riemann 几何：三条进阶路线",
      "summary": "一篇诚实的导览：以 $S_3$、$\\mathbb Z[\\sqrt{-5}]$、球面与双曲空间等具体例子，勾勒表示论、代数数论与 Riemann 几何的主线、核心定理与阅读路径，并标明深度边界。",
      "estimatedMinutes": 75,
      "objectives": [
        "解释表示、不可约表示与特征标的含义，并用 $S_3$ 的特征标表验证正交关系。",
        "说明 Dedekind 整环中理想唯一分解与元素唯一分解的区别，用 $\\mathbb Q(\\sqrt{-5})$ 计算类数。",
        "解释数域的素分解、赋值、类域论与 zeta 函数的基本角色，区分定理与猜想。",
        "陈述 Riemann 度量、Levi–Civita 联络、曲率与测地线，解释 Cartan–Hadamard、Bonnet–Myers 与 Gauss–Bonnet 的几何含义。",
        "评估三条路线的前置知识、阅读顺序与深度边界，知道本课只是导览。"
      ],
      "content": "## 一张地图，三条路\n\n这是「远望」阶段的一篇**导览**，不是一门完整课程。表示论、代数数论与 Riemann 几何各自都需要一学期的教材、大量计算与证明训练；本课的目标只是回答三个问题：它们各自在研究什么？核心对象与最值得先记住的定理是什么？如果决定深入，应该按什么路径读、读到什么程度才算入门？\n\n先给出一张粗略的地图。你在前面已经学过群与 Galois 理论、域扩张、线性代数、拓扑与微分几何；三条路分别从这里出发：\n\n- **表示论**：把抽象的对称性“线性化”，用矩阵与向量空间研究群、Lie 群与 Lie 代数。\n- **代数数论**：把整数的算术推广到数域，研究整数环、理想、赋值、类群与 zeta 函数。\n- **Riemann 几何**：在光滑流形上引入度量、联络与曲率，研究局部弯曲如何决定整体形状。\n\n三条路不是孤立的：Langlands 纲领把表示论与数论联系起来；对称空间上的调和分析把表示论与几何联系起来；算术几何则把数论、代数几何与拓扑联系起来。这些前沿联系之后会简单提到，但本课的正文只讲各自主线。**请把本课当作“选课前的地图”，而不是“学完就懂”的承诺。**\n\n## 路线一：表示论——让对称性变成线性代数\n\n### 基本定义\n\n群 $G$ 在复向量空间 $V$ 上的一个**表示**是一个群同态\n\n$$\n\\rho:G\\longrightarrow \\mathrm{GL}(V).\n$$\n\n等价地，$V$ 是一个左 $k[G]$-模（$k=\\mathbb C$），其中 $g\\cdot v=\\rho(g)v$。$\\dim V$ 称为表示的维数。最小的例子：平凡表示 $\\rho(g)=1$；一维表示就是群同态 $G\\to\\mathbb C^\\times$；正则表示在群代数 $k[G]$ 上左乘。\n\n若子空间 $W\\subseteq V$ 在所有 $\\rho(g)$ 下不变，称 $W$ 为子表示。若 $V$ 没有非平凡子表示（且 $V\\ne0$），称 $V$ **不可约**。有限维表示总可以分解为不可约表示的直和——这并非对任意群都成立，需要：\n\n> **Maschke 定理** 设 $G$ 是有限群，$k$ 是特征不整除 $|G|$ 的域（例如 $k=\\mathbb C$）。则 $G$ 的任一有限维 $k$-表示都完全可约，即同构于一族不可约表示的直和（半单性）。\n\n在复数域上，对有限群还成立 **Schur 引理**：若 $V,W$ 不可约，则 $\\operatorname{Hom}_G(V,W)$ 要么为零；要么 $V\\cong W$，且此时任何非零 $G$-同态都是同构（在 $\\mathbb C$ 上 $\\dim_{\\mathbb C}\\operatorname{Hom}_G(V,W)=1$）。特别地，若 $V=W$，则 $\\operatorname{End}_G(V)$ 中的元素都是数乘（即 $\\operatorname{End}_G(V)\\cong\\mathbb C$）。Schur 引理是“不可约表示为何像原子”的代数表述。\n\n### 特征标\n\n对有限维表示 $V$，定义**特征标** $\\chi_V(g)=\\operatorname{Tr}(\\rho(g))$。它是类函数（共轭类上取值相同），满足：\n\n- $\\chi_V(e)=\\dim V$；\n- $\\chi_{V\\oplus W}=\\chi_V+\\chi_W$，$\\chi_{V\\otimes W}=\\chi_V\\chi_W$；\n- $\\chi_{V^*}(g)=\\overline{\\chi_V(g)}$；\n- **第一正交关系**：对不可约表示 $V,W$，\n  $$\\frac1{|G|}\\sum_{g\\in G}\\chi_V(g)\\overline{\\chi_W(g)}=\\begin{cases}1,&V\\cong W,\\\\0,&V\\not\\cong W.\\end{cases}$$\n\n于是不可约特征标在类函数空间的一组标准正交基；不可约表示的个数等于共轭类的个数。**第二正交关系**给出列正交性，二者合起来足以确定有限群的特征标表。表示由其特征标唯一确定（半单情形），所以“分类表示”常常化为“计算特征标表”。\n\n**例：$S_3$** 共有 $3$ 个共轭类：$e$、$3$ 个换位、$2$ 个 $3$-轮换。有三个不可约表示：平凡表示、符号表示与二维标准表示（$S_3$ 在 $\\{(x_1,x_2,x_3):\\sum x_i=0\\}$ 上的重排表示）。特征标表为\n\n| 表示 | $e$ | $(12)$ | $(123)$ |\n| --- | --- | --- | --- |\n| 平凡 | $1$ | $1$ | $1$ |\n| 符号 | $1$ | $-1$ | $1$ |\n| 标准 | $2$ | $0$ | $-1$ |\n\n行正交性可以直接验证；例如标准表示行的平方和为 $2^2+3\\cdot0^2+2\\cdot1^2=6=|S_3|$。由于群的阶等于不可约表示维数平方和：$1^2+1^2+2^2=6$，这张表是完整的。正则表示分解为\n\n$$\n\\mathbb C[S_3]\\cong \\mathbf 1\\oplus \\mathrm{sgn}\\oplus V_{\\mathrm{std}}^{\\oplus2},\n$$\n\n其中每个不可约表示出现的重数等于它的维数；维数核对：$1+1+2\\cdot2=6$。\n\n### 从有限群到 Lie 群\n\n对紧致拓扑群也可以做表示论，核心定理是 **Peter–Weyl 定理**：$L^2(G)$ 按 Hilbert 直和分解为有限维不可约表示的矩阵系数空间，每个不可约表示在 $L^2(G)$ 中出现 $\\dim V$ 次。圆周群 $S^1$ 的不可约表示是 $e^{2\\pi inx}$（$n\\in\\mathbb Z$），Peter–Weyl 退化为 Fourier 级数。对 $SU(2)$，不可约表示 $V_n$ 的维数为 $n+1$（$n\\ge0$），其矩阵系数是 $SU(2)\\cong S^3$ 上的函数；$S^2$ 上的球谐函数则来自 $SO(3)$ 的不可约表示（等价地，$SU(2)$ 中最高权为偶数的表示在 $SO(3)$ 下的限制）。这是球面调和分析与 $SU(2)$ 表示论联系的一个经典入口。\n\nLie 群表示在单位元处的微分给出 **Lie 代数表示**。最典型的是 $\\mathfrak{sl}_2(\\mathbb C)$，由\n\n$$\nH=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix},\\quad\nE=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\quad\nF=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\n$$\n\n生成，满足 $[H,E]=2E$、$[H,F]=-2F$、$[E,F]=H$。有限维不可约表示 $V_n$（$n\\ge0$）的维数为 $n+1$，$H$ 的特征值为 $n,n-2,\\dots,-n$；这是“最高权理论”最简单的实例。把这一框架推广到一般半单 Lie 代数，得到 Cartan 子代数、根系、权与 Weyl 群；$SU(2)$ 的表示则对应量子力学中的自旋与角动量。**表示论的核心问题始终是：如何把不可约表示分类，并把任意表示分解为不可约成分？** 对有限群、紧致群与复半单 Lie 代数，这个问题都有系统的答案；对非紧致 Lie 群，则进入更深刻的分析领域。\n\n**阅读路径**：先读 Fulton–Harris 的《Representation Theory: A First Course》前几章，或 Serre 的《Linear Representations of Finite Groups》；前者含大量 $S_3$、$SU(2)$、$\\mathfrak{sl}_2$ 的例子，后者简洁严格。注意：只读不算是没有用的，至少要自己算一遍 $S_3$、$A_4$、$S_4$ 的特征标表，并验证正交关系。\n\n## 路线二：代数数论——从整数到数域\n\n### 数域、整数环与理想\n\n**数域**是 $\\mathbb Q$ 的有限扩张 $K$，次数 $n=[K:\\mathbb Q]$。$K$ 中的**代数整数**是满足某个首一整系数多项式方程的 $\\alpha\\in K$；全体代数整数构成环 $\\mathcal O_K$，它是秩为 $n$ 的自由 $\\mathbb Z$-模。例如 $\\mathcal O_{\\mathbb Q(i)}=\\mathbb Z[i]$，$\\mathcal O_{\\mathbb Q(\\sqrt{-5})}=\\mathbb Z[\\sqrt{-5}]$，而 $\\mathcal O_{\\mathbb Q(\\sqrt5)}=\\mathbb Z[\\frac{1+\\sqrt5}{2}]$（这提醒我们：$\\mathcal O_K$ 未必等于 $\\mathbb Z[\\sqrt d]$）。\n\n$\\mathcal O_K$ 是 **Dedekind 整环**：Noether 整环、整闭、每个非零素理想都是极大理想。Dedekind 整环的关键性质是：**非零理想可唯一分解为素理想之积**。但这不意味着元素唯一分解。$K=\\mathbb Q(\\sqrt{-5})$ 是经典反例：\n\n$$\n6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5}).\n$$\n\n这里 $2,3,1+\\sqrt{-5},1-\\sqrt{-5}$ 都是不可约元（用范数 $N(a+b\\sqrt{-5})=a^2+5b^2$ 可验证），且彼此不相伴（单位只有 $\\pm1$）。因此 $\\mathbb Z[\\sqrt{-5}]$ 不是唯一分解整环（UFD）。\n\n为了衡量“离 UFD 有多远”，引入**理想类群**\n\n$$\n\\mathrm{Cl}(K)=\\{\\text{分式理想}\\}/\\{\\text{主分式理想}\\}.\n$$\n\n它是有限群，阶 $h_K$ 称**类数**。对 Dedekind 整环，$h_K=1$ 当且仅当 $\\mathcal O_K$ 是 UFD。在 $\\mathbb Q(\\sqrt{-5})$ 中，令\n\n$$\n\\mathfrak p=(2,1+\\sqrt{-5}),\\qquad \\mathfrak q=(3,1+\\sqrt{-5}),\n$$\n\n则 $\\mathfrak p,\\mathfrak q$ 是素理想，且 $\\mathfrak p$ 的范数为 $2$、$\\mathfrak q$ 的范数为 $3$。直接验证 $\\mathfrak p^2=(2)$、$(3)=\\mathfrak q\\mathfrak q'$（其中 $\\mathfrak q'=(3,1-\\sqrt{-5})$），于是\n\n$$\n(6)=\\mathfrak p^2\\mathfrak q\\mathfrak q',\n$$\n\n而 $(2)=\\mathfrak p^2$、$(3)=\\mathfrak q\\mathfrak q'$、$(1+\\sqrt{-5})=\\mathfrak p\\mathfrak q$、$(1-\\sqrt{-5})=\\mathfrak p\\mathfrak q'$——元素分解不唯一，但理想分解是唯一的。$\\mathfrak p$ 不是主理想（否则存在范数为 $2$ 的元素，而 $a^2+5b^2=2$ 无整数解），所以类数大于 $1$。用 Minkowski 界可以证明所有理想类都包含范数不超过 $(4/\\pi)\\cdot\\frac{2!}{2^2}\\sqrt{20}\\approx2.85$ 的整理想，因此类群由 $\\mathfrak p$ 生成，结合 $\\mathfrak p^2=(2)$ 得 $h_K=2$。这是代数数论“用理想修复唯一分解”的最小而完整的范例。\n\n### 素分解、赋值与局部域\n\n有理素数 $p$ 在 $\\mathcal O_K$ 中如何分解？若 $\\mathcal O_K=\\mathbb Z[\\alpha]$（或 $p$ 不整除指数 $[\\mathcal O_K:\\mathbb Z[\\alpha]]$），**Dedekind–Kummer 定理**说：把 $\\alpha$ 的最小多项式模 $p$ 分解为 $\\prod \\bar f_i(x)^{e_i}$，则\n\n$$\n(p)=\\prod_i \\mathfrak p_i^{e_i},\\qquad f_i=\\deg\\bar f_i,\\qquad \\sum_i e_if_i=n.\n$$\n\n$e_i>1$ 称 $p$ **分歧**（ramified），所有 $e_i=1$ 称非分歧；所有 $e_i=f_i=1$ 称**完全分裂**。例如在 $\\mathbb Z[i]$ 中，$2$ 分歧（$(2)=(1+i)^2$ 差一个单位），$p\\equiv1\\pmod4$ 的素数分裂（如 $5=(2+i)(2-i)$），$p\\equiv3\\pmod4$ 的素数惰性（$3$ 仍是素理想，剩余域为 $\\mathbb F_9$）。\n\n**赋值**提供了另一种视角。有理数域上每个非平凡绝对值都等价于通常的 Archimedes 绝对值或某个 $p$-进绝对值 $|p|_p=1/p$（Ostrowski 定理）；完备化得到 $\\mathbb Q_p$ 与 $\\mathbb R$，并满足乘积公式。数域上可类似地定义素理想的 $p$-进赋值与 Archimedes 赋值；**局部—整体原则**问的是：一个方程若在每个完备化（局部）都有解，是否在整体（$K$）也有解？对二次型，**Hasse–Minkowski 定理**给出肯定答案；但对更高次的代数簇一般不成立，Selmer 曲线 $3X^3+4Y^3+5Z^3=0$ 是经典反例（处处局部有解而无有理解）。研究局部—整体障碍是代数数论与算术几何的核心问题之一。\n\n### 类域论与 zeta 函数\n\n**Hilbert 类域** $H$ 是 $K$ 的最大非分歧 Abel 扩张，且 $\\operatorname{Gal}(H/K)\\cong\\mathrm{Cl}(K)$。例如 $\\mathbb Q(\\sqrt{-5})$ 的 Hilbert 类域是 $K(i)$，次数为 $2=h_K$。更一般的**类域论**（高木、Artin 等）用理想类群/射线类群与 idèle 类群分类 Abel 扩张，并给出 Artin 互反律；它是 Langlands 纲领的 Abel 情形，也是“数论—表示论”联系的第一层。\n\n**Kronecker–Weber 定理**断言：$\\mathbb Q$ 的每个 Abel 扩张都包含在某个分圆域 $\\mathbb Q(\\zeta_n)$ 中。这把“Abel 扩张”还原为“单位根”，因此分圆域是数论中最重要的一类数域。\n\n**Dedekind zeta 函数**定义为\n\n$$\n\\zeta_K(s)=\\sum_{\\mathfrak a\\ne0}\\frac1{N\\mathfrak a^s}=\\prod_{\\mathfrak p}\\frac1{1-N\\mathfrak p^{-s}},\\qquad \\operatorname{Re}s>1,\n$$\n\n其中 $N\\mathfrak a$ 是理想的范数。它在 $s=1$ 有单极点，留数满足**解析类数公式**\n\n$$\n\\operatorname{Res}_{s=1}\\zeta_K(s)=\\frac{2^{r_1}(2\\pi)^{r_2}h_KR_K}{w_K\\sqrt{|D_K|}},\n$$\n\n其中 $r_1,r_2$ 是实、复嵌入对数，$R_K$ 是调节子，$w_K$ 是单位根个数，$D_K$ 是判别式。对虚二次域，$r_1=0,r_2=1,R=1$，且 $\\zeta_K=\\zeta L(s,\\chi)$，于是 $\\zeta$ 的留数 $1$ 给出 $L(1,\\chi)=2\\pi h_K/(w_K\\sqrt{|D_K|})$。例如 $\\mathbb Q(i)$：$w=4$、$D=-4$，$L(1,\\chi_{-4})=\\pi/4$，$h=1$，数值吻合。单位群的结构由 **Dirichlet 单位定理**给出：\n\n$$\n\\mathcal O_K^\\times\\cong\\mu(K)\\times\\mathbb Z^{r_1+r_2-1},\n$$\n\n这解释了 Pell 方程与实二次域单位群的无限秩。Riemann zeta 与 Dedekind zeta 的解析性质、零点分布与广义 Riemann 假设是解析数论的核心；椭圆曲线 L 函数的 Birch–Swinnerton-Dyer 猜想则属于算术几何，至今未解。\n\n**阅读路径**：Ireland–Rosen 的《A Classical Introduction to Modern Number Theory》是友好且覆盖广泛的入门；Neukirch 的《Algebraic Number Theory》更系统严谨；Marcus 的《Number Fields》习题丰富。建议先掌握唯一分解、类群、素分解与基本解析公式，再进入类域论与局部域。\n\n## 路线三：Riemann 几何——把“弯曲”变成可计算的结构\n\n### 度量、联络与测地线\n\n**光滑流形** $M$ 的每点有切空间 $T_pM$。**Riemann 度量** $g$ 是每点切空间上的内积，光滑地依赖于点；$(M,g)$ 称为 Riemann 流形。它给出曲线的长度 $L(\\gamma)=\\int\\langle\\dot\\gamma,\\dot\\gamma\\rangle^{1/2}dt$ 与距离 $d(p,q)$（所有连接 $p,q$ 的分段光滑曲线长度的下确界）。\n\n要在弯曲空间上求导，需要**联络**。Levi–Civita 定理：存在唯一的无挠、与度量相容的联络 $\\nabla$，即 $\\nabla g=0$ 且 $\\nabla_XY-\\nabla_YX=[X,Y]$。在局部坐标中，由 Christoffel 符号 $\\Gamma^k_{ij}$ 给出协变导数。**测地线**是满足 $\\nabla_{\\dot\\gamma}\\dot\\gamma=0$ 的曲线；局部上它是长度泛函的临界点，在足够短的时间内是极小曲线。指数映射 $\\exp_p$ 把切向量送到沿测地线走单位时间的点；**Hopf–Rinow 定理**说，完备（等价于测地完备）时 $\\exp_p$ 在每点有定义，闭有界集紧致，任意两点可由极小测地线连接。\n\n### 曲率与三个模型空间\n\n曲率衡量“沿不同顺序求协变导数是否交换”以及“测地线是否汇聚或发散”。**Riemann 曲率张量**为\n\n$$\nR(X,Y)Z=\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z.\n$$\n\n由 $R$ 缩并可得 **Ricci 曲率** $\\operatorname{Ric}(X,Y)=\\operatorname{tr}(Z\\mapsto R(Z,X)Y)$ 与**数量曲率** $S=\\operatorname{tr}_g\\operatorname{Ric}$。对二维切平面 $\\sigma=\\operatorname{span}\\{X,Y\\}$，**截面曲率**\n\n$$\nK(\\sigma)=\\frac{\\langle R(X,Y)Y,X\\rangle}{|X|^2|Y|^2-\\langle X,Y\\rangle^2}\n$$\n\n刻画该方向上的弯曲。三个标准模型空间：\n\n- 欧氏空间 $\\mathbb R^n$：$K=0$；\n- 半径为 $R$ 的球面 $S^n$：$K=1/R^2$（单位球面 $K=1$）；\n- 双曲空间 $\\mathbb H^n$：$K=-1/R^2$。\n\n它们是常曲率完备单连通空间的全部（Cartan 的分类；更准确地说是 Killing–Hopf 定理：完备、单连通、常截面曲率的 Riemann 流形等距于 $\\mathbb R^n$、$S^n$ 或 $\\mathbb H^n$）。在 $S^2$ 上，任意两条测地线（大圆）都会相交；更一般地，在 $S^n$（$n\\ge3$）中两条大圆不一定相交（例如 $\\mathbb R^4$ 中 $\\operatorname{span}(e_1,e_2)$ 与 $\\operatorname{span}(e_3,e_4)$ 给出的两个大圆只在原点相交，而原点不在球面上）。球面三角形的内角和大于 $\\pi$；在双曲空间中有无穷多条“平行线”从线外一点不与给定测地线相交，三角形内角和小于 $\\pi$。这与 Euclid 第五公设的独立性问题直接相连。\n\n**曲率如何控制整体**：Jacobi 方程 $J''+R(J,\\gamma')\\gamma'=0$ 描述相邻测地线的偏离（测地变差）。由它可推出比较定理。特别地：\n\n- **Cartan–Hadamard**：若 $M$ 完备、单连通、截面曲率 $K\\le0$，则 $\\exp_p:T_pM\\to M$ 是微分同胚，测地线唯一且极小，$M$ 同胚于 $\\mathbb R^n$。\n- **Bonnet–Myers**：若 $M$ 完备、$\\operatorname{Ric}\\ge(n-1)k>0$，则 $M$ 紧致、直径不超过 $\\pi/\\sqrt k$，且基本群有限。\n- **Gauss–Bonnet**（曲面）：若 $M$ 是紧致可定向曲面，则 $\\int_MK\\,dA=2\\pi\\chi(M)$。例如单位球面 $S^2$：$K=1$、面积 $4\\pi$，恰好等于 $2\\pi\\cdot2$；平坦环面 $T^2$：$K=0$、$\\chi(T^2)=0$。因此环面上不可能有处处正曲率的度量。\n\n这些结果体现了 Riemann 几何的核心张力：**局部曲率条件（正、负、夹捏）会迫使整体拓扑与形状受到强烈约束**。正曲率往往意味着紧致（Bonnet–Myers）；负曲率意味着延展与唯一测地线（Cartan–Hadamard）；曲率的积分与 Euler 示性数相连（Gauss–Bonnet）。更高维的推广包括 Chern–Gauss–Bonnet、指标定理与曲率流。\n\n### 从曲率到现代几何\n\n- **Einstein 度量**：$\\operatorname{Ric}=\\lambda g$；它们是“曲率在各方向平均相同”的度量，在广义相对论、几何分析与 Kähler 几何中至关重要。注意广义相对论使用的是**Lorentz 度量的伪 Riemann 几何**（度量为 $(-,+,+,+)$ 型），与正定 Riemann 度量有联系但不等同。\n- **对称空间与齐性空间**：$G/H$ 上的不变度量，测地线、曲率与 $G$ 的表示论紧密相关；球面 $S^n=SO(n+1)/SO(n)$、双曲空间 $H^n=SO(n,1)/SO(n)$ 都是典型例子。这是表示论与几何最直接的接口之一。\n- **Ricci 流**：$\\partial_tg=-2\\operatorname{Ric}(g)$ 是 Hamilton 引入的几何演化方程。Perelman 在 2002–2003 年的预印本中利用 Ricci 流与熵单调量、塌缩理论完成 Poincaré 猜想与几何化猜想的证明，随后经同行检验被接受。这是“几何分析”把 PDE 方法用于拓扑分类的里程碑，也说明 Riemann 几何不是一门封闭的古典学科，而是与偏微分方程、分析、拓扑持续交互的领域。\n- **谱几何**：Laplace–Beltrami 算子的特征值在什么程度上决定流形？这是“能听出鼓的形状吗”的数学版本，与 Selberg 迹公式、表示论、数论有深刻联系。\n\n**阅读路径**：Lee 的《Riemannian Manifolds: An Introduction to Curvature》适合作为第一本 Riemann 几何教材；do Carmo 的《Riemannian Geometry》与 Petersen 的《Riemannian Geometry》可作为后续补充。先掌握流形、张量、联络与曲率的定义，再读 Jacobi 方程、比较定理与 Cartan–Hadamard/Bonnet–Myers；没有扎实的流形与张量基础，直接读 Ehresmann 联络、全纯向量丛等更高阶主题会非常困难。\n\n## 三条路如何相遇，以及怎样继续\n\n三条路线并非彼此隔绝。**Langlands 纲领**试图在数域的 Galois 表示与自守表示之间建立系统对应，并统一 L 函数；类域论是它的 Abel 情形，而一般情形仍是活跃的研究前沿。**表示论与几何**在对称空间、齐性空间上的调和分析、球面函数与迹公式中相遇；**数论与几何**在椭圆曲线、模形式、算术曲面与 Langlands 纲领中相遇。对这些联系，本课只能点名；任何“一篇文章讲清 Langlands 纲领”的说法都不可信。\n\n学习建议：\n\n1. **先选一条路**，读完一本主教材的核心章节并做习题，而不是三本同时翻。表示论需要线性代数与群论；代数数论需要环论、Galois 理论与初步的复分析；Riemann 几何需要流形、张量分析与 ODE。\n2. **每个抽象定义都找一个具体例子**：$S_3$ 与 $\\mathfrak{sl}_2$、$\\mathbb Q(i)$ 与 $\\mathbb Q(\\sqrt{-5})$、$S^n$ 与 $H^n$。会算例子，才算开始理解。\n3. **分清“定义—定理—猜想”**：本课提到的 Langlands、BSD、Riemann 假设等是研究方向或猜想；教材中的定理要看清条件与证明，不要把它们当成同一种确定性的东西。\n4. **允许自己慢**：这三条路线都是“一门课”而非“一篇文章”。一张地图的价值在于帮助你知道自己在哪里、下一步该去哪里，而不是替你走路。\n\n> **再次说明**：本课是导览，不替代任何一门完整课程。文中的定理多数只给出陈述与直观，证明与细节请以推荐教材和后续课程为准。",
      "checks": [
        {
          "type": "single",
          "question": "$S_3$ 的不可约复表示的维数（按某个顺序）为：",
          "options": [
            "A. $(1,1,1)$",
            "B. $(1,1,2)$",
            "C. $(1,2,2)$",
            "D. $(1,1,1,1)$"
          ],
          "answer": 1,
          "explanation": "$S_3$ 有 $3$ 个共轭类，故有 $3$ 个不可约复表示；不可约表示维数的平方和等于群的阶 $6$。只有 $1^2+1^2+2^2=6$，对应平凡表示、符号表示与二维标准表示。",
          "id": "modern-topics-1--check-1"
        },
        {
          "type": "multiple",
          "question": "关于 $\\mathbb Z[\\sqrt{-5}]$ 与 $K=\\mathbb Q(\\sqrt{-5})$，以下哪些说法正确？",
          "options": [
            "A. $\\mathbb Z[\\sqrt{-5}]$ 是唯一分解整环",
            "B. $\\mathbb Z[\\sqrt{-5}]$ 中每个非零理想都可唯一分解为素理想之积",
            "C. $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$ 给出两种本质不同的不可约元分解",
            "D. $K$ 的类数为 $2$",
            "E. $(2)$ 是素理想"
          ],
          "answer": [
            1,
            2,
            3
          ],
          "explanation": "A 错：$2,3,1\\pm\\sqrt{-5}$ 都是不可约元且互不相伴，给出 $6$ 的两种不同分解，所以不是 UFD。B 对：$\\mathbb Z[\\sqrt{-5}]$ 是 Dedekind 整环，非零理想唯一分解为素理想。C 对。D 对：类群非平凡且由 $\\mathfrak p=(2,1+\\sqrt{-5})$ 生成，$\\mathfrak p^2=(2)$ 主，故 $h=2$。E 错：$(2)=\\mathfrak p^2$ 不是素理想，商环 $\\mathbb Z[\\sqrt{-5}]/(2)$ 不是域。",
          "id": "modern-topics-1--check-2"
        },
        {
          "type": "single",
          "question": "单位球面 $S^n$（$n\\ge2$）在标准度量下的截面曲率为：",
          "options": [
            "A. 恒为 $0$",
            "B. 恒为 $1$",
            "C. 恒为 $-1$",
            "D. 随点变化"
          ],
          "answer": 1,
          "explanation": "半径为 $R$ 的球面截面曲率为 $1/R^2$；单位球面 $R=1$，故截面曲率恒为 $1$。欧氏空间（或平坦环面）为 $0$，双曲空间为 $-1$（按单位半径归一化）。",
          "id": "modern-topics-1--check-3"
        },
        {
          "type": "input",
          "question": "在 $S_3$ 的二维标准表示（在 $\\{(x_1,x_2,x_3):x_1+x_2+x_3=0\\}$ 上的重排表示）中，换位 $(12)$ 的特征标 $\\chi((12))$ 等于多少？",
          "accepted": [
            "0"
          ],
          "placeholder": "输入一个整数",
          "explanation": "换位 $(12)$ 在 $\\mathbb C^3$ 的重排表示中交换前两个坐标，特征值为 $1,1,-1$；限制到和为 $0$ 的二维子空间后，特征值为 $1,-1$，特征标为 $1+(-1)=0$。",
          "id": "modern-topics-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "写出 $S_3$ 的三个不可约复表示（平凡、符号、二维标准）的特征标表；(1) 用类大小验证三行两两正交、每行范数为 $1$；(2) 验证维数平方和等于群的阶；(3) 说明正则表示 $\\mathbb C[S_3]$ 如何分解为不可约表示。",
          "hint": "$S_3$ 的共轭类为 $\\{e\\}$（大小 $1$）、3 个换位（大小 $3$）、2 个三轮换（大小 $2$）；标准表示由 $S_3$ 在 $\\{(x_1,x_2,x_3):\\sum x_i=0\\}$ 上的重排给出。",
          "solution": "特征标表：\n| 表示 | $e$ | $(12)$ | $(123)$ |\n| --- | --- | --- | --- |\n| 平凡 | $1$ | $1$ | $1$ |\n| 符号 | $1$ | $-1$ | $1$ |\n| 标准 | $2$ | $0$ | $-1$ |\n(1) 内积按 $\\langle\\chi,\\psi\\rangle=\\frac16\\sum_{\\text{类}}|C|\\chi(C)\\overline{\\psi(C)}$ 计算。平凡：$(1/6)(1+3+2)=1$；符号：$(1/6)(1+3+2)=1$；标准：$(1/6)(4+0+2)=1$。交叉：平凡与符号 $(1/6)(1-3+2)=0$；平凡与标准 $(1/6)(2+0-2)=0$；符号与标准 $(1/6)(2+0-2)=0$。故三条特征标标准正交。(2) $1^2+1^2+2^2=6=|S_3|$，说明不可约表示已列全。(3) 有限群的正则表示分解为 $\\mathbb C[G]\\cong\\bigoplus_V V^{\\oplus\\dim V}$，故 $\\mathbb C[S_3]\\cong\\mathbf 1\\oplus\\mathrm{sgn}\\oplus V_{\\mathrm{std}}^{\\oplus2}$，维数核对 $1+1+2\\cdot2=6$。等价地，正则表示的特征标在 $e$ 处为 $6$、在非单位元处为 $0$，与 $\\sum_V(\\dim V)\\chi_V$ 一致。",
          "id": "modern-topics-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "设 $R=\\mathbb Z[\\sqrt{-5}]$，$K=\\mathbb Q(\\sqrt{-5})$。(1) 证明 $2,3,1+\\sqrt{-5},1-\\sqrt{-5}$ 都是不可约元，并说明 $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$ 给出两种本质不同的分解；(2) 令 $\\mathfrak p=(2,1+\\sqrt{-5})$，证明 $\\mathfrak p$ 是素理想且 $\\mathfrak p^2=(2)$；(3) 令 $\\mathfrak q=(3,1+\\sqrt{-5})$，写出 $(6)$ 的理想分解，并与元素分解对照；(4) 证明 $\\mathfrak p$ 非主，并利用 Minkowski 界 $(4/\\pi)\\cdot\\frac{2!}{2^2}\\sqrt{20}<3$ 证明类数为 $2$。",
          "hint": "范数 $N(a+b\\sqrt{-5})=a^2+5b^2$；先数各元素的范数，寻找范数为 $2$ 或 $3$ 的元素（不存在）。素理想范数为 $2,3$ 时对应剩余域 $\\mathbb F_2,\\mathbb F_3$。Minkowski 界说明每个理想类含范数 $\\le2$ 的整理想。",
          "solution": "(1) 单位只有 $\\pm1$。$N(2)=4$，若 $2=ab$ 且 $a,b$ 非单位，则 $N(a),N(b)\\ge2$ 且乘积为 $4$，只能都是 $2$；但 $N(a+b\\sqrt{-5})=a^2+5b^2=2$ 无整数解（$b=0$ 时 $a^2=2$，$|b|\\ge1$ 时 $\\ge5$），故 $2$ 不可约。$N(3)=9$，若有非平凡分解则两因子范数都是 $3$；但 $a^2+5b^2=3$ 无解，故 $3$ 不可约。$N(1+\\sqrt{-5})=6$，若可约则因子范数为 $2$ 与 $3$，二者都不存在，故不可约；同理 $1-\\sqrt{-5}$ 不可约。$2,3,1\\pm\\sqrt{-5}$ 两两不相伴（都不是彼此的 $\\pm1$ 倍），所以 $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$ 是两种本质不同的不可约分解，$R$ 不是 UFD。(2) $R/\\mathfrak p\\cong\\mathbb F_2[x]/(x^2+5,2,x+1)\\cong\\mathbb F_2$，故 $\\mathfrak p$ 是素理想，$N\\mathfrak p=2$。$\\mathfrak p^2=(4,2+2\\sqrt{-5},(1+\\sqrt{-5})^2)=(4,2+2\\sqrt{-5},-4+2\\sqrt{-5})$。每个生成元都是 $2$ 的倍数，故 $\\mathfrak p^2\\subseteq(2)$；两边指数（范数）都是 $4$，所以 $\\mathfrak p^2=(2)$。也可直接写 $2=-4+(2+2\\sqrt{-5})-(-4+2\\sqrt{-5})$。(3) 同理 $\\mathfrak q=(3,1+\\sqrt{-5})$ 是范数 $3$ 的素理想，$\\mathfrak q'=(3,1-\\sqrt{-5})$，且 $(3)=\\mathfrak q\\mathfrak q'$。由 $\\alpha=1+\\sqrt{-5}\\in\\mathfrak p\\cap\\mathfrak q$ 与 $N(\\alpha)=6=N\\mathfrak p\\,N\\mathfrak q$ 得 $(\\alpha)=\\mathfrak p\\mathfrak q$；类似 $(1-\\sqrt{-5})=\\mathfrak p\\mathfrak q'$。于是 $(6)=(2)(3)=\\mathfrak p^2\\mathfrak q\\mathfrak q'$，同时 $(6)=(\\alpha)(\\bar\\alpha)=\\mathfrak p\\mathfrak q\\cdot\\mathfrak p\\mathfrak q'$。元素分解不唯一，但理想分解唯一地记为 $\\mathfrak p^2\\mathfrak q\\mathfrak q'$。(4) 若 $\\mathfrak p=(\\beta)$ 为主理想，则 $|N\\beta|=N\\mathfrak p=2$，与无范数 $2$ 元素矛盾，故 $\\mathfrak p$ 非主。Minkowski 界给出每个理想类都包含一个范数不超过 $(4/\\pi)\\cdot\\frac{2!}{2^2}\\sqrt{20}\\approx2.85<3$ 的整理想，即范数为 $1$ 或 $2$。范数 $1$ 是 $R$ 本身；范数 $2$ 的整理想只能是 $2$ 上方的素理想，而 $2$ 分歧，$(2)=\\mathfrak p^2$，故唯一可能是 $\\mathfrak p$。所以每个理想类等于 $[R]$ 或 $[\\mathfrak p]$。又 $\\mathfrak p^2=(2)$ 主，故 $[\\mathfrak p]$ 的阶为 $2$；$\\mathfrak p$ 非主故 $[\\mathfrak p]\\ne[R]$。于是 $\\mathrm{Cl}(K)\\cong\\mathbb Z/2\\mathbb Z$，类数为 $2$。",
          "id": "modern-topics-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "对紧致可定向曲面，Gauss–Bonnet 公式为 $\\int_MK\\,dA=2\\pi\\chi(M)$。(1) 对单位球面 $S^2$ 验证该公式；(2) 对平坦环面 $T^2=\\mathbb R^2/\\mathbb Z^2$ 验证该公式；(3) 证明环面 $T^2$ 上不存在处处正截面曲率的 Riemann 度量；(4) 说明 Gauss–Bonnet 如何体现“局部曲率约束整体拓扑”。",
          "hint": "$S^2$ 的面积 $4\\pi$、$K\\equiv1$、$\\chi(S^2)=2$；$T^2$ 由欧氏平面商得，$K\\equiv0$、$\\chi(T^2)=0$；若 $K>0$ 处处成立，则积分严格为正。",
          "solution": "(1) 单位球面 $S^2$：$K\\equiv1$，面积 $4\\pi$，$\\int K\\,dA=4\\pi$；而 $2\\pi\\chi(S^2)=2\\pi\\cdot2=4\\pi$，公式成立。(2) 平坦环面 $T^2=\\mathbb R^2/\\mathbb Z^2$ 继承欧氏度量，$K\\equiv0$，故 $\\int K\\,dA=0$；$T^2$ 的 Euler 示性数为 $\\chi(T^2)=2-2g=0$（$g=1$），$2\\pi\\chi(T^2)=0$，公式成立。(3) 假设 $T^2$ 上有 $K>0$ 处处成立的 Riemann 度量。因为 $T^2$ 紧致，$K$ 连续且严格正，故 $\\int_{T^2}K\\,dA>0$。但 Gauss–Bonnet 给出 $\\int_{T^2}K\\,dA=2\\pi\\chi(T^2)=0$，矛盾。因此不存在处处正曲率的度量；同样也不存在 $K<0$ 处处成立的度量（积分应为负），平坦度量 $K\\equiv0$ 已经是最“正”的可能。(4) Gauss–Bonnet 把曲率在整张曲面上的积分与纯拓扑量 $\\chi(M)$ 等同起来：你可以局部改变度量、让曲率此消彼长，但总积分（在紧致可定向无边界曲面情形）只由亏格决定。这与 Bonnet–Myers（正 Ricci 曲率迫使紧致与直径上界）、Cartan–Hadamard（非正截面曲率使单连通完备流形同胚于欧氏空间）一起说明：局部曲率条件会强烈约束整体拓扑与形状，而不是可以被任意局部修改而不留痕迹。",
          "id": "modern-topics-1--exercise-3"
        }
      ],
      "takeaways": [
        "表示论把群的作用线性化为矩阵：不可约表示、特征标与正交关系是核心工具；有限群的不可约表示维数平方和等于群的阶。",
        "Dedekind 整环中理想唯一分解替代元素唯一分解；类群衡量偏离 UFD 的程度，$\\mathbb Q(\\sqrt{-5})$ 的类数为 $2$ 是最小范例。",
        "数域中的素分解、局部域与赋值、类域论与 zeta/L 函数构成代数数论的主线；Langlands 纲领与 BSD 等是研究前沿，不应与已证定理混同。",
        "Riemann 几何的核心是度量—联络—曲率；Cartan–Hadamard、Bonnet–Myers 与 Gauss–Bonnet 展示局部曲率如何约束整体拓扑。",
        "三条路线都需一整门课程与大量习题；本课是地图，真正的理解来自选一本主教材、算例子、写证明。"
      ],
      "furtherReading": [
        {
          "title": "Representation Theory: A First Course",
          "author": "William Fulton, Joe Harris",
          "note": "表示论的经典入门，$S_3$、$SU(2)$、$\\mathfrak{sl}_2$ 等例子丰富；从有限群与紧致群一路带到 Lie 代数表示，适合本课路线一之后系统学习。"
        },
        {
          "title": "A Classical Introduction to Modern Number Theory",
          "author": "Kenneth Ireland, Michael Rosen",
          "note": "覆盖初等数论到代数数论、二次互反、分圆域与 zeta 函数的经典教材，适合作为本课路线二的入门与习题来源。"
        },
        {
          "title": "Riemannian Manifolds: An Introduction to Curvature",
          "author": "John M. Lee",
          "note": "Riemann 几何的现代入门教材，联络、曲率、Jacobi 场、比较定理与 Gauss–Bonnet 的讲解清晰，适合本课路线三的第一本主教材。"
        }
      ]
    },
    {
      "id": "modern-topics-2",
      "courseId": "modern-topics",
      "order": 2,
      "title": "范畴、层与同调：现代数学的共同语言",
      "summary": "以泛性质与 Yoneda 引理为入口，理解范畴、函子与自然变换，掌握链复形、Ext/Tor 与导出函子的基本思想，认识层、概形与层上同调如何把局部数据粘成整体，并诚实标出通往研究前沿的边界。",
      "estimatedMinutes": 75,
      "objectives": [
        "用泛性质定义范畴中的乘积与极限，解释 Yoneda 引理与可表函子的含义。",
        "理解函子、自然变换、伴随与范畴等价，辨别常见误区。",
        "用投射分解与长正合列计算 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)$，说明其扩张分类意义。",
        "陈述层公理，解释常值预层为何不是层及其层化，认识概形与层上同调的角色。",
        "把 Ext、Tor、群上同调、层上同调与 de Rham 上同调放进导出函子的统一框架，并知道继续深入所需的教材与训练。"
      ],
      "content": "## 为什么需要一种共同语言\n\n上一课沿着表示论、代数数论与 Riemann 几何三条路线看现代数学。这一课换一个角度：把不同领域中反复出现的结构抽出来，形成一套共同语言。你会看到：\n\n- “乘积”在集合、群、拓扑空间、模里都是同一件事——满足一个**泛性质**；\n- “同调”在拓扑空间、链复形、群、代数几何里都形如“闭链模边界”；\n- “层”把局部定义的对象（函数、微分形式、向量丛）粘成整体对象，而**上同调**测量“局部能粘、整体粘不上”的障碍；\n- “导出函子”统一了 Ext、Tor、群上同调与层上同调。\n\n这些词听起来抽象，但它们不是数学家为了故弄玄虚而发明的：当同一个模式在十几个领域反复出现时，用一套语言陈述它，能减少重复、揭示证明的共同结构，并让不同领域的技术互相移植。不过也要诚实：**范畴论与同调代数本身不能代替具体计算与几何直观**；没有例子与习题，它们只是一堆定义。\n\n本课是一门导览：只给出核心定义、一个关键定理/例子与阅读路径。层上同调、导出范畴、谱序列等方向的完整理论需要专门的研究生课程，本课绝不假装覆盖它们。\n\n## 范畴、函子与自然变换\n\n### 范畴与泛性质\n\n> **定义（范畴）** 一个范畴 $\\mathcal C$ 由以下数据组成：一类对象 $\\mathrm{Ob}(\\mathcal C)$；对每对对象 $A,B$，一个态射集合 $\\operatorname{Hom}_{\\mathcal C}(A,B)$；对每对可复合的态射 $f:A\\to B$、$g:B\\to C$，一个复合态射 $g\\circ f:A\\to C$；对每个对象 $A$，一个恒等态射 $\\mathrm{id}_A$。要求复合满足结合律，且恒等态射是左右单位。\n\n常见范畴：$\\mathbf{Set}$（集合与映射）、$\\mathbf{Grp}$（群与同态）、$\\mathbf{Ab}$（Abel 群与同态）、$R\\text{-}\\mathbf{Mod}$（环 $R$ 上的左模）、$\\mathbf{Vect}_k$（向量空间）、$\\mathbf{Top}$（拓扑空间与连续映射）、$\\mathbf{Pos}$（偏序集与保序映射，态射至多一个）。一个群可以看成只有一个对象的范畴（态射是群元素）；一个偏序集可以看成每对对象至多一个态射的范畴。范畴中的**同构**是存在双边逆的态射；$\\mathbf{Set}$ 中的单射、满射对应一般的单态射、满态射，但在一般范畴中二者不必刻画单射/满射，所以这些概念要分开定义。\n\n泛性质是范畴论的核心思想。以乘积为例：对象 $X_1,\\dots,X_n$ 的**乘积**是一个对象 $P$ 连同投影 $\\pi_i:P\\to X_i$，使得对任意对象 $T$ 与态射 $f_i:T\\to X_i$，存在唯一态射 $f:T\\to P$ 满足 $\\pi_i\\circ f=f_i$。在 $\\mathbf{Set}$ 中就是笛卡尔积；在 $\\mathbf{Grp}$ 中是群的直积；在 $\\mathbf{Top}$ 中是积空间；在 $R\\text{-}\\mathbf{Mod}$ 中是模的直积。乘积由泛性质唯一确定到唯一同构——习题会请你证明这一点。\n\n对偶地，把箭头全部反向就是**余积**（集合的并、群的自由积、模的直和、拓扑空间的不交并）。更一般地，**极限**统一了乘积、等化子、拉回、逆极限；**余极限**统一了余积、余等化子、推出、正向极限。$\\mathbf{Set}$ 完备且余完备，$\\mathbf{Grp}$、$\\mathbf{Ab}$、$\\mathbf{Top}$ 也完备且余完备；但并非每个范畴都有所有极限，使用前需核对。\n\n### 函子、自然变换与 Yoneda 引理\n\n范畴之间的“映射”是**函子** $F:\\mathcal C\\to\\mathcal D$：把对象送到对象、态射送到态射，保持复合与恒等。例如：遗忘函子 $\\mathbf{Grp}\\to\\mathbf{Set}$；基本群 $\\pi_1:\\mathbf{Top}_*\\to\\mathbf{Grp}$；同调 $H_n:\\mathbf{Top}\\to\\mathbf{Ab}$；$\\operatorname{Hom}(A,-):\\mathcal C\\to\\mathbf{Set}$（协变）与 $\\operatorname{Hom}(-,A)$（反变）；对偶 $V\\mapsto V^*$（反变）。\n\n给定两个函子 $F,G:\\mathcal C\\to\\mathcal D$，**自然变换** $\\eta:F\\Rightarrow G$ 给每个对象 $A$ 一个态射 $\\eta_A:F(A)\\to G(A)$，使对每个 $f:A\\to B$ 都有 $G(f)\\circ\\eta_A=\\eta_B\\circ F(f)$（即方块交换）。若每个 $\\eta_A$ 都是同构，称 $\\eta$ 为自然同构。**自然性**是范畴论中“定义与选择无关”的精确表达。\n\n> **Yoneda 引理** 设 $A\\in\\mathcal C$，$F:\\mathcal C\\to\\mathbf{Set}$ 是函子。则\n> $$\\operatorname{Nat}\\big(\\operatorname{Hom}_{\\mathcal C}(A,-),F\\big)\\cong F(A),$$\n> 映射为 $\\alpha\\mapsto\\alpha_A(\\mathrm{id}_A)$。\n\n取 $F=\\operatorname{Hom}_{\\mathcal C}(B,-)$ 得 $\\operatorname{Nat}(\\operatorname{Hom}(A,-),\\operatorname{Hom}(B,-))\\cong\\operatorname{Hom}(B,A)$。于是：\n\n- 对象 $A$ 由“所有从 $A$ 出发的态射”这个函子决定；$A\\cong B$ 当且仅当 $\\operatorname{Hom}(A,-)\\cong\\operatorname{Hom}(B,-)$。\n- 可表函子（同构于某个 $\\operatorname{Hom}(A,-)$ 的函子）是范畴论中最基本的研究对象。代数几何中的“$X$ 的函子点”$T\\mapsto\\operatorname{Hom}(T,X)$ 以及概形的定义都依赖这一观点：**一个对象由它在所有测试对象上的映射所刻画**。\n\nYoneda 引理不是说“每个函子都可表”；可表性是一个很强的条件。它也不说“自然变换一定是同构”。上面用 $\\operatorname{Hom}(A,-)$ 陈述的是**余 Yoneda** 版本：$A\\mapsto\\operatorname{Hom}_{\\mathcal C}(A,-)$ 给出满忠实嵌入 $\\mathcal C^{\\mathrm{op}}\\hookrightarrow\\operatorname{Fun}(\\mathcal C,\\mathbf{Set})$。对偶的标准 Yoneda 嵌入是 $A\\mapsto\\operatorname{Hom}_{\\mathcal C}(-,A)$，它给出满忠实函子 $\\mathcal C\\hookrightarrow\\operatorname{Fun}(\\mathcal C^{\\mathrm{op}},\\mathbf{Set})$；对应的引理为 $\\operatorname{Nat}(\\operatorname{Hom}(-,A),G)\\cong G(A)$，其中 $G:\\mathcal C^{\\mathrm{op}}\\to\\mathbf{Set}$。两个版本都由同一个对角论证得到，应用中按方便选用；能把其中一个版本讲清楚，就抓住了要点。\n\n若函子 $F:\\mathcal C\\to\\mathcal D$ 满足全忠实（对所有 $A,B$，$\\operatorname{Hom}(A,B)\\to\\operatorname{Hom}(F(A),F(B))$ 是双射）且本质满射（每个 $D$ 同构于某个 $F(A)$），称 $F$ 是范畴**等价**。例如有限维向量空间范畴等价于以自然数为对象、矩阵为态射的骨架范畴；这种等价不需要为每个向量空间选择一个一致的基，这正是“等价”与“同构”的区别。\n\n**伴随**是更丰富的结构：$F:\\mathcal C\\to\\mathcal D$ 称为 $G:\\mathcal D\\to\\mathcal C$ 的左伴随，若存在自然同构\n\n$$\n\\operatorname{Hom}_{\\mathcal D}(F(X),Y)\\cong\\operatorname{Hom}_{\\mathcal C}(X,G(Y)).\n$$\n\n典型例子：自由群/自由 Abel 群函子左伴随于遗忘函子；张量积 $-\\otimes_A M$ 左伴随于 $\\operatorname{Hom}_A(M,-)$；层化函子左伴随于“层→预层”的包含函子；茎函子左伴随于摩天大楼层函子。左伴随保持余极限，右伴随保持极限；伴随的单位与余单位（$\\eta:\\mathrm{Id}\\to GF$，$\\varepsilon:FG\\to\\mathrm{Id}$）满足三角恒等式。这些语言在代数几何（例如 $f^{-1}\\dashv f_*$、$f_*\\dashv f^!$）与表示论中反复出现。\n\n再往上有**单子**（monad，即带单位与乘法的自函子，来自伴随）、**富集范畴**、**无穷范畴**（$\\infty$-category，把态射之间的同伦也纳入结构）等。本课只点到为止；它们在现代代数几何、同伦论与数学物理中非常重要，但需要专门学习。\n\n## 同调代数：用链复形测量“障碍”\n\n### 链复形与同调\n\n一个**链复形**是一列 Abel 群（或模）与同态\n\n$$\n\\cdots\\to C_{n+1}\\xrightarrow{\\partial_{n+1}}C_n\\xrightarrow{\\partial_n}C_{n-1}\\to\\cdots,\\qquad \\partial_n\\circ\\partial_{n+1}=0.\n$$\n\n$Z_n=\\ker\\partial_n$ 称为 $n$-闭链，$B_n=\\operatorname{im}\\partial_{n+1}$ 称为 $n$-边界；由 $\\partial^2=0$ 有 $B_n\\subseteq Z_n$。**同调群** $H_n=\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$ 测量“$n$ 维闭链中有多少不是边界”。若 $H_n=0$ 对所有 $n$ 成立，称复形**正合**（exact）。\n\n典型例子：\n\n- **奇异同调**：对拓扑空间 $X$，$C_n(X;\\mathbb Z)$ 由奇异 $n$-单形自由生成，边界算子取交替面映射。$H_0(X)\\cong\\mathbb Z^{\\#\\text{道路连通分支}}$；$H_1(S^1)\\cong\\mathbb Z$；$H_n(S^n)\\cong\\mathbb Z$；对道路连通空间，$H_1(X)$ 是基本群 $\\pi_1(X)$ 的 Abel 化。Euler 示性数 $\\chi(X)=\\sum_n(-1)^n\\operatorname{rank}H_n(X)$（有限 CW 复形）。\n- **de Rham 上同调**：光滑流形上的微分形式与外微分；de Rham 定理说 $H^\\bullet_{\\mathrm{dR}}(M)\\cong H^\\bullet(M;\\mathbb R)$，这条定理把分析（微分形式）、拓扑（奇异上同调）与代数（链复形）连在一起。\n- **群上同调**、**Lie 代数上同调**、**Hochschild 上同调**等同调理论，各自用不同的复形编码“障碍”。\n\n一个短正合列 $0\\to A\\to B\\to C\\to0$ 的同调长正合列为\n\n$$\n\\cdots\\to H_n(A)\\to H_n(B)\\to H_n(C)\\to H_{n-1}(A)\\to\\cdots,\n$$\n\n这是同调代数最基本的结构定理之一；它告诉你“一个映射的核与余核的差异”如何逐维传递。**蛇引理**则是链映射的短正合列情形下构造连接同态的图解引理。\n\n### 投射分解、Ext 与 Tor\n\n对环 $R$ 上的模 $M,N$，取 $M$ 的投射分解\n\n$$\n\\cdots\\to P_2\\to P_1\\to P_0\\to M\\to0\n$$\n\n（各 $P_i$ 投射），对 $\\operatorname{Hom}_R(-,N)$ 取上同调，得到 $\\operatorname{Ext}_R^n(M,N)$；对 $-\\otimes_RN$ 取下同调，得到 $\\operatorname{Tor}_n^R(M,N)$。它们统称为**导出函子**：$\\operatorname{Ext}^n=R^n\\operatorname{Hom}_R(M,-)$，$\\operatorname{Tor}_n=L_n(-\\otimes_R N)$。$\\operatorname{Ext}^0(M,N)=\\operatorname{Hom}(M,N)$；若 $M$ 投射，则 $\\operatorname{Ext}^n(M,N)=0$（$n>0$）；若 $N$ 内射，则 $\\operatorname{Ext}^n(M,N)=0$。这些消失性质是计算的基本工具。\n\n以 $\\mathbb Z$ 为主环，取 $M=\\mathbb Z/n$ 的投射分解\n\n$$\n0\\to\\mathbb Z\\xrightarrow{\\;\\times n\\;}\\mathbb Z\\to\\mathbb Z/n\\to0.\n$$\n\n对 $\\operatorname{Hom}_{\\mathbb Z}(-,N)$ 作用，得到 $0\\to\\operatorname{Hom}(\\mathbb Z/n,N)\\to N\\xrightarrow{\\times n}N\\to\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,N)\\to0$。因此\n\n$$\n\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,N)\\cong N/nN.\n$$\n\n取 $N=\\mathbb Z$ 得 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)\\cong\\mathbb Z/n$。$\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z,Z)=0$，因为 $\\mathbb Z$ 是投射模。这些计算看似简单，却演示了“用分解与长正合列计算导出函子”的标准流程。\n\n**Ext 的意义**不止于代数计算：对 Abel 群（或模），$\\operatorname{Ext}^1(M,N)$ 分类短正合列 $0\\to N\\to E\\to M\\to0$ 的等价类（Baer 和）；零元对应分裂扩张。$\\operatorname{Tor}$ 则与“张量积不保持单射”的障碍有关。对于群 $G$ 与 $G$-模 $M$，群上同调 $H^n(G,M)$ 也是导出函子；$H^1(G,M)$ 分类交叉同态（相差主交叉同态），与分裂扩张及补群有关；$H^2(G,M)$ 分类以 $M$ 为核的群扩张。这些“分类”让上同调不只是同调代数里的代数对象，而成为几何与数论中的不变量。\n\n### 谱序列与导出范畴\n\n当对象有双重分级或多层结构时，单靠长正合列不够，需要**谱序列**。一个典型来源是双复形 $C^{\\bullet,\\bullet}$：先对第一方向取上同调得到 $E_2^{p,q}=H^p(H^q(C^{\\bullet,\\bullet}))$，再在页面上取微分，最终收敛到全复形的上同调 $H^{p+q}(\\operatorname{Tot}C^{\\bullet,\\bullet})$。谱序列的名字来自它的“页”（page）结构：每个 $E_r$ 都计算一个近似，随 $r$ 增大逐渐逼近答案。它在代数拓扑（Serre、Leray 谱序列）、代数几何（Hodge–de Rham 谱序列）、群论与数论中无处不在，但初学时容易陷入“只记住 $E_2$ 页、不会计算收敛”的困境。**建议先彻底掌握长正合列与一个具体谱序列（如双复形），再学一般理论。**\n\n**导出范畴** $D(\\mathcal A)$ 是把链复形范畴对拟同构（quasi-isomorphism，即在同调上诱导同构的链映射）作局部化得到的范畴；在导出范畴中，拟同构变为同构，链复形的“同调信息”被保留而“逐项结构”被弱化。导出范畴是三角范畴（triangulated category）的原型，可以定义导出函子 $R F$、$L F$；$\\operatorname{Ext}^n$、层上同调、平坦/内射分解都可在其中统一处理。更高阶的方向包括模型范畴、$\\infty$-范畴与稳定同伦论；它们非常强大，但绝不是“读完一篇文章就能掌握”的内容。\n\n## 层与上同调：局部数据如何粘成整体\n\n### 预层与层\n\n设 $X$ 是拓扑空间。$X$ 上的**预层**（presheaf）是一个反变函子 $\\mathcal F:\\mathrm{Open}(X)^{\\mathrm{op}}\\to\\mathbf{Ab}$（或 $\\mathbf{Set}$、$\\mathbf{Ring}$）。对每个开集 $U$ 有截面群 $\\mathcal F(U)$；对 $V\\subseteq U$ 有限制映射 $\\rho_{UV}:\\mathcal F(U)\\to\\mathcal F(V)$，满足 $\\rho_{UU}=\\mathrm{id}$、$\\rho_{VW}\\rho_{UV}=\\rho_{UW}$。若 $\\mathcal F$ 还是**层**（sheaf），则对任意开覆盖 $U=\\bigcup_iU_i$：\n\n1. **局部性**：若 $s,t\\in\\mathcal F(U)$ 在每个 $U_i$ 上限制相等，则 $s=t$；\n2. **粘合性**：若 $s_i\\in\\mathcal F(U_i)$ 满足 $s_i|_{U_i\\cap U_j}=s_j|_{U_i\\cap U_j}$，则存在唯一的 $s\\in\\mathcal F(U)$ 使 $s|_{U_i}=s_i$。\n\n例子：\n\n- 连续函数 $C^0$、光滑函数 $C^\\infty$、全纯函数 $\\mathcal O$ 都构成层（局部相等则整体相等；相容的局部函数粘成连续/光滑/全纯函数）。\n- 常值层 $\\underline A$ 的截面是局部常值函数（取值于离散群 $A$）；它不是“每个开集都取 $A$”的常值预层。常值预层在 $X$ 不连通时不满足粘合性：在两点离散空间上，两个开集上的截面可以相容但无法拼成整体；其层化就是局部常值函数。**层化不改变茎，但改变截面。**\n- 摩天大楼层 $i_{x*}A$：$U\\ni x$ 时取 $A$，否则取 $0$，限制映射为恒等或零；它是层。\n- 局部常值层（locally constant sheaf）与覆盖空间密切相关：在局部连通、局部单连通空间上，局部常值层的范畴与覆盖空间的范畴等价；局部常值向量层对应基本群的表示（单值性），这是“表示论与拓扑”的一个直接接口。\n\n**茎** $\\mathcal F_x=\\varinjlim_{x\\in U}\\mathcal F(U)$ 记录“在 $x$ 附近”的信息；一个预层是层，当且仅当它在覆盖上满足局部性与粘合性。判断局部性质时用茎往往更方便：对层而言，截面为 $0$ 当且仅当它在所有茎上的像为 $0$，映射为同构当且仅当它在所有茎上诱导同构。在概形上借助仿射开集与茎进行计算时，通常还要求拟凝聚性等条件，以便把整体问题化到仿射情形；但上述“逐茎检查”本身是层的一般性质。\n\n### 概形：把数论几何化\n\n**环空间**是 $(X,\\mathcal O_X)$，其中 $\\mathcal O_X$ 是 $X$ 上的环层；若每点的茎都是局部环，称局部环空间。**仿射概形** $\\operatorname{Spec}R$ 是素理想集合 $X=\\operatorname{Spec}R$，配以结构层 $\\mathcal O_{\\operatorname{Spec}R}(D(f))=R_f$（局部化）；一般**概形**是局部同构于仿射概形的环空间，可由仿射开集粘合得到。例子：$\\operatorname{Spec}\\mathbb Z$（算术的“曲线”）、$\\mathbb A^n_R$、射影空间 $\\mathbb P^n_R$、椭圆曲线等。概形的态射是局部环空间的态射；函子点观点下，$T\\mapsto\\operatorname{Hom}(T,X)$ 给出对 $X$ 的完整描述（Yoneda 原则）。\n\n概形的语言把“整数”“多项式方程”“几何形状”放在同一个框架里：例如 $\\operatorname{Spec}\\mathbb Z[x]/(x^2+5)$ 同时编码环 $\\mathbb Z[\\sqrt{-5}]$ 的算术与某条几何曲线。代数数论中的素分解、类域论与代数几何中的曲线、上同调因此得以对话。但概形的严格学习需要交换代数（局部化、平坦性、Noether 环、维数、正则性等）与大量例子；本课只能给出最粗略的入口，推荐从 Hartshorne、Eisenbud–Harris 或 Vakil 的讲义入手，先读仿射概形与层，再读上同调。\n\n### 层上同调\n\n全局截面函子 $\\Gamma(X,-):\\mathbf{Sh}(X)\\to\\mathbf{Ab}$ 是左正合的，但不一定正合；其右导出函子就是**层上同调** $H^i(X,\\mathcal F)=R^i\\Gamma(X,\\mathcal F)$。$H^0(X,\\mathcal F)=\\Gamma(X,\\mathcal F)$。计算时可用内射分解，或对“好覆盖”（覆盖且所有有限交为可缩/零调）用 **Čech 上同调**；Leray 定理保证在好覆盖下 Čech 上同调与层上同调一致。松弛层（flabby sheaf）无高阶上同调，常被用来做消解。\n\n几个重要且可直观理解的结论：\n\n- 对环空间 $X$，**线丛**（rank 1 局部自由层）的等价类构成 Picard 群 $\\operatorname{Pic}(X)$，并且 $H^1(X,\\mathcal O_X^\\times)\\cong\\operatorname{Pic}(X)$。直观上，$H^1$ 度量“局部选取的转移函数能否粘成整体线丛”的障碍；这正是“局部数据粘合失败”的具体形式。\n- 复流形上的指数层序列 $0\\to\\underline{\\mathbb Z}\\to\\mathcal O\\to\\mathcal O^\\times\\to0$ 给出连接同态 $H^1(X,\\mathcal O^\\times)\\to H^2(X,\\underline{\\mathbb Z})$，把线丛映为第一 Chern 类。这把“解析线丛”的拓扑障碍与“微分几何的曲率”联系起来。\n- 对光滑射影曲线 $C$ 与线丛 $\\mathcal L$，**Riemann–Roch 定理**为\n  $$h^0(C,\\mathcal L)-h^1(C,\\mathcal L)=\\deg\\mathcal L+1-g(C).$$\n  它用层的上同调维数计算“$\\mathcal L$ 有多少整体截面”，是代数几何、数论（椭圆曲线的 Mordell–Weil 与黎曼–罗赫的算术版本）与编码理论中的基本工具。更一般地，Hirzebruch–Riemann–Roch 与 Atiyah–Singer 指标定理把层上同调、示性类与解析指标统一起来。\n- 对拟凝聚层与分离有限型概形，层上同调可以用 Čech 或导出范畴计算；Grothendieck 的消失定理、Serre 对偶、Kodaira 消失等是标准工具。**导出范畴中的层上同调**允许 $Rf_*$、$Rf_!$、$f^*$、$f^!$、$R\\mathcal{H}om$、$\\otimes^{\\mathbf L}$ 等“六函子”操作；Verdier 对偶、反常层与分解定理（Beilinson–Bernstein–Deligne–Gabber 等）则是更前沿的领域，与表示论、算术几何（几何 Langlands 纲领）有深刻联系。\n\n> **例（一个最简单的链复形）** 考虑复形 $0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\to0$（左边的 $\\mathbb Z$ 在次数 $1$，右边的在次数 $0$）。$H_1=\\ker(\\times2)=0$；$H_0=\\operatorname{coker}(\\times2)=\\mathbb Z/2$。同调把“乘以 $2$ 不是满射”这一障碍记录为 $\\mathbb Z/2$。类似地，上面的 Ext 计算给出 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)\\cong\\mathbb Z/n$。\n\n## 统一的例子与阅读路径\n\n把三条线索放在一起，可以看到同一种模式反复出现：\n\n1. **Yoneda / 函子点**：对象由它与所有测试对象的映射决定。概形、模空间、模叠（stack）都沿着这条思路定义；模空间问题把“分类几何对象”变成“表示一个函子”，这是现代代数几何的主旋律之一。\n2. **局部—整体障碍**：覆盖空间的单值性、线丛的转移函数、层的 Čech 上同调、群扩张的 Ext 类，都是“局部解能否粘成整体解”的不同表现；$H^1$ 与 $\\operatorname{Ext}^1$ 是这个思想在层与模两个方向上的具体化。\n3. **导出函子**：$\\operatorname{Ext}$、$\\operatorname{Tor}$、群上同调、层上同调、de Rham 上同调都可以放进导出函子/导出范畴的框架。这解释了为什么它们有相似的长正合列、谱序列与维数消失定理。\n4. **对称性**：上一课的表示论在这里以“局部系统的单值表示”“等变层”“旗簇上的表示论”“几何 Langlands”等形式再次出现；这不再是巧合，而是同一个数学结构的多个侧面。\n\n阅读建议：\n\n- **范畴论**：先读 Awodey 的《Category Theory》或 Riehl 的《Category Theory in Context》；Mac Lane 的《Categories for the Working Mathematician》是经典参考，但不宜作为第一本。Leinster 的《Basic Category Theory》也适合入门。先掌握范畴、函子、自然变换、Yoneda、极限与伴随，再考虑单子、富集与高阶范畴。\n- **同调代数**：Weibel 的《An Introduction to Homological Algebra》是标准研究生教材；Hatcher 的《Algebraic Topology》中同调与上同调章节提供几何动机；对交换代数与 Ext/Tor 的深入，可读 Eisenbud 的《Commutative Algebra with a View Toward Algebraic Geometry》。先做熟长正合列、投射/内射分解、Ext 与 Tor 的具体计算，再读谱序列与导出范畴。\n- **层与代数几何**：Hartshorne 的《Algebraic Geometry》是经典，但起点较高；Eisenbud–Harris 的《The Geometry of Schemes》更重几何直观；Vakil 的《The Rising Sea》讲义对初学者更友好；Kashiwara–Schapira 的《Sheaves on Manifolds》适合在掌握层与同调后代进入导出范畴与六函子。先读仿射概形、层与 Čech 上同调，再读书中的 Riemann–Roch 与对偶定理。\n\n**再次说明**：本课是导览。范畴论、同调代数、层论与代数几何的每一块都足以支撑一门一学期的课程，且需要大量计算与证明训练。如果只记住“Yoneda”“层”“Ext”这些名词，而不做具体例子，就无法真正使用这套语言。建议按“一本主教材 + 一本习题导向的书 + 一个具体领域（如代数曲线或代数拓扑）”的组合来学习，边读边算，遇到抽象定义就问自己：它在 $\\mathbf{Set}$、$\\mathbf{Ab}$ 或曲线上的特例是什么？\n\n## 常见误区与适用边界\n\n- **“范畴论只是换一种说法”**：范畴论提供了泛性质、极限、伴随、Yoneda 等精确工具，能统一证明并发现新联系；但它不替代具体计算。泛性质只有在对象存在且唯一（到同构）时才有用；并非每个范畴都有所有极限，也并非每个函子都可表。\n- **“Yoneda 说对象完全由 Hom 决定，所以范畴论没有内容”**：决定的方式是“函子性的”，即不仅要有 Hom 集，还要有复合与自然性；对一般的范畴，Yoneda 嵌入不一定本质满射，可表性是一个实质条件。\n- **“预层就是层”**：不是。常值预层在两点离散空间上不满足粘合；层化修正它，且保持茎不变。判断层的局部性质时要区分“截面上”与“茎上”。\n- **“Ext 与 Hom 差不多，只是多一个下标”**：$\\operatorname{Ext}^1$ 分类非分裂扩张，可能非零即使 Hom 很小；高阶 Ext 测量更高阶的障碍。计算前要选对投射/内射分解，并注意环与模的左右约定。\n- **“上同调只是同调的另一个记号”**：同调与上同调通过系数配对、对偶与 Universal Coefficient Theorem 相关，但不是简单互换；层上同调 $H^1(X,\\mathcal O_X^\\times)$ 与拓扑 $H_1$ 完全不是一回事（前者分类线丛，后者是基本群的 Abel 化）。\n- **“谱序列只要会 $E_2$ 页就行”**：真正的计算必须知道微分、收敛与可能的扩张问题；不同谱序列的 $E_2$ 页可能相同而极限不同。先学一个具体例子，再谈一般理论。\n- **“概形就是代数簇”**：概形包含非约化、非既约、算术信息与一般基点，比经典簇更广；并非每个概形都像簇那样“由多项式方程在代数闭域上定义”。具体问题要核对分离、有限型、既约等条件。\n- **“导出范畴让困难消失”**：导出范畴把问题变清楚，但并不使计算自动变简单；许多具体 Ext/层上同调仍需分解、谱序列与几何输入。六函子与反常层等理论需要长期训练。\n\n范畴、层与同调不是现代数学的装饰，而是把“局部—整体”“对称—线性化”“障碍—分类”这些共同模式精确化的语言。读到这里，你的下一步不是再背更多定义，而是选一个具体方向（例如代数曲线上的 Riemann–Roch，或 $\\operatorname{Ext}$ 对群扩张的分类），在一本教材里把相关章节的计算与证明完整做一遍。",
      "checks": [
        {
          "type": "single",
          "question": "关于 Yoneda 引理，下列哪项正确？",
          "options": [
            "A. 每个函子都同构于某个可表函子",
            "B. 若对象 $A,B$ 的函子 $\\operatorname{Hom}(A,-)$ 与 $\\operatorname{Hom}(B,-)$ 自然同构，则 $A\\cong B$",
            "C. 每个范畴都有所有小极限",
            "D. 自然变换一定是自然同构"
          ],
          "answer": 1,
          "explanation": "Yoneda 引理给出 $\\operatorname{Nat}(\\operatorname{Hom}(A,-),F)\\cong F(A)$。取 $F=\\operatorname{Hom}(B,-)$ 可知 $\\operatorname{Hom}(A,-)\\cong\\operatorname{Hom}(B,-)$ 当且仅当 $A\\cong B$，即 Yoneda 嵌入是全忠实的。A 错：可表性是很强的条件，并非每个函子都可表。C 错：并非每个范畴都完备。D 错：自然变换未必在每个对象上都是同构。",
          "id": "modern-topics-2--check-1"
        },
        {
          "type": "multiple",
          "question": "关于拓扑空间 $X$ 上的预层与层，以下哪些说法正确？",
          "options": [
            "A. 层满足局部性：两个截面若在每个开覆盖成员上的限制相等，则它们相等",
            "B. 层满足粘合性：一族在覆盖交上相容的截面可粘合为唯一的整体截面",
            "C. 任意常值预层都是层",
            "D. 开集上的连续实值函数构成一个层",
            "E. 支在一点 $x$ 上的摩天大楼预层（$U\\ni x$ 时取 $A$，否则取 $0$）是层"
          ],
          "answer": [
            0,
            1,
            3,
            4
          ],
          "explanation": "A、B 正是层公理。C 错：在两点离散空间上，常值预层上的两个截面可以在空交上相容却无法粘成整体截面；其层化是局部常值函数层。D 对：连续函数逐点局部相容就能唯一粘合。E 对：摩天大楼层满足局部性与粘合性，是茎函子/包含函子的重要例子。",
          "id": "modern-topics-2--check-2"
        },
        {
          "type": "single",
          "question": "设 $n>1$，则 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)$ 同构于：",
          "options": [
            "A. $0$",
            "B. $\\mathbb Z$",
            "C. $\\mathbb Z/n$",
            "D. $\\mathbb Z/n^2$"
          ],
          "answer": 2,
          "explanation": "取投射分解 $0\\to\\mathbb Z\\xrightarrow{\\times n}\\mathbb Z\\to\\mathbb Z/n\\to0$，对 $\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z)$ 作用得 $0\\to0\\to\\mathbb Z\\xrightarrow{\\times n}\\mathbb Z\\to\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)\\to0$，故 $\\operatorname{Ext}^1\\cong\\mathbb Z/n\\mathbb Z$。这里 $\\operatorname{Hom}(\\mathbb Z/n,\\mathbb Z)=0$，因为 $\\mathbb Z$ 无挠。",
          "id": "modern-topics-2--check-3"
        },
        {
          "type": "input",
          "question": "考虑链复形 $0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\to0$（左边 $\\mathbb Z$ 在次数 $1$，右边在次数 $0$）。求 $H_0$。",
          "accepted": [
            "Z/2",
            "Z/2Z",
            "Z2",
            "Z_2",
            "Z/2Z"
          ],
          "placeholder": "输入例如 Z/2",
          "explanation": "$H_1=\\ker(\\times2)=0$；$H_0=\\operatorname{coker}(\\times2)=\\mathbb Z/2\\mathbb Z$，因为 $\\partial_0=0$、$B_0=\\operatorname{im}(\\times2)=2\\mathbb Z$，故 $H_0=\\mathbb Z/2\\mathbb Z$。",
          "id": "modern-topics-2--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "设 $(P,\\pi_i)$ 与 $(Q,\\rho_i)$ 都是一个范畴中对象 $X_1,\\dots,X_n$ 的乘积（即都满足乘积的泛性质）。证明存在唯一同构 $f:P\\to Q$，使 $\\rho_i\\circ f=\\pi_i$ 对所有 $i$ 成立，并写出其逆的对应性质。",
          "hint": "分别把 $Q$ 与 $P$ 当作测试对象，使用乘积的泛性质得到 $f:Q\\to P$（或反向）及 $g:P\\to Q$；再用泛性质中的“唯一性”证明 $f\\circ g$ 与恒等态射相等。",
          "solution": "由 $(Q,\\rho_i)$ 的泛性质，取测试对象 $T=P$ 与态射 $\\pi_i:P\\to X_i$，存在唯一态射 $f:P\\to Q$ 使 $\\rho_i\\circ f=\\pi_i$ 对所有 $i$。由 $(P,\\pi_i)$ 的泛性质，取测试对象 $T=Q$ 与态射 $\\rho_i:Q\\to X_i$，存在唯一态射 $g:Q\\to P$ 使 $\\pi_i\\circ g=\\rho_i$。考虑 $g\\circ f:P\\to P$：对每个 $i$，$\\pi_i\\circ(g\\circ f)=(\\pi_i\\circ g)\\circ f=\\rho_i\\circ f=\\pi_i$。而 $\\mathrm{id}_P$ 也满足 $\\pi_i\\circ\\mathrm{id}_P=\\pi_i$。由 $(P,\\pi_i)$ 的泛性质中“满足 $\\pi_i\\circ h=\\pi_i$ 的 $h:P\\to P$ 唯一”，得 $g\\circ f=\\mathrm{id}_P$。同理 $f\\circ g:Q\\to Q$ 满足 $\\rho_i\\circ(f\\circ g)=\\rho_i$，故 $f\\circ g=\\mathrm{id}_Q$。因此 $f$ 是同构，满足 $\\rho_i\\circ f=\\pi_i$，其逆 $g=f^{-1}$ 满足 $\\pi_i\\circ f^{-1}=\\rho_i$。唯一性：若 $f'$ 也满足 $\\rho_i\\circ f'=\\pi_i$，则由 $(Q,\\rho_i)$ 的泛性质，$f'=f$。",
          "id": "modern-topics-2--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "在两点离散空间 $X=\\{0,1\\}$ 上定义预层 $\\mathcal F$：$\\mathcal F(\\varnothing)=0$，$\\mathcal F(\\{0\\})=\\mathcal F(\\{1\\})=\\mathcal F(X)=\\mathbb Z$；限制映射在非空开集之间为恒等（同集合），到空集为零映射。(1) 证明 $\\mathcal F$ 不是层；(2) 求其层化 $\\mathcal F^+$ 在 $X$、$\\{0\\}$、$\\{1\\}$ 上的截面；(3) 说明常值预层与常值层的区别，以及层化对茎的作用。",
          "hint": "用开覆盖 $X=\\{0\\}\\cup\\{1\\}$；两个截面在交 $\\{0\\}\\cap\\{1\\}=\\varnothing$ 上自动相容，但若存在粘合截面 $s\\in\\mathcal F(X)$，则它限制到 $\\{0\\}$ 和 $\\{1\\}$ 必须分别等于给定截面。",
          "solution": "(1) 取开覆盖 $X=\\{0\\}\\cup\\{1\\}$。令 $s_0=1\\in\\mathcal F(\\{0\\})$，$s_1=0\\in\\mathcal F(\\{1\\})$。交为空集，二者在 $\\mathcal F(\\varnothing)=0$ 上的限制都是 $0$，故相容。若 $\\mathcal F$ 是层，应存在唯一 $s\\in\\mathcal F(X)=\\mathbb Z$ 使 $s|_{\\{0\\}}=s_0=1$ 且 $s|_{\\{1\\}}=s_1=0$。但限制映射 $\\mathcal F(X)\\to\\mathcal F(\\{0\\})$ 与 $\\mathcal F(X)\\to\\mathcal F(\\{1\\})$ 都是恒等，故 $s$ 同时等于 $1$ 与 $0$，矛盾。因此 $\\mathcal F$ 不是层。(2) 层化后，开集 $U$ 上的截面是局部常值函数 $U\\to\\mathbb Z$（把 $\\mathbb Z$ 看作离散群）。对离散空间，每个函数都局部常值，故 $\\mathcal F^+(X)=\\mathbb Z\\times\\mathbb Z$（在 $0$ 与 $1$ 处任意取值），$\\mathcal F^+(\\{0\\})\\cong\\mathbb Z$，$\\mathcal F^+(\\{1\\})\\cong\\mathbb Z$，$\\mathcal F^+(\\varnothing)=0$。(3) 常值预层“每个非空开集都取 $A$”没有记录不同连通分支可以取不同值；常值层 $\\underline A$ 的截面是局部常值函数，在连通空间上确实只有常值函数（所以 $\\Gamma(X,\\underline A)=A$），在两点离散空间上则给出 $A\\times A$。层化修正的是整体截面的粘合，不改变茎：$\\mathcal F^+_0=\\mathcal F_0=\\mathbb Z$、$\\mathcal F^+_1=\\mathbb Z$（因为茎只看点附近的截面）。",
          "id": "modern-topics-2--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "设 $n>1$。(1) 取投射分解 $0\\to\\mathbb Z\\xrightarrow{\\times n}\\mathbb Z\\to\\mathbb Z/n\\to0$，计算 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)$，并说明为什么 $\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/n,\\mathbb Z)=0$；(2) 解释 $\\operatorname{Ext}^1$ 对短正合列的分类意义，并指出分裂扩张对应哪个元素、$\\operatorname{Ext}^1=0$ 意味着什么；(3) 说明为什么 $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z,\\mathbb Z)=0$，以及 $\\operatorname{Ext}^1\\ne0$ 并不与 $\\operatorname{Hom}=0$ 矛盾。",
          "hint": "对 $\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z)$ 作用得到长正合列；$\\mathbb Z$ 是自由模，因而投射；$\\operatorname{Ext}^1(M,N)$ 与 $0\\to N\\to E\\to M\\to0$ 的等价类一一对应。",
          "solution": "(1) 对正合列 $0\\to\\mathbb Z\\xrightarrow{\\times n}\\mathbb Z\\to\\mathbb Z/n\\to0$ 作用反变函子 $\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z)$，得到正合列\n$0\\to\\operatorname{Hom}(\\mathbb Z/n,\\mathbb Z)\\to\\operatorname{Hom}(\\mathbb Z,\\mathbb Z)\\xrightarrow{\\times n}\\operatorname{Hom}(\\mathbb Z,\\mathbb Z)\\to\\operatorname{Ext}^1(\\mathbb Z/n,\\mathbb Z)\\to\\operatorname{Ext}^1(\\mathbb Z,\\mathbb Z)\\to0$。\n$\\operatorname{Hom}(\\mathbb Z/n,\\mathbb Z)=0$：若 $f:\\mathbb Z/n\\to\\mathbb Z$，则 $n f(1)=f(n\\cdot1)=f(0)=0$，而 $\\mathbb Z$ 无挠，故 $f(1)=0$。$\\operatorname{Hom}(\\mathbb Z,\\mathbb Z)\\cong\\mathbb Z$，中间的映射是乘以 $n$。$\\mathbb Z$ 是自由模从而是投射模，故 $\\operatorname{Ext}^1(\\mathbb Z,\\mathbb Z)=0$。于是 $\\operatorname{Ext}^1(\\mathbb Z/n,\\mathbb Z)\\cong\\operatorname{coker}(\\times n:\\mathbb Z\\to\\mathbb Z)\\cong\\mathbb Z/n\\mathbb Z$。(2) 对模 $M,N$，$\\operatorname{Ext}^1_R(M,N)$ 与形如 $0\\to N\\to E\\to M\\to0$ 的短正合列的等价类（在固定 $M,N$ 的链同构意义下，Baer 和给出群结构）一一对应；零元对应分裂扩张 $E\\cong N\\oplus M$。因此上面的扩张 $0\\to\\mathbb Z\\xrightarrow{\\times n}\\mathbb Z\\to\\mathbb Z/n\\to0$ 对应一个非零类（可以取为类 $1\\in\\mathbb Z/n$），$n>1$ 时它不分裂，因为中间项 $\\mathbb Z$ 无挠而 $\\mathbb Z\\oplus\\mathbb Z/n$ 有 $n$-挠。$\\operatorname{Ext}^1(M,N)=0$ 对所有 $N$ 成立当且仅当 $M$ 是投射模；类似地 $\\operatorname{Ext}^1(M,N)=0$ 对所有 $M$ 成立当且仅当 $N$ 是内射模。这也解释了为什么 $\\mathbb Z$ 投射导致 $\\operatorname{Ext}^1(\\mathbb Z,\\mathbb Z)=0$，而 $\\mathbb Z/n$ 不是投射的。(3) 如上，$\\mathbb Z$ 自由故投射，$\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z,\\mathbb Z)=0$。$\\operatorname{Hom}(\\mathbb Z/n,\\mathbb Z)=0$ 说明“从 $\\mathbb Z/n$ 到 $\\mathbb Z$ 没有非零同态”，但 $\\operatorname{Ext}^1\\cong\\mathbb Z/n$ 测量的是“把 $\\mathbb Z$ 扩张到 $\\mathbb Z/n$ 的方式”，两者是不同的层级的对象；$\\operatorname{Ext}^1$ 非零恰恰记录了非分裂扩张的存在，并不与 $\\operatorname{Hom}=0$ 矛盾。",
          "id": "modern-topics-2--exercise-3"
        }
      ],
      "takeaways": [
        "泛性质（乘积、极限、伴随）用“对所有测试对象的映射”刻画对象；Yoneda 引理说明对象由 $\\operatorname{Hom}$ 函子决定到同构。",
        "范畴、函子与自然变换把“自然性”精确化；伴随给出自由—遗忘、张量—Hom 等统一模式，但并非每个函子可表、每个范畴完备。",
        "链复形的同调测量闭链模边界的障碍；长正合列、投射分解与导出函子 ($\\operatorname{Ext}$、$\\operatorname{Tor}$) 是计算的核心工具。",
        "层把局部数据粘成整体；层上同调测量粘合障碍，$H^1(X,\\mathcal O_X^\\times)\\cong\\operatorname{Pic}(X)$ 与 Riemann–Roch 展示其几何力量。",
        "范畴论、同调代数与层论是统一语言而非万能工具；本课只是导览，需以一本主教材、具体例子与大量习题继续深入。"
      ],
      "furtherReading": [
        {
          "title": "Categories for the Working Mathematician",
          "author": "Saunders Mac Lane",
          "note": "范畴论的经典参考书，涵盖极限、伴随、单子、Abel 范畴等；建议先读一本入门教材，再用它查阅与深化。"
        },
        {
          "title": "An Introduction to Homological Algebra",
          "author": "Charles A. Weibel",
          "note": "同调代数的标准研究生教材，投射/内射分解、Ext/Tor、谱序列与导出范畴都有系统讲解，适合本课之后继续学习。"
        },
        {
          "title": "Algebraic Geometry",
          "author": "Robin Hartshorne",
          "note": "代数几何的经典教材，概形、层上同调、Riemann–Roch 与对偶理论的标准来源；起点较高，建议配合交换代数基础与几何直观读物一起读。"
        }
      ]
    },
    {
      "id": "history-1",
      "courseId": "history-of-mathematics",
      "order": 1,
      "title": "从 Euclid 到 Gödel：数学思想史与基础危机",
      "summary": "一篇导览式数学史：从欧几里得公理化与非欧几何，经 19 世纪分析严格化与集合论悖论，走到 Gödel 不完全性定理、连续统假设的独立性与可计算性，并讨论怎样负责任地读史。",
      "estimatedMinutes": 70,
      "objectives": [
        "解释欧几里得公理化理想、第五公设的独立性与双曲几何模型的相对协调性。",
        "说明 19 世纪分析严格化（ε–δ、实数构造）与集合论悖论之间的思想联系。",
        "准确陈述 Gödel 两条不完全性定理的条件与结论，区分它们与一阶逻辑完全性定理。",
        "解释连续统假设独立于 ZFC 的含义，区分“不可判定”“相对协调”与“任意编造”。",
        "识别时代错置、辉格史观、单一源头叙事与“危机”叙事的局限，并能规划进一步阅读。"
      ],
      "content": "## 为什么要读数学史\n\n提起数学史，很多人脑中浮现的是一串名字和年份：欧几里得、牛顿、高斯、黎曼、哥德尔……但数学史真正有价值的不是“谁在何时发现了什么”，而是理解**问题如何逼出概念、概念如何改变严格性的标准、共同体如何接受或拒绝一种论证**。为什么 19 世纪的分析学家觉得微积分的基础不够牢固？为什么非欧几何的出现动摇了“欧氏几何是唯一真理”的信念？为什么希尔伯特纲领在 1930 年代遇到根本障碍，而数学并未因此停摆？\n\n这是一篇**导览**，不是一部通史，也不可能覆盖所有地区、所有分支。下文以“公理化—严格化—基础研究—可计算性”为主线，同时提醒你：这条线索不是数学的全部，也不是唯一的历史叙事。阅读时请始终保持两个区分：**史料说了什么**与**后人如何解释它**；以及**用今天的标准评判过去**与**把过去当作通往现在的准备**。\n\n## 从公理化理想到非欧几何\n\n古希腊数学通常被视为“公理化方法”的起点。欧几里得的《几何原本》（约公元前 300 年）从定义、公设与公理出发，用演绎方式组织几何与数论知识。它的意义不在于“每一条证明都符合现代形式化标准”，而在于展示了一种理想：**结论应当从明确的前提出发，经可检验的推理得到**。以现代眼光看，《几何原本》仍有隐含假设、图示依赖与公理系统不完整之处；19 世纪末希尔伯特在《几何基础》（1899）中用更完整的公理系统重新处理欧氏几何，才把“哪些假设是独立的、哪些是必要的”说清楚。\n\n第五公设（平行公设）长期被视为“不够自明”，许多数学家试图从其余公理推出它。18 世纪萨凯里（Saccheri）等人的尝试实际上已经触及双曲几何的雏形，却仍试图把结果归为“荒谬”。到 19 世纪，高斯在私人通信与手稿中、鲍耶（Bolyai，1832 年发表相关附录）与罗巴切夫斯基（Lobachevsky，1829 年起发表）各自发展出**双曲几何**：否定平行公设，保留其余公理，就得到一套自洽的几何，其中过直线外一点可作无穷多条不相交的“直线”，三角形内角和小于 $\\pi$。\n\n真正解决“这套几何是否矛盾”的问题，需要**模型**。Beltrami、Klein 与 Poincaré 等人给出了双曲几何的模型。最著名的 Poincaré 圆盘模型取单位圆盘内部为“平面”，把与边界正交的圆弧（以及直径）定义为“直线”；在这个模型中，双曲几何的公理成立，而平行公设有无穷多个反例。于是得到**相对协调性**：如果欧氏几何是协调的，那么双曲几何也是协调的。反过来说，用欧氏空间中的圆盘来构造模型，并不能证明欧氏几何自身的协调性——它把问题归结到更基础的算术/实数理论。这种“相对协调性”的方法，后来成为公理化研究的标准工具。非欧几何并没有推翻欧氏几何；它证明的是：**平行公设独立于其余公理，欧氏几何不是逻辑上唯一的几何**。黎曼 1854 年的就职演讲进一步发展了内蕴几何与高维流形的思想，为后来 Einstein 的广义相对论提供了数学语言。\n\n## 多元的传统：中国、印度与伊斯兰世界\n\n把数学史讲成“古希腊—欧洲”的单线接力，既不符合史实，也会遮蔽真正的问题意识。至少应提到以下传统：\n\n- **中国**：《九章算术》在汉代成书，分“方田”“粟米”“方程”“勾股”等九章，包含分数运算、比例、线性方程组、负数与二次方程等系统方法；其中“方程术”用算筹进行消元，“正负术”给出正负数的加减法则。魏晋时刘徽注《九章算术》（263 年），用“割圆术”以圆内接正多边形逼近圆面积与圆周率，得到 $3.14$ 量级的近似，并为更精细的计算提供了方法。南朝祖冲之在 5 世纪把圆周率算到小数点后七位（$3.1415926<\\pi<3.1415927$），并提出密率 $355/113$。南宋秦九韶《数书九章》（1247 年）研究高次方程的数值解法与一次同余方程组（大衍求一术）等。这些工作的风格是**算法化、构造化**的：给出可执行的步骤与数值结果，而不是以欧氏公理—演绎的形式呈现。\n- **印度**：阿耶波多（Aryabhata，499 年）使用位值制并制作正弦表，给出圆周率的近似值；婆罗摩笈多（Brahmagupta，628 年）系统讨论了零与负数的运算规则，并研究二次方程；14 世纪的 Madhava 与 Kerala 学派传统上被归于用无穷级数逼近三角函数与 $\\pi$ 的工作（其传承与若干结果的归属在学界仍有讨论，因此用“传统上归于”而非断言）。\n- **伊斯兰世界**：花拉子米（al-Khwarizmi，约 820 年）的代数著作系统讨论一次、二次方程的解法，“al-jabr”成为“algebra”一词的来源；他也参与了印度数字向阿拉伯世界的传播，“算法”（algorithm）一词后来由他的拉丁化名字演变而来。欧玛尔·海亚姆（Omar Khayyam，11 世纪）用圆锥曲线几何方法求解三次方程；13 世纪纳西尔丁·图西（al-Tusi）推动三角学成为独立学科。8–13 世纪的翻译与注释运动保存、传播了大量希腊与印度文献，并产生新的创造。\n\n这些传统并非“等待欧洲人启蒙的 precursors”。它们有各自的问题、符号、证明标准与传播方式。用“是否像《几何原本》那样从公理演绎”来裁判它们，是一种狭隘的尺度；同样，把它们简单地说成“其实早就发现了某定理”，也会掩盖不同的概念框架。更合适的问法是：**他们想解决什么问题？用什么工具？如何验证答案？这些知识如何传播与转化？**\n\n## 严格化：从微积分到实数\n\n17 世纪后期，牛顿与莱布尼茨各自发展出微积分（牛顿的流数法与莱布尼茨的符号体系），随后欧拉、伯努利家族、达朗贝尔、拉格朗日等人把它变成强大的计算工具。18 世纪的分析充满形式操作：无穷级数、微分、积分被灵活地使用，许多结果惊人地有效，但基础问题——无穷小到底是什么、发散级数何时可以操作、极限如何定义——并没有被系统回答。傅里叶在 19 世纪初研究热传导时使用三角级数，引发了关于收敛性、连续性与可积性的深入问题；这些问题成为 19 世纪严格化的直接动力之一。\n\n19 世纪的数学家逐步重写基础：\n\n- **柯西**在《分析教程》（1821）等著作中用极限与连续性组织微积分，试图给出更严格的证明；\n- **波尔查诺**在 1810 年代已对连续性与介值定理给出较早的严格处理；\n- **魏尔斯特拉斯**把 ε–δ 语言系统化，用“任意小但固定”的拟制取代“无穷小”的直观；他还给出了处处连续但处处不可微的函数（1872 年），说明“连续”远不像直观想象的那样光滑；\n- **戴德金**（1872）用有理数的“分割”定义实数，**康托**用有理数 Cauchy 序列构造实数；实数系的完备性从此成为分析的基础；\n- **皮亚诺**（1889）用公理刻画自然数，**弗雷格**（1879、1884、1893/1903）发展逻辑主义，试图把算术归约为逻辑；\n- **希尔伯特**（1899）为几何建立完整公理系统，推动“公理、模型、独立性、协调性”的研究。\n\n需要避免一个简化叙事：**19 世纪的严格化不是某一天完成的，也不是所有数学家都同意的一套标准**。柯西的证明以今天的标准看仍有漏洞，魏尔斯特拉斯的 ε–δ 也经历了传播与接受的过程；分析算术化（把极限概念归结为实数，再把实数归结为算术/集合）之后，集合论的协调性又成为新问题。严格性不是“绝对的标准”，而是随共同体的问题与方法不断调整的规范。\n\n## 集合论、悖论与基础危机\n\n康托在 1870–1890 年代创立集合论：1874 年证明实数不可数，1891 年给出对角线论证，提出基数与序数的理论；1878 年提出**连续统假设**（CH）：实数的每个无限子集要么可数与自然数等势，要么与实数等势。集合论为实数、函数与无限提供了统一语言，但朴素集合论（任意性质都决定一个集合）很快遇到困难：\n\n- **Burali-Forti 悖论**（1897）：所有序数的集合会导致矛盾；\n- **Russell 悖论**（1901 年由 Russell 发现，1902 年告知 Frege）：所有“不属于自身”的集合组成的集合是否属于自身？\n- 康托悖论、Richard 悖论等也相继出现。\n\n这些悖论动摇了 Frege 的逻辑主义纲领：如果“集合”可以随意由性质定义，矛盾似乎不可避免。Frege 生前未能解决，Russell 与 Whitehead 在《数学原理》（1910–1913）中用类型论与更复杂的技术重建逻辑与数学；Zermelo（1908）给出集合论公理，后经 Fraenkel、Skolem 等人补充，形成 **ZFC**。选择公理（AC）与连续统假设成为公理化讨论的焦点；Hilbert 在 1900 年的 23 个问题中把 CH 列为第一问题、把算术协调性列为第二问题。\n\n1920 年代，**Hilbert 纲领**试图用“有限主义”的方法证明形式化数学（至少是算术与分析）的协调性，从而一劳永逸地确保数学基础的可靠性。与之相对，Brouwer 的直觉主义（20 世纪初）拒绝把排中律无限制地用于无限对象，强调构造性；Heyting 后来给出直觉主义逻辑的形式化。逻辑主义、形式主义、直觉主义之间的争论被称为“基础危机”（Grundlagenstreit），但要注意：这是一场关于**基础**的深刻争论，并不意味着当时的日常数学研究全面停滞，也不意味着所有数学家都接受“危机”这一叙事框架。\n\n## Gödel 与 Hilbert 纲领的边界\n\n1931 年，Gödel 发表了两条不完全性定理。要理解它们，先要理解 Gödel 的**算术化**：把形式系统的公式、证明与可证明性编码为自然数的算术性质，构造出“公式 $G$ 在系统中不可证”的算术句子 $G$，使得系统能证明等价式 $G\\leftrightarrow\\neg\\operatorname{Prov}(\\ulcorner G\\urcorner)$。由此得到：\n\n> **第一不完全性定理（Gödel–Rosser 形式）** 设 $T$ 是协调的、可有效公理化的形式系统，能够解释足够多的算术（例如包含 Robinson 算术 $Q$ 或 PA 的核心）。则存在句子 $\\sigma$，使 $T$ 既不能证明 $\\sigma$，也不能证明 $\\neg\\sigma$。对 Gödel 句 $G$：若 $T$ 协调，则 $T$ 不能证明 $G$，于是 $G$ 在标准模型 $\\mathbb N$ 中为真；在更强的可靠性假设（如 Gödel 原始证明中的 $\\omega$-协调性）下，$\\neg G$ 也不能被证明。Rosser 通过改造句子，使“既不可证也不可反驳”只依赖协调性。\n>\n> **第二不完全性定理** 若 $T$ 满足上述条件且协调，则 $T$ 不能证明自身的协调性 $\\operatorname{Con}(T)$。\n\n这里“足够多的算术”不能省：Presburger 算术（只有加法）是完备且可判定的；实数的一阶理论（有序实闭域）也是完备的。另一方面，一阶逻辑本身有一个**完全性定理**（Gödel，1929）：一阶逻辑的语义有效公式恰好是可由逻辑规则证明的公式；这与“具体公理系统不能判定所有算术真理”是两个不同层面的“完全性”，不要混淆。第一定理也不意味着“所有真理都不可证”或“数学不可靠”；它说的是：任何满足条件的、可有效公理化且协调的系统，总存在它无法判定的句子，且这样的系统不能证明自身的协调性。\n\n对 Hilbert 纲领的影响是直接的：如果数学的形式系统 $T$ 满足第二定理的条件，那么“在 $T$ 内部用有限主义方法证明 $T$ 的协调性”就不可能完成。Hilbert 纲领的原始强形式因此受挫；但“证明论”并未终结：Gentzen 在 1936 年用超限归纳到序数 $\\varepsilon_0$ 证明了 PA 的协调性（这种归纳不能在 PA 内部形式化）；后来的序数分析、逆向数学、构造性数学与相对协调性证明继续发展。**Gödel 定理不是“数学的死亡证明”，而是划定了“可有效公理化的形式系统能做到什么”的边界。**\n\n几个常见的误解需要澄清：\n\n- **“Gödel 证明了数学是不协调的”**：完全没有。定理以“若 $T$ 协调”为前提；它不提供 $T$ 不协调的证明。\n- **“Gödel 证明了任何真理都不可证”**：不对。对具体的 $T$，存在不可判定的句子；许多具体命题在更强的系统中可证。Gödel 句 $G$ 本身也可以在更强且协调的理论中被证明，例如 PA 的 Gödel 句可在 $\\mathrm{PA}+\\operatorname{Con}(\\mathrm{PA})$ 中证明（该更强理论的协调性需要另行保证）；这说明“不可判定”是相对于具体系统而言的。\n- **“Gödel 定理只适用于数学，不适用于其他系统”**：它适用于所有满足条件的形式系统；条件（协调、可递归公理化、足够算术）必须核对。\n- **“既然不完备，数学就没有严格性”**：不完备用语“可证性”而非“严格性”；数学的证明标准与形式系统的可证性是两个不同概念。数学实践中的严格性仍然有效，且形式化、证明助手正在把更多证明变成机器可检验的对象。\n\n## 20 世纪：可计算性、独立性与形式化\n\nGödel 的工作与可计算性理论相互呼应。Turing（1936）用图灵机定义“可计算”，证明停机问题不可判定；Church 用 λ-演算独立地给出可计算性的刻画。**Church–Turing 论题**说：直观上可有效计算的函数恰好是图灵可计算的（这是一个关于“有效计算”概念的论题，而非一个能由形式定义直接证明的定理）。停机问题不可判定与 Gödel 第一不完全性定理在限制“有效可证/可算”能力上是同一类现象在不同领域的表现。\n\n在集合论中，连续统假设的独立性是 20 世纪基础研究的另一座里程碑：\n\n- **Gödel（1940）** 构造可构造宇宙 $L$，证明若 ZF 协调，则 ZFC+CH（更强地，ZFC+GCH）协调；\n- **Cohen（1963）** 发明力迫法（forcing），证明若 ZFC 协调，则 ZFC+$\\neg$CH 协调。\n\n于是，若 ZFC 协调，则 CH 既不能被 ZFC 证明，也不能被 ZFC 反驳——这就是 **CH 独立于 ZFC**。注意这里“独立”是一个**相对协调性**陈述：它不直接说 CH“没有真假”，而是说 ZFC 的公理不足以决定它。不同的 ZFC 模型给出不同的答案；集合论学者通过大基数、力迫公理、内模型等研究“在什么更强的公理下能得到什么结论”，部分问题至今开放。CH 的独立性也不意味着“数学可以随意编造”：$\\neg$CH 与 CH 都有具体的模型，证明它们需要严格的构造与验证。\n\n另一个方向是**形式化**。四色定理（Appel–Haken，1976）是第一个引起广泛讨论的计算机辅助证明；Kepler 猜想（Hales，1998）随后由 Flyspeck 项目在 2014 年完成形式化验证；过去十多年，Lean、Coq、Isabelle 等证明助手与数学库（如 mathlib）快速发展，近年甚至有对高深定理片段的大规模形式化项目（如 Liquid Tensor Experiment）。这些工作不改变数学定理的“真”，但改变了“什么算可接受的证明”的实践边界：机器可检验的证明正在成为严格性的一种新形式。与此同时，计算复杂性理论（如 P 与 NP 问题，至今未解）、算法随机性、逆数学与模型论等方向仍在发展，基础研究远未“结束”。\n\n20 世纪数学的另一条主线是**结构主义与范畴化**：Bourbaki 学派试图用结构统一数学；Eilenberg 与 Mac Lane 在 1945 年引入范畴、函子与自然变换；Grothendieck 用概形与上同调重写代数几何。这些发展不在本课的主线上，但它们与“基础”问题一样，说明数学不是一堆孤立定理，而是不断重新组织、寻找统一语言的实践。\n\n## 怎样读史：史料、解释与常见误区\n\n读数学史时，至少注意以下问题：\n\n- **时代错置（anachronism）**：不要用现代记号与概念去“翻译”古代文本，然后把差异当成“他们早就会了”或“他们不够严格”。欧几里得没有 Dedekind 分割，也没有现代集合论；他有自己的公理观与证明实践。问“这在当时解决什么问题”比问“这相当于今天的哪个定理”更有意义。\n- **辉格史观（Whig history）**：只把过去当作通往现在的准备，忽略失败的道路、当时更受关注的问题与其他可能性。非欧几何、发散级数、集合论悖论都曾引发激烈争论；被遗忘的尝试同样是历史的一部分。\n- **单一源头叙事**：数学并非从古希腊一路传到欧洲的单线；中国、印度、伊斯兰世界以及其他地区都有独立的创造与传播网络。翻译、贸易、宗教与教育制度都影响知识的流动。\n- **“危机”叙事**：基础危机、第一次数学危机等说法有启发意义，但也可能夸大戏剧性、把复杂过程压缩成“英雄拯救/毁灭”的故事。更好的问法是：什么问题、哪些人、在什么制度与学术背景下，推动了哪些改变？\n- **引文与归属**：不要相信脱离出处的“名人名言”；许多流传甚广的引语无法追溯到可靠来源。本课在不确定处使用“传统上归于”“通常认为”等措辞，请读者也保持这种谨慎。\n- **一手史料与二手叙述**：教科书的“标准故事”往往已经过简化；阅读至少一段翻译的一手文献（如《几何原本》的定义与公设、Gödel 论文的引言与主要定理陈述），会比只看二手概括更有收获。\n\n## 阅读路径\n\n- 若想先建立全景：Stillwell 的《Mathematics and Its History》简明而主题清晰；Boyer 与 Merzbach 的《A History of Mathematics》更全面，适合作为参考书。\n- 若想深入古希腊、非欧几何与 19 世纪严格化：Katz 的《A History of Mathematics: An Introduction》提供了较丰富的历史与文献脉络；Kline 的《Mathematical Thought from Ancient to Modern Times》以宏大叙事见长，但篇幅长、解释性强，适合批判性阅读。\n- 若想专攻 19 世纪分析严格化与集合论：Bottazzini 的《The Higher Calculus: A History of Real and Complex Analysis from Euler to Weierstrass》与 Ferreirós 的《Labyrinth of Thought: A History of Set Theory and Its Role in Modern Mathematics》是专门而深入的研究；Lakatos 的《Proofs and Refutations》以多面体欧拉公式的历史为例，讨论数学发现与证明的辩证过程，兼具历史与哲学价值。\n- 若想读 Gödel：Nagel 与 Newman 的《Gödel's Proof》是短小经典的入门；进一步可读 Gödel 1931 年论文的英译本与导论，以及关于不完全性定理的专门著作。\n- 对基础与哲学问题感兴趣：可查阅《Stanford Encyclopedia of Philosophy》中关于 Gödel 不完全性定理、希尔伯特纲领、集合论与连续统假设的条目（在线资源，注意引用版本与日期）。\n\n阅读建议：先读一本通史建立时间线，再选一个感兴趣的片段读一手材料与专门研究；比较不同作者的叙述，注意他们的问题意识与立场差异。不要把任何一本通史当作最终真理；历史研究本身也在不断修正。\n\n最后，回到本课的主线：从公理化理想到严格化，从集合论悖论到 Gödel 不完全性定理，再到可计算性、独立性与形式化，数学的“基础”不是一个已经完成的大厦，而是一个持续被追问、修正与重建的领域。这些讨论没有削弱数学的价值；它们让我们更清楚数学知识以什么方式可靠、在什么意义上有限，以及为什么严格性值得珍惜。",
      "checks": [
        {
          "type": "single",
          "question": "在假设 ZFC 协调的前提下，下列哪一项独立于 ZFC？",
          "options": [
            "A. 选择公理（AC）",
            "B. 连续统假设（CH）",
            "C. Zorn 引理",
            "D. Gödel 第一不完全性定理"
          ],
          "answer": 1,
          "explanation": "AC 是 ZFC 的公理；Zorn 引理在 ZF 中与 AC 等价，因此不是独立命题；Gödel 第一不完全性定理是关于形式系统的元定理，不是 ZFC 语言中的句子。CH 由 Gödel（1940，可构造宇宙）与 Cohen（1963，力迫法）证明独立于 ZFC：若 ZFC 协调，则 CH 与 $\\neg$CH 都不可由 ZFC 证明。",
          "id": "history-1--check-1"
        },
        {
          "type": "single",
          "question": "Gödel 第一不完全性定理的适用条件，最准确的表述是：",
          "options": [
            "A. 对任意形式系统都成立，无论是否协调",
            "B. 系统协调、可有效公理化，并能解释足够多的算术",
            "C. 系统协调且完备",
            "D. 系统协调但不含任何算术"
          ],
          "answer": 1,
          "explanation": "定理要求系统协调、递归（有效）可公理化，并能表达足够多的算术（如包含 Robinson 算术 $Q$ 或 PA 的核心）。相容且完备的系统（如真算术）不是有效可公理化的；Presburger 算术只有加法，是完备可判定的，不满足“足够算术”；不协调的系统会证明一切，谈“不可判定”没有意义。",
          "id": "history-1--check-2"
        },
        {
          "type": "multiple",
          "question": "关于非欧几何，以下哪些说法正确？",
          "options": [
            "A. 双曲几何在适当形式化下满足欧氏几何除平行公设以外的其他公理，并否定平行公设",
            "B. Klein 圆盘模型或 Poincaré 圆盘模型可在欧氏几何中构造，从而给出双曲几何相对于欧氏几何的相对协调性",
            "C. 非欧几何的发现证明了欧氏几何的公理彼此矛盾",
            "D. 球面几何中三角形的内角和小于 $\\pi$",
            "E. 双曲几何中过直线外一点有无穷多条与该直线不相交的“直线”"
          ],
          "answer": [
            0,
            1,
            4
          ],
          "explanation": "A、B 对：双曲几何与圆盘模型展示了平行公设的独立性（相对于欧氏几何的协调性）；模型在欧氏几何中构造，因此若欧氏几何协调，则双曲几何协调。C 错：非欧几何没有证明欧氏几何矛盾，只证明平行公设不能由其余公理推出。D 错：球面几何中三角形内角和大于 $\\pi$；双曲几何中才小于 $\\pi$。E 对：双曲平面中过线外一点有无穷多条“平行线”。",
          "id": "history-1--check-3"
        },
        {
          "type": "input",
          "question": "在 ZFC 协调的前提下，连续统假设的独立性由 Gödel（1940，可构造宇宙）与哪位数学家（1963，力迫法）完成？输入其姓氏（英文或中文均可）。",
          "accepted": [
            "Cohen",
            "科恩",
            "Paul Cohen",
            "P. Cohen",
            "保罗·科恩"
          ],
          "placeholder": "输入数学家的姓氏",
          "explanation": "Gödel 用可构造宇宙 $L$ 证明：若 ZF 协调，则 ZFC+CH（甚至 GCH）协调；Cohen 用力迫法证明：若 ZFC 协调，则 ZFC+$\\neg$CH 协调。两者合起来说明 CH 独立于 ZFC。",
          "id": "history-1--check-4"
        }
      ],
      "exercises": [
        {
          "level": "基础",
          "prompt": "为什么说欧几里得第五公设（平行公设）独立于其余公理？请用双曲几何与 Poincaré 圆盘模型说明“相对协调性”的含义；(2) 这种模型能否证明欧氏几何自身的协调性？(3) Hilbert 的《几何基础》对“公理化”作了什么推进？",
          "hint": "如果第五公设能由其余公理推出，那么任何满足其余公理的结构都必须满足它；但 Poincaré 圆盘中存在过线外一点的多条“平行线”，构成反例。相对协调性指“若欧氏几何协调，则双曲几何协调”。",
          "solution": "(1) 把平行公设写成 Playfair 形式：过直线外一点，至多有一条直线与已知直线不相交。Poincaré 圆盘模型取单位圆盘内部为“平面”，把与边界正交的圆弧和直径定义为“直线”。在这个模型中，欧氏几何除平行公设外的公理（在 Hilbert 的公理系统中）成立，但过直线外一点可以作无穷多条不相交的“直线”，三角形内角和小于 $\\pi$。如果平行公设能由其余公理逻辑推出，那么任何满足其余公理的结构都必须满足它；圆盘模型提供了反例，所以它不能由其余公理推出，即独立。相对协调性：圆盘模型是在欧氏几何（实数、圆、角度等）中构造的；如果欧氏几何协调，那么模型中的“双曲几何”也协调——否则欧氏几何中就会出现矛盾。(2) 不能。模型方法把双曲几何的协调性归结为欧氏几何的协调性，但没有证明欧氏几何自身协调。Hilbert 的《几何基础》（1899）用完整的公理系统重写欧氏几何，明确公理之间的逻辑关系，并借助算术/实数模型来讨论协调性与独立性；最终几何的协调性被归结为实数理论（进而算术/集合论）的协调性，而后者不能由几何模型本身“绝对地”证明。(3) Hilbert 把“公理化”提升为一门元数学研究：给出点、线、面、关联、顺序、合同、平行、连续等公理，明确哪些概念是基本的、哪些命题是独立的，并示范了用模型证明独立性与相对协调性的方法。这是 19 世纪末到 20 世纪初公理化运动的典型代表，也直接影响了后来的形式化与基础研究。",
          "id": "history-1--exercise-1"
        },
        {
          "level": "进阶",
          "prompt": "(1) 概括 Hilbert 纲领的目标与“有限主义”方法；(2) 说明 Gödel 第一、第二不完全性定理分别如何阻断这一纲领的原始计划；(3) 指出 Hilbert 纲领之后哪些方面仍然存活和发展；(4) 说明“Gödel 定理表明数学不可靠/不协调”这一说法错在哪里。",
          "hint": "Hilbert 希望把数学形式化为可有效公理化的系统，并在系统内部（或更弱的有限主义元理论中）证明其协调性；第二不完全性定理说协调的系统不能证明自身的协调性。注意 Gentzen 1936 年的协调性证明使用了 PA 不可形式化的超限归纳。",
          "solution": "(1) Hilbert 纲领希望在 1920 年代把数学（至少算术与分析）形式化为符号系统，并用“有限主义”的、构造性的、关于有限符号串的推理证明系统的协调性（以及尽可能的完备性与保守性），从而在一个可靠而有限的元理论中确保全部数学的可靠性。其动机之一是回应集合论悖论与直觉主义的挑战，并把“数学基础”变成严格的数学研究（证明论）。(2) 第一不完全性定理表明：任何满足条件（协调、有效可公理化、足够算术）的系统 $T$ 都不完备，存在 $T$ 无法判定的句子；因此“给出一个完备的、可有效公理化的算术系统并证明其完备性”这一目标无法实现。第二不完全性定理表明：这样的 $T$ 若协调，则不能在 $T$ 内部证明 $\\operatorname{Con}(T)$。Hilbert 的有限主义推理通常形式化在 PRA（原始递归算术）中，而 PRA 是 PA 的子理论，因此同样的论证也能在 PA 中形式化；如果有限主义能证明 PA 的协调性，就会在 PA 内证明 $\\operatorname{Con}(\\mathrm{PA})$，与第二定理矛盾。因此 Hilbert 原始纲领的强形式——用有限主义方法一劳永逸地证明形式系统的协调性——不可能按原计划完成。(3) 但证明论并未终结，反而转型：Gentzen（1936）用超限归纳到序数 $\\varepsilon_0$ 证明了 PA 的协调性，这一方法超出了 PA 可形式化的范围；序数分析、证明论强度与相对协调性、模型论、逆向数学、构造性/直觉主义数学、类型论，以及当代的形式化与证明助手（Coq、Lean、Isabelle 等）都继承并改造了 Hilbert 的问题意识。Hilbert 纲领的“局部版本”（为具体系统找恰当的手段证明协调性）仍在发展。(4) Gödel 定理都以“若 $T$ 协调”为前提，并未证明任何具体系统不协调；它限制的是“可有效公理化的形式系统证明自身或全部算术真理”的能力，而不是数学推理的可靠性。数学中大量具体定理仍被严格证明；形式化、模型构造与相对协调性提供了另一种严格性。把“不完全”误读成“不协调”或“不可靠”，是把元数学结论与数学实践混为一谈。",
          "id": "history-1--exercise-2"
        },
        {
          "level": "挑战",
          "prompt": "(1) 陈述连续统假设（CH），并说明“CH 独立于 ZFC”的准确含义；(2) 分别说明 Gödel（1940）与 Cohen（1963）证明了什么，以及这些结果依赖什么协调性假设；(3) “独立”是否意味着 CH 没有真假，或数学可以任意编造？请结合模型与真值的关系讨论；(4) 说明 CH 的独立性与 Gödel 不完全性定理的区别，以及它是否使集合论研究失去意义。",
          "hint": "CH：不存在基数严格介于 $\\aleph_0$ 与 $2^{\\aleph_0}$ 之间的无限集（等价地，实数的每个无限子集要么可数，要么与实数等势）。Gödel 的 $L$ 给出 ZFC+GCH 的模型；Cohen 的力迫给出 ZFC+$\\neg$CH 的模型。",
          "solution": "(1) CH 断言：不存在无限基数 $\\kappa$ 使 $\\aleph_0<\\kappa<2^{\\aleph_0}$；等价地，实数的每个无限子集要么与自然数等势，要么与实数等势。“CH 独立于 ZFC”的准确含义是：若 ZFC 协调，则 ZFC 既不能证明 CH，也不能证明 $\\neg$CH；等价地，ZFC+CH 与 ZFC+$\\neg$CH 都与 ZFC 一样协调（相对协调性）。这以 Con(ZFC) 为前提；若 ZFC 不协调，则它证明一切句子，谈论 CH 的独立性就没有意义。(2) Gödel（1940）构造可构造宇宙 $L$：在 $L$ 中 AC 成立且 GCH 成立，因此若 ZF 协调，则 ZFC+GCH（从而 ZFC+CH）协调。Cohen（1963）发明力迫法：从 ZFC 的一个模型出发，构造满足 ZFC+$\\neg$CH 的扩张模型，因此若 ZFC 协调，则 ZFC+$\\neg$CH 协调。两者合起来（加上“ZFC 协调”）推出 CH 既不可证也不可反驳。注意这些是相对协调性定理，不是“在现实世界中证明 CH 为真/假”。(3) 独立不等于“没有真值”或“任意编造”。在每一个具体的 ZFC 模型中，CH 要么真要么假；ZFC 的公理无法在所有模型之间给出统一答案。Gödel 与 Cohen 的证明都是严格的数学构造：它们展示了两类模型，而不是随意宣布公理。可以说“ZFC 不足以决定 CH”，但不能说“CH 既真又假”或“任何命题都可以随便选”。至于预期中的“真实宇宙” $V$ 中 CH 是否为真，这是关于集合论对象与真理观的深入问题；ZFC 的独立性本身不回答它，集合论学者对是否应接受更强的公理（如力迫公理、大基数、Ultimate L 方案等）仍有分歧，尚无法定论。(4) Gödel 第一不完全性定理是一般性结论：任何满足条件的协调、可有效公理化、包含足够算术的系统都有不可判定句子（例如 PA 中的 Goodstein 定理、Paris–Harrington 命题）。CH 的独立性则是关于 ZFC 这一特定系统的具体定理，需要 Gödel 的 $L$ 与 Cohen 的力迫构造；它不是第一不完全性定理的直接推论（第一定理只保证 ZFC 若协调则不完备，但不指出 CH 就是那个不可判定句）。独立性也不使集合论失去意义：它把研究从“在 ZFC 中证明或反驳 CH”转向“在更强的公理下 CH 的后果”“哪些模型满足 CH”“CH 与其他基数算术命题的关系”等问题；大基数、力迫、内模型论与描述集合论都在此基础上继续发展。集合论（以及数学的其他部分）有大量不依赖 CH 的深刻定理；独立性是精确的边界陈述，而不是“什么都行”。",
          "id": "history-1--exercise-3"
        }
      ],
      "takeaways": [
        "非欧几何通过模型展示了平行公设的独立性：几何的协调性只能相对地建立；Hilbert 的《几何基础》把公理化研究变成严格的元数学。",
        "数学史不是单一的欧洲线索；中国、印度、伊斯兰世界等传统有各自的算法、符号与问题意识，不能用现代标准简单裁判。",
        "19 世纪的分析严格化不是一次完成的：ε–δ、实数构造与集合论把分析奠基为算术/集合论，同时也带出新的基础问题。",
        "Gödel 不完全性定理有严格的适用条件（协调、有效可公理化、足够算术）；它限制形式系统的自证能力，不是“数学不协调”或“数学不可靠”的证明。",
        "CH 独立于 ZFC 是具体的相对协调性定理（Gödel 1940 与 Cohen 1963），不等于“任意编造”；集合论在更强公理、模型与结构研究中继续发展。"
      ],
      "furtherReading": [
        {
          "title": "Mathematics and Its History",
          "author": "John Stillwell",
          "note": "简明而主题清晰的数学史，适合先建立从古代到 20 世纪的整体时间线与问题意识。"
        },
        {
          "title": "A History of Mathematics",
          "author": "Carl B. Boyer, Uta C. Merzbach",
          "note": "覆盖范围广、资料丰富的通史，适合作为查阅各时期人物、文献与争论的参考书；注意不同版本的修订差异。"
        },
        {
          "title": "Gödel's Proof",
          "author": "Ernest Nagel, James R. Newman",
          "note": "薄而经典的 Gödel 不完全性定理入门，用相对初等的方式解释算术化、对角线构造与不完全性的核心思路。"
        }
      ]
    }
  ]
};
