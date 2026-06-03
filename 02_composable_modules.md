# 茶店经营承接小程序系统｜旧模块编号说明归档

> 当前客户可见 H5 功能说明，以 `00_product/H5/` 目录为准。  
> 本文件只保留旧"模块编号版"文档的定位说明，避免旧模块口径继续和场景化功能说明混用。

---

## 当前准确信息看哪里

客户阅读和 H5 展示统一使用以下入口：

- `H5/index.html`：功能总览卡片页；
- `md/required/`：4 个默认必选功能（经营大脑、承接基座、掌柜工作台、店铺后台）；
- `md/product_store/`：茶叶茶具经营店相关场景；
- `md/tea_room/`：茶室 / 堂饮 / 品鉴型相关场景；
- `md/regular_customer_store/`：老店熟客型相关场景；
- `md/gift_store/`：礼茶 / 送礼型相关场景；
- `md/team_store/`：团队协作；
- `md/chain_store/`：多门店管理；
- `md/content_driven_store/`：内容压力型相关场景；
- `md/common/`：通用扩展。

功能说明目录已按门店类型 → 场景分类，详见 `md/00_features_overview.md`。

---

## 为什么不再维护旧模块总表

旧模块总表按 1-22 的功能模块编号组织，适合早期内部梳理和报价拆分，但不适合直接给客户阅读：

- 客户更关心经营场景，不关心内部模块编号；
- 多个旧模块会同时出现在一个真实经营场景里，按编号阅读容易割裂；
- 经营大脑已经从 "三个 AI 模块" 升级为完整的六步闭环；
- 掌柜工作台与店铺后台已从 `workbench_style_launch` 拆分为两个独立 FeatureKey；
- 后续 H5 展示需要稳定、清晰、少重复的客户阅读结构。

因此，后续不再以旧模块编号表作为客户功能说明主文档。

---

## 旧模块和新功能说明的对应关系

| 旧模块口径 | 新功能说明位置 |
|---|---|
| 门店经营承接基座、后台基础能力 | `md/required/02_store_operation_base.md` |
| 掌柜工作台（手机端） | `md/required/09_shopkeeper_workbench.md` |
| 店铺后台管理系统（PC 端） | `md/required/21_store_admin.md` |
| 门店展示、掌柜介绍、门店来历、营业时间管理 | `md/required/02_store_operation_base.md` |
| 茶叶 / 茶具展示、同城下单 | `md/product_store/` |
| 到店品鉴、到店预约 / 茶位、店内点茶 / 点单 | `md/tea_room/` |
| 熟客茶事连接 | `md/regular_customer_store/` |
| 礼茶专题、企业团购咨询、茶会活动 | `md/gift_store/` |
| 团队协作权限、多门店管理 | `md/team_store/`、`md/chain_store/` |
| 门店记忆库、经营大脑、咨询回复辅助 | `md/required/01_ai_brain_required.md` |
| 内容发布记录、经营看板 | `md/content_driven_store/` |

---

## 后续维护原则

- 客户能直接看到的功能说明，只维护 `md/` 和 `H5/` 目录；
- 根目录产品介绍只做总览，不重复展开所有功能边界；
- 报价、购买须知、销售话术等材料放在 `docs/01_sales/`；
- 合同和项目确认范围以 `docs/02_contract/`、`docs/03_delivery/` 为准；
- 如果旧模块编号和新结构存在差异，以 `docs/00_product/md/` 和 `_features.json` 为准。
