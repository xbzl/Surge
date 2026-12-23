// 作者：Bailan
// 隐藏淘宝底部导航栏「视频」tab。
// 底栏皮肤/配置接口 mtop.wireless.skin.atmosphere.info 的 global.ignoreTabs
// 是服务端下发的「忽略的 tab」列表，把视频 tab 的标识写进去即可隐藏。
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }

  var changed = false;
  var now = Date.now();
  var far = String(now + 365 * 24 * 3600 * 1000);

  function setIgnoreTabs(global) {
    if (!global || typeof global !== "object") return;
    var candidates = "guangguang,video,shipin,tab_video,tab_guangguang";
    var cur = global.ignoreTabs;
    if (Array.isArray(cur) && cur.length) {
      for (var i = 0; i < cur.length; i++) {
        if (cur[i] && typeof cur[i] === "object") {
          cur[i].content = candidates;
          cur[i].gmt_start = String(now - 86400000);
          cur[i].gmt_end = far;
        }
      }
    } else {
      global.ignoreTabs = [{ content: candidates, gmt_start: String(now - 86400000), gmt_end: far }];
    }
    changed = true;
  }

  function walk(node, depth) {
    if (!node || depth > 12 || typeof node !== "object") return;
    if (node.global && typeof node.global === "object" && ("ignoreTabs" in node.global || "actionBarBackgroundColor" in node.global)) {
      setIgnoreTabs(node.global);
    }
    for (var k in node) walk(node[k], depth + 1);
  }

  walk(obj, 0);
  if (changed) {
    console.log("[淘宝隐藏视频Tab] 已写入 ignoreTabs");
    $done({ body: JSON.stringify(obj) });
  } else {
    $done({});
  }
})();
