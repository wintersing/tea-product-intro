# 产品公开文档维护说明

> 本文件用于维护 `00_product` 目录的文档边界。  
> 客户可见 H5 功能页以 `H5/` 目录为准；根目录文件只做产品总览、维护说明、机器清单或历史归档，不作为功能边界主口径。

---

## 一、客户 H5 功能页来源

客户功能 H5 只读取：

```text
docs/00_product/_features.json
00_product/H5/*.md
```

其中：

- `_features.json` 是机器清单，客户不直接看到；
- `H5/00_features_overview.md` 是客户功能总览；
- `H5/01-09` 是客户功能详情页；
- H5 展示顺序以 `_features.json` 的 `order` 为准；
- 功能稳定引用以 `_features.json` 的 `key` 为准。

---

## 二、根目录文件定位

`00_product` 根目录文件不直接作为客户功能 H5 详情页。

| 文件 | 定位 | 是否直接转 H5 |
|---|---|---|
| `00_public_docs_maintenance.md` | 本维护说明 | 否 |
| `_features.json` | H5 功能页机器清单 | 否 |
| `01_product_intro.md` | 产品总览和维护参考，可作为首页文案来源 | 可选 |
| `02_composable_modules.md` | 旧模块编号归档说明 | 否 |

说明：

- 如果需要客户看到产品总览，可以单独把 `01_product_intro.md` 做成 H5 首页；
- 如果只生成“功能说明 H5”，则只读取 `_features.json` 和 `H5/`；
- `02_composable_modules.md` 不再作为客户功能说明主文档。

---

## 三、维护原则

- 功能正文只维护在 `H5/`；
- 根目录不重复展开功能边界，避免和 `H5/` 冲突；
- 新增客户功能页时，同步更新 `_features.json`；
- 调整 H5 顺序时，优先改 `_features.json` 的 `order`；
- 如果根目录文件和 `H5/` 有差异，以 `H5/` 为准。
