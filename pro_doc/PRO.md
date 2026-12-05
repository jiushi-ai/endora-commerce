# Mobii_Bidding_Platform - 莫比竞价服务平台

> **架构命名约定**  
> - **Endora 架构**：上游开源平台 Endora Commerce 的既有架构与模块能力。  
> - **Mobii_Bidding_Platform_by_Endora 改造架构**（下文简称 **Mobii-by-Endora**）：在 Endora 架构之上，为「高端硬件在线竞价 / 稀缺货分配」业务做的改造蓝图（复用 + 扩展 + 新建竞价域）。二者有明确差异，不可混称为同一套产品架构。

---

## 一、我整理：研发平台背景、初步需求、建设思路 意向

### 1、平台背景、建设目的
   - 1.1 目前公司有一批高端硬件设备，如：GPU H200 设备，因为量少，但是订货客户偏多，为了公平起见，要做一个线上竞价平台，服务客户通过上线竞价获取设备，且能为公司提供维护硬件产品信息发布和客户群有深度沟通渠道，把公司产品信息能精准高效推送给意向客户，同时保证真实需求客户能最大优势下单成功，保证货品能最有效地被真实需求客户获取，提高公司订单成功率。
   - 1.2: 后期拓展：通过线上平台，可以长期维护和收集到大客户订单，且在此平台为基础，扩展其他高端商品线上销售品类，为后续业务品类的拓展提供系统基础。

### 2、竞价平台能力含：
   - 2.1：***权限角色管理：***
    平台管理员，运营人员，销售人员（负责对接客户竞价过程和商品订单取人，因为设备价格大金额，需要人工参与线下确认），售后人员（负责发货，验货）。
   - 2.2：***大客户管理：***
    大客户注册，客户公司资料，客户线下联系人信息。对接：我们平台负责人（运营+销售+售后人员，要确定：对接负责人，因为产品价格大）。
   - 2.3: ***高端货品管理：*** 
    产品品类维护（上下架数量，价格维护），因为是高端产品，所以需要附带高端多媒体，性能推文，或性能视频等，安装使用说明，售后维护规则，竞价流程，线下订单规则，发货流程等。
   - 2.4：***发布竞价业务***
    选择产品品类，产品数量，客户类型（向那些客户发起竞价要求），竞价规则（竞价价格标准（含最低价，数量，预付款等信息），意向竞价单模板，供客户下载后，在线上提交到竞价系统，在有平台运营人员+销售人员核对）。
   - 2.5：***竞价单回执处理：***
    每发布”某硬件产品-竞价业务“单后，客户会提交 [意向竞价单模板](docs/设备采购意向书03.pdf)，平台会受到竞价单反馈明细，运营人员+销售人员会按反馈“意向竞价单模板” 和客户沟通，确认线下审核和法务确认流程，以级预付款等流程。
   - 2.6： ***发货售后管理：***
    发货人员，根据线上“竞价单管理”（客户+平台运营人员+销售人员）确认结果后，在结合线下：意向竞价单模板 单，启动发货单流程。这样流程目的：保证：客户+我们自己平台审核流程信息+线下意向单据+付款信息，线上有走流程，且能对应哪个负责人审核，总体流程无误，进行发货。

### 3、系统架构 意向
   - 3.1: 按用户使用角度设计：***系统 [大B+小b+小c ] 模式***
    #### * 大B：PC web系统平台，供我们公司运营竞价平台运营管理平台，功能模块含在：***2：竞价平台能力列表***。
    #### * 小b: PC web 竞价发布平台，供大客户注册，获取竞价信息，参与竞价，提交竞价单，获取竞价结果平台。
    #### * 小c: 移动端 小程序，供所有用户注册，用于同步小b信息，方便用户在移动短，随时获取平台发布竞价信息，个人竞价单处理通知，但不含实际提交竞价处理复杂逻辑功能。
   - 3.2： 开发优先级
    #### * ***mvp：大B+小b***
    #### * ***finall: 大B+小b+小c***
    
### 4、系统核心痛点 → 必须有的状态机 / 门禁清单

> 本节把 4.1～4.3 的业务风险，落成 **Mobii-by-Endora 必须实现的状态机与硬门禁**（系统规范人流程，而不是靠备注）。

#### 4.0 业务定位澄清（相对市场常见「竞价」）

| 维度 | 常见采购/招投标平台 | 本平台（Mobii） |
| --- | --- | --- |
| 主导方 | 多为买方寻源、多供应商竞标 | **卖方握有稀缺库存**，多大客户竞争获取配额 |
| 目标 | 往往偏「价低者得 / 合规寻源」 | **真实需求优先 + 可履约 + 可追责**，不只抬价 |
| 成交形态 | 常线上自动定标 | **人工审核 + 法务 + 预付** 后才履约 |

因此 MVP 采用：**需求申报 / 密封意向 + 资格审核 + 竞争性分配**，而不是公开实时升价拍卖。

#### 4.1 防「假意向 / 轰抢后退单」——客户与回执侧门禁

| 编号 | 门禁 / 状态约束 | 说明 |
| --- | --- | --- |
| G-C1 | 未准入客户不可见或不可投指定活动 | 客户组织须过资质审核；活动可指定客户类型/分组 |
| G-C2 | 回执须绑定活动规则版本 | 最低价、数量上限、预付比例等以活动发布时规则为准 |
| G-C3 | 意向单附件必填才可提交 | 下载模板 → 填写 → 上传（或结构化字段 + 盖章件） |
| G-C4 | 截止后禁止新回执 / 改价 | 截止时间由系统强制 |
| G-C5 | 同行报价对客户默认密封 | 评审结束前小b 不可见他人报价明细 |
| G-C6 | 中选后须确认「采购承诺」才进入履约 | 拒绝或超时 → 释放配额，可候补 |

#### 4.2 钱货人一致——审批与资金门禁

| 编号 | 门禁 / 状态约束 | 说明 |
| --- | --- | --- |
| G-M1 | 回执多角色签核 | 至少：运营核对 + 销售确认；法务确认可配置为必选 |
| G-M2 | 每步签核记人、记时、记前后状态 | 写入审计；禁止「只写备注已确认」 |
| G-M3 | 预付/定金未财务确认 → 不可建可履约订单或不可发货 | 银行转账等须财务（或授权角色）确认到账 |
| G-M4 | 一笔成交唯一交易编号 | 串联：活动 → 回执 → 合同/意向附件 → 收款 → 订单 → 发货 |
| G-M5 | 金额校验 | 应收（规则算出）与实收不一致时阻断发货 |

#### 4.3 发货与责任追溯——履约门禁

| 编号 | 门禁 / 状态约束 | 说明 |
| --- | --- | --- |
| G-S1 | 发货前置检查清单全部通过 | 回执通过 + 意向附件在档 + 款项确认 + 库存锁定 |
| G-S2 | 仅售后（或授权角色）可创建发货 | 与销售/运营权限分离 |
| G-S3 | 库存锁定与活动配额一致 | 超额分配系统拒绝 |
| G-S4 | 全程可查责任人 | 组织对接人（运营/销售/售后）+ 各节点审批人可追溯 |
| G-S5 | 取消/逾期/落选释放库存 | 状态回退有审计，避免「货已被占、人找不到」 |

#### 4.4 主状态机（MVP 必须落地）

**A. 竞价活动（Campaign）**

`草稿 → 已发布(开放投递) → 已截止(评审中) → 已分配(公布结果) → 已关闭`  
旁路：`已取消`（须记操作人与原因）。

**B. 竞价回执 / 意向单（BidReceipt）**

`已提交 → 运营审核中 → 销售确认中 → [法务确认中] → 待预付 → 预付已确认 → 已中选待履约 → 已转订单`  
旁路：`已驳回` / `已撤回` / `已落选` / `已逾期取消`。

**C. 履约（复用 Endora 订单/收款/发货，加门禁）**

`可履约订单 → 待收款/部分收款 → 收款满足发货条件 → 已发货 → 已签收`  
**硬规则：未满足 G-S1 不得进入「已发货」。**

---

## 一附、Endora 改造范围说明书（模块清单 + MVP 边界）

> 决策已确认：**基于 Endora 改造，新建竞价模块**；不以硬改 `quote_requests`（RFQ）冒充竞价。  
> ChatGPT 独立方案（`pro_doc/docs/PRD-by-chatgpt.md`）仅作业务/风控参考，不作从零技术蓝图。

### A. 端映射

| Mobii 端 | Endora 表面 | MVP |
| --- | --- | --- |
| 大B | Admin（`admin` + `admin-shell`） | ✅ 必做 |
| 小b | Storefront（组织登录 + 新竞价页面） | ✅ 必做 |
| 小c | 无现成客户端 | ❌ 不做；预留 API/通知 |

### B. 模块处置清单

| 处置 | Endora 模块 / 能力 | Mobii-by-Endora 用途 |
| --- | --- | --- |
| **复用** | `admin_roles` / `admin_users` | 大B RBAC 引擎 |
| **复用** | `organizations` / `customers` / `customer_accounts` | 大客户租户、注册、审核 |
| **复用** | `catalog` / `inventory` / `price_lists` | 货品、库存、价格 |
| **复用** | `cms` / `blog` / `assets_library` | 性能文案、视频、流程说明、附件 |
| **复用** | `document_templates` | 意向书/规则 PDF 模板 |
| **复用** | `orders` / `payments` / `shipments` / `delivery_methods` | 中选后履约 |
| **复用** | `audit_logs` + Command Bus | 操作审计底座 |
| **复用（可选）** | `crm` / `tasks` | 线下跟进、法务任务 |
| **扩展** | `organizations` | 运营/销售/售后多类型对接人；线下联系人 |
| **扩展** | `admin_roles` | 种子角色：平台管理员、运营、销售、售后 + 竞价/发货权限码 |
| **扩展** | `payments` / `orders` / `shipments` | 预付确认、发货硬门禁（G-M* / G-S*） |
| **扩展** | `customer_groups`（或等价分组） | 活动「客户类型」定向 |
| **新建** | **`bidding`（建议模块 id）** | 活动、规则版本、回执、签核状态机、分配结果、转订单 |
| **新建 UI** | 大B 竞价台 / 小b 活动与意向页 | 非购物车主路径 |
| **保留但非主路径** | `quote_requests` | 可选：中选后议价或普通询价；**禁止当作竞价主模型** |
| **弱化/可关** | 强购物车促销、无关增长模块等 | 按部署需要关闭，避免干扰竞价主流程 |

### C. MVP 边界（做 / 不做）

**做**

1. 大B：角色、大客户、货品内容、发布活动、回执审核台、预付确认、触发履约、发货门禁。  
2. 小b：注册/登录、活动列表与详情、下载模板、提交意向回执、查看状态与结果。  
3. 状态机 A/B/C 与门禁 G-C* / G-M* / G-S* 的系统强制。  
4. 唯一交易编号串联活动→回执→收款→订单→发货。

**不做（MVP 外）**

1. 小c 小程序。  
2. 公开实时升价拍卖、复杂自动分配引擎（可后续配置策略）。  
3. 在线卡付网关 / 承运商深度对接（可用银行转账 + 人工确认 + 基础发货单）。  
4. 改写 Endora 内核以迁就竞价（优先新模块 + overlay）。

### D. 与「独立从零」的差异摘要

| | Endora 架构（底座） | Mobii-by-Endora |
| --- | --- | --- |
| 主交易隐喻 | 目录 + 购物车/RFQ + 订单 | **稀缺活动 + 意向回执 + 签核 + 履约门禁** |
| 价格发现 | 价目表 / RFQ 议价 | 活动规则内的意向/密封申报与评审 |
| 核心新建 | — | `bidding` 域 |
| 文档定位 | 平台通用 | 本文件 §二～§七 |

---

## 二、平台名词简称

| 简称 / 术语 | 含义 |
| --- | --- |
| Mobii / Mobii_Bidding_Platform | 莫比竞价服务平台（产品名） |
| Mobii-by-Endora | 基于 Endora 的改造架构名（本文蓝图） |
| Endora | 上游 Endora Commerce 开源平台及其架构 |
| 大B | 公司侧运营管理端（对应 Endora Admin） |
| 小b | 大客户 PC Web 端（对应 Storefront 改造） |
| 小c | 移动端小程序（Final；MVP 不做） |
| Campaign / 竞价活动 | 平台发布的一次稀缺货竞争性分配活动 |
| BidReceipt / 竞价回执 / 意向单 | 客户针对某活动提交的意向竞价单据 |
| RFQ | Endora `quote_requests` 买方询价；**非**本平台竞价主模型 |
| 对接人 | 某组织在平台侧的运营/销售/售后负责人 |
| 交易编号 | 贯穿活动→回执→收款→订单→发货的唯一业务键 |
| Overlay | Endora 按部署定制层，不改核心源码的扩展方式 |

---

## 三、平台产品架构

产品形态：**同一后端 API + 两套（后三套）前端入口**，业务主线为稀缺硬件的「发布—申报—审核—履约」。

