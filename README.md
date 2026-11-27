# 伏魔记 v2 黑白扩展版

[在线试玩](https://bangzhu-commit.github.io/fumoji-web/) · [Windows 离线包](https://bangzhu-commit.github.io/fumoji-web/Fumoji-v2-Windows-offline.zip)

这是步步高《伏魔记》的浏览器移植版本。游戏在本机浏览器执行，GitHub Pages 提供静态文件。当前版本沿用上游游戏数据和 v2 引擎，使用 320 × 192 黑白画布，补了桌面键盘、整数缩放和浏览器存档适配。

## 在自己的电脑上复现

装有 Git 和 Python 3 时，在 Windows 终端执行以下命令。在开发机上使用固定端口，方便保留测试存档。

```powershell
git clone https://github.com/bangzhu-commit/fumoji-web.git
cd fumoji-web
py -3 -m http.server 8000 --bind 127.0.0.1
```

打开 [本地游戏](http://127.0.0.1:8000/)。macOS 和 Linux 可将最后一行的 `py -3` 换成 `python3`。页面直接加载仓库里的 JavaScript，修改后刷新即可。若问题只出现在 Windows 离线包，请另行完整解压 ZIP，从原来的浏览器打开 `双击开始游戏.html` 复现。在线版、本地 HTTP 和离线文件的存档环境各自独立。

## 按现象找代码

| 遇到的问题 | 从哪里开始 | 第一步查什么 |
| --- | --- | --- |
| 手机确认键没反应或移动停不下来 | [index.html](index.html)、[keyboard.js](js/keyboard.js) | 从按钮的 `tapstart` / `tapend` 跟到 `onKeyDown` 或方向键连发定时器。确认是键值 7，取消是 8。 |
| 电脑键盘无响应、画布缩放或位置不对 | [local-mac.js](js/local-mac.js)、[local-mac.css](style/local-mac.css) | Windows 也会加载这两个文件。查键盘事件是否到达 `fmjSendKeyDown` / `fmjSendKeyUp`，以及 `localClassicLayout` 算出的宽高。 |
| 黑屏、引擎没有启动 | [启动页](index.html)、[运行配置](js/m-native-bridge.js) | 在浏览器开发者工具里看第一条异常和加载失败的资源。当前配置打开 `fmjcorev2`，实际执行 [fmj.core.v2.js](js/fmj.core.v2.js)。 |
| 存档消失、读档后宝箱状态错误 | [sys.js](js/sys.js)、[宝箱记录](js/box-mapping-storage.js) | `getStorage(path)` 把 `sav/` 映射到浏览器 localStorage。先核对浏览器、网址和槽位，再检查 `sav/fmjsave…` 和 `box_mapping_FMJ`。 |
| 某句对白后卡住、某张地图触发错误 | [脚本解释器 ScriptVM.kt](https://github.com/erduoniba/baye-fmj-app/blob/60c41ea2d9932b295833ece7004394497610596a/Fmj/fmj_kt/src/fmj/script/ScriptVM.kt)、[主场景 ScreenMainGame.kt](https://github.com/erduoniba/baye-fmj-app/blob/60c41ea2d9932b295833ece7004394497610596a/Fmj/fmj_kt/src/fmj/scene/ScreenMainGame.kt) | 记下地图、坐标、人物和触发前的操作，对照引擎和 [游戏数据](js/libs/fmj.lib.js) 缩小范围。 |

## 引擎从哪里来

本版取自上游提交 `60c41ea2d9932b295833ece7004394497610596a`。[上游 H5 目录](https://github.com/erduoniba/baye-fmj-app/tree/60c41ea2d9932b295833ece7004394497610596a/Fmj/fmj_offline) 可用来比较本版的网页改动。[Kotlin 引擎工程](https://github.com/erduoniba/baye-fmj-app/tree/60c41ea2d9932b295833ece7004394497610596a/Fmj/fmj_kt) 含源码、Gradle 配置和 Windows 的 gradlew.bat。涉及存档格式时可从 [SaveLoadGame.kt](https://github.com/erduoniba/baye-fmj-app/blob/60c41ea2d9932b295833ece7004394497610596a/Fmj/fmj_kt/src/fmj/scene/SaveLoadGame.kt) 入手。本次核对了这些文件的路径。若要重编引擎，还需验证构建产物与当前 v2 运行文件的对应关系。

## 修好以后怎么验

1. 保留触发问题的步骤。在线版玩家可用玩游戏的同一浏览器打开[存档导出页](https://bangzhu-commit.github.io/fumoji-web/导出存档.html)备份 JSON。用新浏览器配置做覆盖写入或清空数据的测试。
2. 用出现问题的输入方式验证。触屏问题用真实触摸或浏览器触屏模拟，键盘问题用实体键盘或键盘事件。从「新的征程」进入百草地，操作到故障点，再按原步骤试一次。
3. 涉及存档时，在空槽保存，刷新后从「再续前缘」读取，核对地图、坐标及相关状态。Windows 离线包是独立快照，网页修改后要重新打包并解压测试，离线玩家才能收到修复。

## 可以直接给 Agent 的任务

> 先读这个仓库的 README。我的系统和浏览器是【】，玩的版本是【在线 / Windows 离线】。在【地图、坐标或对白】做【操作】后，我预期【】，实际【】。请按这些步骤在本地复现，用一个独立测试存档找出原因，做最小修复，再用同样的输入方式重测。给我改动文件、复测结果，以及还需要我在真机上确认的地方。
