# Module 1：Object

## 蛋白质作为一个可设计的分子对象

我们现在进入整棵树的第一大枝：

```text
Protein Design Biology
│
├── 1. Object
│       amino acid → residue → peptide chain → sequence → domain
│
├── 2. Encoding
│       DNA → gene → mRNA → codon → expression
│
├── 3. Structure
│       backbone → secondary structure → tertiary structure → stability
│
├── 4. Function
│       binding → interface → specificity → catalysis
│
└── 5. Design Evidence
        mutation → evolution → model → assay → design loop
```

今天讲：

```text
1. Object
│
├── 1.1 Amino acid
├── 1.2 Residue
├── 1.3 Peptide bond
├── 1.4 Polypeptide chain
└── 1.5 Protein sequence
```

核心问题是：

> 当 protein design 论文说 “we designed a protein sequence”，它到底设计了什么？

答案不是简单地“设计一串字母”。

更准确地说：

> 它是在每个位置选择一个氨基酸残基，让这些化学基团在三维空间中形成稳定结构，并实现某种功能。

---

## 1.1 Amino Acid：蛋白质的基本化学单元

### 1.1.1 知识树位置

```text
Protein object
│
└── Amino acid
      │
      ├── common backbone
      ├── side chain / R group
      ├── chemical properties
      └── becomes residue after polymerization
```

氨基酸是 protein 的最小基本构件。

如果把蛋白质看成一台分子机器：

```text
amino acid = 零件
residue = 零件装进机器后的状态
sequence = 零件排列顺序
structure = 零件在 3D 空间中的装配方式
function = 装配后机器能做什么
```

### 1.1.2 严格定义

**Amino acid / 氨基酸** 是一种同时含有：

```text
amino group
carboxyl group
alpha carbon
hydrogen atom
side chain
```

的有机分子。

标准 α-amino acid 的通用结构是：

```text
        H
        |
NH2 — Cα — COOH
        |
        R
```

其中：

| 部分     | 名称             | 作用                |
| ------ | -------------- | ----------------- |
| `NH2`  | amino group    | 参与形成 peptide bond |
| `COOH` | carboxyl group | 参与形成 peptide bond |
| `Cα`   | alpha carbon   | 中心碳原子             |
| `H`    | hydrogen       | 连在 Cα 上           |
| `R`    | side chain     | 决定氨基酸类型和性质        |

真正重要的是：

```text
不同 amino acid 的共同骨架基本相同；
真正不同的是 R group / side chain。
```

所以你可以把氨基酸理解为：

```text
common scaffold + variable side chain
```

也就是：

```text
固定主体 + 可变插件
```

### 1.1.3 更严谨一点：生理 pH 下的氨基酸

上面画的是简化图。实际在接近中性 pH 的水溶液中，氨基酸常常以 **zwitterion / 两性离子** 形式存在：

```text
        H
        |
+H3N — Cα — COO-
        |
        R
```

也就是说：

```text
amino group 通常带正电：NH3+
carboxyl group 通常带负电：COO-
```

这点以后很重要，因为 protein 是在水环境里工作的，电荷、极性、溶剂相互作用都会影响结构和功能。

### 1.1.4 最小例子：三个氨基酸

先看三个最小代表。

#### Glycine / G / 甘氨酸

```text
R = H
```

结构最小。

特点：

```text
small
flexible
no real side chain
```

意义：

> Glycine 很灵活，常出现在 tight turns / loops 中，因为它空间限制小。

#### Alanine / A / 丙氨酸

```text
R = CH3
```

特点：

```text
small
hydrophobic
simple
```

意义：

> Alanine 常被用在实验里的 alanine scanning。
> 把某个 residue 变成 alanine，可以测试原来的 side chain 对功能是否重要。

比如：

```text
L45A
```

意思是：

```text
position 45:
Leucine → Alanine
```

这通常是在问：

> 第 45 位的大疏水 side chain 是否对结构或结合重要？

#### Aspartate / D / 天冬氨酸

```text
R = negatively charged carboxylate group
```

特点：

```text
negatively charged
polar
often surface-exposed
can form salt bridges
can participate in active sites
```

意义：

> Aspartate 带负电，经常参与电荷相互作用，也常见于 enzyme active site。

### 1.1.5 氨基酸不是“字母”，而是化学对象

在 ML 论文里，蛋白序列经常写成：

```text
MKTFFVLLL...
```

这看起来像字符串。

但每个字母背后是一个真实的化学基团。

例如：

```text
A = Alanine = 小疏水 side chain
D = Aspartate = 负电 side chain
K = Lysine = 正电 side chain
F = Phenylalanine = 大疏水芳香环
C = Cysteine = 可形成 disulfide bond
P = Proline = 刚性、容易打断 helix
G = Glycine = 小、灵活
```

所以：

```text
protein sequence 不是普通字符串；
它是一个化学性质序列。
```

这句话非常重要。

### 1.1.6 20 种氨基酸应该怎么记？

不要一开始硬背 20 个。
先按 **chemical role** 记。

#### 第一层分类

```text
20 amino acids
│
├── Hydrophobic
│       喜欢埋在蛋白内部
│
├── Polar uncharged
│       可以形成氢键，常在表面或功能位点
│
├── Charged
│       带正电或负电，参与盐桥、电荷识别
│
├── Aromatic
│       有芳香环，体积大，可参与疏水和 π 相互作用
│
└── Special cases
        Glycine, Proline, Cysteine 等结构特性特殊
```

#### 简化表

| 类型          | 代表氨基酸         | 核心直觉    | protein design 里的意义          |
| ----------- | ------------- | ------- | ---------------------------- |
| Hydrophobic | A, V, L, I, M | 不喜欢水    | 构成 hydrophobic core          |
| Polar       | S, T, N, Q    | 可形成氢键   | 表面、loop、识别位点                 |
| Positive    | K, R, H       | 带正电     | 结合负电区域、DNA/RNA、盐桥            |
| Negative    | D, E          | 带负电     | 结合正电区域、催化、盐桥                 |
| Aromatic    | F, Y, W       | 大、疏水、有环 | packing、binding interface    |
| Special     | G, P, C       | 几何或化学特殊 | turn、helix breaker、disulfide |

现在你不需要记完整细节。
你只需要先建立这个模型：

```text
每个 amino acid = 一个带有特定大小、电荷、极性、形状、柔性的 side chain。
```

### 1.1.7 Side Chain 是 protein design 的核心

在蛋白质中，主链形成整体骨架，但 side chains 决定很多局部性质。

你可以这样想：

```text
backbone = 蛋白质的骨架路线
side chains = 从骨架上伸出来的化学功能部件
```

类似：

```text
一根主链
│
├── side chain 1
├── side chain 2
├── side chain 3
├── side chain 4
└── side chain 5
```

