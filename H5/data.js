const featureData = [
  {
    "categoryId": "required",
    "categoryName": "默认必选",
    "description": "所有项目默认包含的能力，无需额外选择。",
    "features": [
      {
        "tag": "必配",
        "tagClass": "required",
        "key": "ai_brain_required",
        "title": "经营大脑 AI 基础能力",
        "file": "01_ai_brain_required",
        "order": 1,
        "category": "base",
        "audience": "all",
        "summary": "让门店资料、内容生成、咨询回复、反馈矫正从上线第一天就能用起来。",
        "suitable": "所有项目必配。",
        "solves": "解决门店经营过程中“资产散、经验丢、成长难”的问题——经营大脑沉淀过程、储存知识、理解意图、辅助输出，并通过反馈持续自我进化，从替老板省力到帮门店成长。",
        "capabilities": [
          "7步闭环：信息接入→经历留存→智能整理→掌柜确认→智慧输出→持续进化→目标成长",
          "5个内置AI人物：内容与回复助手、记忆管家、资料管理员、反馈分析师、成长顾问",
          "自定义AI人物（标准版≤3个，高级版≤10个）",
          "公共场景：门店风格与品牌、茶叶/茶具知识、客户沟通、内容表达",
          "私有场景：按门店实际经营需求开通（熟客连接、茶叶茶具展示、同城下单、到店预约、店内点茶、礼茶礼盒、企业团购、茶会活动、内容日历、多门店）",
          "统一额度点池（基础1200点/标准4800点/高级19200点），不限时间，用完可补"
        ],
        "aiRole": "经营大脑内置5个AI人物各司其职：内容助手生成文案、记忆管家整理资料、资料管理员维护数据、反馈分析师分析采用情况、成长顾问建议优化方向。把已有资料和真实经营反馈用起来，让内容表达和客户回复更省时间、更贴近这家店。",
        "mdFile": "01_ai_brain_required",
        "tiers": [
          {
            "key": "basic",
            "name": "基础",
            "quota": 1200,
            "price": 0,
            "summary": "7步闭环前6步。5个内置AI人物全部可用。门店资料沉淀、内容生成、咨询回复、反馈矫正从上线第一天就能用起来。",
            "dimensions": {
              "defaultFunctions": "7步闭环中的前6步",
              "sceneFocus": "—",
              "userProfiles": "—",
              "aiCharacters": "内置人物全部可用",
              "characterProfiles": "—"
            }
          },
          {
            "key": "standard",
            "name": "标准",
            "quota": 4800,
            "price": 3800,
            "summary": "7步闭环前6步。按已开通经营场景自动侧重。支持客户画像。内置人物+可启用≤3个自定义人物。",
            "dimensions": {
              "defaultFunctions": "7步闭环中的前6步",
              "sceneFocus": "按门店已开通的经营场景自动侧重",
              "userProfiles": "支持建立客户画像",
              "aiCharacters": "内置人物 + 可启用 ≤3 个自定义人物",
              "characterProfiles": "—"
            }
          },
          {
            "key": "advanced",
            "name": "高级",
            "quota": 19200,
            "price": 3800,
            "summary": "完整7步闭环。场景侧重+跨场景洞察。客户画像+员工画像。内置人物+可启用≤10个自定义人物。人物协作画像+经营技能沉淀。目标拆分与进展追踪。",
            "dimensions": {
              "defaultFunctions": "完整7步闭环",
              "sceneFocus": "按已开通场景侧重 + 跨场景洞察",
              "userProfiles": "客户画像 + 员工画像",
              "aiCharacters": "内置人物 + 可启用 ≤10 个自定义人物",
              "characterProfiles": "人物协作画像 + 经营技能沉淀"
            }
          }
        ]
      },
      {
        "tag": "必配",
        "tagClass": "required",
        "key": "store_operation_base",
        "title": "门店经营承接基座",
        "order": 2,
        "category": "base",
        "audience": "all",
        "summary": "让小程序能上线、能维护、能承接咨询，并支撑后续功能叠加。",
        "suitable": "所有项目必配，小程序的运行底座。",
        "solves": "解决门店基础信息不清晰、客户咨询没有正式承接入口的问题。",
        "capabilities": [
          "门店可信展示（首页、掌柜介绍、营业时间、地址等）",
          "小程序内咨询承接",
          "基础内容启动与上线保障"
        ],
        "aiRole": "辅助生成门店简介、掌柜介绍、门店来历草稿、服务说明及常见问题回复。",
        "mdFile": "02_store_operation_base"
      },
      {
        "tag": "必配",
        "tagClass": "required",
        "key": "shopkeeper_workbench",
        "title": "掌柜工作台",
        "order": 3,
        "category": "base",
        "audience": "all",
        "summary": "手机端轻量操作台，老板碎片时间快速处理咨询和店铺状态。",
        "suitable": "所有项目必配。从小程序里进入，手机端使用。",
        "solves": "解决老板在外面没法快速看咨询、回消息、改营业状态的问题。",
        "capabilities": [
          "咨询速览与 AI 回复速处理",
          "咨询备注与标记（待跟进/已处理/转人工）",
          "常用回复一键选用",
          "今日概览数字卡片",
          "店铺状态一键切换（营业/休息）",
          "通知提醒"
        ],
        "aiRole": "AI 生成回复草稿，掌柜看一眼、改改就能发。",
        "mdFile": "09_shopkeeper_workbench"
      },
      {
        "tag": "必配",
        "tagClass": "required",
        "key": "store_admin",
        "title": "店铺后台管理系统",
        "order": 4,
        "category": "base",
        "audience": "all",
        "summary": "PC 网页端深度管理后台，所有需要编辑表单、上传图片、批量操作的都在这里。",
        "suitable": "所有项目必配。PC 端使用，老板/店员坐下来认真管理。",
        "solves": "解决门店资料、商品、订单、员工权限需要一个完整管理后台的问题。",
        "capabilities": [
          "门店建档与资料维护（名称、介绍、来历、地址）",
          "营业时间管理（默认时间、节假日、临时休息）",
          "页面配置与预览",
          "咨询与订单管理",
          "员工身份绑定与权限配置",
          "门店记忆库维护",
          "AI人物管理（内置人物启停、自定义人物创建编辑、行为边界设置）",
          "反馈与成长视图（输出采用情况、高频问题与经验缺口、成长建议）",
          "经营大脑名称设置与统一点池管理",
          "功能开通配置",
          "上线部署与风格保障"
        ],
        "aiRole": "后台不是单纯录资料，而是经营大脑积累门店记忆的入口。内置AI人物各司其职：记忆管家整理资料，内容助手生成文案，反馈分析师分析采用情况，成长顾问建议优化方向。",
        "mdFile": "21_store_admin"
      }
    ]
  },
  {
    "categoryId": "product_store",
    "categoryName": "茶叶茶具经营店 — 场景功能",
    "description": "同时经营茶叶和茶具，需要产品展示和本地下单能力。",
    "features": [
      {
        "key": "products_display",
        "title": "茶叶 / 茶具展示",
        "price": 3800,
        "summary": "沉淀茶叶、茶具、礼盒资料，让客户找到产品、了解规格和价格。",
        "suitable": "卖茶叶、茶具、礼盒的门店。",
        "solves": "解决茶叶信息查找不便、规格价格需要反复解释的问题。",
        "capabilities": [
          "商品列表与分类",
          "商品详情、规格、价格、推荐理由",
          "适合场景、适合人群、搭配建议"
        ],
        "aiRole": "辅助生成茶叶介绍、茶具说明、推荐理由、搭配建议及客户咨询回复建议。",
        "mdFile": "03_products_display",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "local_order",
        "title": "同城下单",
        "price": 5800,
        "summary": "承接本地客户在小程序内选品、支付、自提和同城配送。",
        "suitable": "有本地配送、自提需求的门店。",
        "solves": "解决本地订单靠微信聊天记录难以处理、在线支付流程不统一的问题。",
        "capabilities": [
          "商品选择与备注",
          "门店自提与同城配送说明",
          "小程序在线支付",
          "后台订单查看与处理"
        ],
        "aiRole": "辅助生成订单确认话术和配送注意事项说明。",
        "mdFile": "12_local_order",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "regular_customer_store",
    "categoryName": "老店熟客型 — 场景功能",
    "description": "主要靠熟客、老客、朋友介绍，需要沉淀熟客档案和茶事关系。",
    "features": [
      {
        "key": "regular_customer",
        "title": "熟客茶事连接",
        "price": 8800,
        "summary": "沉淀熟客档案、常饮记录、补茶提醒和熟客茶单。",
        "suitable": "老店、主要靠熟客复购或朋友介绍的门店。",
        "solves": "解决常饮茶全靠老板脑记、续茶需翻聊天记录、容易漏掉补茶提醒的问题。",
        "capabilities": [
          "熟客档案与常饮记录",
          "找掌柜续茶与补茶提醒",
          "熟客茶单与备注管理"
        ],
        "aiRole": "基于熟客记录生成续茶提醒文案、个性化推荐、熟客回访话术及节令茶事提醒。",
        "mdFile": "05_regular_customer",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "tea_room",
    "categoryName": "茶室 / 堂饮 / 品鉴型 — 场景功能",
    "description": "有到店体验场景，客户需要预约茶位或到店扫码点茶。",
    "features": [
      {
        "key": "booking_teaspot",
        "title": "到店预约与茶位",
        "price": 3800,
        "summary": "帮助有到店体验场景的门店，让客户提前预约茶位，减少反复微信确认。",
        "suitable": "茶室、堂饮、品鉴型门店。",
        "solves": "解决客户不知道能否试茶、到店时间反复确认、预约记录散乱的问题。",
        "capabilities": [
          "到店品鉴说明与须知",
          "预约时间段与茶位包间说明",
          "预约提交与后台处理"
        ],
        "aiRole": "辅助生成到店品鉴说明、茶位介绍、到店须知及相关回复建议。",
        "mdFile": "04_booking_teaspot",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "in_store_order",
        "title": "店内点茶 / 点单",
        "price": 5800,
        "summary": "让客户到店扫码点茶，减少纸质茶单成本，掌柜实时了解店内情况。",
        "suitable": "有固定店内茶单、希望客户扫码点茶的茶室或堂饮门店。",
        "solves": "解决纸质茶单不便更新、离店后找茶难、点茶状态无统一入口的问题。",
        "capabilities": [
          "店内茶单与今日推荐",
          "扫码点茶",
          "点茶单查看与状态处理"
        ],
        "aiRole": "辅助生成店内茶单文案、今日推荐理由及相关回复建议。",
        "mdFile": "13_in_store_order",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "gift_store",
    "categoryName": "礼茶 / 送礼型 — 场景功能",
    "description": "做礼茶、节日礼盒、伴手礼或企业团购，需要按对象/预算/节日整理礼盒。",
    "features": [
      {
        "key": "gift_tea",
        "title": "礼茶专题 / 礼盒展示",
        "price": 3800,
        "summary": "帮助做礼茶、节日礼盒的门店，让客户按场合、预算、对象找到送礼方案。",
        "suitable": "做节日礼盒、商务送礼、伴手礼的门店。",
        "solves": "解决客户不知选什么礼、预算和对象规则需反复说明的问题。",
        "capabilities": [
          "礼盒按对象、预算、节日分类",
          "包装风格说明与掌柜送礼建议",
          "配送与自提说明"
        ],
        "aiRole": "辅助生成礼茶推荐文案、送礼建议及节日礼盒说明。",
        "mdFile": "06_gift_tea",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "corporate_group",
        "title": "企业团购咨询",
        "price": 3800,
        "summary": "为批量采购、企业福利场景提供统一咨询入口，减少反复解释发票和配送。",
        "suitable": "有企业采购、批量福利需求的门店。",
        "solves": "解决企业客户需反复解释发票和配送、团购咨询无统一表单的问题。",
        "capabilities": [
          "企业团购咨询表单",
          "批量采购与发票说明",
          "后台咨询查看与处理"
        ],
        "aiRole": "辅助生成企业团购回复话术和批量采购说明。",
        "mdFile": "14_corporate_group",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "tea_event",
        "title": "茶会活动",
        "price": 3800,
        "summary": "统一发布茶会活动信息、收集在线报名，并在活动后沉淀回访内容。",
        "suitable": "经常办茶会、品鉴课、节令活动的门店。",
        "solves": "解决活动信息散乱、报名记录难沉淀、缺少回访内容的问题。",
        "capabilities": [
          "活动发布与详情",
          "在线报名与活动须知",
          "活动后回访内容入口"
        ],
        "aiRole": "辅助生成茶会活动介绍、报名提醒话术及活动后回访内容。",
        "mdFile": "15_tea_event",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "team_store",
    "categoryName": "有团队的门店 — 场景功能",
    "description": "有店员、店长、客服、茶艺师协作，需要统一资料和操作权限。",
    "features": [
      {
        "key": "team_permission",
        "title": "团队协作权限",
        "price": 4800,
        "summary": "为有员工协作的门店统一资料和操作权限，避免员工离职后经营信息散失。",
        "suitable": "有员工、店长、客服协作的门店。",
        "solves": "解决不同员工口径不一、离职带走经营信息的问题。",
        "capabilities": [
          "老板与员工身份绑定",
          "角色权限配置",
          "关键操作记录"
        ],
        "aiRole": "帮助团队统一商品介绍口径、服务规则和常见咨询回复。",
        "mdFile": "07_team_permission",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "chain_store",
    "categoryName": "多门店茶店 — 场景功能",
    "description": "两家及以上门店或连锁茶店，各门店资料和数据独立管理。",
    "features": [
      {
        "key": "multi_store",
        "title": "多门店管理",
        "price": 6800,
        "summary": "让多家门店资料、员工权限和订单各自独立，老板可在一个后台统一管理。",
        "suitable": "两家及以上门店或连锁茶店。",
        "solves": "解决多家门店资料、订单、权限混用的问题。",
        "capabilities": [
          "多门店列表与切换",
          "各店独立资料与营业时间",
          "各店独立员工权限与订单"
        ],
        "aiRole": "各门店分别沉淀记忆库，按当前门店切换调用对应资料。",
        "mdFile": "16_multi_store",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "content_driven_store",
    "categoryName": "内容压力型 — 场景功能",
    "description": "经常上新、做活动、发内容，需要内容日历、专题页和发布记录来提升效率。",
    "features": [
      {
        "key": "content_calendar",
        "title": "内容日历",
        "price": 3800,
        "summary": "帮门店提前规划经营内容主题，把新茶上新、节日礼茶、茶会活动等内容从临时发变成提前排。",
        "suitable": "经常上新、办茶会、发朋友圈的门店。",
        "solves": "解决发内容临时想主题、员工表达不统一、内容无法复用的问题。",
        "capabilities": [
          "内容主题规划与日期标记",
          "关联茶品、礼盒或活动",
          "内容生成入口与状态管理",
          "发布记录与历史复用"
        ],
        "aiRole": "在内容日历主题下，生成新茶、节礼、茶会等跨渠道文案草稿。",
        "mdFile": "10_content_calendar",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "topic_page",
        "title": "专题页",
        "price": 4800,
        "summary": "围绕某个经营主题把相关茶品、礼盒、服务说明和咨询入口集中成可长期访问的独立页面。",
        "suitable": "有礼茶、茶会、上新需求的门店。",
        "solves": "解决朋友圈内容无长期落地页、复杂主题商品列表讲不清的问题。",
        "capabilities": [
          "专题基础配置（封面、时间、场景）",
          "内容区块配置（推荐、列表、规则）",
          "关联对象与咨询转化入口"
        ],
        "aiRole": "辅助生成专题简介、推荐理由及适合人群说明。",
        "mdFile": "11_topic_page",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "content_publish_record",
        "title": "内容发布记录",
        "price": 1800,
        "summary": "沉淀实际发布过的内容，记录渠道和时间，方便下次类似场景复用。",
        "suitable": "希望内容发过后有据可查、方便复用的掌柜。",
        "solves": "解决好文案发过一次就消失、不同渠道内容无统一汇总的问题。",
        "capabilities": [
          "内容与渠道标记记录",
          "发布时间与采用记录",
          "历史内容复用建议入口"
        ],
        "aiRole": "在生成新内容时参考历史发布记录，提升生成贴合度。",
        "mdFile": "18_content_publish_record",
        "tag": "可选",
        "tagClass": "optional"
      },
      {
        "key": "dashboard",
        "title": "经营看板",
        "price": 2800,
        "summary": "提供基础访问、咨询、订单和内容使用统计，让掌柜了解小程序实际被使用的情况。",
        "suitable": "关心小程序使用数据和转化情况的老板。",
        "solves": "解决老板不知道小程序有没有人看、功能有没有被实际使用的问题。",
        "capabilities": [
          "浏览量与基础趋势统计",
          "咨询、订单与预约数量",
          "内容生成与资料导入记录"
        ],
        "aiRole": "将 AI 的使用与扣点情况进行数据化呈现。",
        "mdFile": "19_dashboard",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  },
  {
    "categoryId": "common_addons",
    "categoryName": "通用扩展（各类型可叠加）",
    "description": "不限定门店类型，任何类型都可以按需叠加的增强能力。",
    "features": [
      {
        "key": "memory_deep_expand",
        "title": "门店记忆库深度整理 / 扩展",
        "price": 3800,
        "summary": "支持大量资料批量导入整理，适合有大量历史资料或复杂商品资料需要结构化的门店。",
        "suitable": "有大量历史资料、复杂商品资料需结构化的门店。",
        "solves": "解决基础记忆能力不适合大量资料一次性整理、复杂规格难结构化的问题。",
        "capabilities": [
          "大量资料批量导入暂存",
          "批量候选记忆提取与确认",
          "复杂资料结构化与容量扩展"
        ],
        "aiRole": "从导入的资料中批量提取候选记忆，并建议结构化分类。",
        "mdFile": "20_memory_deep_expand",
        "tag": "可选",
        "tagClass": "optional"
      }
    ]
  }
];

const comboData = [
  {
    "id": "product_store",
    "title": "茶叶茶具展示组合",
    "target": "同时经营茶叶和茶具的门店",
    "description": "沉淀茶叶茶具资料、搭配建议，支持本地下单。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "茶叶/茶具展示",
      "同城下单"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "products_display",
      "local_order"
    ]
  },
  {
    "id": "regular_customer",
    "title": "老店熟客经营组合",
    "target": "主要靠熟客、老客、朋友介绍的茶店",
    "description": "沉淀熟客常饮、续茶、补茶提醒和熟客茶单，维护长期关系。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "熟客茶事连接"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "regular_customer"
    ]
  },
  {
    "id": "tea_room",
    "title": "茶室点茶预约组合",
    "target": "茶室、堂饮、品鉴型门店",
    "description": "承接到店预约、茶位说明、店内茶单和扫码点茶。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "到店品鉴与预约",
      "店内点茶"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "booking_teaspot",
      "in_store_order"
    ]
  },
  {
    "id": "gift_store",
    "title": "礼茶送礼团购组合",
    "target": "做礼茶、节日礼盒、企业采购的门店",
    "description": "整理礼盒、预算、对象、节日和企业团购咨询，提升选礼体验。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "礼茶专题",
      "企业团购咨询",
      "茶会活动"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "gift_tea",
      "corporate_group",
      "tea_event"
    ]
  },
  {
    "id": "team_store",
    "title": "团队协作管理组合",
    "target": "有店员、客服、茶艺师或店长的门店",
    "description": "统一资料、权限、服务流程和内容记录，避免信息散乱。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "团队协作权限"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "team_permission"
    ]
  },
  {
    "id": "chain_store",
    "title": "多门店管理组合",
    "target": "两家及以上门店或连锁茶店",
    "description": "各门店资料、数据和权限独立管理，老板统一后台掌控。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "多门店管理"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "multi_store"
    ]
  },
  {
    "id": "content_store",
    "title": "内容增长活动组合",
    "target": "经常上新、做活动、发内容的门店",
    "description": "沉淀内容日历、茶会活动、专题页，解决内容创作与复用压力。",
    "includes": [
      "经营大脑 AI 基础",
      "门店经营承接基座",
      "掌柜工作台",
      "店铺后台",
      "内容日历",
      "专题页",
      "内容发布记录",
      "经营看板"
    ],
    "featureIds": [
      "ai_brain_required",
      "store_operation_base",
      "shopkeeper_workbench",
      "store_admin",
      "content_calendar",
      "topic_page",
      "content_publish_record",
      "dashboard"
    ]
  }
];

window.featureData = featureData;
window.comboData = comboData;