```text
                    ┌─────────────────────────────────────┐
                    │     Mobii-by-Endora（业务产品）       │
                    │  竞价活动 / 回执签核 / 履约门禁        │
                    └──────────┬──────────────┬───────────┘
           MVP ✅               │              │         Final
    ┌──────────────────┐        │        ┌─────┴──────────────┐
    │ 大B Admin Web    │        │        │ 小c 小程序（通知）   │
    │ 运营·销售·售后   │        │        └────────────────────┘
    └────────┬─────────┘        │
             │                  │
             │           ┌──────┴──────────┐
             │           │ 小b Storefront  │
             │           │ 客户竞价与意向   │
             │           └──────┬──────────┘
             └─────────┬────────┘
                       ▼
             ┌─────────────────────┐
             │ Endora Platform API │
             │ + bidding 新模块    │
             └─────────────────────┘
```

**产品原则**

1. 大B 负责规则、审核、责任人、发货放行；小b 负责申报与结果查看。  
2. 小c 只做信息同步与通知，不做复杂提交（与 §一 3.1 一致）。  
3. 内容（性能文案/视频/流程说明）服务「精准触达」，从属于货品与活动，不单独另起CMS产品。

---

## 四、平台系统架构

### 4.1 继承自 Endora 架构（不重复造）

- 模块化单体：Fastify + MikroORM + PostgreSQL；Admin / Storefront / API。  
- 组织多租户、`TenantContext`、Command Bus 审计、模块开关、overlay 定制。  
- 契约优先（Zod / contracts）。

### 4.2 Mobii-by-Endora 相对 Endora 的差异层

| 层次 | Endora 典型能力 | Mobii-by-Endora 差异 |
| --- | --- | --- |
| 领域核心 | 购物车、RFQ、标准结账 | **新增 `bidding`：活动/回执/签核/分配** |
| 小b 主导航 | 目录浏览 → 加购 | **活动中心 → 意向提交 → 状态** |
| 权限模型 | 通用 admin 权限 + 销售代表 | **运营/销售/售后职责分离 + 发货门禁权限** |
| 履约 | 订单满足即可发货 | **G-S1 清单通过才可发货** |
| 文档 | 报价 PDF 等 | **客户意向书模板 + 回执附件** |
| 部署形态 | 通用 commerce 实例 | 建议独立 deployment/overlay 名（如 `mobii`），裁剪无关模块 |

### 4.3 逻辑架构（简图）

```text
[大B Admin] [小b Storefront]     (小c 后期)
        \         /
         v       v
    HTTP API / OpenAPI
         |
    +---- platform kernel (tenancy, command bus, audit)
    +---- reused modules (org, catalog, cms, orders, payments, shipments, …)
    +---- NEW bidding module (campaign, receipt, approval, allocation)
    +---- gates on order/shipment (deposit + checklist)
         |
    PostgreSQL / Redis / Meilisearch / object storage
```

### 4.4 推荐落地方式

- **新模块**优先放在 Endora 模块体系（`packages/modules/bidding` 或 deployment overlay 模块），遵守模块边界与 Command Bus。  
- **禁止**为赶工直接改内核去耦合购物车隐喻。  
- 开发与运行环境仍按 Endora 文档（Docker 起 PG/Redis/Meilisearch 等）。

---

## 五、平台系统功能模块列表

> 对齐 §一 能力 2.1～2.6；标注相对 Endora 的处置。

| 序号 | 功能域 | 主要能力 | Endora 基座 | Mobii 改造 |
| --- | --- | --- | --- | --- |
| M1 | 权限角色 | 管理员/运营/销售/售后；权限码 | `admin_roles` | 扩展角色种子与竞价权限 |
| M2 | 大客户 | 注册、资料、线下联系人、对接人 | `organizations` 等 | 扩展多类型对接人、联系人 |
| M3 | 高端货品 | 品类、库存、价、多媒体、说明文档 | `catalog`+`cms`+`assets` | 配置内容结构与挂载规范 |
| M4 | 竞价活动 | 发布、规则、客户范围、模板、截止 | （无） | **新建 `bidding`** |
| M5 | 竞价回执 | 提交、附件、多级审核、预付确认 | 部分可参考 RFQ/模板 | **新建于 `bidding`** |
| M6 | 分配与结果 | 中选/落选、通知、转订单 | 订单可复用 | **新建分配结果 + 转订单缝** |
| M7 | 资金确认 | 预付应收/实收、财务确认 | `payments` | 扩展确认与门禁 |
| M8 | 发货售后 | 发货单、验货、责任人 | `shipments` | 扩展 G-S* 门禁 |
| M9 | 审计追溯 | 操作人、状态变更、交易编号 | `audit_logs` | 签核节点强制写审计 |
| M10 | 通知（预留） | 活动/状态通知 | `email` / 后期小程序 | MVP 可用邮件；小c Final |

**明确非主路径：** `quote_requests`（RFQ）——可选保留，不承担 M4/M5。

---

## 六、平台研发计划

### 6.1 阶段划分

| 阶段 | 目标 | 主要交付 |
| --- | --- | --- |
| **P0 基线** | 本仓库可运行 + 文档基线 | Docker 依赖、`setup`、本文档定稿、deployment/overlay 命名 |
| **P1 底座裁剪与角色** | 大B 角色与客户可用 | 角色种子、组织对接人扩展、货品+CMS 规范 |
| **P2 竞价域 MVP** | 打通一条完整链 | `bidding` 活动+回执+签核；小b 提交；大B 审核台 |
| **P3 履约门禁** | 钱货人一致 | 预付确认、转订单、发货 G-S1、交易编号串联 |
| **P4 硬化与验收** | 可试运营 | 审计核查、逾期/驳回/释放库存、E2E 验收用例 |
| **P5 Final** | 大B+小b+小c | 小程序通知与只读同步（另立需求） |

### 6.2 MVP 验收口径（最小闭环）

测试客户完成：准入 → 见活动 → 交意向单 → 运营/销售（+可选法务）通过 → 预付确认 → 生成订单 → 门禁通过后发货 → 全程可查责任人与审计。  
异常：驳回、逾期、落选释放库存、未付款不可发货。

### 6.3 工作原则

- TDD / 契约优先（遵循 Endora 工程约定）。  
- 先门禁与状态机，后锦上添花的分配算法。  
- `pro_doc/docs/PRD-by-chatgpt.md` 仅参考风控表述，实现以本文 Mobii-by-Endora 为准。

---

## 七、平台研发文档结构

```text
pro_doc/
  PRO.md                          # 本文：需求意向 + Mobii-by-Endora 蓝图（唯一产品总纲）
  docs/
    PRD-by-chatgpt.md             # 外部参考（独立方案思路）；非实施主文档
    writing-block.md              # 其他笔记
    设备采购意向书03.pdf           # 意向单模板样例（若有）
chatlog/                          # 评估与决策会话归档（如 2026-10-29-chat1-…）
```

**建议后续增补（实施前）**

| 文档 | 用途 |
| --- | --- |
| `pro_doc/Mobii-by-Endora-scope.md` | 若 PRO 过长，可拆出的范围说明书副本（可选） |
| `specs/NNN-mobii-bidding/`（或私有规格） | 按 Endora speckit：spec / plan / tasks |
| 状态机附录 | Campaign / BidReceipt 转换表与权限矩阵 |
| E2E 验收清单 | 对应 §六 6.2 |

**文档效力：** 与 Endora 上游通用文档冲突时，**业务规则以本文 Mobii-by-Endora 为准**；工程约定（模块边界、Command Bus、测试命令等）仍以仓库 `AGENTS.md` 与 `specs/conventions/` 为准。

---


## 八、执行开发任务过程文档

> 总路线图来源：`chatlog/2026-10-30-chat1-Endora-架构改造任务`（A～E）+ 本文件一附 / §四 / §六。  
> **规则：** 每批过程与产出记在对应「批次 *」下；工程规格以 `specs/165-mobii-bidding/` 为准。


### 总体任务批次规划

| 批次 | 对应阶段 | 一句话 |
| --- | --- | --- |
| **A** | P0 收口 | 钉死渠道 / 是否建 overlay 壳 / 验收清单 |
| **B** | 实施前规格 | 施工说明书：spec / plan / data-model / contracts / tasks |
| **C** | P1 底座 | 角色、对接人、货品内容规范（少量代码） |
| **D** | P2 竞价 MVP | 新建 `bidding` + 大B/小b 竞价 UI |
| **E** | P3→P4 | 预付/发货门禁 + 整链验收 |

对齐 speckit：`specify → plan → tasks → implement`（B 完成后再进 C/D 实现）。

---

### 批次 A — 收口 P0（短）

**计划项**

1. 固定开发约定：销售渠道用 `default`（或文档写明 demo/`pl_default`）
2. 确定 deployment/overlay 名（如 `mobii`）是否本阶段就要建壳
3. （可选）把「一附」同步进简短验收清单，避免和 §四门禁漂移

**执行记录（2026-10-30）**

- [x] A.1 约定本地干净库店面渠道 = **`default`**（与 `backend/.env` 的 `DEFAULT_SALES_CHANNEL_CODE` 一致）；演示/`pl_default` 仅在库中存在该渠道时使用。
- [x] A.2 已改 `storefront/.env` 与 `storefront/.env.example` → `NEXT_PUBLIC_SALES_CHANNEL_CODE=default`（改后需重启 storefront / `pnpm run dev`）。
- [x] A.3 **本阶段不建** `apps/mobii` overlay 壳；竞价先落 `packages/modules/bidding`；需要部署专属种子时再开壳。
- [x] A.4 产出文档：
  - `pro_doc/dev-conventions-p0.md` — P0 约定全文
  - `pro_doc/acceptance-checklist-mvp.md` — 验收清单（同步一附 + §四 + §6.2）

---

### 批次 B — 实施前规格（改造开工前必做）

**计划项**

1. 新建 `specs/NNN-mobii-bidding/`（或等价 slug）
2. **spec**：Campaign / BidReceipt 状态机、门禁 G-*、大B/小b 用户故事、非目标
3. **plan / data-model / contracts**：实体、API、与 orders/payments/shipments 缝
4. **tasks**：按 P1→P2→P3 拆可勾选任务（TDD）

**执行记录（2026-10-30）**

- [x] B.1 新建目录 **`specs/165-mobii-bidding/`**（序号接在 164 之后，避免碰撞）
- [x] B.2 产出：
  - `spec.md` — 用户故事、FR、非目标、门禁引用
  - `research.md` — 为何新建 bidding、不用 RFQ、渠道与 overlay 决策
  - `plan.md` — P1–P3 技术路径
  - `data-model.md` — Campaign / RuleVersion / BidReceipt / Approval / Allocation
  - `contracts/bidding-api.md` — Admin/Storefront API 草稿与错误码
  - `tasks.md` — T1–T5（C）、T10–T17（D）、T20–T25（E）
- [x] B.3 规格状态：**Draft** → 已由负责人确认，进入批次 C
- [x] B.4 规格状态更新为 **Approved**（`specs/165-mobii-bidding/spec.md` / `plan.md`）

---

### 批次 C — P1 底座（规格通过后）

**计划项**

1. 角色种子：运营 / 销售 / 售后 + 权限码  
2. 组织多类型对接人（及线下联系人策略）  
3. 货品+CMS 内容挂载规范；弱化购物车主路径（可关模块）

**执行记录（2026-11-02）**

- [x] C.1 规格标为 **Approved**；开工
- [x] C.2 T1：模块包 `packages/modules/bidding/` — boot 种子角色 `ops` / `sales` / `after_sales`（仅既有权限码；无 `bidding:*`）；`bidding.activation` 开关
- [x] C.3 T2：新表 `organization_staff_assignments` + port/API（不碰 RFQ 的 `organization_sales_rep_assignments`）；Admin UI 后置
- [x] C.4 T3/T4/T5：`pro_doc/mobii-foundation-conventions.md`（线下联系人、货品/CMS 挂载、可选关促销等模块）
- [x] C.5 `tasks.md` P1 勾选；本 §八 / §99 台账更新

---

### 批次 D — P2 竞价域 MVP（核心）

**计划项**

1. 新建模块 `bidding`（活动、规则版本、回执、签核）  
2. 大B 竞价台；小b 活动列表/提交意向/看状态  
3. 打通最小闭环（尚可不含完整发货门禁，或薄接到 P3）

**执行记录（2026-11-01）**

- [x] D.1 contracts：`packages/contracts/src/bidding.ts` + ERROR_CODES + 权限/错误码清单
- [x] D.2 实体+迁移：`bidding_campaigns` / rule_versions / `bid_receipts` / approval / allocation
- [x] D.3 Admin/Storefront API：CRUD、publish/close、submit、approve、allocate、confirm-deposit、thin convert
- [x] D.4 Admin UI：`/bidding/campaigns`、`/bidding/receipts`；Storefront：`/account/bidding`
- [x] D.5 角色种子补 `bidding:*`；`tasks.md` P2 勾选；§99 台账
- [x] D.6 UI 补齐（批次 5）：Admin Create draft 表单；Storefront 账户侧栏 Bidding 入口
- [x] D.7 UI 打磨（批次 6，方案二）：列表页 New+ / 筛选 / 分页；独立创建页 + active 商品下拉；Close bids 加深；小b Open 样式 + 分页
- [x] D.8 UI 文案/按钮（批次 7）：Close bids 对齐 Enter new（outline）；列表/创建页短词 label；`i18n:reload` 写入 DB
- [x] D.9 意向模板/附件 UI（批次 8）：Receipts 筛选分页；大B 创建上传模板 PDF；小b 下载模板 + 上传签章 PDF（替换 UUID 粘贴）
- [x] D.10 Receipts 可读性（批次 9）：Campaign code/title、Org name；Intent PDF Preview/Download