设计蛋白的时候，一个核心问题是：

```text
在 backbone 的每个位置，应该放哪个 side chain？
```

例如某个位置在蛋白内部：

```text
buried core position
```

通常更适合：

```text
L, I, V, F, M 等 hydrophobic residues
```

不适合：

```text
D, E, K, R 等 charged residues
```

因为带电 residue 如果被埋在疏水内部，可能非常不稳定。

但如果某个位置在蛋白表面：

```text
surface-exposed position
```

就可能更适合：

```text
polar or charged residues
```

因为它们可以和水相互作用，提高 solubility。

### 1.1.8 一个最小设计例子

假设我们有一个小蛋白的某个位置：

```text
Position 23 is buried inside the protein core.
```

现在模型要选择这个位置放什么 amino acid。

候选：

```text
A = Alanine
L = Leucine
D = Aspartate
K = Lysine
F = Phenylalanine
```

分析：

| 候选 | 性质    | 是否适合 buried core | 原因                      |
| -- | ----- | ---------------: | ----------------------- |
| A  | 小疏水   |         可以，但可能太小 | 可能留下 cavity             |
| L  | 大疏水   |              很适合 | 有利于 hydrophobic packing |
| D  | 负电    |            通常不适合 | buried charge 不稳定       |
| K  | 正电    |            通常不适合 | 长且带电，埋进去代价大             |
| F  | 大疏水芳香 |             可能适合 | 但体积大，需要空间匹配             |

所以这个位置可能选择：

```text
L or F
```

而不是：

```text
D or K
```

这就是 protein design 的基本直觉之一。

### 1.1.9 这和 ProteinMPNN / inverse folding 的关系

ProteinMPNN 这类模型做的事情可以粗略理解为：

```text
给定 backbone structure
        ↓
为每个位置选择合适的 amino acid
        ↓
输出 protein sequence
```

也就是：

```text
structure → sequence
```

这叫 **inverse folding**。

如果某个位置在 hydrophobic core，模型倾向选疏水 residue。
如果某个位置暴露在水中，模型倾向选 polar / charged residue。
如果某个位置需要和 target 形成氢键，模型可能选能 donate / accept hydrogen bond 的 residue。

所以你以后看模型设计蛋白，本质上可以问：

```text
模型是否学会了每个位置应该放什么 side chain？
```

---

## 1.2 Residue：氨基酸进入蛋白链后的形式

现在进入第二个概念。

### 1.2.1 知识树位置

```text
Amino acid
   ↓ polymerization
Residue
   ↓ connected by peptide bonds
Polypeptide chain
   ↓ folds
Protein structure
```

### 1.2.2 定义

**Residue / 残基** 指的是：

> 氨基酸被连接进蛋白质链之后留下来的那一部分。

为什么叫 residue？

因为两个 amino acids 形成 peptide bond 的时候，会脱去一分子水。

简化表示：

```text
amino acid 1 + amino acid 2
        ↓ dehydration reaction
dipeptide + H2O
```

形成链之后，原来的 amino acid 不再是完整游离氨基酸，而是蛋白链的一部分，所以叫 residue。

### 1.2.3 Amino acid vs residue

这是一个重要区别。

| 词          | 含义             | 场景                              |
| ---------- | -------------- | ------------------------------- |
| amino acid | 游离氨基酸，或泛指氨基酸类型 | 20 amino acids                  |
| residue    | 蛋白链中的某个氨基酸单位   | residue 45, active-site residue |

比如：

```text
The protein contains 150 residues.
```

意思是：

```text
这个蛋白质链有 150 个氨基酸单位。
```

不是说瓶子里有 150 个游离氨基酸。

再比如：

```text
Lysine 32 is a catalytic residue.
```

意思是：

```text
第 32 位的 Lysine 残基参与催化功能。
```

---

## 1.3 Peptide Bond：残基之间怎么连起来？

### 1.3.1 定义

**Peptide bond / 肽键** 是一个 amino acid 的 carboxyl group 和另一个 amino acid 的 amino group 之间形成的共价键。

简化：

```text
AA1-COOH + H2N-AA2
        ↓
AA1-CO-NH-AA2 + H2O
```

其中：

```text
-CO-NH-
```

就是 peptide bond。

### 1.3.2 肽键为什么重要？

因为 peptide bond 让 amino acids 连成线性链：

```text
AA1 — AA2 — AA3 — AA4 — AA5
```

这条链叫：

```text
polypeptide chain
```

蛋白质就是一条或多条 polypeptide chains 折叠形成的分子。

---

## 1.4 Polypeptide Chain：蛋白质首先是一条有方向的链

蛋白质链有方向性。

一端叫：

```text
N-terminus
```

另一端叫：

```text
C-terminus
```

方向是：

```text
N-terminus → C-terminus
```

蛋白序列通常也按这个方向写。

例如：

```text
M E F G K L
```

默认意思是：

```text
N-terminus - M - E - F - G - K - L - C-terminus
```

这个方向性很重要。

因为：

```text
MEFGKL
```

和：

```text
LKGFEM
```

不是同一个蛋白。

就像：

```text
ABCDE
```

和：

```text
EDCBA
```

不是同一个字符串。

但在蛋白里，方向不仅是字符串顺序问题，还影响结构折叠和功能。

---

## 1.5 Protein Sequence：蛋白质的一维表示

### 1.5.1 定义

**Protein sequence** 是蛋白质中 residues 按 N-terminus 到 C-terminus 顺序排列的一维表示。

例如：

```text
MKTFFVLLL...
```

每个字母代表一个 residue type。

### 1.5.2 Sequence 是抽象表示，不是完整蛋白

这点很重要。

```text
Protein sequence ≠ complete protein reality
```

sequence 只告诉你：

```text
有哪些 residue
它们按什么顺序排列
```

但没有直接告诉你：

```text
它折叠成什么结构
它是否稳定
它是否能结合 target
它是否能在细胞中表达
它是否会聚集
```

所以 protein design 不能只生成一个 sequence 就结束。

完整问题是：

```text
sequence
↓
structure
↓
stability
↓
function
↓
experiment
```

---

## 1.6 把今天内容合成一张小树

```text
Protein object
│
├── Amino acid
│       ├── common backbone
│       └── side chain determines chemical property
│
├── Residue
│       └── amino acid after incorporation into protein chain
│
├── Peptide bond
│       └── covalent bond connecting residues
│
├── Polypeptide chain
│       ├── linear chain of residues
│       └── has direction: N → C
│
└── Protein sequence
        ├── one-dimensional representation
        └── chemical-property sequence, not just text
```

---

## 1.7 今天最核心的 mental model

你要先记住这个：

