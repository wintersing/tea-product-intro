const https = require('https');

const FEISHU_WEBHOOK = 'https://open.feishu.cn/open-apis/bot/v2/hook/e22e972c-3a00-4d69-9bd0-68cb2a2f4950';

exports.main = async (event, context) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: false, message: '仅支持 POST 请求' })
    };
  }

  try {
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : event;
    const { aiValue, unnecessary, modification, newFeature, storeName, contact } = body;

    if (!aiValue) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ ok: false, message: '请选择经营大脑 AI 对你的门店有没有用' })
      };
    }

    await sendToFeishu({ aiValue, unnecessary, modification, newFeature, storeName, contact });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: true })
    };
  } catch (err) {
    console.error('飞书推送失败:', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: false, message: '提交失败，请稍后重试' })
    };
  }
};

function sendToFeishu(data) {
  const { aiValue, unnecessary, modification, newFeature, storeName, contact } = data;
  const time = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });

  const cardBody = {
    msg_type: 'interactive',
    card: {
      header: {
        title: { tag: 'plain_text', content: '🍵 收到一条产品反馈' },
        template: 'green'
      },
      elements: [
        {
          tag: 'div',
          text: { tag: 'lark_md', content: `**提交时间：**${time}` }
        },
        {
          tag: 'hr'
        },
        {
          tag: 'div',
          text: {
            tag: 'lark_md',
            content: [
              `**AI 有用吗：**${aiValue}`,
              unnecessary ? `**哪些没必要：**${unnecessary}` : '',
              modification ? `**需要修改：**${modification}` : '',
              newFeature ? `**想要的功能：**${newFeature}` : '',
            ].filter(Boolean).join('\n')
          }
        },
        {
          tag: 'hr'
        },
        {
          tag: 'div',
          text: {
            tag: 'lark_md',
            content: [
              storeName ? `**门店：**${storeName}` : '',
              contact ? `**联系方式：**${contact}` : '',
            ].filter(Boolean).join('\n') || '未留下联系方式'
          }
        }
      ]
    }
  };

  return postJSON(FEISHU_WEBHOOK, cardBody);
}

function postJSON(url, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const { hostname, pathname } = new URL(url);
    const req = https.request({
      hostname,
      path: pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    }, res => {
      let buf = '';
      res.on('data', chunk => buf += chunk);
      res.on('end', () => {
        console.log('[feishu]', res.statusCode, buf);
        resolve(JSON.parse(buf));
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}