---

### 批次 E — P3 履约门禁 → P4 验收

**计划项**（2026-11-03 按 D 人工验证后重排；对照 `specs/165-mobii-bidding/tasks.md` P3）

1. **T17′** 真转订单：Convert 写出真实 Order（接替 D 薄转单）  
2. **T20** 预付确认 + 金额校验（G-M3/G-M5）；Receipts 台面路径可操作  
3. **T16′** 分配中选/落选可操作台 +（可选）邮件通知  
4. **T21** tradeId 贯穿回执→收款→订单→发货（G-M4）  
5. **T22/T23** 发货门禁 G-S1/G-S2（**含意向附件已在档**，不做模板 UI）+ 库存预留/释放 G-S3/G-S5  
6. **T24/T25** 对照 `acceptance-checklist-mvp.md` 端到端验收 + `bidding` 关闭态覆盖  

> 说明：意向书「模板上传 / 小b 下载与签章 PDF 上传」、建单/菜单/筛选分页、Receipts PDF 预览属 **批次 D（D.6–D.10 / §99 5–9）已补齐**；批次 E **不再做该 UI**，只在发货门禁中校验附件已存在。

**执行记录**

- [x] E.1 T17′ 真转订单：`cartWritePort` 播种竞价单价 + `orderPlacementPort.placeOrder`，回写 `orderId`
- [x] E.2 T20 预付金额校验：`confirm-deposit` 要求 `amountReceived` 对齐规则应收；Receipts 台面可点
- [x] E.3 T16′ Receipts 台 Mark won/lost（allocate API）；邮件通知仍后置
- [x] E.4 T21 `tradeId` 写回执 + 订单 customerNote；台面展示 Trade/Order
- [x] E.5 T22 发货门禁含附件在档；`shipments.createShipment` 在 bidding 在场时调用 gate
- [x] E.6 T23 转单路径由 `placeOrder` 预留库存（分配时预留后置）
- [x] E.7 T25 activation 声明 + 单测；T24 人工业务验收留给操作者对照清单

---

## 99、do-task.log List

### 1. Endora竞价评估归档与 PRO Mobii-by-Endora 蓝图

- [x] 1.1 按 chat-log 规则归档上一轮评估 ask/rep → `chatlog/2026-10-29-chat1-Endora竞价改造评估/`
- [x] 1.2 扩展 §4 状态机/门禁清单 + 新增「一附、Endora 改造范围说明书（模块清单 + MVP 边界）」
- [x] 1.3 完善 §二～§七为 Mobii_Bidding_Platform_by_Endora 改造架构（相对 Endora 差异）
- [x] 1.4 更新本 §99 批次记录

汇总：确认「基于 Endora 改造、新建 bidding」后，完成评估会话归档，并将 PRO 从「意向独立开发」调整为 Mobii-by-Endora 蓝图（痛点门禁、模块处置、MVP 边界、产品/系统/模块/计划/文档结构）。

feat-26-10-29 00:55:45 [1.1~1.4]：归档竞价评估 chatlog 并完善 PRO Mobii-by-Endora 蓝图

### 2. §八总计划 + 批次 A/B 落地

- [x] 2.1 将 A～E 总体批次规划写入 `PRO.md` §八，并规定过程记在各批次下
- [x] 2.2 执行批次 A：渠道 `default`、不建 mobii 壳、约定与验收文档
- [x] 2.3 执行批次 B：`specs/165-mobii-bidding/`（spec/plan/data-model/contracts/tasks/research）
- [x] 2.4 更新本 §99

汇总：§八成为执行台账；P0 约定与 MVP 验收清单落入 `pro_doc/`；竞价施工说明书落入 `specs/165-mobii-bidding/`（Draft）。本地店面 env 已改为 `default`（需重启 dev）。

feat-26-10-30 00:48:04 [2.1~2.4]：写入§八总计划并完成批次A/B规格与P0约定

### 3. 批次 C — P1 底座（角色种子 / 对接人 / 约定）

- [x] 3.1 规格标为 Approved；§八批次 C 开工记录
- [x] 3.2 T1：`packages/modules/bidding` 种子角色 ops/sales/after_sales + 注册进 backend
- [x] 3.3 T2：`organization_staff_assignments` 实体/迁移/服务/API（保留 RFQ sales-rep 表）
- [x] 3.4 T3/T4/T5：`pro_doc/mobii-foundation-conventions.md`
- [x] 3.5 更新 tasks.md / PRO §八 / 本 §99

汇总：规格 Approved；bidding 模块仅角色种子（无 bidding:*）；组织多类型对接人 API；底座约定文档落地。Admin UI / 竞价实体延至批次 D。

feat-26-11-01 19:20:16 [3.1~3.5]：完成批次C底座（角色种子、对接人API、约定文档）

### 4. 批次 D — P2 竞价 MVP（活动/回执/审核/薄转单）

- [x] 4.1 contracts：bidding Zod、错误码、权限声明
- [x] 4.2 实体+迁移 Campaign/RuleVersion/Receipt/Approval/Allocation
- [x] 4.3 T11 活动 CRUD/publish/close + 审计
- [x] 4.4 T12 回执提交/密封/截止 + 店面 API
- [x] 4.5 T13 审批 ops/sales + T16 分配（邮件延后）
- [x] 4.6 T17 薄转订单 + T14/T15 Admin/Storefront UI
- [x] 4.7 更新 tasks.md / PRO §八 / 本 §99；composer/manifests 生成

汇总：`bidding` 域 MVP 打通（活动→回执→双审→预付确认→分配→薄转单）；Admin `/bidding/*`；Storefront `/account/bidding`；Order 行创建与发货门禁完整校验留给批次 E。

feat-26-11-01 19:58:16 [4.1~4.7]：完成批次D竞价MVP（实体API界面与薄转单）

### 5. 批次 D UI 补齐 — 建单表单 + 小b 菜单入口

- [x] 5.1 Admin `/bidding/campaigns`：Create draft 表单（渠道选择 + product/variant UUID）
- [x] 5.2 Storefront 账户侧栏增加 Bidding → `/account/bidding`
- [x] 5.3 重建 `mod-bidding` admin dist；更新 §八 D.6 / 本 §99

汇总：补齐 D 薄 UI 缺口——大B 可在页面建 draft 活动再 Publish；小b 登录后可从账户菜单进入竞价页，无需手输 URL。履约门禁仍属批次 E。

feat-26-11-02 19:59:44 [5.1~5.3]：补齐竞价建单表单与小b账户Bidding菜单

### 6. 批次 D UI 打磨 — 方案二列表/创建拆分 + 筛选分页

- [x] 6.1 Admin Campaigns 列表：New+、搜索/状态筛选、PaginationFooter；Close bids 加深
- [x] 6.2 Admin 独立创建页 `/bidding/campaigns/new` + active simple 商品下拉
- [x] 6.3 Storefront Open 按钮样式（btn--dark）+ campaigns/receipts 本地分页
- [x] 6.4 重建 `mod-bidding` dist；更新 §八 D.7 / 本 §99

汇总：大B 对齐 Projects 列表交互（筛选+分页+独立 New 页）；小b 竞价台 Open CTA 与分页可读性提升。履约门禁仍属批次 E。

feat-26-11-02 23:33:13 [6.1~6.4]：竞价Admin列表筛选分页与独立创建页、Storefront Open与分页

### 7. 批次 D UI — Close bids outline + 人读短词 i18n

- [x] 7.1 Close bids 改为与订单「Enter new」同款 `variant="outline"`（去掉偏紫底）
- [x] 7.2 列表/创建页 label 改为短词（New campaign、Search、Status、Bidding code、Create…）；`pnpm --filter backend run i18n:reload`
- [x] 7.3 rebuild `mod-bidding`；更新 §八 D.8 / 本 §99

汇总：修复 Admin 显示 i18n key 的问题（新 key 需 reload 进 `translation_bundles`）；Close bids 视觉对齐订单地址模式按钮。

feat-26-11-03 00:08:14 [7.1~7.3]：竞价Close bids outline与Admin人读短词i18n

### 8. 批次 D 补齐 — Receipts 列表 + 意向模板下载/上传

- [x] 8.1 Admin `/bidding/receipts`：搜索/状态筛选 + PaginationFooter
- [x] 8.2 Admin 创建活动：`AssetFieldPicker` 上传意向模板 PDF → `intentTemplateAssetId`
- [x] 8.3 小b 提交页：下载模板 + 上传签章 PDF（`intent-template` / `intent-attachments` API）；替换 UUID 输入
- [x] 8.4 rebuild / `i18n:reload`；§八 D.9；批次 E 清单改为仅履约校验附件在档

汇总：补齐 G-C3 用户路径（模板→线下盖章→上传）；Receipts 对齐列表标准；E 不再重复做模板 UI。

feat-26-11-03 01:11:01 [8.1~8.4]：竞价Receipts筛选分页与意向模板下载上传

### 9. 批次 D — Receipts 列表可读性 + 意向 PDF 预览下载

- [x] 9.1 Admin list API 补齐 campaignCode/Title、organizationName、attachments[{id,filename,url}]
- [x] 9.2 ReceiptsPage：Campaign/Org 人读列；Intent PDF Preview/Download；按钮 title 说明
- [x] 9.3 contracts+bidding build、`i18n:reload`、backend 热重启；§八 D.10 / 本 §99

汇总：大B 回执台不再只显示 UUID；可在线预览/下载小b 签章意向 PDF。Ops approve = 运营过审；Convert = 预付确认后薄转订单。

feat-26-11-03 01:39:16 [9.1~9.3]：竞价Receipts显示活动与商户名并支持意向PDF预览下载

### 10. 批次 E — 任务清单重排（D 验证后；仅文档）

- [x] 10.1 调整 `specs/165-mobii-bidding/tasks.md`：P2 标注 D 补齐项；P3 写入 T17′/T16′ 与执行顺序
- [x] 10.2 对齐 `pro_doc/PRO.md` §八 批次 E 计划项与移出范围说明
- [x] 10.3 更新本 §99

汇总：基于 D 人工验证与批次 5–9 补齐结果，将 E 收窄为「真 Order → 预付金额 → 分配台 → tradeId → 发货/库存 → 验收/关闭态」；模板/建单/PDF 预览 UI 明确移出 E。业务代码未改。

feat-26-11-03 22:08:15 [10.1~10.3]：按D验证结果重排批次E任务清单（仅文档）

### 11. 批次 E — 履约门禁与真转订单实现

- [x] 11.1 T17′：`convertToOrder` 经 cart seed + `orderPlacementPort` 写真实 Order / `orderId`
- [x] 11.2 T20：`confirm-deposit` 金额校验 + Receipts 台输入实收
- [x] 11.3 T16′：Receipts Mark won/lost（allocate）；邮件仍后置
- [x] 11.4 T21/T22：tradeId 订单备注 + 发货门禁（含附件）+ shipments 接线
- [x] 11.5 T23/T25：placeOrder 预留库存；activation 关闭态单测；更新 tasks/PRO/docs

汇总：批次 E 工程项落地（真 Order、预付金额、分配台、tradeId、发货门禁含附件、shipments 可选调用）。T24 人工业务验收与 allocate 邮件通知仍待操作者/后置。Convert 依赖买家 one-click 默认地址与支付方式。

feat-26-11-03 22:33:03 [11.1~11.5]：完成批次E真转订单与履约门禁（发货接线）

### 12. T24 补齐 — 竞价活动详情页（draft 可编辑 / 已发布只读）

- [x] 12.1 GET `/campaigns/:id` 返回 `{ campaign, rules }`；Admin 路由 `/bidding/campaigns/:id`
- [x] 12.2 列表 code/title/View 进详情；详情可返回列表；draft 可 PATCH，非 draft 只读
- [x] 12.3 i18n en/pl；rebuild；tasks T26；本 §99

汇总：T24 人工验收发现无法查看活动详情；补齐详情页与 draft-only 编辑（与后端 update 门禁一致）。Publish / Close bids 仍在列表操作。

feat-26-11-03 23:39:56 [12.1~12.3]：竞价活动详情页（draft可编辑，已发布只读）

### 13. Admin UI 多语 — en / zh-CN / zh-TW（保留 pl 包）

- [x] 13.1 `SUPPORTED_LANGUAGES` 增加 `zh-CN`/`zh-TW`；`normalise` 先精确匹配；Admin 顶栏/Profile 选项改为 en/zh-CN/zh-TW
- [x] 13.2 全模块 + platform `_lifecycle` 新增 `zh-CN.json`/`zh-TW.json`（`pl.json` 保留）；`check:bundle-pairing` 清零
- [x] 13.3 bidding 关键中文译稿；`_i18n` 语言选项文案；contracts/platform/admin-shell build；本 §99

