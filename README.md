# MagicMeoW 魔法喵呜

AI 视频创作者社区 + 需求撮合（站内私信 / 需求广场）。React + Vite，纯前端 mock 数据。

## 本地运行

```bash
npm install
npm run dev      # http://localhost:5173
```

## 部署到 GitHub Pages（自动）

1. 新建一个 GitHub 仓库，把本目录所有文件推上去（分支为 `main`）：

   ```bash
   git init
   git add .
   git commit -m "init magicmeow"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```

2. 仓库页面 → **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。

3. 之后每次 `git push` 到 `main`，`.github/workflows/deploy.yml` 会自动 build 并发布。
   地址：`https://<你的用户名>.github.io/<仓库名>/`

> `vite.config.js` 里 `base: './'` 用的相对路径，所以仓库叫什么名字都不用改配置。

## 手动构建（可选）

```bash
npm run build    # 产物在 dist/
npm run preview  # 本地预览构建结果
```
