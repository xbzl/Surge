
#!name=特来电去广告
#!desc=拦截特来电开屏广告及第三方广告请求，保留正常业务功能
#!author=自定义

[Rule]
# 极火鸟广告联盟
DOMAIN,target.ads.jihuoniao.com,REJECT
DOMAIN,ad.report.jihuoniao.com,REJECT

# TANX广告
URL-REGEX,^https?://sdk-config\.tanx\.com/requestConfigV2,REJECT

# 腾讯优量汇广告
URL-REGEX,^https?://sdkquic\.e\.qq\.com/launch,REJECT
URL-REGEX,^https?://v2mi\.gdt\.qq\.com/gdt_mview\.fcg,REJECT

# 字节广告互动组件
URL-REGEX,^https?://lf-cdn-tos\.bytescm\.com/obj/static/ad/play-comp/playable-component-sdk/,REJECT