汇总：大B 界面语言切换改为英文/简体/繁体。字典业务语言池未改；小b 店面内容语言仍走 Dictionary，需另批若要对齐 zh-CN/zh-TW。多数模块中文包暂为英文拷贝占位，可后续分模块润色。

feat-26-11-04 00:18:02 [13.1~13.3]：Admin界面多语改为en/zh-CN/zh-TW并全量补齐语言包

### 14. Admin A0–A2 — 机翻补齐 zh-CN/zh-TW（小b 另批）

- [x] 14.1 A0：`_i18n` 机翻 zh-CN + OpenCC→zh-TW；壳层/分页/通用键人工校正（品牌名保留英文）
- [x] 14.2 A1–A2：其余 60 个模块 en→zh-CN 机翻并写 zh-TW；保留已有中文（bidding 等）；脚本 `scripts/mt-admin-i18n-zh.mjs`
- [x] 14.3 抽检侧栏/订单/CRM；`.gitignore` 忽略 `scripts/.mt-cache/`；本 §99（小b B0+B1 未做）

汇总：大B 管理端 zh-CN/zh-TW 由英文占位改为机翻（约 1.1 万键），A0 壳层关键键已人工润色。生效需后端 `i18n:reload`（或重启）。小b 店面 Dictionary/内容语言留待下一步。

feat-26-11-04 01:12:47 [14.1~14.3]：Admin A0-A2机翻补齐zh-CN/zh-TW（壳层人工校正）

### 15. 大B 品牌 — Mobii logo + 多语系平台名

- [x] 15.1 Logo：`pro_doc/docs/mobii.png` → `admin/public/brand/mobii.png`；`BrandLogo` 改为 `<img>`
- [x] 15.2 系统名 i18n：`appShell.brand.*` en / zh-CN / zh-TW（及 pl）；`i18n:reload`
- [x] 15.3 更新本 §99

汇总：侧栏品牌改为 Mobii 图 + 「Mobii / 竞价平台」分语系展示（en: Bidding；zh-CN: 竞价平台；zh-TW: 競價平台）；Logo 各语系共用。

feat-26-11-04 01:41:10 [15.1~15.3]：大B侧栏换成Mobii logo与多语系平台名

### 16. 小b B0+B1 — 默认 zh-CN，语系与页面内容同码

- [x] 16.1 languages 迁移：新建/启用 `zh-CN` 并设为平台默认；销售渠道写入 `zh-CN` 为 defaultLanguage
- [x] 16.2 默认渠道 reconciler / 店面 FALLBACK / `resolveLocale` 兜底改为 `zh-CN`；字典 CN 主语言关联
- [x] 16.3 小b `messages.ts` 补齐 `zh-CN` 壳层文案（354 键）；缺内容仍回退 `en-US`
- [x] 16.4 更新相关测试；composer:generate；本 §99

汇总：小b 默认语系与内容语言码统一为 `zh-CN`（与大B一致）。无 cookie/Accept 时落到简体；CMS/商品等按同一 locale 读，缺 `zh-CN` 译稿时回退 `en-US`。本地需跑迁移后重启 backend/storefront。

feat-26-11-04 18:25:42 [16.1~16.4]：小b默认zh-CN且语系与页面内容同码

### 17. 小b 壳层跟随语系 + zh-TW 下拉对标大B

- [x] 17.1 启用 `zh-TW`；下拉展示对标大B（英语 / 简体中文 / 繁体中文）
- [x] 17.2 Header/顶栏/分类 Mega/账户侧栏/Footer 硬编码 → `messages`（en/zh-CN/zh-TW/pl）
- [x] 17.3 迁移落地、相关测试、本 §99（CMS 首页英雄区波兰内容另批）

汇总：小b 语言开关补繁体；选项文案对齐大B。原先写死波兰/英文的壳层随 locale 切换。CMS 营销块仍可能是 PL，下批处理。

feat-26-11-04 19:35:00 [17.1~17.3]：小b壳层i18n与zh-TW下拉对标大B

### 18. 小b 语言下拉对标大B + 首页壳层 i18n

- [x] 18.1 语言下拉：旗帜 + EN/ZH-CN/ZH-TW + 中文名（`LocaleSwitcher` / `language-labels`）
- [x] 18.2 首页 `page.tsx` Industria 硬编码（英雄区/分区）→ `messages` `home.*`（en/zh-CN/zh-TW/pl）
- [x] 18.3 抽检测试 `test/i18n/home-locale.test.ts`；本 §99

汇总：小b 下拉视觉对齐大B LanguagePicker；图3红框范围内的代码硬编码波兰文全部改随语系壳层 i18n。真 CMS 首页营销块仍走 CMS 译稿，不在本批。需重启 storefront 后验证。

feat-26-11-04 22:56:11 [18.1~18.3]：小b下拉对标大B且首页壳层随语系

### 19. PDP/Catalog 蓝框壳层 i18n + 语系下拉样式

- [x] 19.1 PDP：放大 / 购物清单 / 对比 → `messages`（`gallery.zoom`、`card.list.*`、`compare.add/remove`）
- [x] 19.2 Catalog：计数 / 排序 / 每页 / `od·brutto` → `messages`；`ProductCard`/`ProductRow`/`CatalogToolbar`
- [x] 19.3 小b语系下拉：去掉选项黑边框，选中/悬停灰底对齐大B
- [x] 19.4 抽检测试；本 §99

汇总：图1/图2蓝框硬编码波兰文改为随 locale；语系菜单 CSS 对齐图5（无项边框 + 选中灰底）。需硬刷新/重启 storefront 验证。

feat-26-11-04 23:20:54 [19.1~19.4]：PDP与Catalog壳层i18n及语系下拉样式对齐

### 20. Account 侧栏各菜单进入页壳层 i18n

- [x] 20.1 个人资料 / 修改密码 → `account.profile.*` / `account.password.*`
- [x] 20.2 我的地址 / 订单 / 退货列表 → `account.addresses.*` / `orders.*` / `returns.*`
- [x] 20.3 询价单 / 竞价 / 采购清单 → `account.rfq.*` / `bidding.*` / `lists.*`（快速下单此前已接）
- [x] 20.4 组织 / 组织地址 / 成员 → `account.org.*` / `members.*`
- [x] 20.5 抽检测试 `test/i18n/account-locale.test.ts`；本 §99

汇总：`/account` 侧栏对应列表/表单进入页壳层（标题、列头、按钮、空态、角色/双因素等）随 locale；业务数据与后端原样错误句不翻译。部分详情深页（如退货会话、订单明细内残余英文）可后续再扫。

feat-26-11-04 23:40:06 [20.1~20.5]：Account侧栏各菜单进入页壳层随语系

### 21. 小b Header/Footer 品牌对标大B Mobii

- [x] 21.1 `chrome.brand.text*`（en/zh-CN/zh-TW/pl）对齐 Admin `appShell.brand.*`
- [x] 21.2 Header：`/brand/mobii.png` 固定 + 平台标题随 locale
- [x] 21.3 Footer：去掉 Endora「Built with」→ Mobii logo + 多语系标题；页脚左栏品牌同步
- [x] 21.4 更新 `Footer.built-with.test.tsx`；本 §99

汇总：小b 品牌展示与大B一致——Logo 固定、标题随语系；页脚框架署名改为 Mobii 平台条。语系切换性能另批。

feat-26-11-05 00:07:32 [21.1~21.4]：小b Header与Footer换成Mobii品牌并多语系标题

### 22. 平台标题「竞价平台」→「竞价批采平台」

- [x] 22.1 大B `_i18n`：`appShell.brand.text*` / `versionLabel`（及 zh-CN feedback 标题）多语系同步
- [x] 22.2 小b `chrome.brand.*` 同步；Footer 测试断言更新
- [x] 22.3 本 §99

汇总：Logo 后强调文案改为「竞价批采平台」；en/pl 对应 Bidding Procurement；繁体「競價批採平台」。Admin 需 `i18n:reload` 或重启后可见。

feat-26-11-05 00:16:38 [22.1~22.3]：平台标题改为竞价批采平台并多语系同步

### 23. 小b 首页双业务改造（竞价为主、采购为次）

- [x] 23.1 `home.*` 文案重写 + 新增 `home.hero.cta*` / `home.path.*` / `home.campaigns.*` / `home.demo.*`（en/zh-CN/zh-TW/pl）
- [x] 23.2 `app/page.tsx`：Hero 主 CTA→竞价（未登录 `/login?next=/account/bidding`）、次 CTA→采购目录；双路径区；开放场次条（登录后拉 `published`）；CMS 首页仍优先
- [x] 23.3 抽检测试 `test/i18n/home-locale.test.ts`；本 §99

汇总：内置落地页对齐 Mobii 叙事——稀缺竞价批采为主、常规批量采购为次；壳层全走 messages；场次标题/数量/截止等业务字段仍来自 API。若运营配置了 CMS 首页则仍渲染 CMS。需重启/硬刷新 storefront 验证。

feat-26-11-05 01:02:05 [23.1~23.3]：小b首页改为竞价主CTA与采购次路径并多语系

### 24. 首页「常规采购品类」fallback 改为算力供应链

- [x] 24.1 `FALLBACK_CATEGORY_DEFS` + 图标：内存 / 小型 mini 设备 / 电子元器件 / 绿色算力硬件 / 服务器配件 / 散热与电源；去掉螺钉、螺栓
- [x] 24.2 `home.fallback.*` 四语系键名与文案同步
- [x] 24.3 抽检测试；本 §99

汇总：无真实分类树时的 03 区展示算力批采相关品类；有后端分类树时仍优先真实数据。硬刷新即可验证。

feat-26-11-05 01:26:32 [24.1~24.3]：首页常规品类fallback改为算力供应链并多语系

### 25. 修复本地 backend 因 _i18n pluginTimeout 起不来

- [x] 25.1 `buildServer` 将 Fastify `pluginTimeout` 从默认 10s 提到 60s（保留 `_i18n` 在 plugin attach 做 reconcile）
- [x] 25.2 重建 `@endora-commerce/platform`；`reconcile-timing` 单测通过；backend 可 listening :3001
- [x] 25.3 本 §99

汇总：Docker Reset / 冷库 + `pnpm run dev` 三端并行时，`_i18n` 在 `defineModuleRoutes` 内 reconcile 常超过默认 10s，触发 `AVV_ERR_PLUGIN_EXEC_TIMEOUT`，3001 拒绝连接、Admin 登录失败。未改 reconcile 时序（测试仍钉在 plugin attach）。

feat-26-11-06 19:08:50 [25.1~25.3]：提高 Fastify pluginTimeout 避免 _i18n reconcile 拖垮本地 boot

### 26. 生产竞价 PDF 上传 401 — storefront 同源 BFF

- [x] 26.1 新增 `/api/bidding/campaigns/[id]/{intent-template,intent-attachments,receipts}`，转发 `b2b_session` 至 backend
- [x] 26.2 `SubmitBidForm` 改为 same-origin `/api/bidding/…`（不再直连 `NEXT_PUBLIC_API_BASE_URL`）
- [x] 26.3 同源约束单测 + channel-header-coverage；更新部署 chatlog；本 §99

汇总：生产 `b2b.*` / `api.*` 分主机时浏览器无法把店面 scoped 的 `b2b_session` 带到 API，intent PDF 上传 401；本地 localhost 因 Cookie 不按端口隔离而掩盖。修复后需 rebuild/push storefront 镜像。

feat-26-11-06 23:16:16 [26.1~26.3]：竞价回执 PDF 走 storefront 同源 BFF 修复生产 401

### 27. Endora Commerce 总体功能介绍（偏业务文档）

- [x] 27.1 撰写偏业务的总体功能介绍，落盘 `pro_doc/endora-commerce-功能介绍.md`
- [x] 27.2 本 §99

汇总：系统已上线后，按产品/业务视角整理 Endora Commerce 能力全景（三端角色、目录价格、直购+询价、组织信用、履约发票、内容营销、治理扩展与开源边界），并注明与本仓库竞价扩展的关系；未改业务代码。

feat-26-11-08 22:18:20 [27.1~27.2]：新增 pro_doc Endora Commerce 偏业务总体功能介绍

### 28. Mobii-by-Endora 总体功能介绍（基座 + 竞价批采）

- [x] 28.1 新建 `pro_doc/mobii-by-endora-功能介绍.md`：Endora 复用能力 + Mobii 竞价批采新增能力
- [x] 28.2 本 §99

汇总：按确认口径重写偏业务总览——主体为 Mobii-by-Endora，文档同时覆盖 Endora 基座（组织/货品/订单履约等）与 bidding 活动/回执/签核/预付/转单/发货门禁；与上一份纯 Endora 介绍文档并列，互不覆盖。

feat-26-11-08 22:24:10 [28.1~28.2]：新增 Mobii-by-Endora 偏业务功能介绍（Endora 基座+竞价批采）

### 29. 扩写 endora-commerce 功能介绍（织入竞价，完整产品口径）

- [x] 29.1 保持 `endora-commerce-功能介绍.md` 原章节结构，将竞价批采写入定位/使用者/三端/4.x/故事/边界/侧重/总结；去掉改造历史叙事
- [x] 29.2 本 §99

汇总：按确认选 A，以原文档目录为骨架呈现完整 Mobii-by-Endora 系统功能；竞价能力分散写入各业务域与故事 C，§7 改为业务侧重而非升级说明。

