# Hassle Kam. 6.2 中文汉化版（CN）

基于第三方 APK `Hassle.Kam.6.2.apk`（versionCode 48，原包名 `com.xpanmode.app`）做的**纯中文汉化重签版**。功能代码没有删改，只翻译了文案、禁用了英文切换、改了包名并用自己的证书重签。

> ⚠️ 本项目是**第三方闭源应用**的个人汉化副本，仅供本人学习与自用，请勿再分发、请勿商用。与原开发者（CN=Xpan-Mode, C=VN）无关，也未获其授权。

## 下载

> 手机安装推荐直接用 [Releases](https://github.com/Bai-2008/Hassle-Kam-CN/releases/latest) 页面下载。

| 文件 | 包名 | 说明 |
| --- | --- | --- |
| [Hassle-Kam-6.2-CN.apk](Hassle-Kam-6.2-CN.apk) | `com.xpanmode.app.cn` | 主包，桌面名 **Hassle Kam CN**，可与原版同时安装 |
| [Hassle-Kam-6.2-CN-same-package.apk](Hassle-Kam-6.2-CN-same-package.apk) | `com.xpanmode.app` | 兜底包，保留原包名，只替换 dex；装前需先卸载原版（签名不同） |

校验值见 [SHA256SUMS.txt](SHA256SUMS.txt)。

## 汉化范围

- **347 条越南语文案全部译成中文**：设置页、滤镜 / LUT、夜景 LUNA Night、光轨、长曝光、双重曝光、相框水印、镜头信息、各类错误提示
- 零散英文界面：`Xong`→完成、`Zoom blur`→变焦模糊、`English`→英语、`{0} Update`→`{0} 更新` 等
- `I18n.init()` 固定 `english=false`，不再按系统语言切到英文
- 删除 85 个非中文 `values-*` 语言资源；`app_name` → `Hassle Kam CN`
- Manifest：package → `com.xpanmode.app.cn`（同步改 `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` 与 `androidx-startup` authority）；Java 类包名保持不动
- 签名：`CN=Xpan-Mode-CN, OU=Personal, O=XpanMode, C=CN`，RSA 4096 / SHA384，v2 + v3

仍保留英文的部分：技术代号（ISO、EV、WB、RAW、LUT、JPEG、H.264、Camera2）、品牌与机型（HASSELBLAD、XPAN、X2D II、LUNA、Oppo、vivo）、胶片名（Portra、Ektar、Velvia、Tri-X、CineStill）与存储路径 `Pictures/Xpan-Mode`。

## 制作方式

apktool 3.0.3 反编译 → 替换 smali 字符串与资源 → aapt2 重建 → zipalign → apksigner 重签。

```bash
java -jar apktool-cli.jar d Hassle.Kam.6.2.apk -o decoded
# 修改 decoded/
java -jar apktool-cli.jar b decoded -o unsigned.apk
zipalign -p -f 4 unsigned.apk aligned.apk
apksigner sign --ks <自己的 keystore> --ks-key-alias <alias> \
  --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true \
  --min-sdk-version 29 --out Hassle-Kam-6.2-CN.apk aligned.apk
```

## 已做的静态验证

- apksigner 校验通过，证书 `CN=Xpan-Mode-CN`（RSA 4096）
- 资源条目 187 条，与原包一致，`public.xml` 保留全部资源 ID（代码里的 R 引用不会错位）
- 3 个 dex 经 `dexdump` 解析通过；越南语字符串 0 条，中文串 305 条
- zipalign 校验通过

**未做真机运行验证**（制作环境无真机/模拟器）。原包 `debuggable=true`，有问题可以用 `adb logcat` 抓日志。
