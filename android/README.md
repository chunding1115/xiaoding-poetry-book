# Android 容器

这是“小鼎的摘诗本”的 Android WebView 外壳源码，页面资源位于仓库的 `app/` 目录。

主要文件：

- `AndroidManifest.xml`：应用配置、启动页和图片分享 Provider
- `src/com/xiaoding/poetrybook/MainActivity.java`：WebView、系统安全区和原生图片分享
- `src/com/xiaoding/poetrybook/SharedImageProvider.java`：分享图片的安全内容 URI
- `res/`：主题、颜色与自适应启动图标

预编译 APK 位于 `../apk/`。本仓库刻意不包含签名密钥。