feat-26-11-08 22:35:06 [29.1~29.2]：扩写 endora-commerce 功能介绍为含竞价的完整产品说明

### 30. 功能介绍文档产品名替换

- [x] 30.1 `endora-commerce-功能介绍.md`：`Mobii-by-Endora` → `Mobii_竞价批采平台`；英文括注用 `Mobii_Bidding_Platform`
- [x] 30.2 本 §99

汇总：按命名要求统一产品称呼，中文语境用 Mobii_竞价批采平台，文首说明处保留英文对照 Mobii_Bidding_Platform。

feat-26-11-08 22:40:41 [30.1~30.2]：功能介绍文档产品名改为 Mobii_竞价批采平台

### 31. 功能介绍补充生产环境入口

- [x] 31.1 在 `endora-commerce-功能介绍.md` §3 增加大B/小b 生产 URL 与登录邮箱（不含口令）
- [x] 31.2 本 §99

汇总：按 §3 + S1，写入 admin.justgoai.com / b2b.justgoai.com 及对应邮箱；明文密码不进文档。

feat-26-11-08 22:46:59 [31.1~31.2]：功能介绍 §3 补充生产环境入口（无口令）

### 32. 生产 ECS 常规采购 4 品类上架脚本（API）

- [x] 32.1 `seed-kingston-fury-on-ecs.sh`：分类「内存」/SKU `KINGSTON-FURY-16GB-DDR4-3200` / CNY 299
- [x] 32.2 `seed-z11-on-ecs.sh`：分类「小型 mini 设备」/SKU `LIVA-Z11-PLUS` / CNY 3999
- [x] 32.3 `seed-adlink-pci7230-on-ecs.sh`：分类「电子元器件」/SKU `ADLINK-PCI-7230` / CNY 899
- [x] 32.4 `seed-etfe-300w-on-ecs.sh`：分类「绿色算力硬件」/SKU `GHGN-ETFE-36V-300W` / CNY 1299
- [x] 32.5 本 §99

汇总：对齐 H200 方案 1（admin login → ensure/create category by slug → active product → CNY net 基价）；4 独立脚本可单跑；分类创建失败回退 `categoryIds:[]`；服务器配件/散热与电源暂不上架。

feat-26-11-09 22:45:25 [32.1~32.5]：生产 ECS 常规采购四品类商品上架 API 脚本

### 33. Megamenu Bindings 选渠道 languages 报错修复

- [x] 33.1 修复 `BindingsPanel`：渠道详情按顶层 `languages` 读取（`languagesFromChannelDetail`）
- [x] 33.2 单元测试 + `mod-megamenu` typecheck 通过（本地 Admin UI 验证待 WSL+Docker）
- [x] 33.3 本 §99

汇总：根因是 Admin 将 `GET /admin/sales-channels/:code` 误读为 `{ data.languages }`；开源 master/release 与 demo 同源。生产不跑 demo seed；先本地验证再发 ECS。会话归档见 `chatlog/2026-11-11-chat1-Megamenu绑定语言报错分析/`。

feat-26-11-11 19:20:28 [33.1~33.3]：修复 Megamenu Bindings 选渠道 reading languages 报错

### 34. Storefront 切换 NavigationBar（去硬编码 Quick Order）

- [x] 34.1 `Header.tsx` 改挂 `NavigationBar`，去掉 `CategoriesMega` 与硬编码 Quick Order
- [x] 34.2 删除 `CategoriesMega` / `Megamenu` / `MegamenuPanel`；补 `localized-link` 兼容层与 zh megamenu 文案
- [x] 34.3 storefront typecheck + NavigationBar/MobileDrawer/HeaderBreakpoint 测试通过（27）
- [x] 34.4 本 §99

汇总：对齐 Feature 168 方案 A——导航行仅由 Admin Megamenu 驱动；本批仅本地 storefront，ECS 待确认效果后再发。切换后需在 Admin 为「快速下单」加顶层 Button + Position=Right + `/quick-order`，否则右侧暂无 CTA。`localized-link` 为 167 未合入前的透传兼容，非完整 locale-in-path。

feat-26-11-12 19:46:41 [34.1~34.4]：Storefront 改挂 NavigationBar 并去掉硬编码 Quick Order

### 35. Feature 167 locale-in-path 合入（基于 168 分支）

- [x] 35.1 从 `feat/megamenu-168-from-upstream` 创建 `feat/storefront-167-from-upstream`
- [x] 35.2 按序 cherry-pick 167 核心提交并解决冲突（保留 Mobii / NavigationBar；去掉 CategoriesMega）
- [x] 35.3 `build:packages` + `prefix_default_language` migration + storefront typecheck + 关键 167 测试
- [x] 35.4 本 §99

汇总：在 168 NavigationBar 线上合入 Feature 167（URL 语言前缀、LocaleSwitcher、Prefix Default Language、sitemap/hreflang、CMS 语言前缀保留、后端 emitter 链接前缀）。本分支无 product-scopes / R19D nested path，已裁掉对 `CatalogProductUrlKeyReadPort`、`product.paths`、`page.path` 等依赖；sitemap/feed/PDP 用全局 slug + `productPath`/`storefrontPagePath`/`localizedAlternates`。工作区尚有未提交的兼容修复（contracts `accept-language`、cms/seo/feeds/storefront 裁剪），需与 cherry-pick 一并提交。本地已应用 migration；ECS 待本地验收后再发。

feat-26-11-13 17:14:56 [35.1~35.4]：合入 Feature 167 locale-in-path（基于 168，裁掉 product-scopes 依赖）

### 36. 恢复 pick 167 冲掉的小b account 侧栏 Bidding 与 i18n

- [x] 36.1 恢复 account layout：nav t() + Bidding 入口 + LocalizedLink
- [x] 36.2 恢复被 167 冲掉的 account 页面 t()/locale 接线（password/orders/returns/quote-requests/organization/members）
- [x] 36.3 跑 account-locale 测试验证（12 tests passed）

汇总：根因是 8ccb90d81 把 Mobii 的 t() 与 /account/bidding 入口覆盖成英文硬编码；本批在保留 localeRedirect/LocalizedLink 前提下从 c6d327 口径恢复。
feat-26-11-13 22:24:00 [36.1~36.3]：恢复小b account 侧栏 Bidding 与被 167 冲掉的 i18n

### 37. 上游差异清单（167 分支 vs upstream/master）

- [x] 37.1 统计 ahead/behind 与 specs/模块级差异（57 ahead / 2371 behind）
- [x] 37.2 归类 A/B1/B2 并写入差异报告 `pro_doc/upstream-diff-167-vs-master.md`

汇总：仅分析不 merge；报告见 `pro_doc/upstream-diff-167-vs-master.md`。结论仍不建议一次合 2371；按 A 排队 cherry-pick，永久保留 B1（bidding 等），合上游时保住 B2（Bindings / account i18n 等）。
feat-26-11-14 00:17:00 [37.1~37.2]：产出 feat/167 与 upstream/master 差异清单（A/B1/B2）

### 38. 小b 结算页 — i18n 漏翻 + Mobii 品牌 + 配送/支付/下单门禁说明

- [x] 38.1 结算页硬编码英文改走 messages（`checkout.title` / payment / note / review / placeOrder 等），补齐 en-US / zh-CN / zh-TW / pl-PL
- [x] 38.2 排查配送/支付「此销售渠道没有可用方式」：非前端 bug；`GET /delivery-methods` 与 `/payment-methods` 按销售渠道绑定 + 组织 allow-list + adapter 资格过滤；Admin 需在 `/delivery-methods`、`/payment-methods` 为当前渠道分配方式（或清空渠道=全渠道），并确认模块启用、adapter 有效、组织 allow-list 未排除
- [x] 38.3 确认 Place order 门禁：`placeOrderBlock` — moderation → below-minimum → no-delivery → no-payment；当前灰是因配送/支付列表为空
- [x] 38.4 `CheckoutHeader` 从 Industria 占位改为 Mobii logo + `chrome.brand.*` 多语（与 Header/Footer 一致）
- [x] 38.5 更新 checkout-header / payment-methods / delivery-catalogue-absence 测试（34 passed）
- [x] 38.6 本 §99

汇总：结算页漏翻与 Checkout 顶栏品牌已修；配送/支付空列表与 Place order 灰属运营配置（渠道绑定等），代码侧门禁行为符合预期。部署 storefront 后 i18n/品牌生效；要可下单需在 Admin 为当前销售渠道配置可用配送与支付方式。

feat-26-11-15 18:54:53 [38.1~38.6]：结算页 i18n（四语）+ Mobii CheckoutHeader；记录配送/支付/下单门禁结论

### 39. 小b compare / 采购清单详情 / PDP 对比 — 漏翻与 PL 硬编码

- [x] 39.1 compare 页 + share 页 + ComparisonTable/SharedComparisonTable：波兰语硬编码改走 messages（en/zh-CN/zh-TW/pl）
- [x] 39.2 采购清单详情 + ClearListButton：英文硬编码改走 messages（四语）
- [x] 39.3 PDP/卡片 CompareToggle 使用 `compare.add`/`compare.remove` 并传入 locale
- [x] 39.4 新增 `test/i18n/compare-shopping-list-locale.test.ts`（4 passed）
- [x] 39.5 本 §99

汇总：方案 B — 你点名的三处 + compare/shopping-list 同模块邻近漏翻。大 B「Save→节省」按约定由人工改 Admin JSON（例：`packages/modules/_i18n/i18n/zh-CN.json` 的 `taxes.success.save`）。发 storefront 后生产验证 compare / shopping-lists / PDP。

feat-26-11-15 23:17:05 [39.1~39.5]：小b compare/采购清单/PDP 对比 i18n（四语）补齐

### 40. 小b 购物车页 — cartCopy 改接 messages（四语）

- [x] 40.1 `cart/page.tsx` 的 `STRINGS` 去掉 pl/en 硬编码分支，改为 `tForLocale` + `cart.*` keys
- [x] 40.2 检查 Cart* 组件：文案均吃 `strings`，无额外买家可见硬编码需改
- [x] 40.3 新增 `test/i18n/cart-locale.test.ts` + Cart* 组件测试（16 passed）；本 §99

汇总：`/cart` 在 zh-CN / zh-TW 不再落英文默认；en/pl 仍走同一 messages 目录。发 storefront 后生产验收。

feat-26-11-16 17:55:00 [40.1~40.3]：小b 购物车页 i18n 改接 messages（en/zh-CN/zh-TW/pl）

### 41. 小b not-found i18n + 税/库存问题分析（Help 暂不建页）

- [x] 41.1 `not-found.tsx` 改接 `tForLocale` + `messages.ts`（en/zh-CN/zh-TW/pl）；`/help` 仍走 404（暂不新建 help 页）
- [x] 41.2 对照上游 demo：税展示逻辑分析与中长期方案（本批不改税代码）
- [x] 41.3 H200 下单失败 → `STOCK_UNAVAILABLE` 大 B 排查步骤（本批不改库存代码）
- [x] 41.4 本 §99 + 测试 `test/i18n/not-found-locale.test.ts`

汇总：404 页跟 URL 语系走；Help 链接仍 404 待 AI 客服 URL。税：本地仍 `DEFAULT_VAT_RATE=0.23`，上游已 #436/#852 由后端下发真实税率。下单失败优先查产品 Inventory 与渠道仓。

feat-26-11-16 23:08:33 [41.1~41.4]：小b not-found 四语 i18n；税/库存仅分析

### 42. 小b 税 A+B — cherry-pick 上游 #436 + #852

- [x] 42.1 从 `feat/storefront-167-from-upstream` 拉 `feat/vat-436-852-from-upstream`；cherry-pick #436（`4bb4bc5af`/`bf1cc2d89`/`59fb29225`）+ Mobii merge 修 `routes.ts`
- [x] 42.2 cherry-pick #852（`1278970a7`/`14fe4fb88`/`b05479503`）+ Mobii 适配（messages net/gross、composition regenerate）
- [x] 42.3 定向测试通过（CartLine/CartTotals/money；product-vat-rate/gross-derivation）；本 §99

汇总：购物车/目录含税改为后端真实 `taxRate`/`vatRate`，去掉假 23%；结算页仍净价、下单入账按地址国家（与 demo 一致）。分支：`feat/vat-436-852-from-upstream`。发版需 backend+storefront。

feat-26-11-17 00:56:07 [42.1~42.3]：cherry-pick 上游 #436+#852 税展示对齐 demo

### 43. mobiib2b.com CNAME 切入生产 — 操作手册与证书就绪包

- [x] 43.1 撰写操作手册 `pro_doc/mobiib2b-cname-cutover-runbook.md`（DNS / 证书上传 / nginx / .env / 重建镜像 / 验收 / 回滚 / 台湾 DNS 说明）
- [x] 43.2 本机拼装 `temp/SSL/ready-for-ecs/mobiib2b.com.pem` + `.key`（与私钥指纹一致）+ 可覆盖用 `mobii-b2b.conf`
- [x] 43.3 `.gitignore` 增加 `/temp/SSL/`，避免私钥入库；更新本 §99

