# GitHub Pages 部署指南

## 步骤1：创建GitHub仓库

1. 登录GitHub账号
2. 点击右上角的 "+" 号，选择 "New repository"
3. 仓库名称：`yeeha-website`（或你喜欢的名称）
4. 选择 "Public"（公开）
5. 不要勾选 "Add a README file"
6. 点击 "Create repository"

## 步骤2：上传文件到GitHub

### 方法A：使用GitHub Desktop（推荐）

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. 登录你的GitHub账号
3. 点击 "Clone a repository from the Internet"
4. 选择你刚创建的仓库
5. 选择本地路径（建议选择项目文件夹）
6. 点击 "Clone"
7. 将 `H5_vue_page` 文件夹中的所有文件复制到克隆的仓库文件夹中
8. 在GitHub Desktop中提交更改：
   - 填写提交信息："Initial commit"
   - 点击 "Commit to main"
   - 点击 "Push origin"

### 方法B：使用Git命令行

如果你已安装Git：

```bash
# 进入项目目录
cd "C:\Users\Sean\Desktop\VScode project\Yeeha需求\H5_vue_page"

# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit"

# 添加远程仓库（替换为你的仓库URL）
git remote add origin https://github.com/你的用户名/yeeha-website.git

# 推送到GitHub
git push -u origin main
```

### 方法C：直接上传到GitHub

1. 在GitHub仓库页面，点击 "uploading an existing file"
2. 将 `H5_vue_page` 文件夹中的所有文件拖拽到上传区域
3. 填写提交信息："Initial commit"
4. 点击 "Commit changes"

## 步骤3：启用GitHub Pages

1. 在GitHub仓库页面，点击 "Settings" 标签
2. 在左侧菜单中找到 "Pages"
3. 在 "Source" 部分，选择 "Deploy from a branch"
4. 在 "Branch" 下拉菜单中选择 "main"
5. 点击 "Save"
6. 等待几分钟，GitHub Pages会自动部署

## 步骤4：访问你的网站

部署完成后，你的网站将可以通过以下地址访问：

```
https://你的用户名.github.io/yeeha-website/
```

## 注意事项

1. **文件路径**：确保所有文件都在仓库的根目录下
2. **文件名**：确保文件名使用小写字母和连字符
3. **依赖文件**：确保 `bootstrap.min.css`、`bootstrap.bundle.min.js` 等文件都已上传
4. **组件文件**：确保 `components/` 文件夹和 `css/`、`js/` 文件夹都已上传

## 故障排除

如果网站无法正常显示：

1. 检查GitHub Pages设置是否正确
2. 查看仓库的 "Actions" 标签，确认部署是否成功
3. 检查浏览器控制台是否有错误信息
4. 确保所有文件路径都是相对路径

## 更新网站

每次修改文件后：

1. 提交更改到GitHub
2. GitHub Pages会自动重新部署
3. 等待几分钟后刷新页面查看更新