```text
Protein design 的最小动作：
在一条有方向的 protein chain 上，
为每个 residue position 选择一个 amino acid side chain。
```

更具体：

```text
position 1  → M
position 2  → E
position 3  → F
position 4  → G
position 5  → K
...
```

但每个选择都不是任意的。

每个位置的选择要满足：

```text
local geometry
chemical compatibility
folding stability
solubility
binding or catalytic function
evolutionary plausibility
experimental expressibility
```

这就是为什么蛋白设计难。

---

## 1.8 论文中常见表达

以后你读论文时会看到这些表达：

```text
residue
amino acid type
side chain
backbone
N-terminus
C-terminus
sequence length
mutate residue i to alanine
hydrophobic residue
charged residue
polar residue
aromatic residue
designed sequence
```

它们都属于今天这棵小树。

例如：

> We mutated interface residues to alanine.

意思是：

```text
我们把 binding interface 上的一些 residue 换成 alanine，
用来测试这些 side chains 是否对结合重要。
```

再例如：

> The model predicts amino acid identities conditioned on the backbone.

意思是：

```text
给定蛋白主链结构，
模型预测每个位置应该是什么 amino acid。
```

这就是 inverse folding / sequence design 的核心。

---

## 1.9 检查问题

你现在应该能回答：

1. amino acid 和 residue 有什么区别？
2. protein sequence 为什么不是普通字符串？
3. side chain 为什么是 protein design 的核心？
4. 为什么 buried core 通常喜欢 hydrophobic residues？
5. 为什么 protein sequence 有 N → C 方向？
6. ProteinMPNN 这类模型在分子层面到底是在预测什么？

---

## 下一步

下一节继续在 **Object** 这棵树里往下走，但会进入更关键的结构接口：

```text
Object → Backbone and side chain

也就是：
蛋白质里哪些部分属于 backbone？
哪些部分属于 side chain？
为什么 backbone 决定整体几何，
而 side chain 决定很多化学功能？
```

这是理解后面 **structure、folding、ProteinMPNN、RFdiffusion** 的必要前置知识。


## 1.6 Backbone and Side Chain：蛋白质的“骨架”和“插件”

上一节我们建立了这条小链：

```text id="wwa7h4"
amino acid → residue → peptide bond → polypeptide chain → protein sequence
```

现在继续往下拆：

```text id="4jv6pd"
Protein object
│
├── 1. composition
│       amino acid → residue → peptide chain
│
├── 2. geometry
│       backbone → peptide plane → torsion angles
│
├── 3. chemistry
│       side chain → charge / polarity / hydrophobicity / size
│
└── 4. representation
        sequence / coordinates / structure file
```

今天重点是：

```text id="xyouiu"
Backbone vs Side Chain
```

这是 protein design 里最核心的二分法之一。

---

### 0. 今天的核心问题

当我们看一个 protein residue 时，它不是一个单纯的字母。

每个 residue 可以拆成两部分：

```text id="4owfbk"
residue
│
├── backbone part
│       决定这条蛋白链的几何走向
│
└── side chain part
        决定这个位置的化学性质
```

所以 protein design 的很多任务都可以理解成：

```text id="zcpagy"
先设计 backbone 形状
再给每个 backbone position 安装合适的 side chain
```

粗略对应到模型：

```text id="j0czm8"
RFdiffusion:
主要生成 backbone / 3D scaffold

ProteinMPNN:
给定 backbone，预测 sequence / residue identities

AlphaFold / ESMFold:
给定 sequence，预测 3D structure
```

---

### 1. Backbone：蛋白质主链

#### 1.1 知识树位置

```text id="hwn1sm"
Protein object
│
└── Backbone
      │
      ├── repeated atoms: N - Cα - C
      ├── peptide bond
      ├── peptide plane
      ├── torsion angles
      └── defines overall chain geometry
```

---

#### 1.2 一句话定义

**Backbone / 主链** 是蛋白质中所有 residue 共享的重复骨架，主要由：

```text id="y97sqs"
N - Cα - C - O
```

这些原子组成。

每个 residue 的 backbone 大致是：

```text id="s0k33n"
      O
      ||
N — Cα — C
    |
    R
```

其中：

```text id="2j7p5y"
N, Cα, C, O = backbone atoms
R = side chain
```

---

#### 1.3 更完整的链式图

多个 residue 连起来时，backbone 像这样重复：

```text id="10s81w"
N — Cα — C — N — Cα — C — N — Cα — C
    |             |             |
    R1            R2            R3
```

其中：

```text id="afl3zy"
横向主链 = backbone
向下伸出的 R1/R2/R3 = side chains
```

这个图非常重要。

你要形成一个直觉：

> 蛋白质不是一串珠子，而是一条有方向、有角度、有刚性限制的化学链。
> side chains 是挂在这条链上的不同化学基团。

---

### 2. Side Chain：侧链

#### 2.1 知识树位置

```text id="mbgo35"
Protein object
│
└── Side chain
      │
      ├── attached to Cα
      ├── varies across amino acids
      ├── determines residue chemistry
      ├── adopts rotamers
      └── drives packing / binding / catalysis
```

---

#### 2.2 一句话定义

**Side chain / 侧链** 是连在 `Cα` 上的可变部分，也就是不同 amino acid 之间真正不同的地方。

在通用结构里：

```text id="x1xs2x"
        H
        |
NH2 — Cα — COOH
        |
        R
```

这个 `R` 就是 side chain。

---

#### 2.3 最小例子

| Amino acid       | Side chain | 性质      |
| ---------------- | ---------- | ------- |
| Glycine, G       | `H`        | 最小、最灵活  |
| Alanine, A       | `CH3`      | 小、疏水    |
| Aspartate, D     | 带负电基团      | 负电、亲水   |
| Lysine, K        | 长链正电基团     | 正电、柔性   |
| Phenylalanine, F | 芳香环        | 大、疏水、刚性 |
| Cysteine, C      | 含硫基团       | 可形成二硫键  |

所以：

```text id="k9jum9"
backbone 类似
side chain 不同
```

这就是为什么蛋白序列里的字母变化，本质上是侧链变化。

---

### 3. Backbone vs Side Chain：核心区别

| 层面              | Backbone                              | Side chain                              |
| --------------- | ------------------------------------- | --------------------------------------- |
| 中文              | 主链                                    | 侧链                                      |
| 是否所有 residue 共享 | 基本共享                                  | 每种 amino acid 不同                        |
| 主要作用            | 决定链的几何路径                              | 决定化学性质                                  |
| 参与什么            | folding geometry, secondary structure | packing, binding, catalysis, solubility |
| 在模型中            | backbone coordinates                  | amino acid identity / rotamer           |
| 典型问题            | 这个结构形状合理吗？                            | 这个位置该放什么 residue？                       |