汇总：不并行 + 方案 A（含 api）；Agent 交付手册与就绪包，ECS/台湾 DNS/镜像发版由人工按手册执行（Agent 不直连 ECS）。

feat-26-11-17 22:27:56 [43.1~43.3]：mobiib2b 切入手册与 ready-for-ecs 证书/nginx 包

### 44. 发票 PDF 跟买家 Email language + CJK + 订单 i18n

- [x] 44.1 口径文档 `pro_doc/invoice-pdf-locale-policy.md`（标签跟 preferredLanguage；Value 跟库；乱码=CJK；非中国专票）
- [x] 44.2 上游 `#652/#1300` 全量 cherry-pick 冲突过大 → **最小移植** preferredLanguage（实体/迁移 T145934/contracts/PATCH）
- [x] 44.3 storefront `EmailLanguageRow` + `messages.ts` 四语
- [x] 44.4 PDF 解开 pl 硬编码；`invoice-pdf-labels` 支持 en/pl/zh-CN/zh-TW
- [x] 44.5 开票从订单客户解析 language（preferred → 渠道默认 → en-US）；下载/预览/邮件附件同路径
- [x] 44.6 pdfmake 运行时探测 Noto CJK；`backend/Dockerfile` 构建下载；字体不进 git
- [x] 44.7 `invoice_issued` 补 zh-CN/zh-TW；邮件语系与 PDF resolver 对齐
- [x] 44.8 reorder/cloneToQuote + CRM orderPanel 中文纠偏（zh-CN/zh-TW）
- [x] 44.9 `INVOICE_SELLER_NOT_CONFIGURED` 错误码 + 四语句子
- [x] 44.10 运维验收清单 `pro_doc/batch-44-ops-checklist.md`
- [x] 44.11 本 §99 汇总

汇总：分支 `feat/batch-44-invoice-pdf-locale`；发票 PDF 固定标题跟小 b Email language；CJK 依赖镜像字体；定向 vitest 23 通过。发版需跑 migration + 重建含 Noto 的 backend 镜像 + admin/storefront。有意推迟：注册/登录自动 capture、中文金额大写、完整 #652 旁路与 OpenAPI baseline。

feat-26-11-19 18:13:46 [44.1~44.11]：发票PDF跟买家Email language+CJK；订单/开票错误i18n

### 45. 发票 PDF chrome 跟文档语 + CJK 镜像校验

- [x] 45.1 `isStockChromeLabel` + `chromeStr`：stock EN/PL/zh 黄框文案让位于 `invoicePdfLabels`
- [x] 45.2 footer：空或 stock → `L.footerDefault`；真自定义仍胜出
- [x] 45.3 generic seed chrome 置空 + `GENERIC_INVOICE_TEMPLATE_SEED_REVISION` → 3
- [x] 45.4 Dockerfile Noto 下载后 `stat` 大小 > 1MB；`pdfmake` 缺字体 warn once；fonts README ECS 检查
- [x] 45.5 单测：zh-CN + EN seed → 中文标签；自定义非 stock 仍胜出；定向 vitest 通过
- [x] 45.6 运维清单 `pro_doc/batch-45-ops-checklist.md` + 本 §99 汇总

汇总：分支 `feat/batch-44-invoice-pdf-locale`；黄框英文 seed 不再压过文档语；生产旧 DB 模板靠 `chromeStr` 即可，无需新 migration；CJK 镜像构建失败即截断字体。pdf-components + seed 定向 33 通过。未 commit。

feat-26-11-19 19:21:47 [45.1~45.6]：发票PDF chrome跟文档语；CJK镜像字体大小校验

### 46. 发票 PDF 强制 Noto 简繁字体（修 Roboto 盖掉 CJK）

- [x] 46.1 根因：`document-renderer` 写死 `font: Roboto`，`pdfBytes` 未覆盖 → 容器有 Noto 仍豆腐
- [x] 46.2 `resolvePdfDefaultFont`：zh-TW/Hant/HK→TC，zh-CN→SC，en/pl 有字也用 CJK；`pdfBytes` 强制该 font
- [x] 46.3 Dockerfile 同时下载 SC+TC 并各自 `stat` > 1MB
- [x] 46.4 单测 + `batch-46-ops-checklist` + fonts README；本 §99

汇总：分支 `feat/batch-44-invoice-pdf-locale`；发版只需重建 backend（镜像约再增 ~16MB TC）。定向 vitest document_templates 35 通过。未 commit。

feat-26-11-19 20:14:37 [46.1~46.4]：发票PDF强制Noto简繁字体，修复Roboto盖掉CJK

### 47. 小b 订单详情+询价详情 i18n（EN/PL 硬编码改 t）

- [x] 47.1 订单详情页 `orders/[id]` 硬编码改 t()；`messages.ts` 补 order.detail.* 四语（含 paymentStatus 枚举与「按此单发起询价」）
- [x] 47.2 询价详情页 `quote-requests/[id]` + `RfqDetailActions` 去掉 PL 硬编码；补 quoteRequest.detail.* 四语；状态复用 account.rfq.status.*；日期用页面 locale
- [x] 47.3 测试：`order-quote-detail-locale.test.ts` + 更新 `rfq-detail-actions.test.tsx`；定向 vitest 14 通过
- [x] 47.4 本 §99 汇总

汇总：仅 storefront i18n，不改下单/询价业务逻辑；发版需重建/发布 storefront 镜像。
feat-26-11-19 22:45:00 [47.1~47.4]：小b订单详情与询价详情四语i18n，去掉EN/PL硬编码

### 48. 小b 订单列表 Status/Payment 随语系显示

- [x] 48.1 抽出 `lib/orders/status-labels.ts`（paymentStatusLabel）；列表页接线；详情页复用
- [x] 48.2 `resolveOrderStatusLabel` / `orderStatusLabel`：locale 短码回退（pl-PL→pl）；API statusName 优先，缺省用 catalogue
- [x] 48.3 `messages.ts` 补 `order.status.*` 四语（en 文案与种子一致）；`status-labels.test.ts`；定向 vitest 12 通过
- [x] 48.4 本 §99 汇总

汇总：对齐开源 demo 的支付列前端映射思路；zh-CN 状态在 API 无中文名时用词条「新的」等兜底。仅 storefront；发版需发布 storefront 镜像。未改业务逻辑。
feat-26-11-19 23:27:32 [48.1~48.4]：订单列表Status/Payment随语系；短码回退与词条兜底

### 49. 85 pick — codeLabel 最小移植（namespace 整 pick 暂缓）

- [x] 49.1 融合步骤 chatlog：`chatlog/2026-11-20-chat3-Feature85-account-i18n融合方案步骤/`
- [x] 49.2 工作区 clean；新开 `feat/storefront-85-from-upstream`；`fetch upstream`
- [x] 49.3 `cherry-pick 30d0e3ba7` 冲突（messages 整文件）→ abort → §5 最小移植 `codeLabel`
- [x] 49.4 订单支付列改 `codeLabel`；`orderStatusLabel` 走 API+codeLabel；测试 12 通过；本 §99

汇总：对标开源 **#85**；完整 `4645fffc1` 依赖 catalogue namespace 拆分，与四语 monolith 冲突过大，本批改为适配移植。后续若拆 namespace，再专批合全量 account 页。

feat-26-11-20 00:05:49 [49.1~49.4]：85 pick最小移植codeLabel；订单支付枚举对齐开源模式

### 50. 85续 P0 — organization / carts 枚举 codeLabel

- [x] 50.1 `messages.ts` 补 `account.organizationStatus.*` / `vatStatus.*` / `cartStatus.*` / `cartApprovalStatus.*` 四语（EN/PL 对齐上游 `4645`）
- [x] 50.2 `organization/page` + `organization/carts` 状态列改 `codeLabel`（CSS class 仍用 raw code）
- [x] 50.3 `labels.test.ts` 覆盖词条与接线；顺修 `order.status.new` 测试期望「新创建」；本 §99

汇总：按页续做 #85 P0；未 cherry-pick 全量、未拆 namespace。组织状态/VAT、购物车状态/审批状态随语系显示；chrome 文案本批不动。定向 vitest 10 通过。

feat-26-11-20 00:46:02 [50.1~50.3]：organization与carts枚举接codeLabel；四语词条对齐上游

### 51. 采购清单 Delete + 自动默认名 i18n

- [x] 51.1 `messages.ts` 补 `account.lists.delete.*` + `autoDefaultName` 四语（EN 对齐原硬编码）
- [x] 51.2 `DeleteShoppingListButton` 接 `locale` + `tForLocale`；列表页传 `locale`
- [x] 51.3 最小 `shoppingListDisplayName`（本地判定 `Default`+`isDefault`）；名称列与 `listName` 接线；未并 `canEdit`/`ModalDialog`
- [x] 51.4 `display-name.test.ts`；本 §99

汇总：红框 Delete 硬编码改为词条；未改名系统默认清单显示「默认/Domyślna」等；用户自起名原样。contracts 未移植 `isAutoDefaultShoppingList`（storefront 本地等价）。定向 vitest 4 通过。

feat-26-11-20 01:31:04 [51.1~51.4]：采购清单Delete与自动默认名随语系；对齐开源最小接线

### 52. account 表链接样式 #1178（A）；B=170 另开

- [x] 52.1 `globals.css` 补 `.b2b-account__link` + table 内 44px 点击区（对齐上游 #1178 / PR #1203）
- [x] 52.2 `account-table-link.css.test.ts`（无 ModalDialog 断言）；本 §99 记 B 待办

汇总：清单名链接此前已有 class、缺样式。本批只合 A。**B 不在本批**：另开 `feat/…-170-…` + issue，合 `specs/170-organization-roles`（PR #736）含 backend `/me.permissions` + `commerce-permissions` + 清单 `canEdit`；禁止只 pick 一页。

feat-26-11-20 17:57:53 [52.1~52.2]：account表链接补#1178样式；170组织角色另开pick

### 53. Feature 170 波 1 cherry-pick（清单 + 权限链）

- [x] 53.1 分支 `feat/170-organization-roles-from-upstream`（自 #85 tip）
- [x] 53.2 波1a：WP-01 `#697` / WP-02a `#701` / WP-02b `#703`（`-m 1`，冲突已解）
- [x] 53.3 波1b/1c：WP-06 `#707` + WP-08 `#706`
- [x] 53.4 波1d：WP-10 `#713` **裁剪**（清单列表 `canEdit` + 本地 key；PDP/cart/compare 暂 ours）；补 WP-03 `#710`（`/me`→`permissions`，否则登录用户全无权限）
- [x] 53.5 定向 vitest 14 通过；本 §99；**WP-12 legacy / 详情页 canEdit / build:packages+migrate 待续**

汇总：流程见 [chatlog/2026-11-20-chat4](../chatlog/2026-11-20-chat4-Feature170融合方案步骤/2026-11-20-chat4-Feature170融合方案步骤.md)。已 pick：01→02a→02b→06→08→10(裁)→03。未做 WP-12；清单详情页尚未接 canEdit；发 ECS 前必须 `build:packages` + migration。

feat-26-11-20 18:30:19 [53.1~53.5]：170波1挑WP-01/02/03/06/08/10；清单列表canEdit

### 54. 补 commerce.quickOrder.notAllowed 词条（解 storefront Docker 类型错）

- [x] 54.1 `messages.ts`：`MessageKey` + en / zh-CN / zh-TW / pl（EN/PL 对齐上游 `commerce.ts`）
- [x] 54.2 确认 `t('commerce.quickOrder.notAllowed')` 不再报 MessageKey 错
- [x] 54.3 本 §99 汇总

汇总：波1 裁剪 WP-10 时页面已接线、词条未落 monolith。本批只补这一 key，不改页面逻辑、不合整份 commerce 词条。发版前重打 storefront 镜像时，**仍可能**因 WP-10 裁剪残留（cart `policyOn` / quote-request `canSubmit` / compare `canAddToCart` 等 props 与本地组件不一致）继续失败——另批处理。

feat-26-11-20 19:26:55 [54.1~54.3]：补quickOrder.notAllowed四语词条，解Docker MessageKey报错

### 55. WP-10 开源对齐 — cart/compare/RFQ 权限接线（解 Docker）

- [x] 55.1 `cart/page`：`policyOn`→`primaryCta`；去掉 `submitForApprovalNeeded`；`strings.submissionRequired`
- [x] 55.2 `ComparisonTable` + `CompareActionCell`：合入开源 `canAddToCart`（页面已传）
- [x] 55.3 `RfqDraftView` + `DraftSubmitButton`：合入开源 `canSubmit`（页面已传）
- [x] 55.4 `messages.ts` 补 `cart.approval.submissionRequired` 四语（EN/PL 对齐 upstream）；RFQ `submitNotAllowed` 落本地 `strings()` EN/PL
- [x] 55.5 app 侧上述类型错已清；本 §99

汇总：对照 `upstream/master` **语义对齐**（非整文件替换：未引入 `commerce.*` catalogue 拆分 / note-storage 等旁路 diff）。`tsc` 仍余 WP-10 测试文件（`permission-aware-*`、`shopping-lists.test`）因 monolith 缺上游 key / `./text`——**不进本批**；若 `next build` 仍咬测试再另开。53.6（详情 canEdit / migrate）仍待续。

