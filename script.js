// تفعيل الوضع الليلي
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// تحريك الأرقام (الإحصائيات)
function animateNumbers() {
    const ageStat = document.getElementById('ageStat');
    const subsStat = document.getElementById('subsStat');
    const projectsStat = document.getElementById('projectsStat');

    // هنا بتحدد القيم النهائية (عدلها على حسب بياناتك)
    const targets = {
        age: 17,
        subs: 10500,
        projects: 12
    };

    // تحويل رقم المشتركين لصيغة K
    function formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    // تشغيل الأنيميشن
    let currentAge = 0;
    let currentSubs = 0;
    let currentProjects = 0;

    const duration = 2000; // 2 ثواني
    const interval = 20; // تحديث كل 20ms
    const steps = duration / interval;

    const ageStep = targets.age / steps;
    const subsStep = targets.subs / steps;
    const projectsStep = targets.projects / steps;

    const timer = setInterval(() => {
        currentAge += ageStep;
        currentSubs += subsStep;
        currentProjects += projectsStep;

        if (currentAge >= targets.age) {
            ageStat.textContent = targets.age;
        } else {
            ageStat.textContent = Math.floor(currentAge);
        }

        if (currentSubs >= targets.subs) {
            subsStat.textContent = formatNumber(targets.subs);
        } else {
            subsStat.textContent = formatNumber(Math.floor(currentSubs));
        }

        if (currentProjects >= targets.projects) {
            projectsStat.textContent = targets.projects;
        } else {
            projectsStat.textContent = Math.floor(currentProjects);
        }

        if (currentAge >= targets.age && currentSubs >= targets.subs && currentProjects >= targets.projects) {
            clearInterval(timer);
        }
    }, interval);
}

// شغّل الأنيميشن لما الصفحة تتحمل
window.addEventListener('load', animateNumbers);

// إضافة تأخير لبطاقات التواصل (للتأثير)
const socialCards = document.querySelectorAll('.social-card');
socialCards.forEach((card, index) => {
    card.style.animationDelay = `${0.3 + (index * 0.1)}s`;
});

// تحديث تاريخ الفوتر تلقائياً
const footerYear = new Date().getFullYear();
document.querySelector('footer p').innerHTML = `© ${footerYear} عالم عادل الرقمي. كل الحقوق محفوظة.`;