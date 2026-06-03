import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' 用相对路径，无论仓库叫什么、部署在 username.github.io/<repo>/ 下都不会 404。
// 因为这个 app 是状态切换页面（无 react-router 路由），相对路径是最稳的选择。
export default defineConfig({
  plugins: [react()],
  base: './',
});