feat-26-11-20 19:51:30 [55.1~55.5]：开源对齐cart/compare/RFQ权限props，解Docker类型错

### 53.6 清单详情 canEdit + migrate 验收清单（不含 WP-12）

- [x] 53.6.1 `shopping-lists/[id]`：`getCommerceAbilitiesAction`；`canEdit` 门控改名/数量/删除/清空；转购物车/询价随 `convertListToCart` / `convertListToQuote`；只读说明复用 `account.lists.readOnlyNote`
- [x] 53.6.2 编写 `pro_doc/batch-53-ops-checklist.md`（M2/M3 + ECS `migration:pending`/`up` + 冒烟）；**不**合 WP-12；Agent 不直连 ECS
- [x] 53.6.3 本 §99；详情页无新增 MessageKey 类型错

汇总：列表门控（53.4）+ 详情门控（本项）对齐开源 170 语义，页面结构仍为本仓 monolith 版（未换 `ShoppingListEditor`）。发版需重建 **storefront**；若 ECS 尚未跑过组织角色迁移，按 ops checklist 对 **backend** 执行 `migration:up`。WP-12 仍另开。

feat-26-11-20 20:05:55 [53.6.1~53.6.3]：清单详情canEdit门控；170 migrate运维清单

### 56. 流程咨询 — 银行支付 / 信用额度 / 订单履约闭环（对照开源）

- [x] 56.1 梳理本仓银行支付：adapter `iban:null`、收款账户在 `invoices.seller.company_data`、到账靠 Admin 标 paid
- [x] 56.2 梳理信用额度：Admin 授信组织 → 下单 reserve = 订单 total 同币种 → paid/取消释放
- [x] 56.3 梳理订单双轴状态 + 发货/退货（无独立验货订单态）
- [x] 56.4 对照开源 `endora-commerce/endora-commerce`：`BankTransferAdapter` 同为 `iban:null`，属上游产品设计非本仓漂移
- [x] 56.5 本 §99；咨询结论见对话（流程图 + 缺口/融合建议）；**未改业务代码**

汇总：小 b 银行转账不指望订单页展示大 B 账号，而指望 Settings 卖家公司资料 + 形式发票/邮件上的银行信息与 `ORDER-xxxxxxxx` 备注；额度是货币授信非积分。与开源一致，无需为「对齐开源」融合；若产品要在 checkout 直接展示账号，属本仓产品增强（接 seller company_data → nextAction）。

feat-26-11-20 22:06:54 [56.1~56.5]：银行支付/额度/履约流程咨询对照开源，无代码融合

### 57. 额度支付不可选 + 发货闭环/邮件语系咨询（对照生产截图）

- [x] 57.1 补全 chat5 第二轮流程分析 rep；归档本轮 ask（fig1～fig6）
- [x] 57.2 根因：授信 Widget ≠ 支付方式；优先查 Admin 是否有 active `credit_limit` PaymentMethod
- [x] 57.3 发货：Generate → pending；运单/成功靠 `shipments/receive`；Admin UI 无编辑；无小b确认收货
- [x] 57.4 邮件：shipment_created / order_comment 用 channel.defaultLanguage，未跟 preferredLanguage（发票已跟）
- [x] 57.5 本 §99；**未改业务代码**；待用户确认优先改邮件 / 发货 UI / 确认收货

汇总：B（订单页展示银行账号）暂不做；发货流程确有闭环缺口。checkout 无额度支付最可能是付款方式目录缺 `credit_limit`，不是授信失败。

feat-26-11-20 23:30:00 [57.1~57.5]：额度不可选与发货邮件语系根因咨询；chat5归档

### 58. 邮件 preferredLanguage + 发货闭环（Admin 运单/成功、小 b 物流与确认收货）

- [x] 58.1 额度不可选：checkout 过滤 = cart total > available（运维/产品口径；无代码）
- [x] 58.2 `order_confirmation` / `order_comment` / `shipment_created` 语系：preferredLanguage → channel default → en-US（本地 resolve，不引 invoices）
- [x] 58.3 默认模板补 zh-CN/zh-TW；shipment 变量含 tracking；`shipment.received.v1` 再发一封带运单号邮件
- [x] 58.4 Admin Delivery：运单 Input + Mark success → `POST /api/v1/shipments/receive`；`_i18n` 四语
- [x] 58.5 小 b：`GET /api/v1/orders/:id/shipments` + 订单详情配送区；messages.ts 四语
- [x] 58.6 `POST /api/v1/orders/:id/confirm-receipt`：`shipment_sent`→`completed`；详情按钮 + 测试
- [x] 58.7 本 §99；建议 commit 如下（未执行 git commit）

汇总：发货邮件跟买家 preferredLanguage；Admin 可手填运单并标成功；小 b 可见物流并可确认收货。发版需重建 **backend + admin + storefront**；已有渠道若改过邮件模板，需在 Admin 对 `shipment_created` / `order_confirmation` / `order_comment` 做 reconcile 以吸入 zh-CN/zh-TW 与 tracking 变量。

feat-26-11-21 00:38:30 [58.1~58.7]：邮件preferredLanguage与zh模板；Admin运单成功；小b物流与确认收货

### 59. 方案 A — Mark success 能推到 shipment_sent + 物流文案「已发出」

- [x] 59.0 chat5 追加最近两轮 ask/rep（旧流程说明 + A 方案四点确认）及 fig7/fig8
- [x] 59.1 状态图补边 `new|pending|paid|processing → shipment_sent`（默认图 + migration）；单测更新
- [x] 59.2 Shipment `success` 文案 → Dispatched / 已发出（Admin `_i18n` + storefront `messages.ts` 四语）；按钮「标记已发出」
- [x] 59.3 receive 返回 `orderTransition`；Admin Mark success 在 `refused` 时明确提示
- [x] 59.4 `composer:generate` 注册 migration；本 §99；建议 commit 如下（未执行 git commit）

汇总：保留 Admin 状态下拉老路径；日常走 Delivery→填运单→Mark success 自动到 `shipment_sent`，小 b 即可出确认收货。发版需 **migration:up**（本迁移）+ 重建 backend/admin/storefront。

feat-26-11-22 19:06:22 [59.0~59.4]：Mark success可达shipment_sent；物流文案已发出；迁移失败可见

### 60. Admin 订单状态 i18n + 银行/额度支付流程说明

- [x] 60.1 Deferred 中文建议「延期付款」；银行 vs 额度支付流程图（对话答复）；Admin deferred「推迟的」→「延期付款」
- [x] 60.2 Admin 订单状态取词跟语系（不再写死 en）；默认状态补 zh-CN/zh-TW；migration 回填库内 name
- [x] 60.3 单测通过；本 §99；建议 commit 如下（未执行 git commit）

汇总：付款状态走 t() 本就正常；订单状态名在图/库里且 UI 曾硬取 en。发版需 migration:up（本批 zh 名称）+ 重建 admin。

feat-26-11-22 23:41:39 [60.1~60.3]：Admin订单状态跟语系；Deferred改延期付款；支付流程说明

### 61. 确认收货 → shipment `received` + 确认时间列（大 B / 小 b）

- [x] 61.1 Shipment 增加 `received` 状态 + `customerConfirmedAt`（contracts / entity / migration）
- [x] 61.2 小 b 确认收货后：最新 `success` 发货行 → `received` 并写入确认时间（`shipmentCustomerReceiptPort`）
- [x] 61.3 Admin Delivery Shipments + 小 b 订单详情：状态同步为 Received / 已确认收货；新增「确认时间」列；四语 i18n
- [x] 61.4 单测 + `composer:generate` 注册迁移；本 §99；建议 commit 如下（未执行 git commit）

汇总：买家点确认收货后，订单仍走 `shipment_sent`→`completed`；并行把最新已发出发货行标为 `received` 并记录点击时间。大 B Delivery 与小 b 配送区同步展示新状态与确认时间。发版需 **migration:up**（本批 shipments）+ 重建 backend/admin/storefront。

feat-26-11-23 00:37:33 [61.1~61.4]：确认收货同步shipment为received并展示确认时间

### 62. 小 b 询价草稿页 i18n + quote_requests.create 权限声明

- [x] 62.1 `RfqDraftView`：去掉 `strings(pl)` 二分法，改为 `tForLocale` + `messages.ts`（en / zh-CN / zh-TW / pl）
- [x] 62.2 补回 `quote_requests` manifest `organizationPermissions.quote_requests.create`（memberDefault）及四语 i18n 词条
- [x] 62.3 更新 RFQ draft 相关单测；本 §99；建议 commit 如下（未执行 git commit）

汇总：zh-CN/zh-TW 询价草稿页红框英文因仅 pl/en 硬编码；已接线 catalogue。登录用户不能提交是缺 `quote_requests.create` 声明导致 session 无该码；Member/Administrator 发版后会按 memberDefault 自动获得。发版需重建 storefront + backend（manifest/i18n）。

feat-26-11-23 19:39:31 [62.1~62.3]：询价草稿页四语i18n；补quote_requests.create权限声明

### 63. 小 b 页脚对齐 demo + kontakt/newsletter i18n

- [x] 63.1 Footer Shop：一级分类从 `getCategoryTree` 动态取；保留 Catalog + Quick order
- [x] 63.2 B2B account 去掉 Invoices / Credit limit；Support 仅 Contact；隐藏 Terms/Privacy/Cookies（404）
- [x] 63.3 补回 `carts` 的 `organizationPermissions`（create / approve / order_without_approval）使 Quick order 权限可用
- [x] 63.4 kontakt + ContactForm、账户 newsletter 四语 i18n
- [x] 63.5 Footer 单测；本 §99；建议 commit 如下（未执行 git commit）

汇总：页脚 Shop 跟大 B 一级分类；账户列对齐开源 demo；Support/法务链先隐藏防 404。Quick order「无功能」主因是缺组织权限声明（与 62 同类）。发版需重建 storefront + backend（carts manifest/i18n）。

feat-26-11-23 22:35:39 [63.1~63.5]：页脚动态一级分类与菜单精简；kontakt/newsletter四语；补carts权限

### 64. 小 b 页脚 Shop 子级分类 + 莫比绿电版权/Support/newsletter/语系

- [x] 64.1 Footer Shop：若分类树仅一个根且有 children，则列 children（catalog 下一级），否则列根级
- [x] 64.2 版权改为 © {year} Mobii Bidding · 莫比绿电股份有限公司 / Mobii Green Energy CO., LTD. · 统一编号/Tax ID 28010606（en/zh-CN/zh-TW/pl）；blurb 改批发+竞价并拼接动态一级类目名；Support 灰显不可点（Contact 可点）；订阅表单改 POST /newsletter/subscribe（consent+language）
- [x] 64.3 newsletter 确认信：preferredLanguage（账户）→ 请求 language → en-US；四语 subject/body
- [x] 64.4 E-mail language / LanguagePicker 选项名跟当前 UI 语系（lang.name.*）
- [x] 64.5 Footer/language/confirmation-email-copy 单测；本 §99；建议 commit 如下（未执行 git commit）

汇总：页脚 Shop 对齐顶栏蓝框子级分类；去掉 Industria NIP/KRS；确认信不再写死英文；账户「E-mail language」切 en 时显示 English 等。发版需重建 storefront + contracts + newsletter 模块。

feat-26-11-24 00:04:42 [64.1~64.5]：页脚catalog子级与莫比绿电版权四语；Support灰显；newsletter确认信preferredLanguage；E-mail language跟UI语系

### 65. 大 B 支付/配送 Name 动态语系 + Language 设置 + Newsletter i18n/打标签

- [x] 65.1 payment_methods + delivery_methods：Name 按 /api/v1/i18n/config 启用语系动态渲染；列表 pickCategoryDisplayName；adminLanguageToLocale 补 zh
- [x] 65.2 Settings 顶层 Language：`_i18n.admin.default_ui_language`（登录默认 UI）+ `_i18n.admin.notification_email_language`（通知邮件语）；org 注册邮件/铃铛跟通知语，去掉 PL 硬编码；me 返回 platformDefaultUiLanguage
- [x] 65.3 settingLabels 四语（Language 组 + organizations 注册收件人等）
- [x] 65.4 Newsletter Admin 全页 i18n；Blocks 侧栏译为「邮件片段」
- [x] 65.5 Subscribers：PUT tags API + Edit tags 弹窗；Actions ghost Button
- [x] 65.6 本 §99；建议 commit 如下（未执行）

汇总：支付/配送名称跟平台启用语系；大 B Language 设置控制登录默认语与通知邮件语（方案 A）；Newsletter 管理页四语 + 订阅者打标签。发版需重建 admin/admin-shell/contracts/_i18n/organizations/newsletter/payment_methods/delivery_methods；实例 Settings→Language 设两项；settings reconcile 吸入新 setting。

feat-26-11-24 19:37:19 [65.1~65.6]：支付配送Name动态语系；大B Language设置与注册通知；Newsletter i18n与订阅者打标签

### 66. 支付方式 Kind 中文错译修正（皮卡/网关）

