# Hassle Kam. 7.0 中文汉化版（CN）

基于第三方 APK `Hassle.Kam.7.0.Official.apk`（versionCode 67，原包名 `com.xpanmode.app`）做的**纯中文汉化重签版**。功能代码没有删改，只翻译了文案、禁用多语言切换、改了包名并用自己的证书重签。

> ⚠️ 本项目是**第三方闭源应用**的个人汉化副本，仅供本人学习与自用，请勿再分发、请勿商用。与原开发者（CN=Xpan-Mode, C=VN）无关，也未获其授权。

## 下载

> 手机安装推荐直接用 [Releases](https://github.com/Bai-2008/Hassle-Kam-CN/releases/latest) 页面下载。

| 文件 | 包名 | 说明 |
| --- | --- | --- |
| [Hassle-Kam-7.0-CN.apk](Hassle-Kam-7.0-CN.apk) | `com.xpanmode.app.cn` | 主包，桌面名 **Hassle Kam CN**，可与原版 / 6.2 版同时安装 |
| [Hassle-Kam-7.0-CN-same-package.apk](Hassle-Kam-7.0-CN-same-package.apk) | `com.xpanmode.app` | 兜底包，保留原包名，只替换 dex；装前需先卸载原版（签名不同） |

校验值见 [SHA256SUMS.txt](SHA256SUMS.txt)。

## 7.0 相对 6.2 的新内容（均已汉化）

- 启动引导页 + Yume. 启动动画（带音效与功能说明）
- **LUNA.4I** 图像算法、5 种拍摄模式（普通 / HQ / UP / 快速拍摄 / Extensions）
- **Panorama 全景**：XPAN 65:24 全传感器、超高像素（实验性）
- **桌面小部件**：XPAN 胶片条、快捷栏、快门拨盘（黑白各一套）
- 检查更新（从 GitHub 拉取 release）
- 多语言支持（11 种，语言列表名称已改为中文）
- 快速拍摄（FAST / 手机 ISP）、Camera2 Extensions（AUTO/HDR）

## 汉化范围

- **649 条越南语键值全部替换为中文**：复用 6.2 已翻的 322 条，新增翻译 142 条（引导页、更新检查、全景、小部件、LUNA.4I、快速拍摄等），其余为零散界面词
- 零散英文界面：`Xong`→完成、`Zoom blur`→变焦模糊、`{0} Update`→`{0} 更新`、`App Design…`→`App 设计：…` 等
- 语言列表 12 个名称全部改为中文（越南语 / 英语 / 西班牙语 / 俄语 / 阿拉伯语 / 印度尼西亚语 / 马来语 / 中文 / 泰语 / 波斯语 / 日语 / 土耳其语）
- **强制中文**：`I18n.init()` 固定 `activeLang = VI`（返回原文即中文）、`english=false`、清空其他语言包，不再按系统语言切到英文/西语
- 删除 85 个非中文 `values-*` 语言资源；`app_name` → `Hassle Kam CN`；6 个小部件名称中文化
- **去引流**：开屏启动动画里的二维码 / 捐赠引流页整页删除，启动后自动跳到模式选择；设置里的「获取更新」改成「捐赠原作」，Zalo / Telegram 群二维码整块隐藏，只保留一个捐赠二维码
- **CN3 细节补完**：设置分区标题（拍摄与保存 / 转场效果 / 相框 / 设备 / 色彩 / 操控与音效 / 默认 / 内置）、模式名（连拍 / 扩展 / 快速 / 高质量 / 长曝光 / 超广角 / 长焦 / 广角 / 普通）、滤镜与 LUT 列表名（原图 / 自然 / 人像 / 风光 / 黑白 / 黄金时刻 / 富士胶片 / 徕卡 M9 / vivo 蔡司 / XPAN 正片 / 哈苏电影 / 鲜艳 / 真实色彩 / 超高像素）全部中文化；版本显示改为 `7.0 CN3`
- **语言选择设置项已砍掉**：设置页的「语言 / LANGUAGE」分区标题和整张语言卡片（自动 / 越南语 / English 选项）不再显示
- **启动动画里的语言选择彻底删除**：语言条不再挂进布局（连框一起没有），完成按钮改为「继续」
- **CN5 瘦身与清理**：删除无人引用的 `I18nPacks`（1.7 MB 源码）、剥离 dex 调试信息与 Kotlin Metadata、删除 7 个无用资源、关闭 `debuggable`；APK 从 12.23 MB 降到 **10.14 MB**
- **CN6 文案润色**：按中文表达习惯重写 51 条生硬/直译的描述（设置说明、引导页、模式介绍、错误提示），技术名词（MFNR、ANR、HDR、RAW、LUT、ISP、CCM 等）保留
- 包名 `com.xpanmode.app` → `com.xpanmode.app.cn`（只改 Manifest 3 处：package、`DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`、`androidx-startup` authority；Java 类包名与 `ACTION_DIAL_SELECT` 广播字符串保持原样，保证小部件联动不断）
- 版本号：versionCode 72（高于原版 67，应用内“检查更新”不会误报），versionName `7.0 CN6`
- 签名：`CN=Xpan-Mode-CN, OU=Personal, O=XpanMode, C=CN`，RSA 4096 / SHA384，v2 + v3

仍保留英文的部分：技术代号（ISO、EV、WB、RAW、DNG、LUT、JPEG、H.264、Camera2、MFNR、ANR、HDR）、品牌与机型（HASSELBLAD、XPAN、X2D II、LUNA、Hassle Cinema、Vibrant、Real Color、Yume.、Zalo、Telegram、ZaloPay）、胶片名（Portra、Ektar、Velvia、Tri-X、CineStill）与路径 `Pictures/Xpan-Mode`。开发者署名里的越南语人名「Đỗ Đạt」按专有名词保留。

## 制作方式

apktool 3.0.3 反编译 → 替换 smali 字符串与资源 → aapt2 重建 → zipalign → apksigner 重签。

```bash
java -jar apktool-cli.jar d Hassle.Kam.7.0.Official.apk -o decoded
# 修改 decoded/
java -jar apktool-cli.jar b decoded -o unsigned.apk
zipalign -p -f 4 unsigned.apk aligned.apk
apksigner sign --ks <自己的 keystore> --ks-key-alias <alias> \
  --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true \
  --min-sdk-version 29 --out Hassle-Kam-7.0-CN.apk aligned.apk
```

## 已做的静态验证

- apksigner 校验通过，证书 `CN=Xpan-Mode-CN`（RSA 4096）
- 资源条目 253 条，与原包一致，`public.xml` 保留全部资源 ID（代码里的 R 引用不会错位）
- 3 个 dex 经 `dexdump` 解析通过；越南语字符串 **0** 条，中文串 870 条
- zipalign 校验通过

**未做真机运行验证**（制作环境无真机/模拟器）。原包 `debuggable=true`，有问题可以用 `adb logcat` 抓日志。
