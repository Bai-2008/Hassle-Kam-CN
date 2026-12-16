# Hassle Kam. 7.5 中文汉化版（CN）

> 🧪 **8.0 Noel Beta（源码测试版）**：官方 8.0 APK 尚未发布；已基于新源码编译中文测试包 → [Pre-release v8.0-beta-CN](https://github.com/Bai-2008/Hassle-Kam-CN/releases/tag/v8.0-beta-CN)。下方 7.5 CN2 为当前稳定版。


基于第三方 APK `Hassle.Kam.7.5.apk`（versionCode 71，原包名 `com.xpanmode.app`）（https://github.com/minhdat5122010-dev/XPAN-MODE.）做的**纯中文汉化重签版**。功能代码没有删改，只翻译了文案、禁用多语言切换、去掉引流页、改了包名并用自己的证书重签。

> ⚠️ 本项目是**第三方闭源应用**的个人汉化副本，仅供本人学习与自用，请勿再分发、请勿商用。与原开发者（CN=Xpan-Mode, C=VN）无关，也未获其授权。

## 下载

> 手机安装推荐直接用 [Releases](https://github.com/Bai-2008/Hassle-Kam-CN/releases/latest) 页面下载。

| 文件 | 包名 | 说明 |
| --- | --- | --- |
| [Hassle-Kam-7.5-CN.apk](Hassle-Kam-7.5-CN.apk) | `com.xpanmode.app.cn` | 桌面名 **Hassle Kam CN**，可与原版 / 6.2 / 7.0 版同时安装 |

校验值见 [SHA256SUMS.txt](SHA256SUMS.txt)。只提供主包，不再生成 same-package 兜底包。

## 7.5 相对 7.0 的新内容

- **官方自带中文了**：7.5 内置简体中文 / 日本語等语言包
- 新增 **4 款圣诞相框** + Luna 新标志相框；相框分 Hasselblad / Luna / 节日三类
- 实况照片（Live Art）支持全部相框
- 修复保存照片卡在 13% 的问题；图像处理 / 保存提速 1.5 倍以上
- 单次最多导入 10 个 3D LUT；取景预览与成片色彩 1:1 一致
- 适配 Oppo / Samsung 的相机 ID 与 Camera2 读取配置
- 新增哈苏 X2D II 启动动画（长按电源快门）
- 全新界面、冬季引导页样片、加入群组页面（已被本汉化版改造成「捐赠原作」）

## 汉化范围

- **全量自译，不直接照搬官方中文**：以越南语原文为准，结合界面情境逐条翻译；官方 7.5 自带中文只作为对照参考
- **沿用 7.0 CN 的润色译文**：429 条与 7.0 相同的文案使用此前打磨过的自然中文；37 条官方漏翻与 82 条 7.5 新增文案另行补译
- **CN2 重新润色**：官方中文里偏机翻、生硬的句子全部替换为自译版本（611 处 const-string 更新），并保留品牌 / 技术名词
- **全量中文化**：界面调用用的越南语 key 全部替换成中文（含参数寄存器里的字符串），模式名、滤镜 / LUT 名、设置说明、错误提示、引导页、小部件全部中文
- **强制中文**：语言初始化固定为基础语言（直接显示中文 key），清空语言包；删除 10 个语言包数据方法（含日 / 韩 / 英 / 西 / 俄等），不再随系统语言切换
- **语言 UI 已删除**：设置页的「语言 / LANGUAGE」分区与语言卡片不再显示；启动动画语言条不挂载；「选择语言」弹窗不可达
- **去引流**：
  - 启动动画结束后的「加入群组 / 捐赠二维码」页已跳过（引导浏览结束后直接进入模式选择）
  - 设置页「加入群组」按钮改为 **「捐赠原作」**，页面里 Zalo / Telegram 社区两列已移除，只保留捐赠二维码
  - 设置页「检查更新」行隐藏；保留「更新日志」行
- **完成 → 继续**：启动动画按钮文案改为「继续」
- 应用名 → `Hassle Kam CN`；6 个桌面小部件名称中文化
- **瘦身**：删除全部语言包数据（10 个方法，含各语言 500+ 条翻译）、剥离 dex 调试信息；APK 从官方 7.64 MB 降到 **7.03 MB**
- 包名 `com.xpanmode.app` → `com.xpanmode.app.cn`（只改 Manifest 的 package 与 `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`；Java 类包名与 `ACTION_DIAL_SELECT` 广播字符串保持原样，小部件联动不断）
- 版本号：versionCode 74（高于原版 71、7.0 CN 的 72 与 7.5 CN 的 73，可直接覆盖升级），versionName `7.5 CN2`
- 签名：`CN=Xpan-Mode-CN, OU=Personal, O=XpanMode, C=CN`，RSA 4096 / SHA384，v2 + v3

仍保留英文的部分：品牌与技术代号（HASSELBLAD、XPAN、X2D II、LUNA、HQ、RAW、UP、LUT、ISP、MFNR、HDR 等）、胶片名（Portra、Ektar、Velvia、Tri-X、CineStill）、水印 / 相框风格文字（`HASSLE KAM.`、`Create your moment`、`HOLIDAY EDITION` 等）与路径 `Pictures/Xpan-Mode`。开发者署名里的越南语人名「Đỗ Đạt」按专有名词保留。

## 制作方式

apktool 3.0.3 反编译 → 按自译中文表替换 smali 字符串 → 打补丁（语言固定、去语言 UI、去引流页）→ 删除语言包方法 → 剥离调试信息 → aapt2 重建 → zipalign → apksigner 重签。

```bash
java -jar apktool-cli.jar d Hassle.Kam.7.5.apk -o decoded
# 修改 decoded/
java -jar apktool-cli.jar b decoded -o unsigned.apk
zipalign -p -f 4 unsigned.apk aligned.apk
apksigner sign --ks <自己的 keystore> --ks-key-alias <alias> \
  --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true \
  --min-sdk-version 29 --out Hassle-Kam-7.5-CN.apk aligned.apk
```

## 已做的静态验证

- apksigner 校验通过，证书 `CN=Xpan-Mode-CN`（RSA 4096）
- 资源条目 186 条，与原包一致
- dex 经 `dexdump` 解析通过；`zipalign -c` 通过
- 越南语字符串只剩开发者署名「Đỗ Đạt」；`7.5 CN2`、`捐赠原作`、`继续`、`按住启动` 等关键文案已确认在包内
- 语言列表、语言包方法、设置语言分区均已处理（静态确认）

**未做真机运行验证**（制作环境无真机/模拟器）。如果装上去发现启动动画 / 设置页流程异常，请提供截图或 `adb logcat`。
