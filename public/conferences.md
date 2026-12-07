# AI 框架相关会议指南

核验日期：2026-12-07。范围：AI 系统为主，兼顾机器学习、系统与并行计算、编译器及体系结构会议。

以会议官方 CFP／日期页为依据。简介与投稿契合点是编辑性归纳，不代表会议承诺接收某类论文。未核实日期不推算；不将终稿、修订、workshop 截止当作主会首次投稿截止。AoE 是 UTC−12；AoE 当日 23:59 对应北京时间次日 19:59。只公布日期与 AoE 的条目按日末换算；未明确时区的日期不换算。

这是人工核验的静态快照，日期不会自动从官网同步。以下状态按北京时间 2026-12-07 16:00 计算；网站状态随访问时间变化。

## 优先关注

- 框架、分布式训练、显存与推理优化：MLSys、OSDI、EuroSys、SOSP。
- 通信、并行策略与高性能计算：PPoPP、ICS、IPDPS、SC、HPDC、NSDI、ICPP。
- 编译器、张量语言与硬件协同：ASPLOS、CGO、PLDI、ISCA、MICRO、HPCA。
- 算法与系统结合、对 ML 社区具有广泛价值：ICML、ICLR、NeurIPS、AAAI、IJCAI。

## 近期日期提醒

ICS 2027 和 OSDI 2027 的全文尚未截止，但摘要已截止，只适用于已完成摘要注册的论文。ISCA 2027 工业赛道摘要截止为北京时间 2026-12-07 19:59，全文为 2026-12-14 19:59。ICML 2027 于 2027-01-08 开放提交，不能将“尚未截止”等同于“现在可提交”。

## 会议目录

### MLSys 2027 — Conference on Machine Learning and Systems

- 方向：AI 系统
- 简述：机器学习与计算机系统的交叉会议，直接覆盖训练、推理、服务、编译器和运行时。
- 投稿契合点（编辑归纳）：AI 框架、FSDP／上下文并行、显存管理、训练推理优化的优先关注会议。
- 状态：已截止
- 截稿信息：
  - Research / Industrial：全文 2026-10-30 21:00 UTC（北京时间 2026-10-31 05:00）
