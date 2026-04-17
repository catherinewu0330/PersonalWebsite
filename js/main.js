/**
 * main.js
 * 處理網頁的互動效果、動畫與表單驗證
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 導覽列捲動效果與漢堡選單
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    // 捲動時改變導覽列樣式
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 漢堡選單切換
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // 切換圖示 (漢堡/叉叉)
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 點擊導覽列連結後自動關閉選單（手機版）
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. 捲動揭示動畫 (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            // 當元素進入畫面視窗內
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // 可選：如果只要播放一次動畫，可以取消觀察
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15, // 元素出現 15% 時觸發
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 3. 表單驗證與模擬送出
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // 防止預設表單提交重新載入頁面
            
            // 取得欄位值
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // 基礎驗證 (HTML5 已經有 required，這裡做額外檢查)
            if (!name || !email || !subject || !message) {
                showFormMessage('請填寫所有必填欄位。', 'error');
                return;
            }
            
            // 簡易 Email 格式檢查
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('請輸入有效的電子信箱格式。', 'error');
                return;
            }
            
            // 模擬送出中狀態
            const submitBtn = this.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>發送中...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // 模擬 API 請求延遲
            setTimeout(() => {
                showFormMessage('訊息已成功送出！我會盡快回覆您。', 'success');
                contactForm.reset(); // 清空表單
                
                // 恢復按鈕狀態
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // 3秒後隱藏訊息
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.className = 'form-message'; // 重設 class
                }, 3000);
            }, 1500);
        });
    }

    // 顯示表單訊息的輔助函數
    function showFormMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
    }
});
