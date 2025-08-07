// 语言切换功能
class LanguageManager {
  constructor() {
    this.currentLanguage = localStorage.getItem('selectedLanguage') || 'zh';
    this.init();
  }

  init() {
    this.updateLanguageDisplay();
    this.bindEvents();
    
    // 监听导航栏加载完成事件
    this.setupNavbarListener();
  }

  setupNavbarListener() {
    // 监听导航栏容器变化，当导航栏加载完成后重新绑定事件
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
      const observer = new MutationObserver(() => {
        // 导航栏内容发生变化时，重新绑定语言切换事件
        setTimeout(() => {
          this.updateLanguageDisplay();
          this.bindEvents();
        }, 100);
      });
      
      observer.observe(navbarContainer, {
        childList: true,
        subtree: true
      });
    }
  }

  updateLanguageDisplay() {
    const dropdownToggle = document.querySelector('#languageDropdown');
    if (dropdownToggle) {
      const languageTexts = {
        zh: '🇨🇳 中文',
        en: '🇺🇸 English',
        ar: '🇸🇦 العربية',
        id: '🇮🇩 Bahasa Indonesia',
        hi: '🇮🇳 हिन्दी'
      };
      dropdownToggle.innerHTML = languageTexts[this.currentLanguage] || languageTexts.zh;
    }
  }

  bindEvents() {
    // 移除之前的事件监听器，避免重复绑定
    const languageItems = document.querySelectorAll('[data-lang]');
    languageItems.forEach(item => {
      // 移除旧的事件监听器
      item.removeEventListener('click', this.handleLanguageClick);
      // 添加新的事件监听器
      item.addEventListener('click', this.handleLanguageClick.bind(this));
    });
  }

  handleLanguageClick(e) {
    e.preventDefault();
    const lang = e.currentTarget.getAttribute('data-lang');
    this.switchLanguage(lang);
  }

  switchLanguage(language) {
    this.currentLanguage = language;
    localStorage.setItem('selectedLanguage', language);
    
    // 更新显示
    this.updateLanguageDisplay();
    
    // 更新下拉菜单的激活状态
    const languageItems = document.querySelectorAll('[data-lang]');
    languageItems.forEach(item => {
      if (item.getAttribute('data-lang') === language) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 触发自定义事件，通知其他组件语言已改变
    const event = new CustomEvent('languageChanged', {
      detail: { language: language }
    });
    document.dispatchEvent(event);

    // 显示切换提示
    this.showNotification(`语言已切换到 ${this.getLanguageName(language)}`);
  }

  getLanguageName(language) {
    const names = {
      zh: '中文',
      en: 'English',
      ar: 'العربية',
      id: 'Bahasa Indonesia',
      hi: 'हिन्दी'
    };
    return names[language] || '中文';
  }

  showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed';
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 200px;';
    notification.textContent = message;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  new LanguageManager();
}); 