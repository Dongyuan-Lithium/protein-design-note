# 总览：蛋白质设计的知识树

这是整个笔记的根节点。在进入任何具体模块之前，先建立一张能记得住的"主树"，
之后所有概念都挂在这棵树上，而不是不断堆叠新的并列模块。

## 0. 根问题

学习的目标不是"学生物"，而是回答一个工程问题：

> **Root Question：如何设计一个在现实中能表达、能折叠、能工作的蛋白质？**

整棵树都围绕这个根问题展开。每一个节点都是这个问题的一个子问题，
而不是一个孤立的标题。

## 1. 压缩后的总知识树

```text
Biology for Protein Design
如何设计一个在现实中能工作的蛋白质？
│
├── 1. 我们到底在设计什么？
│       Protein as a molecular object
│
├── 2. 蛋白质从哪里来？
│       DNA / RNA → protein expression
│
├── 3. 蛋白质为什么会形成结构？
│       Sequence → structure → folding physics
│
├── 4. 蛋白质为什么会有功能？
│       Structure → function → interaction
│
└── 5. 我们如何改变、预测、验证它？
        Mutation / evolution / design / experiment
```

真正要记住的，不是 50 个名词，而是这 5 个一级节点，以及它们的顺序：

```text
Object → Encoding → Structure → Function → Design / Validation
```

也就是一条因果链：

```text
蛋白是什么
   ↓
它怎么被生物系统制造出来
   ↓
它怎么折叠成结构
   ↓
它怎么产生功能
   ↓
我们怎么设计和验证
```

## 2. 五个一级节点

### 2.1 Object — 我们到底在设计什么？

> Protein as a molecular object

```text
1. Object
│
├── 1.1 Amino acid        蛋白质的基本化学单元
├── 1.2 Residue           氨基酸进入蛋白链后的形式
├── 1.3 Polypeptide chain 很多 residue 连成的链
├── 1.4 Sequence          蛋白质的一维字符串表示
└── 1.5 Domain / motif    可复用的局部结构或功能模块
```

这一层回答：protein design 里的 "design a sequence" 到底在设计什么？

不是设计一个抽象字符串，而是在**每个位置选择一个氨基酸 side chain**。

```text
position 45: Leucine → Alanine   (L45A)

一个大的疏水 side chain
   ↓
一个小的疏水 side chain
```

这种改动可能影响 hydrophobic core、packing、stability、binding interface。

### 2.2 Encoding — 蛋白质从哪里来？

> DNA / RNA → protein expression

```text
2. Encoding
│
├── 2.1 DNA               遗传信息的长期存储形式
├── 2.2 Gene              能产生 functional product 的 DNA 区域
├── 2.3 RNA / mRNA        DNA 信息的中间传递形式
├── 2.4 Codon             三个 RNA bases 对应一个 amino acid
└── 2.5 Expression system 让细胞或体外系统真正生产蛋白
```

这一层回答：你设计出来的 sequence 怎么变成真实世界里的蛋白分子？

模型输出的是 protein sequence，但实验需要 DNA，所以要走一条反向链路：

```text
protein sequence
   ↓ reverse translation
DNA sequence
   ↓ synthesis / cloning
   ↓ expression
protein
```

这就是为什么 protein design 看起来在设计蛋白，最后仍要懂 DNA。

### 2.3 Structure — 蛋白质为什么会形成结构？

> Sequence → structure → folding physics

```text
3. Structure
│
├── 3.1 Backbone geometry    主链的几何约束
├── 3.2 Secondary structure  alpha helix / beta sheet / loop
├── 3.3 Tertiary structure   整条链折叠出的 3D 结构
├── 3.4 Molecular interactions 氢键、疏水作用、盐桥、范德华力
└── 3.5 Folding stability    为什么某个结构稳定
```

这一层回答：为什么一段 sequence 不是乱成一团，而会形成特定的 3D 结构？

```text
N-terminus → alpha helix → loop → beta sheet → loop → alpha helix → C-terminus
```

**RFdiffusion** 这类方法在生成合理的 3D backbone；
**ProteinMPNN** 这类方法则在已有 backbone 上设计 sequence。

