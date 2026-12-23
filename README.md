# Archaelake•古湖 个人主页

纯静态网页，放在 GitHub Pages 上，不依赖任何外部网站（字体、照片、CV、代码都在这个仓库里）。

## 改内容
- 首页 `index.html`，CV `cv/index.html`，论文 `research/index.html`，影馆页 `museum/index.html`（里面嵌入 museum.yonghao.info），代码 `codes/index.html`。在 GitHub 网页上打开文件，点铅笔图标改文字，保存后几分钟生效。
- 换 CV：把新文件命名为 `CV_Yonghao.pdf`，上传到 `files/`，覆盖旧的。
- 换样式（颜色、字号、横幅高度）：`style.css`。

## 加照片
1. 先把照片压缩到长边约 1200 像素，并去掉拍摄信息（包括定位）。**不要上传原图**：仓库是公开的，删掉以后历史记录里也还在。
2. 放进 `photos/`，编号接着往下排，例如 `100.jpg`。
3. 在 `photos.json` 里加一行。`album` 写 `intra-phd` 或 `pre-phd`，`w`、`h` 是照片的宽和高（像素）。这一行放在哪里，照片就排在哪里；放在最前面就显示在最前面。除最后一行外，每行末尾都要有逗号。

照片 © Archaelake，保留所有权利。
