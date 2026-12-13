# cocofhu home (cloud desktop edition)

纯静态页面：`index.html` + `assets/style.css` + `assets/main.js`，简历在 `resume/index.html`，无依赖、无构建。

- 本地预览：`python3 -m http.server 8000`，打开 http://localhost:8000/ （直接双击 index.html 也能打开，但 Chrome 会拦截 file:// 下的字体，标题会退回系统字体；用本地服务器或部署后才是自托管字体）
- 部署 GitHub Pages：把整个目录推到仓库根目录（或 `docs/`），在 Settings → Pages 选对应分支即可。`.nojekyll` 已放好。
- 风格：整站是一张「云电脑桌面」：菜单栏、桌面图标、可拖动 / 可缩放的窗口（about.md / 终端 / 作品 / 备忘录 / 简历预览 / 开源邀请函）、便利贴、桌宠猫和程序坞。宽度 ≤ 820px 时窗口改为竖向堆叠。
  - 程序坞图标是开关：未打开 → 打开；在最前 → 神灯效果最小化；已最小化 → 恢复；被遮挡 → 置顶。
  - 「开源日常」挂件画在壁纸上（学习 → 思考 → 查看 Grasp 的 Issue三幕循环），位置按 about.md 窗口和剩余高度计算，放不下时让出便利贴的位置或隐藏。
  - 开源邀请函是 P5 风格信封：点封蜡拆信，正文里的 `【…】` 会被渲染成剪报拼贴字。
- 主题与语言：菜单栏切换深 / 浅色（`cocofhu-theme`，未设置时跟随系统）和中 / 英（`cocofhu-lang`），两者存在 localStorage，简历页共用；内嵌的简历预览通过 `postMessage` 实时同步。打印始终是浅色。
- 终端：命令表在 `assets/main.js` 的 `CMDS` 里。支持点击执行、Tab 补全、拼写纠错提示、中文别名，以及 `help` `whoami` `projects` `skills` `now` `resume` `contact` `theme` `lang` `open <窗口>` `grasp solo "<任务>"` `history` `cat` `clear` `open card`。开场问题的 [A] / [B] 会真的切换配色。
- 简历页 `resume/index.html` 样式自包含，不依赖 `assets/style.css`；中英文两份正文用 `data-l` 切换，带 `?embed=1` 时隐藏菜单栏和窗口外框，供桌面里的简历预览窗口内嵌。导出 PDF 为 A4 两页。公开版里的内部数据只写量级，专利只写概括名称。
- 字体：
  - `assets/fredoka.woff2` 是 Fredoka（SIL OFL 1.1，许可见 `assets/OFL-Fredoka.txt`）的拉丁字符子集。
  - `assets/serif-zh.woff2` 是 Noto Serif CJK SC Bold（SIL OFL 1.1，许可见 `assets/OFL-NotoSerifCJK.txt`）按标题和开源邀请函用字裁出的子集。改了带 `serif` 类的文字、开源邀请函正文或简历标题后，运行 `python3 scripts/subset-serif.py` 重新生成（需要 `pip install fonttools brotli`）。
  - 正文中文用系统字体。
- 缓存：改完 css / js / 字体 / 简历后运行 `scripts/bust.sh`，给 `index.html` 与 `resume/index.html` 里的资源引用（含内嵌简历的地址）重新打版本号。
- 角色：おばけねこ都在 `assets/main.js` 里的 `V` 对象中，用 `<span data-cat="…">` 放置；轮廓和尾巴与 Grasp 品牌猫保持一致。
- `prefers-reduced-motion: reduce` 时跳过开场动画、神灯效果并停掉所有循环动画。