一句话总结：

```text id="c2i08g"
Backbone 决定蛋白的形状框架；
Side chain 决定这个框架上的化学功能。
```

---

### 4. 为什么 backbone 不是完全自由的？

如果蛋白质主链可以任意旋转，那 protein design 会简单很多。

但现实中，backbone 有很强的几何约束。

主要来自三个东西：

```text id="rsg11f"
1. peptide bond 有部分双键性质
2. peptide plane 比较刚性
3. phi / psi torsion angles 受空间限制
```

我们逐个讲。

---

#### 4.1 Peptide Bond 有部分双键性质

两个 amino acid 通过 peptide bond 连接：

```text id="c4hq6z"
AA1 — CO — NH — AA2
```

中间的：

```text id="e1xx5x"
C — N
```

就是 peptide bond。

它不是普通单键那么自由，因为它有 **partial double-bond character / 部分双键性质**。

结果是：

```text id="c52tpi"
peptide bond 不太能自由旋转
```

这会让局部 backbone 呈现比较固定的平面结构。

---

#### 4.2 Peptide Plane：肽平面

因为 peptide bond 不自由旋转，周围几个原子倾向于在一个平面上。

这个平面叫：

```text id="fuslto"
peptide plane
```

简化理解：

```text id="ulnt4k"
Cα — C — N — Cα
```

这几个原子附近比较像一个刚性板。

所以蛋白主链不是一条完全软的绳子，而更像：

```text id="eihzge"
一串连接起来的半刚性小板
```

这些小板之间可以转动，但不是任意转动。

---

#### 4.3 Phi / Psi Angles：主链的两个关键角度

虽然 peptide bond 本身不太能转，但是 backbone 还有两个主要可旋转角度：

```text id="3w5hr9"
φ = phi
ψ = psi
```

你现在不用记具体是哪几个原子形成的角，只需要先知道：

```text id="udqr1z"
每个 residue 的 backbone 构象，主要由 φ 和 ψ 两个角度决定。
```

直观上：

```text id="6uz8z2"
residue i 的 backbone
│
├── phi angle: 控制前一段怎么转
└── psi angle: 控制后一段怎么转
```

不同的 phi/psi 组合会形成不同局部结构：

```text id="e86zmz"
某些 φ/ψ 范围 → alpha helix
某些 φ/ψ 范围 → beta sheet
某些 φ/ψ 范围 → loop / turn
```

这就是二级结构的几何来源之一。

---

#### 4.4 Ramachandran Plot：哪些角度允许，哪些不允许

因为原子有体积，不能互相撞在一起，所以 phi/psi 角不是随便取的。

允许的角度区域可以画在一张图上，叫：

```text id="kyy9rd"
Ramachandran plot
```

你现在先记住它的意义：

```text id="egmjic"
Ramachandran plot = backbone geometry 的合法性地图
```

它告诉我们：

```text id="jhi1co"
哪些 φ/ψ 组合在空间上合理
哪些 φ/ψ 组合会造成 steric clash
```

在蛋白设计中，如果一个生成的 backbone 落在大量不合理角度上，这个结构大概率不真实。

---

### 5. Side Chain 也不是完全自由的

现在看 side chain。

side chain 虽然比 backbone 更可变，但也不是可以任意乱转。

很多 side chain 有常见的空间构象，叫：

```text id="ozylex"
rotamer
```

---

#### 5.1 Rotamer：侧链构象

**Rotamer** 是 side chain 常见的旋转构象。

比如 Lysine 的 side chain 很长：

```text id="kqb3q9"
K = Lysine
```

它可以有多个单键旋转，因此可能有很多构象。

但是由于空间限制和能量偏好，它不会任意乱摆，而是更常出现在某些稳定角度上。

所以：

```text id="79lvuh"
side chain identity 决定“这是什么化学基团”
rotamer 决定“这个化学基团在空间里怎么摆”
```

---

#### 5.2 Side-chain packing：侧链装配

蛋白内部不是空的。

如果一个蛋白折叠得好，它的内部 side chains 通常会紧密填充：

```text id="2n4a22"
hydrophobic core
│
├── Leucine
├── Isoleucine
├── Valine
├── Phenylalanine
└── Methionine
```

这些 side chains 像 3D 拼图一样互相嵌合。

这叫：

```text id="b0wl36"
side-chain packing
```

如果 packing 很差，可能出现：

```text id="2td4b0"
cavity
steric clash
unstable core
misfolding
aggregation
```

---

### 6. 一个最小结构例子

假设我们有一个 5-residue fragment：

```text id="wbt2nn"
Sequence:
A L D K F
```

写成链：

```text id="06a77s"
N-terminus
   ↓
A — L — D — K — F
   ↓
C-terminus
```

每个 residue 都可以拆成：

```text id="qwzvll"
A: backbone + small hydrophobic side chain
L: backbone + large hydrophobic side chain
D: backbone + negative side chain
K: backbone + positive side chain
F: backbone + aromatic hydrophobic side chain
```

更抽象地：

```text id="yq8od3"
position 1: same backbone pattern + A side chain
position 2: same backbone pattern + L side chain
position 3: same backbone pattern + D side chain
position 4: same backbone pattern + K side chain
position 5: same backbone pattern + F side chain
```

所以 sequence：

```text id="qvzyfc"
A L D K F
```

不是普通 5 个字符。

它代表：

```text id="x51ldq"
一条有方向的 backbone 上，
依次挂着 5 个不同 side chains。
```

---

### 7. Protein Design 中的最小动作

现在我们可以更精确地定义 protein design 的一个基本动作。

#### 旧理解

```text id="j0o9gx"
设计 protein = 生成一个 amino acid sequence
```

这个说法太粗。

#### 更严谨的理解

```text id="b9dirp"
设计 protein =
设计一个 backbone geometry，
并在每个 backbone position 上选择合适的 side chain identity 和构象。
```

也就是：

```text id="eheh4o"
Protein design
│
├── backbone design
│       这条链在 3D 空间中怎么走？
│
├── sequence design
│       每个位置是什么 amino acid？
│
└── side-chain packing
        每个 side chain 在空间中怎么摆？
```

---

### 8. 和几类模型的对应关系

这部分非常关键，因为你是 CS 背景。

#### 8.1 Structure prediction

任务：

```text id="nmmsgw"
input: sequence
output: 3D structure
```

例子：

```text id="pqe6g8"
AlphaFold
ESMFold
Protenix
```

问题是：

```text id="d5iat5"
给我 sequence，我预测 backbone 和 side chains 怎么排布。
```

---

#### 8.2 Inverse folding / sequence design

任务：

```text id="dfiz41"
input: backbone structure
output: sequence
```

例子：

```text id="dv0c24"
ProteinMPNN
ESM-IF
```

