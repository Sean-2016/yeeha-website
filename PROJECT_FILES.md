# 项目文件清单

## 必须上传的文件和文件夹

### 主要HTML文件
- `index.html` - 首页
- `payout.html` - 分红信息页面
- `qa.html` - Q&A页面
- `join.html` - 立即加入页面

### CSS文件
- `bootstrap.min.css` - Bootstrap框架样式
- `css/style.css` - 自定义样式

### JavaScript文件
- `bootstrap.bundle.min.js` - Bootstrap框架脚本
- `js/language.js` - 语言切换功能
- `js/scroll-indicator.js` - 滚动指示器功能

### 组件文件
- `components/navbar.html` - 导航栏组件
- `components/footer.html` - 页脚组件
- `components/scroll-indicator.html` - 滚动指示器组件

### 资源文件
- `assets/` 文件夹 - 包含所有图片资源

### 配置文件
- `package.json` - Node.js项目配置
- `server.js` - 本地服务器文件（可选）
- `README.md` - 项目说明
- `DEPLOYMENT.md` - 部署指南
- `.github/workflows/deploy.yml` - GitHub Actions配置

## 部署注意事项

1. **文件结构**：确保所有文件都上传到GitHub仓库的根目录
2. **文件路径**：所有HTML文件中的路径都是相对路径，应该能正常工作
3. **依赖文件**：确保Bootstrap和Font Awesome的CDN链接可以正常访问
4. **组件加载**：网站使用fetch API动态加载组件，需要HTTPS环境

## 功能特性

- ✅ 响应式设计
- ✅ 多语言支持（中文、英文、阿拉伯语、印尼语、印地语）
- ✅ 动态组件加载
- ✅ 搜索功能（Q&A页面）
- ✅ WhatsApp集成
- ✅ 滚动指示器
- ✅ 下载按钮（iOS/Android）

## 访问地址

部署完成后，你的网站将可以通过以下地址访问：

```
https://你的用户名.github.io/仓库名/
```

例如：`https://sean.github.io/yeeha-website/`
