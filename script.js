document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const from = this.querySelector('input[type="text"]').value;
        const to = this.querySelectorAll('input[type="text"]')[1].value;
        const phone = this.querySelector('input[type="tel"]').value;
        const tariff = this.querySelector('select').value;
        
        if (!from || !to || !phone || !tariff) {
            alert('Пожалуйста, заполните все поля!');
            return;
        }
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = '✓ Заказ принят!';
            submitBtn.style.background = '#4CAF50';
            submitBtn.style.color = '#fff';
            
            showNotification('Ваш заказ принят! Мы свяжемся с вами в ближайшее время.', 'success');
            
            setTimeout(() => {
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
            }, 3000);
        }, 1500);
    });
}

document.querySelectorAll('.order-btn, .order-btn-header').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const orderSection = document.querySelector('.order-section');
        if (orderSection) {
            const offsetTop = orderSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            setTimeout(() => {
                const firstInput = orderForm.querySelector('input[type="text"]');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 500);
        }
    });
});

function initButtonHandlers() {
    document.querySelectorAll('.activate-btn').forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            showNotification('Акция активирована!', 'success');
        };
    });
}

const appDownloadSectionBtn = document.querySelector('.app-download-section-btn');
if (appDownloadSectionBtn) {
    appDownloadSectionBtn.addEventListener('click', function() {
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

document.querySelectorAll('.app-download-btn-footer').forEach(btn => {
    btn.addEventListener('click', function() {
        const platform = this.querySelector('.download-platform').textContent;
        showNotification(`Ссылка на скачивание для ${platform} будет отправлена на ваш email!`, 'info');
        
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

const corporateBtn = document.querySelector('.corporate-btn');
const corporateModal = document.getElementById('corporateModal');
const corporateForm = document.getElementById('corporateForm');
const corporateSuccess = document.getElementById('corporateSuccess');
const modalClose = document.querySelector('.modal-close');

if (corporateBtn && corporateModal) {
    corporateBtn.addEventListener('click', function() {
        corporateModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            const firstInput = corporateForm.querySelector('input');
            if (firstInput) {
                firstInput.focus();
            }
        }, 300);
    });
}

if (modalClose) {
    modalClose.addEventListener('click', function() {
        closeCorporateModal();
    });
}

if (corporateModal) {
    corporateModal.addEventListener('click', function(e) {
        if (e.target === corporateModal) {
            closeCorporateModal();
        }
    });
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && corporateModal && corporateModal.classList.contains('show')) {
        closeCorporateModal();
    }
});

function closeCorporateModal() {
    if (corporateModal) {
        corporateModal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

if (corporateForm) {
    corporateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('corporateName').value.trim();
        const phone = document.getElementById('corporatePhone').value.trim();
        const message = document.getElementById('corporateMessage').value.trim();
        
        if (!name || name.length < 2) {
            showNotification('Пожалуйста, укажите корректное имя (минимум 2 символа)', 'error');
            return;
        }
        
        if (!phone || phone.length < 10) {
            showNotification('Пожалуйста, укажите корректный номер телефона', 'error');
            return;
        }
        
        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            showNotification('Номер телефона должен содержать минимум 10 цифр', 'error');
            return;
        }
        
        const submitBtn = corporateForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            corporateForm.style.display = 'none';
            corporateSuccess.style.display = 'block';
            
            setTimeout(() => {
                closeCorporateModal();
                corporateForm.reset();
                corporateForm.style.display = 'block';
                corporateSuccess.style.display = 'none';
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 3000);
        }, 1000);
    });
}
const corporatePhoneInput = document.getElementById('corporatePhone');
if (corporatePhoneInput) {
    corporatePhoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '8') {
                value = '7' + value.slice(1);
            }
            if (value[0] !== '7') {
                value = '7' + value;
            }
            let formatted = '+7 (';
            if (value.length > 1) {
                formatted += value.slice(1, 4);
            }
            if (value.length >= 4) {
                formatted += ') ' + value.slice(4, 7);
            }
            if (value.length >= 7) {
                formatted += '-' + value.slice(7, 9);
            }
            if (value.length >= 9) {
                formatted += '-' + value.slice(9, 11);
            }
            e.target.value = formatted;
        }
    });
}

function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const bgColor = type === 'success' ? '#4CAF50' : type === 'info' ? '#2196F3' : type === 'error' ? '#f44336' : '#FFD700';
    const textColor = type === 'success' || type === 'info' || type === 'error' ? '#fff' : '#000';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: ${textColor};
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10001;
        font-size: 16px;
        font-weight: bold;
        max-width: 400px;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

document.querySelectorAll('.tariff-card, .promo-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});
const phoneInput = document.querySelector('input[type="tel"]');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '8') {
                value = '7' + value.slice(1);
            }
            if (value[0] !== '7') {
                value = '7' + value;
            }
            let formatted = '+7 (';
            if (value.length > 1) {
                formatted += value.slice(1, 4);
            }
            if (value.length >= 4) {
                formatted += ') ' + value.slice(4, 7);
            }
            if (value.length >= 7) {
                formatted += '-' + value.slice(7, 9);
            }
            if (value.length >= 9) {
                formatted += '-' + value.slice(9, 11);
            }
            e.target.value = formatted;
        }
    });
}

let lastScroll = 0;
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    }
    
    lastScroll = currentScroll;
});

const burgerMenu = document.getElementById('burgerMenu');
const mainNav = document.getElementById('mainNav');

function closeMenu() {
    if (burgerMenu && mainNav) {
        burgerMenu.classList.remove('active');
        mainNav.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (burgerMenu && mainNav) {
    burgerMenu.addEventListener('click', function(e) {
        e.stopPropagation();
        burgerMenu.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            closeMenu();
        });
    });
    
    document.addEventListener('click', function(e) {
        if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && !burgerMenu.contains(e.target)) {
            closeMenu();
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initButtonHandlers();
        setTimeout(() => {
            showNotification('Добро пожаловать в Городское такси!', 'info');
        }, 1000);
    });
} else {
    initButtonHandlers();
    setTimeout(() => {
        showNotification('Добро пожаловать в Городское такси!', 'info');
    }, 1000);
}

window.addEventListener('load', function() {
    initButtonHandlers();
});

