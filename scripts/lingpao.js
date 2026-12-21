/**
 * 零跑汽车 App 启动页测试脚本
 * 仅修改 appStartJump/getJumpPage 的响应字段 data.pageType
 *
 * 当前抓包值： "1"
 * 测试目标值： "3"（未经验证的实验值，不代表已确认是“爱车”）
 */
const TARGET_PAGE_TYPE = "3";

function finish(body) {
  $done({ body: body });
}

try {
  const raw = $response.body;
  if (!raw) {
    console.log("[ZeroLeap] 响应体为空，保持原样");
    $done({});
  } else {
    const obj = JSON.parse(raw);

    if (
      obj &&
      obj.code === 200 &&
      obj.success === true &&
      obj.data &&
      String(obj.data.pageType) === "1"
    ) {
      const oldValue = String(obj.data.pageType);
      obj.data.pageType = TARGET_PAGE_TYPE;

      console.log(
        "[ZeroLeap] getJumpPage 命中：pageType " +
        oldValue + " -> " + TARGET_PAGE_TYPE
      );
      finish(JSON.stringify(obj));
    } else {
      console.log(
        "[ZeroLeap] 未符合预期结构或原值不是 1，保持原样；原始响应：" +
        raw.slice(0, 300)
      );
      $done({});
    }
  }
} catch (e) {
  console.log("[ZeroLeap] 解析失败，保持原响应：" + e);
  $done({});
}
