// dark-mode.js

// دالة لتطبيق الوضع المظلم
function applyDarkMode(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    }
}

// دالة لتبديل الوضع
function toggleDarkMode() {
    const isDark = document.body.classList.contains('dark-mode');
    applyDarkMode(!isDark);
}

// دوال التحكم بحجم الخط
function changeFontSize(direction) {
    const body = document.body;
    const currentSize = localStorage.getItem('fontSize') || 'medium';
    const sizes = ['small', 'medium', 'large', 'xlarge'];
    let currentIndex = sizes.indexOf(currentSize);
    
    if (direction === 'increase') {
        currentIndex = Math.min(currentIndex + 1, sizes.length - 1);
    } else if (direction === 'decrease') {
        currentIndex = Math.max(currentIndex - 1, 0);
    } else if (direction === 'reset') {
        currentIndex = 1; // medium
    }
    
    const newSize = sizes[currentIndex];
    
    // إزالة كل الكلاسات القديمة
    sizes.forEach(size => {
        body.classList.remove(`font-${size}`);
    });
    
    // إضافة الكلاس الجديد
    body.classList.add(`font-${newSize}`);
    localStorage.setItem('fontSize', newSize);
    
    // تحديث المؤشر
    updateFontSizeIndicator(newSize);
}

// دالة لتحديث مؤشر حجم الخط
function updateFontSizeIndicator(size) {
    let indicator = document.querySelector('.font-size-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'font-size-indicator';
        document.body.appendChild(indicator);
    }
    
    const sizeNames = {
        'small': 'صغير',
        'medium': 'متوسط',
        'large': 'كبير',
        'xlarge': 'كبير جداً'
    };
    
    indicator.textContent = `حجم الخط: ${sizeNames[size]}`;
    
    // إخفاء المؤشر بعد 3 ثواني
    setTimeout(() => {
        if (indicator) {
            indicator.style.opacity = '0';
            setTimeout(() => {
                if (indicator) indicator.remove();
            }, 300);
        }
    }, 2000);
}

// التحقق من الوضع المحفوظ عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const savedMode = localStorage.getItem('darkMode');
    const savedFontSize = localStorage.getItem('fontSize') || 'medium';
    
    // تطبيق الوضع المحفوظ
    if (savedMode === 'enabled') {
        applyDarkMode(true);
    }
    
    // تطبيق حجم الخط المحفوظ
    if (savedFontSize) {
        document.body.classList.add(`font-${savedFontSize}`);
    }
    
    // إضافة مستمع الحدث لزر التبديل
    const themeSwitch = document.querySelector('.theme-switch');
    if (themeSwitch) {
        themeSwitch.addEventListener('click', toggleDarkMode);
    }
    
    // إضافة مستمعات لأزرار التحكم بالخط
    const increaseBtn = document.getElementById('font-increase');
    const decreaseBtn = document.getElementById('font-decrease');
    const resetBtn = document.getElementById('font-reset');
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => changeFontSize('increase'));
    }
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => changeFontSize('decrease'));
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => changeFontSize('reset'));
    }
});

// تحديث لون شريط العنوان في المتصفحات التي تدعمه
function updateThemeColor() {
    const isDark = document.body.classList.contains('dark-mode');
    const metaThemeColor = document.querySelector("meta[name=theme-color]");
    
    if (metaThemeColor) {
        metaThemeColor.setAttribute("content", isDark ? "#1a1a1a" : "#d4c8b0");
    }
}

// مراقبة تغييرات الوضع
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.attributeName === 'class') {
            updateThemeColor();
        }
    });
});

observer.observe(document.body, { attributes: true });