### 2.4 Function — 蛋白质为什么会有功能？

> Structure → function → interaction

```text
4. Function
│
├── 4.1 Binding              一个蛋白和另一个分子结合
├── 4.2 Binding site / interface 真正发生相互作用的区域
├── 4.3 Specificity          为什么结合 A 而不结合 B
├── 4.4 Catalysis            酶如何加速化学反应
└── 4.5 Dynamics / allostery 蛋白会运动和变构
```

这一层回答：同样是 3D 结构，为什么有的能结合 target、有的能催化、有的什么都做不了？

以 binder design 为例，核心是让设计蛋白的表面和 target 表面**互补**：

```text
target negative patch    ↔  binder positive patch
target hydrophobic patch ↔  binder hydrophobic patch
```

互补包括 shape、charge、hydrophobic packing、hydrogen bonds、interface stability 与 specificity。

### 2.5 Design & Validation — 我们如何改变、预测、验证它？

> Mutation / evolution / design / experiment

```text
5. Design Evidence
│
├── 5.1 Mutation                改变 sequence，观察后果
├── 5.2 Evolutionary information 从自然序列学哪些变化可接受
├── 5.3 Computational design     用模型生成或筛选
├── 5.4 Experimental assay       测稳定性、结合、活性
└── 5.5 Design-build-test-learn  设计 → 合成 → 测试 → 学习
```

这一层回答：我们怎么知道一个设计真的有效？

一个 mutation 不能只说"它变了"，要分四层分析：

| 层级     | L45A 的含义                          |
| -------- | ------------------------------------ |
| Sequence | L → A                                |
| Chemical | 大的疏水 side chain → 小的疏水 side chain |
| Structure | 可能破坏 hydrophobic packing         |
| Function | 可能降低 stability 或 binding        |

这是之后读 mutation 相关论文时的固定方法。

## 3. 新树 vs 旧模块

旧版是平铺的标题：

```text
Module 1 DNA
Module 2 amino acid
Module 3 structure
Module 4 folding
Module 5 function
...
```

问题在于：它们是并列的，记不住、也看不出关系。

新版是一棵有根的树：

```text
Root: 如何设计一个能工作的蛋白？

五个必要问题：
1. 它是什么？
2. 它从哪里来？
3. 它怎么形成结构？
4. 它怎么产生功能？
5. 我们怎么改变和验证？
```

更容易记，因为每个节点都是一个**问题**，而不是一个标题。

## 4. 每个概念都按 concept card 讲

之后每个概念都固定用同一张卡片来讲：

```text
1. 在知识树中的位置
2. 一句话定义
3. 严格定义
4. 最小例子
5. 反例 / 容易混淆点
6. 和父节点的关系
7. 和子节点的关系
8. 在 protein design 中的作用
9. 论文中常见表达
10. 小检查问题
```

例如：

```text
Amino acid
│
├── 定义：蛋白质的基本化学单元
├── 例子：Glycine, Phenylalanine, Aspartate
├── 联系：amino acid → residue → sequence → structure
├── 设计意义：每个位置选择哪个 side chain
└── 论文表达：mutate L45A, hydrophobic residue, charged residue
```

## 5. 推荐的学习顺序

知识树的逻辑顺序是 `Object → Encoding → Structure → Function → Design`，
但**学习顺序**不必完全照搬。建议按这条路径走：

```text
1. Protein object        先理解蛋白本体是什么
2. Structure and folding 理解 sequence 怎么变成 3D structure
3. Function and interaction 理解蛋白怎么 binding / catalysis
4. DNA / RNA expression  回头理解蛋白怎么被生产出来
5. Mutation / evolution / experiment  理解数据、验证和设计循环
```

也就是：

> 先懂 protein，再懂 DNA 如何制造 protein，最后懂如何设计和验证 protein。

## 6. 最小总图

如果只记一张图，就记这张：

```text
Protein Design Biology
│
├── 1. Object
│       amino acid → residue → sequence → domain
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

这是我们的主树。后面所有知识都挂在它上面，不再增加新的并列大模块。
