// 作者：Bailan
// Aview 去广告：把广告开关接口的 open/banner/list/info_flow/incentive 全部置 0。
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  try {
    var obj = JSON.parse(body);
    if (obj && obj.data && typeof obj.data === "object") {
      ["open", "banner", "list", "info_flow", "incentive"].forEach(function (k) {
        if (k in obj.data) obj.data[k] = 0;
      });
      $done({ body: JSON.stringify(obj) });
      return;
    }
  } catch (e) {}
  $done({});
})();
