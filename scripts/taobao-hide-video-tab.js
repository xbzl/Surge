// 作者：Bailan
// 隐藏淘宝底部导航栏「视频」tab：拦截 mtop 响应，删除底栏配置中标题为「视频」/ bizCode 含 guangguang 的项。
(function () {
  var body = $response.body;
  if (!body || (body.indexOf("视频") === -1 && body.indexOf("guangguang") === -1)) {
    $done({});
    return;
  }
  var obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    $done({});
    return;
  }
  var changed = false;

  function isVideoTab(item) {
    if (!item || typeof item !== "object") return false;
    var c = item.content || item;
    var title = String(c.title || c.name || c.tabName || c.text || "");
    var biz = String(c.bizCode || c.code || c.tabId || c.id || "").toLowerCase();
    return title === "视频" || biz.indexOf("guangguang") !== -1;
  }

  function looksLikeTabList(arr) {
    if (!Array.isArray(arr) || arr.length < 3 || arr.length > 8) return false;
    var hits = 0;
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (!it || typeof it !== "object") continue;
      var c = it.content || it;
      var title = String(c.title || c.name || c.tabName || c.text || "");
      if (["首页", "视频", "消息", "购物车", "我的淘宝", "我的", "逛逛"].indexOf(title) !== -1) hits++;
    }
    return hits >= 3;
  }

  function walk(node, depth) {
    if (!node || depth > 16 || typeof node !== "object") return;
    if (Array.isArray(node)) {
      if (looksLikeTabList(node)) {
        for (var i = node.length - 1; i >= 0; i--) {
          if (isVideoTab(node[i])) {
            node.splice(i, 1);
            changed = true;
          }
        }
      }
      for (var j = 0; j < node.length; j++) walk(node[j], depth + 1);
      return;
    }
    // tabBar.item 可能是以数字为 key 的对象
    if (node.tabBar && node.tabBar.item && typeof node.tabBar.item === "object" && !Array.isArray(node.tabBar.item)) {
      var items = node.tabBar.item;
      var keys = Object.keys(items).sort(function (a, b) { return Number(a) - Number(b); });
      var kept = [];
      var removed = false;
      for (var k = 0; k < keys.length; k++) {
        if (isVideoTab(items[keys[k]])) removed = true;
        else kept.push(items[keys[k]]);
      }
      if (removed && kept.length >= 3) {
        var next = {};
        for (var m = 0; m < kept.length; m++) next[String(m)] = kept[m];
        node.tabBar.item = next;
        changed = true;
      }
    }
    for (var key in node) walk(node[key], depth + 1);
  }

  walk(obj, 0);
  if (changed) {
    console.log("[淘宝隐藏视频Tab] 已移除底部视频 tab");
    $done({ body: JSON.stringify(obj) });
  } else {
    $done({});
  }
})();
