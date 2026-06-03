# 茶店经营承接小程序系统｜功能说明总览

所有项目都包含四类默认必选能力，不同门店可以在默认能力之上，按经营类型叠加对应场景的功能。

文档按场景分目录存放于 `docs/00_product/md/` 下。

---

## 默认必选（所有项目包含）— `required/`

| 文件 | 说明 |
|---|---|
| `required/01_ai_brain_required.md` | 经营大脑 AI 基础能力（7步闭环、5个内置AI人物、自定义人物、用户/员工画像、公共私有场景、统一点池：基础1200点/标准4800点/高级19200点） |
| `required/02_store_operation_base.md` | 门店经营承接基座，小程序能上线、能展示、能承接咨询的底层 |
| `required/09_shopkeeper_workbench.md` | 掌柜工作台（手机端，从小程序入口进入，碎片时间快速处理） |
| `required/21_store_admin.md` | 店铺后台管理系统（PC 网页端，深度管理所有资料、商品、订单、权限） |

---

## 按门店类型选择场景功能

### 茶叶茶具经营店 — `product_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 产品展示 | `product_store/03_products_display.md` | 茶叶 / 茶具展示 | ¥3,800 |
| 本地下单 | `product_store/12_local_order.md` | 同城下单 | ¥5,800 |

### 老店熟客型 — `regular_customer_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 熟客经营 | `regular_customer_store/05_regular_customer.md` | 熟客档案、常饮记录、补茶提醒、熟客茶单 | ¥8,800 |

### 茶室 / 堂饮 / 品鉴型 — `tea_room/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 到店体验 | `tea_room/04_booking_teaspot.md` | 到店品鉴、预约与茶位 | ¥3,800 |
| 到店体验 | `tea_room/13_in_store_order.md` | 店内点茶 / 点单 | ¥5,800 |

### 礼茶 / 送礼型 — `gift_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 礼茶展示 | `gift_store/06_gift_tea.md` | 礼茶专题 / 礼盒展示 | ¥3,800 |
| 企业采购 | `gift_store/14_corporate_group.md` | 企业团购咨询 | ¥3,800 |
| 活动 | `gift_store/15_tea_event.md` | 茶会活动 | ¥3,800 |

### 有团队的门店 — `team_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 团队协作 | `team_store/07_team_permission.md` | 团队协作权限 | ¥4,800 |

### 多门店茶店 — `chain_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 多店管理 | `chain_store/16_multi_store.md` | 多门店管理 | ¥6,800/额外门店 |

### 内容压力型 — `content_driven_store/`

| 场景 | 文件 | 说明 | 定价 |
|---|---|---|---|
| 内容运营 | `content_driven_store/10_content_calendar.md` | 内容日历 | ¥3,800 |
| 内容运营 | `content_driven_store/11_topic_page.md` | 专题页 | ¥4,800 |
| 内容运营 | `content_driven_store/18_content_publish_record.md` | 内容发布记录 | ¥1,800 |
| 经营数据 | `content_driven_store/19_dashboard.md` | 经营看板 | ¥2,800 |

---

## 通用扩展（各类型可叠加）— `common/`

| 文件 | 说明 | 定价 |
|---|---|---|
| `common/20_memory_deep_expand.md` | 门店记忆库深度整理 / 扩展 | ¥3,800 |

---

## 阅读建议

新客户可以先看：

1. `required/` 四个文件，了解系统底层能力；
2. 和自己门店最接近的类型目录下的场景文件；
3. 需要跨类型叠加时，再看其他类型目录；
4. 最后看 `common/` 了解通用扩展。

这些说明用于帮助客户理解功能价值。最终启用哪些能力、分几期做、价格如何确认，以报价方案和项目确认单为准。