问题是：

```text id="g2im8f"
给我一个 backbone，我预测每个位置应该是什么 amino acid。
```

直觉：

```text id="x6xk61"
这个位置在 core → 选 hydrophobic residue
这个位置在 surface → 选 polar/charged residue
这个位置在 interface → 选能和 target 互补的 residue
```

---

#### 8.3 Backbone generation

任务：

```text id="j3jmou"
input: design objective / motif / target
output: new backbone
```

例子：

```text id="4p9nfz"
RFdiffusion
```

问题是：

```text id="ju9fh5"
生成一条合理的 3D backbone，让它能承载某种功能。
```

例如 binder design：

```text id="29wbsg"
target surface
↓
generate binder backbone near target
↓
design sequence onto binder backbone
↓
predict and filter complex structure
```

---

#### 8.4 Side-chain packing

任务：

```text id="uh4fgi"
input: backbone + sequence
output: side-chain conformations
```

问题是：

```text id="dcoi2j"
这些 side chains 应该以什么 rotamer 摆放，才能避免 clash 并形成稳定 interaction？
```

Rosetta 这类传统方法里，side-chain packing 是非常重要的模块。

---

### 9. 为什么这个二分法重要？

因为很多论文里的任务，其实是在固定其中一部分，设计另一部分。

#### 情况 1：固定 backbone，设计 sequence

```text id="m7anp1"
Given backbone, design sequence.
```

对应：

```text id="iu0u75"
inverse folding
ProteinMPNN
structure-conditioned sequence design
```

这时模型主要需要学：

```text id="c3z6w2"
每个 backbone environment 适合什么 residue。
```

---

#### 情况 2：固定 function motif，设计 scaffold

```text id="4jsspx"
Given functional motif, design a protein scaffold around it.
```

例如 enzyme design 中，你可能知道 active site 里几个关键 residue 必须在特定空间位置。

然后要设计一个 protein backbone，把这些关键 residue 稳定地放在那里。

这叫：

```text id="5sl7dc"
motif scaffolding
```

---

#### 情况 3：固定 target surface，设计 binder

```text id="z621b3"
Given target protein, design a binder.
```

这里要同时考虑：

```text id="ws4svs"
binder backbone 是否能贴近 target
interface side chains 是否互补
binder 自身是否稳定
complex 是否特异
```

---

### 10. 常见误区

#### 误区 1：sequence 只是字母

错误理解：

```text id="bq7i8j"
MKTFFV 是一个字符串。
```

更准确：

```text id="ni22v9"
MKTFFV 是一条有方向的化学链的抽象表示。
每个字母代表一个 residue type，
也就是一个具体 side chain。
```

---

#### 误区 2：backbone 是一条自由软线

错误理解：

```text id="rxymjm"
蛋白主链像绳子一样随便弯。
```

更准确：

```text id="xyftc2"
backbone 有 peptide plane、torsion angle、steric constraint。
它是受强约束的分子几何对象。
```

---

#### 误区 3：换一个 residue 只改变局部

有时候 mutation 看起来只是换一个 side chain：

```text id="z8pm9z"
L45A
```

但它可能影响：

```text id="eo6h6g"
local packing
hydrophobic core
secondary structure
global stability
binding interface
protein expression
```

所以 sequence-level mutation 可能产生 structure-level 和 function-level 后果。

---

#### 误区 4：side chain 只影响功能，不影响结构

错误。

side chains 不只是功能部件，也强烈影响 folding。

特别是 hydrophobic core：

```text id="e3g0wg"
core packing 好 → protein 稳定
core packing 差 → protein 不稳定或不折叠
```

所以 side chain 同时影响：

```text id="ilrqhg"
structure
stability
function
solubility
evolutionary fitness
```

---

### 11. 今天的小知识树

```text id="6atnmf"
Protein object
│
├── Backbone
│   ├── N - Cα - C - O repeated atoms
│   ├── peptide bond
│   ├── peptide plane
│   ├── φ / ψ torsion angles
│   └── determines chain geometry
│
├── Side chain
│   ├── attached to Cα
│   ├── differs between amino acids
│   ├── determines chemical property
│   ├── adopts rotamers
│   └── drives packing / binding / catalysis
│
└── Design view
    ├── backbone design
    ├── sequence design
    └── side-chain packing
```

---

### 12. 今天最重要的 mental model

你需要形成这个图：

```text id="8mimv9"
protein = backbone path + side-chain chemistry
```

更展开：

```text id="20rjcl"
Backbone:
这条链在 3D 空间怎么走？

Side chain:
每个位置伸出来的化学基团是什么？

Folding:
这些 backbone 和 side chains 能否形成稳定结构？

Function:
这些 side chains 是否能在正确位置产生 binding / catalysis / specificity？
```

---

### 13. 用一句话连接到 protein design

```text id="kgvdaw"
Protein design 的核心不是生成字母，
而是在三维几何约束下安排 side chains，
让整条 backbone 稳定折叠并产生目标功能。
```

---

### 14. 检查问题

你现在应该能回答：

1. backbone 由哪些主要原子组成？
2. side chain 连在哪里？
3. 为什么不同 amino acid 的主要差别来自 side chain？
4. 为什么 peptide bond 会限制 backbone 的自由旋转？
5. phi/psi angles 大致控制什么？
6. rotamer 是什么？
7. ProteinMPNN 为什么可以被理解成“给 backbone 装 side chains”？
8. RFdiffusion 为什么更接近 backbone generation？

---

#### 下一节

下一节我们继续在 **Object** 主枝下走，但开始过渡到 **Structure**：

```text id="4qivnp"
1.7 From sequence to local structure

核心问题：
为什么某些 residues 倾向形成 alpha helix，
某些区域形成 beta sheet，
某些区域形成 loop？

也就是：
protein sequence 如何开始产生 3D structural pattern？
```

下一节会讲：

```text id="3crv9p"
secondary structure
│
├── alpha helix
├── beta sheet
├── loop / turn
└── sequence preference
```

收到。之后我会按这个规则执行：

```text id="a79nri"
1. 一个大单元一次讲完整
2. 所有内容用 1 / 1.1 / 1.1.1 这种编号追踪
3. 同一层级尽量平行、长度相近、功能相似
4. 如果某个部分明显更复杂，就新开下一层，而不是打乱同级结构
5. 每个节点都要有：定义、例子、联系、设计意义
```

现在我们完成 **1.7**。
它是 **Module 1：Object** 的最后一个过渡节点。

---

## 1.7 From Sequence to Local Structure

### 从蛋白质序列到局部结构

### 1.7.0 本节在知识树中的位置

