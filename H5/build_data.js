const fs = require('fs');
const path = require('path');

const featuresPath = path.join(__dirname, '../_features.json');
const outPath = path.join(__dirname, 'data.js');

try {
  const features = JSON.parse(fs.readFileSync(featuresPath, 'utf-8'));

  const requiredFeatures = features.required.map(item => ({
    tag: '必配',
    tagClass: 'required',
    ...item
  }));

  const storeTypes = features.store_types.map(st => ({
    id: st.type,
    name: st.name,
    desc: st.desc,
    features: st.scenes.flatMap(scene =>
      scene.features.map(f => f.key)
    )
  }));

  const allCategories = [
    {
      categoryId: 'required',
      categoryName: '默认必选',
      description: '所有项目默认包含的能力，无需额外选择。',
      features: requiredFeatures
    }
  ];

  features.store_types.forEach(st => {
    const sceneFeatures = st.scenes.flatMap(scene =>
      scene.features.map(f => ({
        ...f,
        tag: '可选',
        tagClass: 'optional'
      }))
    );
    if (sceneFeatures.length > 0) {
      allCategories.push({
        categoryId: st.type,
        categoryName: st.name + ' — 场景功能',
        description: st.desc,
        features: sceneFeatures
      });
    }
  });

  if (features.common_addons && features.common_addons.length > 0) {
    allCategories.push({
      categoryId: 'common_addons',
      categoryName: '通用扩展（各类型可叠加）',
      description: '不限定门店类型，任何类型都可以按需叠加的增强能力。',
      features: features.common_addons.map(f => ({
        ...f,
        tag: '可选',
        tagClass: 'optional'
      }))
    });
  }

  const comboData = (features.combos || [
    {
      id: 'product_store',
      title: '茶叶茶具展示组合',
      target: '同时经营茶叶和茶具的门店',
      description: '沉淀茶叶茶具资料、搭配建议，支持本地下单。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '茶叶/茶具展示', '同城下单'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'products_display', 'local_order']
    },
    {
      id: 'regular_customer',
      title: '老店熟客经营组合',
      target: '主要靠熟客、老客、朋友介绍的茶店',
      description: '沉淀熟客常饮、续茶、补茶提醒和熟客茶单，维护长期关系。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '熟客茶事连接'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'regular_customer']
    },
    {
      id: 'tea_room',
      title: '茶室点茶预约组合',
      target: '茶室、堂饮、品鉴型门店',
      description: '承接到店预约、茶位说明、店内茶单和扫码点茶。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '到店品鉴与预约', '店内点茶'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'booking_teaspot', 'in_store_order']
    },
    {
      id: 'gift_store',
      title: '礼茶送礼团购组合',
      target: '做礼茶、节日礼盒、企业采购的门店',
      description: '整理礼盒、预算、对象、节日和企业团购咨询，提升选礼体验。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '礼茶专题', '企业团购咨询', '茶会活动'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'gift_tea', 'corporate_group', 'tea_event']
    },
    {
      id: 'team_store',
      title: '团队协作管理组合',
      target: '有店员、客服、茶艺师或店长的门店',
      description: '统一资料、权限、服务流程和内容记录，避免信息散乱。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '团队协作权限'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'team_permission']
    },
    {
      id: 'chain_store',
      title: '多门店管理组合',
      target: '两家及以上门店或连锁茶店',
      description: '各门店资料、数据和权限独立管理，老板统一后台掌控。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '多门店管理'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'multi_store']
    },
    {
      id: 'content_store',
      title: '内容增长活动组合',
      target: '经常上新、做活动、发内容的门店',
      description: '沉淀内容日历、茶会活动、专题页，解决内容创作与复用压力。',
      includes: ['经营大脑 AI 基础', '门店经营承接基座', '掌柜工作台', '店铺后台', '内容日历', '专题页', '内容发布记录', '经营看板'],
      featureIds: ['ai_brain_required', 'store_operation_base', 'shopkeeper_workbench', 'store_admin', 'content_calendar', 'topic_page', 'content_publish_record', 'dashboard']
    }
  ]).map(c => ({ ...c, featureIds: c.featureIds || [] }));

  const output = [
    'const featureData = ' + JSON.stringify(allCategories, null, 2) + ';',
    '',
    'const comboData = ' + JSON.stringify(comboData, null, 2) + ';',
    '',
    'window.featureData = featureData;',
    'window.comboData = comboData;',
    ''
  ].join('\n');

  fs.writeFileSync(outPath, output, 'utf-8');
  console.log('Successfully generated data.js from _features.json');
} catch (err) {
  console.error('Error generating data.js:', err);
  process.exit(1);
}
