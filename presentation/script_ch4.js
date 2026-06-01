// Slide Deck Navigation Logic for Chapter 4
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const subNavContainer = document.getElementById('sub-nav-container');

let currentSlideIdx = 0;
const totalSlides = slides.length;

// Section index mapping
const sections = [
    { label: "📌 導言與發展", start: 0, end: 12 },
    { label: "📊 第二節：建教合作", start: 13, end: 24 },
    { label: "⚙️ 第三節：實用技能", start: 25, end: 30 },
    { label: "🏫 教學與總結", start: 31, end: 32 }
];

// Elegant hand-curated short titles for high-density navigation
const slideShortTitles = [
    "封面", "師培導論", "章節地圖", "技職發展史", "分流十年軌跡", "傳奇八大省工商", "高級中等教育法", "15大專業群科", "少子化招生海嘯", "特色招生甄選", "統測考試架構", "多元升學管道", "第一節小結",
    "建教理論基石", "建教五大價值", "臺灣建教沿革", "建教產業轉型", "建教學生急凍", "建教生保障法", "建教生三權益", "輪調式建教班", "階梯式建教班", "實習式建教班", "體育建教展望", "第二節小結",
    "國中技藝教育", "技藝實施方式", "消除標籤化設計", "實用技能免學費", "實用職涯體驗", "第三節小結",
    "中學教案設計", "結語與終極思辨"
];

function updateSubNav() {
    if (!subNavContainer) return;
    subNavContainer.innerHTML = '';
    
    // Find current active section
    const currentSection = sections.find(sec => currentSlideIdx >= sec.start && currentSlideIdx <= sec.end);
    if (!currentSection) return;
    
    for (let i = currentSection.start; i <= currentSection.end; i++) {
        const title = slideShortTitles[i] || `頁 ${i + 1}`;
        const pill = document.createElement('button');
        pill.className = 'sub-nav-pill' + (i === currentSlideIdx ? ' active' : '');
        pill.innerHTML = `<span style="font-size: 0.8rem; opacity: 0.8; margin-right: 4px;">${i + 1}</span>${title}`;
        
        // Full title on hover
        const slide = slides[i];
        if (slide) {
            const fullTitleEl = slide.querySelector('.slide-title') || slide.querySelector('.cover-title');
            if (fullTitleEl) {
                pill.title = fullTitleEl.textContent.trim();
            }
        }
        
        pill.addEventListener('click', () => {
            currentSlideIdx = i;
            updateSlideView();
        });
        
        subNavContainer.appendChild(pill);
    }
}

function updateSlideView() {
    // Switch active slide
    slides.forEach((slide, idx) => {
        if (idx === currentSlideIdx) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    // Update navigation button states
    prevBtn.disabled = currentSlideIdx === 0;
    nextBtn.disabled = currentSlideIdx === totalSlides - 1;

    // Update progress bar
    const progressPercent = (currentSlideIdx / (totalSlides - 1)) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Update slide counter text
    const padIdx = String(currentSlideIdx + 1).padStart(2, '0');
    const padTotal = String(totalSlides).padStart(2, '0');
    slideCounter.textContent = `${padIdx} / ${padTotal}`;

    // Update active state in Section Navigation (快速分頁高亮同步)
    const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
    sectionNavBtns.forEach(btn => btn.classList.remove('active'));
    
    if (currentSlideIdx >= 0 && currentSlideIdx <= 12) {
        document.querySelector('.section-nav-btn[data-target-slide="0"]').classList.add('active');
    } else if (currentSlideIdx >= 13 && currentSlideIdx <= 24) {
        document.querySelector('.section-nav-btn[data-target-slide="13"]').classList.add('active');
    } else if (currentSlideIdx >= 25 && currentSlideIdx <= 30) {
        document.querySelector('.section-nav-btn[data-target-slide="25"]').classList.add('active');
    } else if (currentSlideIdx >= 31 && currentSlideIdx <= 32) {
        document.querySelector('.section-nav-btn[data-target-slide="31"]').classList.add('active');
    }

    // Update the dynamic page pills
    updateSubNav();
}

function nextSlide() {
    if (currentSlideIdx < totalSlides - 1) {
        currentSlideIdx++;
        updateSlideView();
    }
}

function prevSlide() {
    if (currentSlideIdx > 0) {
        currentSlideIdx--;
        updateSlideView();
    }
}

// Click listener for Section Navigation buttons
const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
sectionNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetSlide = parseInt(btn.getAttribute('data-target-slide'), 10);
        currentSlideIdx = targetSlide;
        updateSlideView();
    });
});