```text id="hjdwcv"
1. Object
│
├── 1.1 Amino acid
├── 1.2 Residue
├── 1.3 Peptide bond
├── 1.4 Polypeptide chain
├── 1.5 Protein sequence
├── 1.6 Backbone and side chain
└── 1.7 From sequence to local structure
```

前面我们知道：

```text id="1pvg48"
protein sequence = 一条有方向的 residue chain
```

也知道每个 residue 可以拆成：

```text id="2eih8a"
backbone + side chain
```

现在的问题是：

> 这条 sequence 为什么不是随便乱弯，而是会形成一些重复出现的局部结构？

这些局部结构就是：

```text id="go18le"
secondary structure / 二级结构
```

---

### 1.7.1 核心问题

#### 1.7.1.1 问题定义

本节回答的问题是：

```text id="7mz2qp"
sequence 如何开始产生 structure？
```

更具体：

```text id="850slx"
为什么某些片段形成 alpha helix？
为什么某些片段形成 beta sheet？
为什么某些片段形成 loop / turn？
为什么某些 amino acid 更偏好某些结构？
```

---

#### 1.7.1.2 最小直觉

蛋白质结构不是从整条链突然变成完整 3D structure 的。

它通常可以理解为逐层形成：

```text id="c8ovkr"
protein sequence
↓
local backbone geometry
↓
secondary structure
↓
tertiary structure
↓
functional protein
```

所以 **1.7** 是从 Object 进入 Structure 的桥。

---

### 1.7.2 Secondary Structure：二级结构

#### 1.7.2.1 定义

**Secondary structure / 二级结构** 是蛋白质主链在局部区域形成的规则空间结构。

它主要由 backbone 的几何和氢键模式决定。

最重要的三类是：

```text id="1740vp"
alpha helix
beta sheet
loop / turn
```

---

#### 1.7.2.2 为什么叫“二级”结构？

蛋白质结构有层级：

```text id="ja9bv5"
primary structure
= amino acid sequence

secondary structure
= local backbone pattern

tertiary structure
= whole-chain 3D fold

quaternary structure
= multiple chains assembled together
```

所以二级结构是：

```text id="zp0wzk"
sequence 之上
whole 3D fold 之下
```

它不是完整蛋白形状，而是局部结构单元。

---

#### 1.7.2.3 最小例子

一条蛋白质片段可能这样组织：

```text id="6oxcbw"
N-terminus
↓
alpha helix
↓
loop
↓
beta strand
↓
beta strand
↓
loop
↓
alpha helix
↓
C-terminus
```

这说明同一条 sequence 中，不同区域可以形成不同局部结构。

---

### 1.7.3 Alpha Helix：α 螺旋

#### 1.7.3.1 定义

**Alpha helix / α 螺旋** 是一种蛋白质主链像弹簧一样卷起来的二级结构。

直观图：

```text id="vjij6k"
alpha helix ≈ 螺旋弹簧
```

更抽象：

```text id="tkj7be"
backbone 沿着一个轴旋转上升
side chains 从螺旋外侧伸出去
```

---

#### 1.7.3.2 结构特点

α 螺旋的关键特点是：

```text id="o7mhgr"
1. backbone 形成规则螺旋
2. backbone 内部形成稳定氢键
3. side chains 朝外伸出
4. 整体比较紧凑、规则
```

特别重要的是第 3 点：

```text id="ma4kla"
side chains 朝外
```

这意味着：

> α helix 的外表面可以用不同 side chains 设计出不同化学性质。

---

#### 1.7.3.3 最小例子

假设有一段 sequence：

```text id="t6molt"
A E L K A L E K
```

这类片段可能形成 amphipathic helix。

**Amphipathic** 的意思是：

```text id="99hmly"
一面偏疏水
一面偏亲水 / 带电
```

例如：

```text id="2m0kb9"
疏水面：A, L, A, L
亲水面：E, K, E, K
```

这种 helix 可以一面埋入蛋白内部，一面接触水或其他分子。

---

#### 1.7.3.4 Sequence preference

不是所有 amino acid 都同样适合 helix。

粗略直觉：

```text id="yevrwq"
Ala / Leu / Glu / Lys 比较常见于 helix
Proline 经常破坏 helix
Glycine 可能让 helix 太灵活
```

为什么 Proline 特殊？

```text id="eh1fdw"
Proline 的 side chain 连回 backbone nitrogen
↓
限制 backbone 几何
↓
容易打断规则 helix
```

所以 Proline 常被称为：

```text id="8s0x45"
helix breaker
```

---

#### 1.7.3.5 和 protein design 的关系

设计 helix 时，你不能只问：

```text id="fb7g6s"
这几个 residue 是什么？
```

你要问：

```text id="tj55b5"
这些 residue 是否支持 helix backbone？
side chains 是否朝向正确？
helix 的一面是否需要疏水？
另一面是否需要亲水？
它是否参与 binding interface？
```

例如 binder design 中，很多 binder 会用 helix 去贴 target surface。

这时 helix 上朝向 target 的一面要设计成：

```text id="ef2mwm"
shape-compatible
charge-compatible
hydrophobic/hydrogen-bond-compatible
```

---

### 1.7.4 Beta Sheet：β 折叠片

#### 1.7.4.1 定义

**Beta sheet / β 折叠片** 是由多条拉伸的 β strand 通过 backbone 氢键并排形成的结构。

需要区分：

```text id="6rcqz6"
beta strand = 单条拉伸片段
beta sheet = 多条 beta strands 组成的片层
```

直观图：

```text id="3lrp4k"
beta strand:  一条拉直的带子

beta sheet:
strand 1  →
strand 2  →
strand 3  →
```

或者：

```text id="76j5jw"
strand 1  →
strand 2  ←
strand 3  →
```

---

#### 1.7.4.2 结构特点

β sheet 的关键特点是：

```text id="m3h0h2"
1. backbone 比 helix 更拉伸
2. 多条 strand 之间形成氢键
3. side chains 常常上下交替伸出
4. 可以形成大面积稳定结构
```

特别重要的是第 3 点：

```text id="a7v2we"
side chains alternate up and down
```

也就是说，一个 β strand 上的 residue 可能交替朝向两面。

---

#### 1.7.4.3 最小例子

假设一个 β strand 是：

```text id="x10tam"
V T V T V T
```

如果 side chains 上下交替，那么可能形成：

```text id="srwyzw"
一面：V V V  偏疏水
另一面：T T T  偏亲水
```

这样它可以一面参与蛋白内部 packing，另一面暴露在水中。

---

#### 1.7.4.4 Parallel vs Antiparallel

β sheet 有两种常见排列方式：

```text id="2kxj6o"
parallel beta sheet
antiparallel beta sheet
```

#### Parallel

```text id="hlfgch"
strand 1: N → C
strand 2: N → C
```

方向相同。

