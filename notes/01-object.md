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

# 1.1 Amino Acid：蛋白质的基本化学单元

## 1.1.1 知识树位置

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

---

# 1.1.2 严格定义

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

---

# 1.1.3 更严谨一点：生理 pH 下的氨基酸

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

---

# 1.1.4 最小例子：三个氨基酸

先看三个最小代表。

## Glycine / G / 甘氨酸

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

---

## Alanine / A / 丙氨酸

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

---

## Aspartate / D / 天冬氨酸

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

---

# 1.1.5 氨基酸不是“字母”，而是化学对象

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

---

# 1.1.6 20 种氨基酸应该怎么记？

不要一开始硬背 20 个。
先按 **chemical role** 记。

## 第一层分类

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

---

## 简化表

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

---

# 1.1.7 Side Chain 是 protein design 的核心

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

---

# 1.1.8 一个最小设计例子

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

---

# 1.1.9 这和 ProteinMPNN / inverse folding 的关系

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

# 1.2 Residue：氨基酸进入蛋白链后的形式

现在进入第二个概念。

## 1.2.1 知识树位置

```text
Amino acid
   ↓ polymerization
Residue
   ↓ connected by peptide bonds
Polypeptide chain
   ↓ folds
Protein structure
```

---

## 1.2.2 定义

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

---

## 1.2.3 Amino acid vs residue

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

# 1.3 Peptide Bond：残基之间怎么连起来？

## 1.3.1 定义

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

---

## 1.3.2 肽键为什么重要？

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

# 1.4 Polypeptide Chain：蛋白质首先是一条有方向的链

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

# 1.5 Protein Sequence：蛋白质的一维表示

## 1.5.1 定义

**Protein sequence** 是蛋白质中 residues 按 N-terminus 到 C-terminus 顺序排列的一维表示。

例如：

```text
MKTFFVLLL...
```

每个字母代表一个 residue type。

---

## 1.5.2 Sequence 是抽象表示，不是完整蛋白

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

# 1.6 把今天内容合成一张小树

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

# 1.7 今天最核心的 mental model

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

# 1.8 论文中常见表达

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

# 1.9 检查问题

你现在应该能回答：

1. amino acid 和 residue 有什么区别？
2. protein sequence 为什么不是普通字符串？
3. side chain 为什么是 protein design 的核心？
4. 为什么 buried core 通常喜欢 hydrophobic residues？
5. 为什么 protein sequence 有 N → C 方向？
6. ProteinMPNN 这类模型在分子层面到底是在预测什么？

---

# 下一步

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