- [x] 66.1 zh-CN：`legacyMethods.payment.kind.pickup` 皮卡→自提付款；`gateway` 网关→支付网关
- [x] 66.2 zh-TW：同 key，皮卡→自提付款；網關→支付網關
- [x] 66.3 本 §99；建议 commit 如下（未执行）

汇总：修正 Admin 支付方式 Kind 下拉简繁错译；英文/波兰语与其它 Kind 不动。发版需重建 `_i18n` 包后刷新 Admin。

feat-26-11-24 23:01:32 [66.1~66.3]：支付方式Kind中文错译修正（自提付款/支付网关）

### 67. 邮件页脚四语种子 + Name 跟顶栏对齐 + 页脚订阅结果页

- [x] 67.1 transactional 默认 header/footer 四语种子与迁移；无 branding.logoUrl 不输出破图 img
- [x] 67.2 支付/配送 Name 仅展示 Admin 顶栏三语（en-US/zh-CN/zh-TW）；保存保留历史 pl
- [x] 67.3 页脚订阅 returnTo=/newsletter/subscribed，?status=；结果页四语 i18n
- [x] 67.4 单测；本 §99；建议 commit 如下（未执行）

汇总：系统邮件块补四语默认；Logo 未配 Branding 时不破图；Name 与 LanguagePicker 对齐；页脚订阅落结果提示页而非首页无 flash。发版需重建 email-components / transactional_emails / admin-kit / payment_methods / delivery_methods / storefront；跑新迁移；运营在 Transactional Emails→Branding 配 Header logo。

feat-26-11-25 01:48:14 [67.1~67.4]：邮件页脚四语与无logo不破图；Name跟顶栏三语；页脚订阅结果页四语

### 68. Catalog Name 顶栏三语 + 商品 Tab / 事务邮件 i18n + Blocks 命名

- [x] 68.1 attachment-types / attribute-sets / attributes：Name 跟 Admin 顶栏三语（useActiveContentLanguageCodes）
- [x] 68.2 ProductEditor Tabs：productEditor.tab.* 四语
- [x] 68.3 Transactional Emails 列表 + Templates + Blocks 页 chrome i18n
- [x] 68.4 Messaging「屏蔽」→「事务邮件片段」；EN Transactional snippets；Newsletter 保持邮件片段
- [x] 68.5 本 §99；建议 commit 如下（未执行）

汇总：Catalog 字典 Name 对齐支付/配送模式；商品详情 Tab 四语；事务邮件列表/模板页接线；双 Email Blocks 入口用命名区分（数据仍分属两表）。发版需重建 catalog + transactional_emails（及 admin 消费端）。

feat-26-11-25 03:35:22 [68.1~68.5]：Catalog Name顶栏三语；商品Tab与事务邮件i18n；事务邮件片段命名

### 69. Attributes 编辑/删除 + Categories Name 三语 + 到货通知 status i18n

- [x] 69.1 AttributesManager：Edit 滚动置顶 + form key；Delete + 四语；标签校验提示
- [x] 69.2 CategoriesTree：Name 跟顶栏三语（useActiveContentLanguageCodes）
- [x] 69.3 AvailabilityNotifications：表格 status 接 t()；queued→待通知 等情景译文
- [x] 69.4 本 §99；建议 commit 如下（未执行）

汇总：Attributes 编辑可见性与删除补齐；Categories Name 对齐 68 模式；到货通知状态徽章四语。发版需重建 catalog + _i18n（及 admin）。

feat-26-11-25 18:20:00 [69.1~69.4]：Attributes编辑删除；Categories Name顶栏三语；到货通知status四语

### 69（续）. Attributes 删除确认框补齐 zh-CN/zh-TW

- [x] 69.5 catalog i18n：补 `attributes.deleteConfirm` 等（zh-CN/zh-TW；en/pl 已有，代码已接 t()）
- [x] 69.6 本 §99；建议 commit 如下（未执行）

汇总：删除确认此前缺 zh-CN/zh-TW 词条故回退英文；现四语齐全，跟顶栏语系。发版需重建 catalog（及 admin）。

feat-26-11-25 18:56:00 [69.5~69.6]：Attributes删除确认补齐zh-CN/zh-TW词条

### 70. Quick Order 模板链接样式 + CSV 中文解码 + 优惠码流程说明

- [x] 70.1 Quick Order：模板/页内链接补 `b2b-account__link`（对齐开源观感）
- [x] 70.2 CSV 导入：UTF-8 → GB18030 回退解码 + 单测（拒绝区 CJK 可读）
- [x] 70.3 Checkout 优惠码拒绝：URL 带 reason code，页面接 `cart.coupon.rejected.*` 四语
- [x] 70.4 `pro_doc/coupon-apply-flow.md` 优惠码端到端说明（本仓与开源同构）
- [x] 70.5 本 §99；建议 commit 如下（未执行）

汇总：模板链接灰字因缺 account link class；CSV 乱码因强制 UTF-8；优惠码流程已存在仅补说明与拒绝文案 i18n。Quick Order 大合并（session 预览等）未纳入本批。发版需重建 quick_order + storefront。

feat-26-11-25 22:50:25 [70.1~70.5]：Quick Order链接样式与CSV中文解码；优惠码拒绝i18n与流程说明

### 71. 促销业务文案 + RuleBuilder 四语 + 库存不足文案

- [x] 71.1 PromotionEditPage Action 字段接 t()；promotions/_i18n 业务化错译（全球限制、amount off 等）
- [x] 71.2 admin-kit RuleBuilder 接 useTranslation + `_i18n` ruleBuilder.* 四语；测试更新
- [x] 71.3 inventory `errors.STOCK_UNAVAILABLE` 四语改为「库存不足以满足订购数量」
- [x] 71.4 本 §99；建议 commit 如下（未执行）

汇总：依据 chatlog/2026-11-26-chat1；优惠码应用非申请流；促销机翻与 Rule 英文硬编码；ADLINK failure 为库存 reserved/可售。发版需重建 promotions + admin-kit + inventory + _i18n（及 admin）。

feat-26-11-26 00:15:11 [71.1~71.4]：促销Action与RuleBuilder四语；库存不足文案修正

### 72. Invoice ledger 业务文案（发票台账）+ 去 Endora 展示名

- [x] 72.1 invoice_ledger 四语：侧栏/页题改为「发票台账」；Deliveries→过账记录；Endora number→本平台/Platform number
- [x] 72.2 无 `_i18n` 同名 key；manifest 设置说明 Endora-assigned→platform-assigned
- [x] 72.3 本 §99；建议 commit 如下（未执行）

汇总：分类账/交货等机翻修正；编号下拉去开源品牌字。发版需重建 invoice_ledger（及 admin）。

feat-26-11-26 01:10:00 [72.1~72.3]：发票台账四语业务化；编号下拉改为本平台编号

### 73. 小 b Header 货币标签改接 i18n

- [x] 73.1 CurrencySwitcher 收 `label`，去掉硬编码 `Waluta:`
- [x] 73.2 Header 传入 `t('chrome.currency')`（沿用既有四语词条）
- [x] 73.3 本 §99；建议 commit 如下（未执行）

汇总：货币切换器标签与 LocaleSwitcher 同模式；冒号版式保留；未改 messages.ts。

feat-26-11-26 23:00:14 [73.1~73.3]：Header货币标签Waluta改接chrome.currency

### 74. 小 b 首页竞价四格 + 精选卡接真实数据

- [x] 74.1 contracts + `GET /api/v1/bidding/homepage-summary`（开放场次 / 参与组织数 / 成交笔数 / 窗口小时 + 最新 published）
- [x] 74.2 storefront 四格去掉硬编码 `—`/`48h`，接 summary
- [x] 74.3 右侧精选卡改为最新 published 场次（无场次时空态）；CTA 登录后进该场
- [x] 74.4 单测 + changeset + 本 §99；建议 commit 如下（未执行）

汇总：原 48h 为营销占位；场次窗口改为 featured 的 opensAt→closesAt；认证供方=投过标的 distinct org；成交履约=receipt `converted`。发版需重建 contracts + bidding + storefront。

feat-26-11-26 23:43:01 [74.1~74.4]：首页竞价统计与精选卡接homepage-summary

### 75. 竞价商品与普通批采隔离（规则 2）

- [x] 75.1 `biddingRegularPurchaseGatePort` + cart `CART_PRODUCT_IN_BIDDING`（仅 `published` 占用；convert 种子路径不拦）
- [x] 75.2 ProductCard 竞价 badge + 隐藏加购；PDP `showCart` 同步
- [x] 75.3 首页上栏改「参与竞价产品」列表；下栏「适合常规下单」排除占用 SKU
- [x] 75.4 单测 + changeset + 本 §99；建议 commit 如下（未执行）

汇总：无商品永久 flag；closed_for_bids/allocated 自动恢复普采。发版需重建 contracts + bidding + carts + storefront。

feat-26-11-27 01:03:08 [75.1~75.4]：竞价published占用禁加购；首页竞价/普采分区

### 76. MobiiBond L2.5 基座抽取（仓库外）

- [x] 76.1 rsync 可启动 monorepo 至 `/home/eden/github/mobiibond`（排除 node_modules/.git/dist）
- [x] 76.2 写入 `MOBIIBOND.md`：Docker 启动、首包 A、二期 B-lite、支付可关
- [x] 76.3 写入 `docs/mobiibond/L25-MODULE-PLAN.md`（P0/P1/关闭清单）+ LocalBond 分析归档
- [x] 76.4 归档本会话 chatlog 至 mobiibond（并镜像到本仓 chatlog）
- [x] 76.5 `package.json` name→mobiibond；README/AGENTS 指针；`git init -b main`
- [x] 76.6 本 §99

汇总：按确认方案交付仓库外 MobiiBond 初始架构（L2.5 + AI 工作流完整拷贝）。首包单 admin 角色区分大B/小b；完整 module 树暂保留以保证可 setup，启用集以 L25 文档为准。未在 mobiibond 执行 pnpm install/setup（需本机自行跑）。本仓仅增 chatlog 镜像与本条 §99。

feat-26-11-30 20:07:12 [76.1~76.6]：抽取 MobiiBond L2.5 基座至 ~/github/mobiibond

### 77. Admin 登录手册链接 → admin.mobiib2b.com/doc/ + Mobii 深菜单三语

- [x] 77.1 `ADMIN_ACCOUNT_HELP_URL` 改为 `https://admin.mobiib2b.com/doc/getting-started/#creating-an-administrator`；Login 单测同步
- [x] 77.2 docs：`url`/`baseUrl=/doc/`；locales `en`/`zh-CN`/`zh-TW`（pl 不进切换）；品牌与页脚改 Mobii
- [x] 77.3 侧栏深菜单 `docs/docs/mobii/*`（总览/架构/角色/能力/竞价/运维/与 Endora）；getting-started 创建管理员节对齐本部署
- [x] 77.4 zh-CN/zh-TW 手册正文 + translation-cache；非 Mobii 页入 `translation-skip`；`check:docs-translations` 通过
- [x] 77.5 `deploy/nginx.example.conf` `/doc/` 注释模板 + `pro_doc/admin-doc-path-publish.md`
- [x] 77.6 本 §99

汇总：登录页不再跳开源 `docs.commerce.endora.software`。手册同域路径 `/doc/`；产品深菜单三语齐；内核模块英文页暂 skip 待后续补译。生产需按 publish 手册配置 nginx 并 build/发布 docs 静态资源后链接才真正可达。

feat-26-12-03 22:51:47 [77.1~77.6]：Admin 手册改挂 /doc/ 并新增 Mobii 三语深菜单

### 78. Docs 生产侧栏仅 Mobii + 去 Endora 品牌

- [x] 78.1 sidebars 仅保留 Mobii；删除 relation-to-endora（含 zh 译文与 cache）
- [x] 78.2 去 Endora 品牌文案（en/zh mobii 页 + config title/tagline/footer + intro）
- [x] 78.3 更新 translation-cache / zh chrome；check:docs-translations 0 findings；pnpm --filter docs run build 通过

汇总：生产 /doc/ 侧栏只展示 Mobii 竞价批采指南；overview 为站点根 slug；切换 zh-CN/zh-TW 不再混入 Endora 模块树英/波文案；对外文案与 footer 去 Endora。本地 build 已生成 docs/build（en/zh-CN/zh-TW）。需人工 Windows scp 发布到 ECS current。
feat-26-12-04 17:58:16 [78.1~78.3]：Docs 侧栏仅 Mobii 并去除 Endora 生产品牌文案

### 79. Docs 顶栏 Mobii logo + zh 搜索 chrome 去波兰语

- [x] 79.1 手册 logo/favicon 换为 Admin 同款 mobii.png（docs/static/img/logo.png、favicon.png；config 指向 PNG；移除旧 Endora SVG）
- [x] 79.2 zh-CN/zh-TW code.json SearchBar/SearchPage/语言下拉由 pl 残留改为中文
- [x] 79.3 check:docs-translations 0 findings；pnpm --filter docs run build 通过

汇总：生产手册顶栏使用 Mobii brand；繁中/简中搜索占位分别为「搜尋」「搜索」，不再出现 Szukaj。需再发布 docs/build 到 ECS current。
feat-26-12-04 18:28:39 [79.1~79.3]：Docs 换 Mobii logo 并修复 zh 搜索框波兰语占位
