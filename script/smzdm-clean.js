// 什么值得买去广告 (2026-12-24 按 v11.2.10 抓包结构写)
// 开屏 util/loading: 清空广告列表
// 首页/列表: 过滤 zz_content 中带 ad_campaign_id 的广告项
let body = $response.body;
try {
  let obj = JSON.parse(body);
  const url = $request.url;
  if (url.includes('/util/loading')) {
    if (Array.isArray(obj.data)) obj.data = [];
  }
  const clean = (o) => {
    if (Array.isArray(o)) {
      return o.filter(x => !(x && typeof x === 'object' && x.ad_campaign_id)).map(clean);
    }
    if (o && typeof o === 'object') {
      for (const k of Object.keys(o)) o[k] = clean(o[k]);
    }
    return o;
  };
  if (obj.data) obj.data = clean(obj.data);
  body = JSON.stringify(obj);
} catch (e) {}
$done({ body });
