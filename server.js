const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 设置静态文件目录
app.use(express.static(__dirname));

// 设置路由
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/qa', (req, res) => {
    res.sendFile(path.join(__dirname, 'qa.html'));
});

app.get('/payout', (req, res) => {
    res.sendFile(path.join(__dirname, 'payout.html'));
});

app.get('/join', (req, res) => {
    res.sendFile(path.join(__dirname, 'join.html'));
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器已启动！`);
    console.log(`本地访问地址: http://localhost:${PORT}`);
    console.log(`局域网访问地址: http://你的IP地址:${PORT}`);
    console.log('');
    console.log('可访问的页面:');
    console.log(`- 首页: http://localhost:${PORT}/`);
    console.log(`- Q&A页面: http://localhost:${PORT}/qa`);
    console.log(`- 分红信息: http://localhost:${PORT}/payout`);
    console.log(`- 立即加入: http://localhost:${PORT}/join`);
});