#### Antiparallel

```text id="7xr2p1"
strand 1: N → C
strand 2: C ← N
```

方向相反。

它们的氢键模式不完全一样，所以几何和稳定性也不同。

---

#### 1.7.4.5 和 protein design 的关系

设计 β sheet 时，你需要考虑：

```text id="y6a6pp"
哪些 strand 要配对？
strand 方向是 parallel 还是 antiparallel？
哪些 side chains 朝向 core？
哪些 side chains 朝向 solvent？
sheet 会不会暴露出容易 aggregation 的边缘？
```

β sheet 设计中一个重要风险是：

```text id="hnm7d7"
aggregation / 聚集
```

因为暴露的 β edge 可能和别的蛋白片段继续配对，形成不想要的聚集体。

所以设计 β protein 时，常需要处理：

```text id="5u7ydb"
edge strand protection
negative design against aggregation
```

---

### 1.7.5 Loop and Turn：环区和转角

#### 1.7.5.1 定义

**Loop / 环区** 是连接 helix、sheet 等规则结构的不规则片段。

**Turn / 转角** 是让 protein chain 快速改变方向的短片段。

关系可以这样理解：

```text id="1d3f16"
turn 是一种短而明确的 loop
loop 是更广义的不规则连接区域
```

---

#### 1.7.5.2 结构特点

Loop / turn 的关键特点是：

```text id="17wn3p"
1. 比 helix / sheet 更不规则
2. 通常位于蛋白表面
3. 经常参与 binding 或 active site
4. 构象灵活性更高
5. 设计和预测通常更难
```

不要误以为 loop 不重要。

很多关键功能区域都在 loop 上。

例如：

```text id="4k0q4m"
antibody CDR loops
enzyme active-site loops
receptor binding loops
```

---

#### 1.7.5.3 最小例子

假设一个蛋白结构是：

```text id="b9qeis"
alpha helix
↓
loop
↓
beta sheet
```

这个 loop 的作用可能是：

```text id="gr9nae"
1. 几何连接：把 helix 接到 sheet
2. 功能展示：把某些 side chains 放到 binding site
3. 动态调控：开合 active site
```

所以 loop 不是“空白连接线”，而是经常承担具体功能。

---

#### 1.7.5.4 Sequence preference

Loop / turn 常见一些比较灵活或特殊的 residue：

```text id="j8tj97"
Glycine
Proline
Serine
Asparagine
Aspartate
```

原因：

```text id="uvjz28"
Glycine 小，允许特殊角度
Proline 刚性强，容易制造转角
Ser/N/Asp 等 polar residues 适合表面和氢键网络
```

但是这不是绝对规则，只是偏好。

---

#### 1.7.5.5 和 protein design 的关系

Loop design 很难，因为它要同时满足：

```text id="eup8ya"
1. 两端结构能被正确连接
2. loop 自身构象合理
3. 不产生 steric clash
4. 如果参与功能，关键 side chains 要放在正确位置
5. 不能太 flexible 到失去稳定功能
```

在 antibody design 里，CDR loop 的形状常常决定 binding specificity。
在 enzyme design 里，active-site loop 可能控制 substrate 进入、催化、产物释放。

所以 loop 是：

```text id="wwmmza"
结构上不规则
功能上经常关键
设计上非常困难
```

---

### 1.7.6 Sequence Preference：序列如何影响局部结构

#### 1.7.6.1 核心定义

**Sequence preference** 指不同 amino acid 在不同 secondary structure 中出现概率不同。

不是说某个 amino acid 只能形成某种结构，而是：

```text id="icqtex"
某些 amino acids 更适合 helix
某些更适合 sheet
某些更适合 loop / turn
```

---

#### 1.7.6.2 为什么会有偏好？

主要原因来自三类约束：

```text id="snxunf"
1. backbone geometry
2. side-chain sterics
3. chemical interactions
```

展开：

```text id="8v6aud"
backbone geometry:
某些 residue 更容易采用 helix 或 sheet 需要的 φ/ψ angles

side-chain sterics:
大的 side chain 可能在某些构象下容易 clash

chemical interactions:
某些 residue 更容易稳定特定氢键、电荷或疏水模式
```

---

#### 1.7.6.3 简化偏好表

| Residue 类型          | 常见偏好                 | 直觉                   |
| ------------------- | -------------------- | -------------------- |
| Alanine             | helix                | 小而稳定，适合 helix        |
| Leucine             | helix / core         | 疏水，适合 packing        |
| Valine / Isoleucine | beta sheet           | β-branched，常见于 sheet |
| Glycine             | loop / turn          | 小、灵活                 |
| Proline             | turn / helix breaker | 刚性，打断规则结构            |
| Ser/Thr/Asn/Asp     | loop / surface       | polar，能参与氢键          |

注意：

> 这是统计偏好，不是绝对规则。

---

#### 1.7.6.4 一个最小判断例子

假设你看到一个片段：

```text id="hde3mu"
A L E K A L E K
```

可以初步猜：

```text id="26wvia"
可能形成 alpha helix
```

因为：

```text id="hksp03"
A / L 常见于 helix
E / K 可以在表面形成电荷相互作用
序列有周期性疏水/亲水分布
```

再看另一个片段：

```text id="o39t2q"
V T I S V T I S
```

可以初步猜：

```text id="6axxf7"
可能适合 beta strand
```

因为：

```text id="kz1yfb"
V / I 常见于 beta structures
polar/hydrophobic residues 可能交替朝向两面
```

再看：

```text id="wg4cdz"
G P N D G S
```

可以初步猜：

```text id="efy18s"
可能出现在 loop / turn
```

因为：

```text id="dmzqy9"
G flexible
P creates bend
N/D/S polar and surface-compatible
```

---

### 1.7.7 从 Local Structure 到 Whole Protein

#### 1.7.7.1 层级关系

现在我们把 1.7 放回整体结构层级：

```text id="wskmzl"
sequence
↓
local residue preferences
↓
secondary structure
↓
packing between secondary structures
↓
tertiary structure
↓
function
```

所以 secondary structure 是中间层。

它不是最终目标，但它是理解完整 protein structure 的必要桥梁。

---

#### 1.7.7.2 一个整体例子

假设一条 protein sequence 中有三段局部结构倾向：

```text id="59ttit"
Segment 1: helix-forming
Segment 2: loop-forming
Segment 3: beta-forming
```

那么它可能形成：

```text id="6k6n16"
helix
↓
loop
↓
beta strand
```

但这还不够。

完整 folding 还需要：

```text id="jdwkmd"
helix 和 beta strand 怎么靠近？
疏水 residues 是否埋在内部？
charged residues 是否暴露在表面？
loop 是否能连接正确距离？
整体是否没有 clash？
```

