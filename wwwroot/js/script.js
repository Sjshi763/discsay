// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    
    // 搜索功能
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            performSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    function performSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            // 这里可以添加实际的搜索逻辑
            console.log('搜索:', searchTerm);
            // 模拟搜索效果
            showNotification('正在搜索: ' + searchTerm);
        }
    }
    
    // 导航菜单交互
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            navLinks.forEach(l => l.classList.remove('active'));
            
            // 添加active类到当前链接
            this.classList.add('active');
            
            // 这里可以添加页面切换逻辑
            const linkText = this.textContent;
            console.log('切换到:', linkText);
            showNotification('切换到: ' + linkText);
        });
    });
    
    // 帖子卡片交互
    const postCards = document.querySelectorAll('.post-card');
    postCards.forEach(card => {
        card.addEventListener('click', function() {
            // 这里可以添加跳转到帖子详情页的逻辑
            const title = this.querySelector('.post-title').textContent;
            console.log('查看帖子:', title);
            showNotification('查看帖子: ' + title);
        });
        
        // 添加悬停效果
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // 分页功能
    const pageButtons = document.querySelectorAll('.page-btn:not(.next)');
    const nextButton = document.querySelector('.page-btn.next');
    
    pageButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有active类
            pageButtons.forEach(btn => btn.classList.remove('active'));
            
            // 添加active类到当前按钮
            this.classList.add('active');
            
            const pageNum = this.textContent;
            console.log('切换到第', pageNum, '页');
            showNotification('切换到第 ' + pageNum + ' 页');
        });
    });
    
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            const activeButton = document.querySelector('.page-btn.active');
            if (activeButton) {
                const currentPage = parseInt(activeButton.textContent);
                const nextPage = currentPage + 1;
                
                if (nextPage <= 10) { // 假设总共有10页
                    // 移除当前active类
                    activeButton.classList.remove('active');
                    
                    // 添加active类到下一页
                    const nextButtonElement = document.querySelector('.page-btn:nth-child(' + (nextPage) + ')');
                    if (nextButtonElement) {
                        nextButtonElement.classList.add('active');
                    }
                    
                    console.log('切换到第', nextPage, '页');
                    showNotification('切换到第 ' + nextPage + ' 页');
                } else {
                    showNotification('已经是最后一页了');
                }
            }
        });
    }
    
    // 发布新帖按钮
    const newPostBtn = document.querySelector('.new-post-btn');
    if (newPostBtn) {
        newPostBtn.addEventListener('click', function() {
            console.log('打开新帖发布页面');
            showNotification('打开新帖发布页面');
        });
    }
    
    // 登录和注册按钮
    const loginBtn = document.querySelector('.login-btn');
    const registerBtn = document.querySelector('.register-btn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            console.log('打开登录页面');
            showNotification('打开登录页面');
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            console.log('打开注册页面');
            showNotification('打开注册页面');
        });
    }
    
    // 侧边栏话题链接
    const topicLinks = document.querySelectorAll('.topic-list a');
    topicLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const topic = this.textContent;
            console.log('查看话题:', topic);
            showNotification('查看话题: ' + topic);
        });
    });
    
    // 社交媒体链接
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split(' ')[1].replace('fa-', '');
            console.log('打开', platform, '页面');
            showNotification('打开 ' + platform + ' 页面');
        });
    });
    
    // 页脚链接
    const footerLinks = document.querySelectorAll('.footer-section ul li a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log('打开页面:', linkText);
            showNotification('打开页面: ' + linkText);
        });
    });
    
    // 通知功能
    function showNotification(message) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 显示动画
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // 自动隐藏
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // 响应式菜单切换（移动端）
    function createMobileMenu() {
        const navContainer = document.querySelector('.nav-container');
        const navMenu = document.querySelector('.nav-menu');
        
        // 创建菜单切换按钮
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
        `;
        
        // 插入到logo后面
        navContainer.insertBefore(menuToggle, navMenu);
        
        // 切换菜单显示/隐藏
        menuToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'none' ? 'flex' : 'none';
        });
        
        // 响应式处理
        function handleResize() {
            if (window.innerWidth <= 768) {
                menuToggle.style.display = 'block';
                navMenu.style.display = 'none';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                navMenu.style.padding = '1rem';
                navMenu.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
            } else {
                menuToggle.style.display = 'none';
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'row';
                navMenu.style.position = 'static';
                navMenu.style.padding = '0';
                navMenu.style.boxShadow = 'none';
            }
        }
        
        // 初始检查
        handleResize();
        
        // 监听窗口大小变化
        window.addEventListener('resize', handleResize);
    }
    
    // 初始化移动端菜单
    createMobileMenu();
    
    // 添加滚动效果
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 向下滚动，隐藏导航栏
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // 向上滚动，显示导航栏
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // 添加导航栏过渡效果
    navbar.style.transition = 'transform 0.3s ease';
    
    // 页面加载动画
    function addLoadingAnimation() {
        const elements = document.querySelectorAll('.post-card, .sidebar-section, .footer-section');
        
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    // 初始化加载动画
    addLoadingAnimation();
    
    console.log('DiscSay 论坛首页已加载完成！');
});