// Event Listeners for Nav Buttons
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

// Init slide view
updateSlideView();


// ==========================================================================
// INTERACTIVE COMPONENT: 統測多元升學管道 (登記分發 / 甄選入學 / 技優甄審)
// ==========================================================================
const pathwayTabs = document.querySelectorAll('.pathway-tab');
const pathwayContents = document.querySelectorAll('.pathway-content');

pathwayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetType = tab.getAttribute('data-type');
        
        pathwayTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        pathwayContents.forEach(content => {
            if (content.id === `pathway-${targetType}`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    });
});


// ==========================================================================
// INTERACTIVE COMPONENT: 建教合作三大模式 (輪調式 / 階梯式 / 實習式)
// ==========================================================================
const coopInfo = {
    rotation: {
        title: "🔄 輪調式建教合作 (Rotational Mode)",
        color: "var(--accent-indigo)",
        desc: "<strong>運作核心：</strong>以兩班為單位實施輪調，一班在校上課，另一班在建教合作機構實習。教育部規定以<strong>「三三輪調」 (每3個月輪替)</strong> 為原則，占建教生總數高達 <strong>79.1%</strong>，為最主力模式。<br><br><strong>體育實務案例：</strong> 連鎖運動俱樂部、兒童體能中心與技術型高中合作。學生每三個月輪替，三個月在校學習解剖、運動心理，另三個月到健身中心擔任助理教練。實務上能有效平衡學生學習與企業基層勞務需求。<br><br><strong>重要考量點：</strong> 部分廠商積極爭取「六六輪調」以求穩定生產力，但學界認為六個月會使學生脫離學校生活過久，三三輪調仍是保障學習完整性的平衡點。"
    },
    ladder: {
        title: "🪜 階梯式建教合作 (Ladder Mode)",
        color: "var(--accent-emerald)",
        desc: "<strong>運作核心：</strong>一、二年級在校接受基礎及專業學科教育，三年級整年赴建教合作機構接受職場技能實訓。此時學生身心發育與專業技能均較成熟，實習效果極佳，屬<strong>值得推薦的精實模式</strong>。<br><br><strong>體育實務案例：</strong> 運動防護與健康管理專科班。高一高二在學校類產線中心實施防護包紮、等速肌力測評演練；高三全年在簽約合作之防護復健工作室或運動訓練中心實習，直接對接業界一線指導，畢業即留用。<br><br><strong>主要劣勢：</strong> 因一、二年級在校內，學生無法像輪調式一邊取得廠家生活津貼，對部分清寒弱勢生家庭而言，招生吸引力與即時資金挹注較弱。"
    },
    internship: {
        title: "💼 實習式建教合作 (Internship Mode)",
        color: "var(--accent-purple)",
        desc: "<strong>運作核心：</strong>在不調整學校課程架構的前提下，利用寒暑假或學期中（通常高三下學期抽離6-8週）赴建教合作機構實習。常用於<strong>產學攜手合作計畫</strong>專班的實務媒合對接。<br><br><strong>體育實務案例：</strong> 體育高中運動休閒學程與大型連鎖度假村或運動探險營隊合作。學生在寒暑假期間，整班抽出擔任滑雪教練助教、夏令營戶外指導員。實習時間短促集中，著重於大型運動專案與活動運營的即戰力實踐。<br><br><strong>主要特質：</strong> 彈性度高、對既有課表變動最小，但相對較難深入進行長週期的崗位輪調與長期技術磨鍊。"
    }
};

function selectCoopMode(type) {
    const info = coopInfo[type];
    const detailsDiv = document.getElementById('coop-details-box');
    const title = document.getElementById('coop-title');
    const desc = document.getElementById('coop-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}