- [官网](https://mlsys.org/Conferences/2027) · [日期／征稿来源](https://mlsys.org/Conferences/2027/CallForResearchPapers)
- 备注：本届已截止；官网列出的全文截止为 21:00 UTC。2028 届日期尚未核实。

### OSDI 2027 — USENIX Symposium on Operating Systems Design and Implementation

- 方向：系统与并行计算
- 简述：关注操作系统与分布式系统的设计、实现及严谨的端到端评估。
- 投稿契合点（编辑归纳）：适合有明确系统创新的训练／推理框架、集群调度、资源管理。
- 状态：仅限已注册摘要
- 截稿信息：
  - Research / Operational Systems：摘要 2026-12-01 22:59 UTC（北京时间 2026-12-02 06:59）；全文 2026-12-08 22:59 UTC（北京时间 2026-12-09 06:59）
- [官网](https://www.usenix.org/conference/osdi27) · [日期／征稿来源](https://www.usenix.org/conference/osdi27/call-for-papers)
- 备注：摘要注册为硬性前置要求；摘要已截止时，全文期限只适用于已注册论文。

### ICS 2027 — ACM International Conference on Supercomputing

- 方向：系统与并行计算
- 简述：聚焦高性能计算系统、架构、应用及其性能优化。
- 投稿契合点（编辑归纳）：适合大规模训练、通信计算重叠、GPU 性能优化和并行运行时。
- 状态：仅限已注册摘要
- 截稿信息：
  - Main track：摘要 2026-12-01 23:59 AoE（北京时间 2026-12-02 19:59）；全文 2026-12-07 23:59 AoE（北京时间 2026-12-08 19:59）
- [官网](https://klab-ai3.github.io/ics2027/) · [日期／征稿来源](https://klab-ai3.github.io/ics2027/)
- 备注：官网由会议系列主页链接确认；摘要已截止。AoE 日期按当日 23:59 换算。

### EuroSys 2027 — European Conference on Computer Systems

- 方向：系统与并行计算
- 简述：覆盖计算机系统各层次，强调系统问题、可推广的设计与充分评估。
- 投稿契合点（编辑归纳）：适合训练框架、异构计算、分布式运行时、存储和资源调度。
- 状态：已截止
- 截稿信息：
  - Spring：摘要 2026-05-07 23:59 AoE（北京时间 2026-05-08 19:59）；全文 2026-05-14 23:59 AoE（北京时间 2026-05-15 19:59）
  - Fall：摘要 2026-09-17 23:59 AoE（北京时间 2026-09-18 19:59）；全文 2026-09-24 23:59 AoE（北京时间 2026-09-25 19:59）
- [官网](https://2027.eurosys.org/) · [日期／征稿来源](https://2027.eurosys.org/cfp.html)
- 备注：两轮均为 2027 届投稿窗口，当前均已截止。

### NSDI 2027 — USENIX Symposium on Networked Systems Design and Implementation

- 方向：系统与并行计算
- 简述：研究网络化与分布式系统的设计原理、实现和实际评估。
- 投稿契合点（编辑归纳）：适合集合通信、训练网络、分布式推理、数据中心传输与调度。
- 状态：已截止
- 截稿信息：
  - Spring：摘要 2026-04-16 23:59 EDT（北京时间 2026-04-17 11:59）；全文 2026-04-23 23:59 EDT（北京时间 2026-04-24 11:59）
  - Fall：摘要 2026-09-10 23:59 EDT（北京时间 2026-09-11 11:59）；全文 2026-09-17 23:59 EDT（北京时间 2026-09-18 11:59）
- [官网](https://www.usenix.org/conference/nsdi27) · [日期／征稿来源](https://www.usenix.org/conference/nsdi27/call-for-papers)
- 备注：官网使用美国东部夏令时 EDT，不是 AoE。

### PPoPP 2027 — ACM SIGPLAN Symposium on Principles and Practice of Parallel Programming

- 方向：系统与并行计算
- 简述：关注并行程序设计的原理与实践，包括并行抽象、算法、工具和实现。
- 投稿契合点（编辑归纳）：适合并行策略、GPU 算子、同步通信、框架运行时和性能分析。
- 状态：已截止
- 截稿信息：
  - Main track：全文 2026-08-03 23:59 AoE（北京时间 2026-08-04 19:59）
- [官网](https://ppopp27.sigplan.org/) · [日期／征稿来源](https://ppopp27.sigplan.org/track/PPoPP-2027-papers)
- 备注：当前 CFP 明确列出的论文截止为 8 月 3 日；不把 artifact 或终稿日期当作投稿截止。

### IPDPS 2027 — IEEE International Parallel and Distributed Processing Symposium

- 方向：系统与并行计算
- 简述：覆盖并行与分布式计算的算法、软件、架构及应用。
- 投稿契合点（编辑归纳）：适合分布式训练、并行算法、通信优化及可扩展性能研究。
- 状态：已截止
- 截稿信息：
  - Main track：摘要 2026-10-01 23:59 AoE（北京时间 2026-10-02 19:59）；全文 2026-10-08 23:59 AoE（北京时间 2026-10-09 19:59）
- [官网](https://www.ipdps.org/) · [日期／征稿来源](https://www.ipdps.org/ipdps2027/2027-call-for-papers.html)
- 备注：主会首次投稿已截止；2027-01-18 是受邀修订提交，不是新论文窗口。

### ASPLOS 2027 — ACM International Conference on Architectural Support for Programming Languages and Operating Systems

- 方向：编译器与体系结构
- 简述：连接体系结构、编程语言与操作系统，关注跨层协同的系统研究。
- 投稿契合点（编辑归纳）：适合训练框架与硬件协同、内存层次、编译与运行时协同优化。
- 状态：已截止
- 截稿信息：
  - April：全文 2026-04-15 23:59 AoE（北京时间 2026-04-16 19:59）
  - September：全文 2026-09-09 23:59 AoE（北京时间 2026-09-10 19:59）
- [官网](https://www.asplos-conference.org/asplos2027/) · [日期／征稿来源](https://www.asplos-conference.org/asplos2027/cfp/)
- 备注：2027 届有两轮；官网明确没有单独的摘要截止。

### CGO 2027 — IEEE/ACM International Symposium on Code Generation and Optimization

- 方向：编译器与体系结构
- 简述：关注代码生成、程序优化及静态和动态编译技术。
- 投稿契合点（编辑归纳）：适合张量编译器、图优化、算子融合、自动调优与代码生成。
- 状态：已截止
- 截稿信息：
  - First round：全文 2026-06-11（时区未明确）（北京时间 时区未明确，不换算）
  - Second round：全文 2026-09-10（时区未明确）（北京时间 时区未明确，不换算）
- [官网](https://2027.cgo.org/) · [日期／征稿来源](https://2027.cgo.org/track/cgo-2027-papers)
- 备注：已核验页面列出日期，但未明确截止时刻／时区；不进行北京时间换算。

### PLDI 2027 — ACM SIGPLAN Conference on Programming Language Design and Implementation

- 方向：编译器与体系结构
- 简述：编程语言设计与实现会议，覆盖语言、编译、分析和系统实现。
- 投稿契合点（编辑归纳）：适合张量语言、自动微分、程序变换、编译正确性及并行编程抽象。
- 状态：已截止
- 截稿信息：
  - Main track：全文 2026-11-12 23:59 AoE（北京时间 2026-11-13 19:59）
- [官网](https://pldi27.sigplan.org/) · [日期／征稿来源](https://pldi27.sigplan.org/track/pldi-2027-papers)
- 备注：CFP 明确无独立摘要截止。

### ISCA 2027 — ACM/IEEE International Symposium on Computer Architecture

- 方向：编译器与体系结构
- 简述：计算机体系结构会议，关注处理器、内存系统与面向新负载的架构设计。
- 投稿契合点（编辑归纳）：适合 AI 加速器、内存／互连架构与软硬件协同；单纯软件调参契合度较低。
- 状态：尚未截止
- 截稿信息：
  - Main track：摘要 2026-11-09 23:59 AoE（北京时间 2026-11-10 19:59）；全文 2026-11-16 23:59 AoE（北京时间 2026-11-17 19:59）
  - Industry track：摘要 2026-12-06 23:59 AoE（北京时间 2026-12-07 19:59）；全文 2026-12-13 23:59 AoE（北京时间 2026-12-14 19:59）
- [官网](https://iscaconf.org/isca2027/) · [日期／征稿来源](https://iscaconf.org/isca2027/)
- 备注：主会与工业赛道分开列示。工业赛道摘要按 AoE 换算为北京时间 12 月 7 日 19:59，资格及要求请看该赛道 CFP。

### ICML 2027 — International Conference on Machine Learning

- 方向：机器学习
- 简述：机器学习综合会议，覆盖算法、理论、实证研究与相关系统贡献。
- 投稿契合点（编辑归纳）：适合有清晰 ML 价值、广泛实验支撑的高效训练、推理与系统方法。
- 状态：尚未截止
- 截稿信息：
  - Main track：摘要 2027-01-14 23:59 AoE（北京时间 2027-01-15 19:59）；全文 2027-01-22 23:59 AoE（北京时间 2027-01-23 19:59）
- [官网](https://icml.cc/Conferences/2027) · [日期／征稿来源](https://icml.cc/Conferences/2027/CallForPapers)
- 备注：2027-01-08 开放提交；建议 2026-12-31 AoE 前创建 OpenReview 账号。

### ICLR 2027 — International Conference on Learning Representations

- 方向：机器学习
- 简述：以表示学习与深度学习为核心，关注方法、理解与实际效果。
- 投稿契合点（编辑归纳）：适合高效模型方法、长上下文训练、量化与算法系统结合；需突出学习贡献。
- 状态：已截止
- 截稿信息：
  - Main track：摘要 2026-09-18 23:59 AoE（北京时间 2026-09-19 19:59）；全文 2026-09-25 23:59 AoE（北京时间 2026-09-26 19:59）
- [官网](https://iclr.cc/Conferences/2027) · [日期／征稿来源](https://iclr.cc/Conferences/2027/CallForPapers)

### AAAI 2027 — AAAI Conference on Artificial Intelligence

- 方向：机器学习
- 简述：人工智能综合会议，主题覆盖学习、推理、规划和应用。
- 投稿契合点（编辑归纳）：适合面向 AI 方法和应用的效率研究；纯框架工程需要清晰的研究贡献。
- 状态：已截止
- 截稿信息：
  - Main Technical Track：摘要 2026-07-21 23:59 AoE（北京时间 2026-07-22 19:59）；全文 2026-07-28 23:59 AoE（北京时间 2026-07-29 19:59）
- [官网](https://aaai.org/conference/aaai/aaai-27/) · [日期／征稿来源](https://aaai.org/conference/aaai/aaai-27/)
- 备注：此处仅列主技术赛道；其他赛道截止时间可能不同。

### IJCAI 2027 — International Joint Conference on Artificial Intelligence

- 方向：机器学习
- 简述：人工智能综合会议，覆盖广泛的 AI 理论、方法与应用。
- 投稿契合点（编辑归纳）：适合能体现 AI 科学问题的高效学习与推理方法，工程优化需突出创新性。
- 状态：尚未截止
- 截稿信息：
  - Main track：摘要 2027-01-04 23:59 AoE（北京时间 2027-01-05 19:59）；全文 2027-01-11 23:59 AoE（北京时间 2027-01-12 19:59）
- [官网](https://2027.ijcai.org/) · [日期／征稿来源](https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/)

### SOSP 2027 — ACM Symposium on Operating Systems Principles

- 方向：系统与并行计算
- 简述：操作系统与系统软件会议，重视系统设计原则和可推广的研究洞见。
- 投稿契合点（编辑归纳）：适合有原则性贡献的 AI 基础设施、分布式运行时及资源管理。
- 状态：待公布 / 待确认
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://sigops.org/s/conferences/sosp/2026/) · [日期／征稿来源](https://sigops.org/s/conferences/sosp/2026/cfp.html)
- 备注：尚未核实 2027 届 CFP；链接为已核验的 2026 届官网，仅供了解范围。

### NeurIPS 2027 — Conference on Neural Information Processing Systems

- 方向：机器学习
- 简述：机器学习与神经信息处理综合会议，也覆盖高效学习、基准与系统研究。
- 投稿契合点（编辑归纳）：适合有广泛 ML 影响的效率方法、训练系统与评估工作。
- 状态：待公布 / 待确认
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://neurips.cc/) · [日期／征稿来源](https://neurips.cc/Conferences/2026/Dates)
- 备注：2027 届日期页暂不可用，未确认新截止日期。
- 历史参考：2026 届历史参考：摘要 2026-05-04 AoE；全文 2026-05-06 AoE。不可作为 2027 截稿时间。

### MICRO 2027 — IEEE/ACM International Symposium on Microarchitecture

- 方向：编译器与体系结构
- 简述：研究微体系结构，以及架构、编译与硬件协同的性能和能效优化。
- 投稿契合点（编辑归纳）：适合 AI 加速器、GPU 架构、访存优化与编译硬件协同研究。
- 状态：待公布 / 待确认
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://microarch.org/) · [日期／征稿来源](https://microarch.org/micro59/submit/papers.php)
- 备注：2027 届未核实；征稿链接为 2026 届历史信息。
- 历史参考：2026 届历史参考：摘要 2026-03-31 23:59 EDT；全文 2026-04-07 23:59 EDT。

### SC 2027 — International Conference for High Performance Computing, Networking, Storage, and Analysis

- 方向：系统与并行计算
- 简述：高性能计算会议，覆盖计算、网络、存储和大规模系统性能。
- 投稿契合点（编辑归纳）：适合超大规模训练、并行性能、通信优化及科学 AI。
- 状态：待核验
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://sc27.supercomputing.org/) · [日期／征稿来源](https://sc27.supercomputing.org/)
- 备注：官方站点返回访问限制（HTTP 403），本次无法核验 2027 截稿日期；请直接访问官网确认。

### HPDC 2027 — ACM International Symposium on High-Performance Parallel and Distributed Computing

- 方向：系统与并行计算
- 简述：关注高性能并行与分布式计算系统、软件及应用。
- 投稿契合点（编辑归纳）：适合训练任务调度、分布式执行、资源管理及数据密集型计算。
- 状态：待核验
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://www.hpdc.org/) · [日期／征稿来源](https://www.hpdc.org/)
- 备注：本次访问官网遇到 TLS 证书验证失败，未核实 2027 届页面及截稿日期。

### ICPP 2027 — International Conference on Parallel Processing

- 方向：系统与并行计算
- 简述：长期举办的并行处理会议，覆盖并行体系结构、算法、软件与应用。
- 投稿契合点（编辑归纳）：适合并行训练策略、算子优化、异构计算及应用性能评估。
- 状态：待公布 / 待确认
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://www.icpp-conf.org/) · [日期／征稿来源](https://www.icpp-conf.org/)
- 备注：已核验官网当前展示 2026 届；2027 届截稿信息尚未核实。注意与其他领域的同名缩写会议区分。

### HPCA 2027 — IEEE International Symposium on High-Performance Computer Architecture

- 方向：编译器与体系结构
- 简述：高性能计算机体系结构会议，研究处理器、加速器、内存和互连。
- 投稿契合点（编辑归纳）：适合 AI 加速器、GPU／内存系统和面向模型负载的架构研究。
- 状态：待核验
- 截稿信息：
  - 未核实；请查看备注与官方来源
- [官网](https://hpca-conf.org/2027/) · [日期／征稿来源](https://hpca-conf.org/2027/)
- 备注：官网返回 HTTP 403，本次未核验本届截止日期。
