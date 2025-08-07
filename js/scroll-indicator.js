// 滚动指示器管理
class ScrollIndicator {
  constructor() {
    this.indicator = null;
    this.isVisible = true;
    this.scrollThreshold = 100; // 滚动超过100px后隐藏
    this.init();
  }

  init() {
    // 加载滚动指示器组件
    this.loadScrollIndicator();
    
    // 监听滚动事件
    window.addEventListener('scroll', this.handleScroll.bind(this));
    
    // 监听窗口大小变化
    window.addEventListener('resize', this.handleResize.bind(this));
  }

  async loadScrollIndicator() {
    try {
      const response = await fetch('components/scroll-indicator.html');
      const html = await response.text();
      
      // 创建临时容器来解析HTML
      const temp = document.createElement('div');
      temp.innerHTML = html;
      
      // 将滚动指示器添加到页面
      document.body.appendChild(temp.firstElementChild);
      
      // 获取指示器元素
      this.indicator = document.getElementById('scroll-indicator');
      
      // 检查页面高度，如果页面不够长则不显示指示器
      this.checkPageHeight();
      
    } catch (error) {
      console.error('加载滚动指示器失败:', error);
    }
  }

  handleScroll() {
    if (!this.indicator) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > this.scrollThreshold && this.isVisible) {
      this.hide();
    } else if (scrollTop <= this.scrollThreshold && !this.isVisible) {
      this.show();
    }
  }

  handleResize() {
    // 窗口大小变化时重新检查页面高度
    this.checkPageHeight();
  }

  checkPageHeight() {
    if (!this.indicator) return;
    
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    // 如果页面高度小于等于窗口高度的1.5倍，则不显示指示器
    if (documentHeight <= windowHeight * 1.5) {
      this.indicator.style.display = 'none';
    } else {
      this.indicator.style.display = 'flex';
    }
  }

  show() {
    if (this.indicator) {
      this.indicator.classList.remove('hidden');
      this.isVisible = true;
    }
  }

  hide() {
    if (this.indicator) {
      this.indicator.classList.add('hidden');
      this.isVisible = false;
    }
  }

  // 手动控制显示/隐藏
  toggle() {
    if (this.isVisible) {
      this.hide();
    } else {
      this.show();
    }
  }
}

// 页面加载完成后初始化滚动指示器
document.addEventListener('DOMContentLoaded', function() {
  // 延迟初始化，确保页面内容已加载
  setTimeout(() => {
    new ScrollIndicator();
  }, 500);
});

// 导出类，以便其他脚本可以使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScrollIndicator;
}