这就是为什么从 sequence 预测 structure 很难。

---

#### 1.7.7.3 和 protein design 的关系

protein design 通常不是只设计单个 helix 或单个 sheet，而是设计：

```text id="2h7i1y"
多个 secondary structure 如何组合成一个稳定 fold
```

例如一个 de novo protein 可能设计成：

```text id="7yyp6l"
helix-loop-helix bundle
```

或者：

```text id="8f7h1s"
beta-alpha-beta motif
```

这时 sequence 需要同时满足：

```text id="po3u39"
局部 secondary structure 合理
全局 tertiary packing 合理
表面 solubility 合理
功能位点几何合理
```

---

### 1.7.8 对 ML 模型的意义

#### 1.7.8.1 Structure prediction

对于 AlphaFold / ESMFold / Protenix 这类模型：

```text id="490i7k"
input: sequence
output: structure
```

模型需要学：

```text id="xhixql"
哪些 sequence pattern 对应 helix？
哪些 pattern 对应 sheet？
哪些 pattern 对应 loop？
这些局部结构如何在全局中组合？
```

所以 secondary structure 是 sequence-to-structure 的中间规律之一。

---

#### 1.7.8.2 Inverse folding

对于 ProteinMPNN 这类模型：

```text id="slqcae"
input: backbone
output: sequence
```

模型需要学反方向：

```text id="08ca5r"
这个 backbone 位置在 helix → 应该放哪些 residue？
这个位置在 beta strand → 应该放哪些 residue？
这个位置在 loop → 应该放哪些 residue？
```

所以它不是简单填字，而是在学习：

```text id="12w57t"
structure-conditioned amino acid distribution
```

---

#### 1.7.8.3 Generative backbone design

对于 RFdiffusion 这类模型：

```text id="c78ttc"
input: design objective
output: backbone / structure
```

模型生成结构时，需要保证：

```text id="rz6xe4"
local geometry 合法
secondary structure 合理
loops 能连接
整体 fold 稳定
function motif 被正确展示
```

如果局部结构都不合理，后面的 sequence design 和实验验证基本没意义。

---

### 1.7.9 常见误区

#### 1.7.9.1 误区一：二级结构完全由单个 residue 决定

错误：

```text id="iuhypj"
看到 Alanine 就一定是 helix。
看到 Valine 就一定是 sheet。
```

正确：

```text id="amz66z"
secondary structure 由局部 sequence pattern、backbone geometry、
氢键、packing 和全局环境共同决定。
```

单个 residue 只有偏好，没有绝对命运。

---

#### 1.7.9.2 误区二：loop 是不重要的随机区域

错误：

```text id="x2cr2g"
loop = random connector
```

正确：

```text id="2r347y"
loop 经常承担 binding、catalysis、specificity、conformational change 等功能。
```

很多蛋白最关键的功能差异就来自 loop。

---

#### 1.7.9.3 误区三：helix 和 sheet 只是形状不同

错误：

```text id="emmsnu"
helix / sheet 只是几何形状不同。
```

正确：

```text id="dj2qkp"
它们的 backbone hydrogen-bond pattern、side-chain orientation、
packing mode、design difficulty 都不同。
```

所以它们在 protein design 里对应不同设计约束。

---

#### 1.7.9.4 误区四：生成 sequence 后自然就会形成想要的 secondary structure

错误：

```text id="06082k"
只要 sequence 看起来像 helix，它就一定形成 helix。
```

正确：

```text id="079q7x"
secondary structure 还受全局 folding context 影响。
一个片段在 isolated peptide 中和在 full protein 中可能表现不同。
```

蛋白设计要同时考虑局部和全局。

---

### 1.7.10 本节小树

```text id="6wdire"
1.7 From sequence to local structure
│
├── 1.7.1 Core question
│       sequence 如何开始产生 structure？
│
├── 1.7.2 Secondary structure
│       局部 backbone pattern
│
├── 1.7.3 Alpha helix
│       螺旋结构，side chains 朝外
│
├── 1.7.4 Beta sheet
│       多条 strand 配对，side chains 上下交替
│
├── 1.7.5 Loop / turn
│       不规则连接区，经常功能关键
│
├── 1.7.6 Sequence preference
│       不同 residue 对不同结构有统计偏好
│
├── 1.7.7 Local → global
│       二级结构组合成三级结构
│
└── 1.7.8 ML relevance
        structure prediction / inverse folding / backbone generation
```

---

### 1.7.11 最核心 mental model

这一节你只需要牢牢记住：

```text id="7beciu"
Protein sequence 不是直接跳到完整 3D structure。
它先通过局部 backbone 几何和 side-chain 偏好，
形成 helix / sheet / loop 等 secondary structures，
再由这些局部结构组合成完整 fold。
```

压缩成一句：

```text id="t27bsw"
sequence → local structure → global fold → function
```

---

### 1.7.12 检查问题

你现在应该能回答：

```text id="7x4szr"
1. secondary structure 是什么？
2. alpha helix 的 side chains 大致朝哪里？
3. beta strand 和 beta sheet 有什么区别？
4. beta sheet 中 side chains 为什么常说是上下交替？
5. loop 为什么不是“不重要的连接线”？
6. Proline 为什么常被称为 helix breaker？
7. sequence preference 是绝对规则还是统计偏好？
8. 为什么 ProteinMPNN 需要理解 helix / sheet / loop 的环境？
9. 为什么 RFdiffusion 生成 backbone 时必须保证局部结构合理？
```

---

### 1.7.13 Module 1 总结：Object 到此完成

我们现在完成了第一个大单元：

```text id="qdu5et"
1. Object
│
├── 1.1 Amino acid
│       蛋白质的基本化学单元
│
├── 1.2 Residue
│       氨基酸进入蛋白链后的形式
│
├── 1.3 Peptide bond
│       residue 之间的共价连接
│
├── 1.4 Polypeptide chain
│       有方向的 residue chain
│
├── 1.5 Protein sequence
│       一维表示，但不是普通字符串
│
├── 1.6 Backbone and side chain
│       backbone 决定几何，side chain 决定化学
│
└── 1.7 From sequence to local structure
        sequence 开始产生 helix / sheet / loop 等局部结构
```

这个单元的总核心是：

```text id="lqj8gc"
Protein is a chemical chain:
sequence gives residue identities,
backbone gives geometry,
side chains give chemistry,
local patterns give secondary structure.
```

中文压缩版：

```text id="m84q8v"
蛋白质不是一串字母，
而是一条有方向、有几何约束、有侧链化学性质的分子链。
```

下一个大单元我们进入：

```text id="1m8ogp"
2. Structure
```

我会按你刚才要求的方式，一次性给出整个大单元的树，并在同一回答中完整讲完各个一级子节点。
