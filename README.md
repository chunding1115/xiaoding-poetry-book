# 小鼎的摘诗本

一个完全离线的中文诗歌搜索应用。输入一个或几个关键词，从诗歌的意象、情绪、时代和体裁中摘到相合的一首。

## 直接安装

- [下载 Android APK](apk/小鼎的摘诗本-1.0.9.apk)
- 适用系统：Android 6.0 及以上
- APK 中已内置全部诗库、简繁字体和搜索索引，安装后无需联网

![界面预览](assets/界面预览.png)

![应用图标](assets/图标.png)

## 当前功能

- 28,344 首诗歌，包含古典、现代、当代和外国诗
- 诗词原文简繁转换，使用 OpenCC 词语级规则
- 内置 Noto Serif SC / TC 两套宋体字形
- 铜器、铜锈、铜色、亚洲铜等意象联想
- 多关键词完整命中优先，其次比较直接命中与联想命中
- “宋词、短诗、长诗、唐诗、五言绝句”等按体裁属性筛选
- 搜索后自动收起首页大字，搜索框和换一首固定在顶部
- 顶部收藏入口与数量标记，可翻阅全部收藏诗页
- 复制文本或生成分享图片，图片可选是否附上关键词
- 收藏、分享图片与离线使用

## 仓库结构

```text
app/     离线 PWA 应用、诗库、字体与数据说明
android/ Android WebView 容器源码与图标资源
apk/     已签名、可直接安装的 APK
assets/  应用图标与界面预览
```

网页版可通过 `app/启动预览.cmd` 在 Windows 上启动本地预览。APK 为实际交付版本，不依赖网页服务器。

## 诗库与许可

- 古典诗数据来自 [chinese-poetry/chinese-poetry](https://github.com/chinese-poetry/chinese-poetry) 与 [chinese-poetry-zhCN](https://github.com/chinese-poetry/chinese-poetry-zhCN)，MIT License
- 当代诗数据来自 [qyxtim/modern-poetry](https://github.com/qyxtim/modern-poetry)，Apache License 2.0
- 简繁转换使用 [opencc-js](https://github.com/nk2028/opencc-js)，MIT License
- Noto Serif SC / TC 使用 SIL Open Font License 1.1

完整来源、选择规则与许可文本见：

- [`app/数据来源与许可.md`](app/数据来源与许可.md)
- [`app/THIRD_PARTY_LICENSES.txt`](app/THIRD_PARTY_LICENSES.txt)
- [`app/LICENSE-APACHE-2.0.txt`](app/LICENSE-APACHE-2.0.txt)
- [`app/NOTO-SERIF-OFL.txt`](app/NOTO-SERIF-OFL.txt)

本仓库不包含 Android 签名密钥。预编译 APK 可覆盖安装同一签名下的旧版本；重新签名的构建会表现为另一个应用。
