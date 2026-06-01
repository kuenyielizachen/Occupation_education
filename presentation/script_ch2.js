// Slide Deck Navigation Logic for Chapter 2
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const subNavContainer = document.getElementById('sub-nav-container');

let currentSlideIdx = 0;
const totalSlides = slides.length;

// Section index mapping for Chapter 2
const sections = [
    { label: "📌 第一節：職業訓練政策", start: 0, end: 12 },
    { label: "📊 第二節：職能基準發展", start: 13, end: 24 },
    { label: "⚖️ 第三節：職業證照檢定", start: 25, end: 30 },
    { label: "🏫 教學與總結", start: 31, end: 32 }
];

// Curated short titles for Chapter 2 navigation
const slideShortTitles = [
    "封面", "師培導論", "章節地圖", "職訓法之範疇", "職訓四大類型", "職訓歷史變遷", "臺灣就業通", "勞動力發展署", "五大分署架構", "青年職訓計畫", "雙軌產學訓練", "失業者與長照", "第一節小結",
    "職能基準OCS", "行為指標內涵", "職能推動要點", "品質認證指標", "ADDIE教學設計", "職能底稿建立", "專家審查定稿", "工作說明書修訂", "課程規劃DIY", "能力評估DIY", "科大產學學程", "第二節小結",
    "職業證照制度", "維護公共安全", "三大證照類型", "技術士證效用", "國際接軌AI", "全國技能競賽",
    "身障組與展能節", "結語與終極思辨"
];

function updateSubNav() {
    if (!subNavContainer) return;
    subNavContainer.innerHTML = '';
    
    const currentSection = sections.find(sec => currentSlideIdx >= sec.start && currentSlideIdx <= sec.end);
    if (!currentSection) return;
    
    for (let i = currentSection.start; i <= currentSection.end; i++) {
        const title = slideShortTitles[i] || `頁 ${i + 1}`;
        const pill = document.createElement('button');
        pill.className = 'sub-nav-pill' + (i === currentSlideIdx ? ' active' : '');
        pill.innerHTML = `<span style="font-size: 0.8rem; opacity: 0.8; margin-right: 4px;">${i + 1}</span>${title}`;
        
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
    slides.forEach((slide, idx) => {
        if (idx === currentSlideIdx) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    prevBtn.disabled = currentSlideIdx === 0;
    nextBtn.disabled = currentSlideIdx === totalSlides - 1;

    const progressPercent = (currentSlideIdx / (totalSlides - 1)) * 100;
    progressBar.style.width = `${progressPercent}%`;

    const padIdx = String(currentSlideIdx + 1).padStart(2, '0');
    const padTotal = String(totalSlides).padStart(2, '0');
    slideCounter.textContent = `${padIdx} / ${padTotal}`;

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

const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
sectionNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetSlide = parseInt(btn.getAttribute('data-target-slide'), 10);
        currentSlideIdx = targetSlide;
        updateSlideView();
    });
});

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

updateSlideView();


// ==========================================================================
// INTERACTIVE COMPONENT: 《職業訓練法》四大職訓類型對接
// ==========================================================================
const trainInfo = {
    p1: {
        title: "🌱 1. 養成訓練 (Introductory Training)",
        color: "var(--accent-indigo)",
        desc: "<strong>培訓對象：</strong> 對年滿 15 歲以上或國民中學畢業之國民，所實施之有系統之<strong>職前訓練</strong>。<br><br><strong>培訓意義：</strong> 提供沒有工作經驗或欲打下基礎專業知能的社會新鮮人、國中分流生。著重從零開始的基礎術科操作與工作安全灌輸。<br><br><strong>體育實務連結：</strong> 連鎖健身房或救生聯盟開辦的「基礎體適能指導員」養成培訓班。招收年滿 15 歲有志投入運動指導的青年，進行解剖學、基本心肺與阻力指導的基礎養成，結訓即對接初階證照考照。"
    },
    p2: {
        title: "⚙️ 2. 技術生訓練 (Apprentice Training)",
        color: "var(--accent-purple)",
        desc: "<strong>培訓對象：</strong> 事業機構為培養其<strong>基層技術人力</strong>，招收 15 歲以上或國中畢業之國民實施之訓練。<br><br><strong>培訓意義：</strong> 類似「業界師徒制」，事業機構與技術生簽訂技術生契約，報請主管機關備查，並支付生活津貼。訓練期間比照勞基法安全保障，是建教班在勞動部職訓的延伸法源。<br><br><strong>體育實務連結：</strong> 連鎖羽球館、高爾夫球場與技術學校合作招收「球場運營技術生」。學生在高爾夫球場擔任技術助理，在職業教練帶領下，一邊磨練球場實務維護與球具管理，一邊取得固定生活津貼津助生活。"
    },
    p3: {
        title: "📈 3. 進修訓練 (In-service Training)",
        color: "var(--accent-emerald)",
        desc: "<strong>培訓對象：</strong> 為增進<strong>在職技術員工</strong>專業技能與知識，以提高勞動生產力所實施之訓練。<br><br><strong>培訓意義：</strong> 鎖定「在職勞工」，補助勞工 80%-100% 訓練費用（例如三年七萬產業人才投資方案），激發勞工自主學習，協助產業技術升級，避免技能老化。<br><br><strong>體育實務連結：</strong> 專為在職運動防護員或體育教師開辦的「AI智慧動作檢測與功能性重訓進修班」。教師利用週六日參加培訓，引進最新科技運動防護大數據，直接提高學校代表隊的組訓與保護效能。"
    },
    p4: {
        title: "🔄 4. 轉業訓練 (Retraining for Career Change)",
        color: "var(--accent-rose)",
        desc: "<strong>培訓對象：</strong> 為<strong>職業轉換者</strong>獲得轉業所需之工作技能與知識，所實施之職業訓練。<br><br><strong>培訓意義：</strong> 專為失業者、被動性結構失業或主動轉業民眾開辦。結合就業保險金，提供受訓期間的生活津貼補助，免除後顧之憂，快速輔導考照並轉介留用。<br><br><strong>體育實務連結：</strong> <strong>退役選手轉軌的最佳捷徑！</strong> 專為「退役競技選手」開辦的「運動健康管理師與運動行銷專員轉業訓練班」。提供六個月密集免費培訓，補助生活費，引導選手將賽場技術成功轉化為市場行銷與管理職能，順利轉業！"
    }
};

function selectTraining(type) {
    const info = trainInfo[type];
    const detailsDiv = document.getElementById('train-details-box');
    const title = document.getElementById('train-title');
    const desc = document.getElementById('train-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 職能導向課程設計與 ADDIE 系統化教學模型
// ==========================================================================
const addieInfo = {
    analysis: {
        title: "🔍 A. 分析階段 (Analysis) - 職能依據與需求",
        color: "var(--accent-indigo)",
        desc: "<strong>核心任務：</strong> 進行產業與勞動力市場需求分析，確立關鍵人才缺口，並引用勞動部 iCAP 職能平臺之職能基準（OCS）作為課程地圖開發之法定底稿依據。<br><br><strong>體育課程開發：</strong> 規劃「運動防護員助理」學程前，先分析全台物理治療所與運動訓練中心之助理職缺，確認核心工作任務（如貼紮包紮、儀器清潔、患者掛號登記）。"
    },
    design: {
        title: "📐 D. 設計階段 (Design) - 目標設定與內容規劃",
        color: "var(--accent-purple)",
        desc: "<strong>核心任務：</strong> 依據分析階段之职能內涵與工作產出，訂定具體、可評量的教學與訓練目標，並規劃循序漸進的課程內容大綱與單元進度。<br><br><strong>體育課程開發：</strong> 設計「運動傷害預防」單元，明確訂定學生在修畢後，必須能在 3 分鐘內獨自完成踝關節標準預防性貼紮，並正確解釋解剖學關節構造。"
    },
    development: {
        title: "⚙️ D. 發展階段 (Development) - 教材教法與教學資源",
        color: "var(--accent-emerald)",
        desc: "<strong>核心任務：</strong> 選定適切的教學方法（實作、練習、展演或企業見習），開發高質量的教學補充教材、講義，並準備對應的儀器設備與教學資源共享平臺。<br><br><strong>體育課程開發：</strong> 購置高規格白貼、防護沙包、解剖關節骨骼模型，並錄製標準防護包紮的 4K 示範影音教材，上傳至雲端數位服務平臺，方便學生行動學習。"
    },
    implementation: {
        title: "🚀 I. 實施階段 (Implementation) - 課程執行與品質控管",
        color: "var(--accent-rose)",
        desc: "<strong>核心任務：</strong> 開班授課並落實實際教學，嚴格紀錄學員出席率、講師授課滿意度及保存實習手冊等實際辦理證據，確保實施之教學品質合規。<br><br><strong>體育課程開發：</strong> 安排學生赴合作之運動工作室進行 80 小時的現場防護實務見習，實務教練擔任職場導師督導，實習處定期派員實地訪視考核。"
    },
    evaluation: {
        title: "🏆 E. 評估階段 (Evaluation) - 學習成果與監控回饋",
        color: "var(--accent-cyan)",
        desc: "<strong>核心任務：</strong> 採取多元學習評量方式（實作檢定、專題簡報、紙筆測驗），針對學生的行為指標進行嚴格檢測，並規劃自我監控與課程成效回饋修正機制。<br><br><strong>體育課程開發：</strong> 術科實作考試佔 60%（現場操作貼紮並計時），筆試 40%。收集實習廠商的回饋問卷，據以修訂下一學年度的課程地圖，形成閉環優化。"
    }
};

function selectAddie(type) {
    const info = addieInfo[type];
    const detailsDiv = document.getElementById('addie-details-box');
    const title = document.getElementById('addie-title');
    const desc = document.getElementById('addie-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 臺灣國家職業證照三大核心大類
// ==========================================================================
const compInfo = {
    licence1: {
        title: "💼 一、考試院專門職業及技術人員證書",
        color: "var(--accent-indigo)",
        desc: "<strong>特徵與項數：</strong> 由國家考試院主辦之高等/普通考試核發，目前計有 <strong>76 項</strong>。如律師、建築師、各科技師、醫師、護理師、物理治療師及社會工作師等。<br><br><strong>法定保障效力：</strong> <strong>最高規格的法治保障！</strong> 法律嚴格明定「從業人員執行職務所必須具備」。「無證照者絕對禁絕執業」，否則將處以重罰甚至刑事責任，代表著個人的崇高地位與專業地位。<br><br><strong>體育師培連結：</strong> 與健康體育相關的「物理治療師」證書。運動員在退役後若欲開設精準主動復健機構，必須聘任持有此執業證書的物理治療師，方能合規營運。"
    },
    licence2: {
        title: "🛠️ 二、勞動部技術士證 (技能檢定體系)",
        color: "var(--accent-emerald)",
        desc: "<strong>特徵與項數：</strong> 勞動力發展署技能檢定中心主辦，開辦 <strong>140 個職類</strong>。分甲、乙、丙、單一級。累計核發達 901 萬張。<br><br><strong>法定保障效力：</strong> 其中 51 項職類（如冷凍空調、中餐烹調、美容、保母）屬於法令明定執業必須具備；17 項屬於行業應置一定比率（人數）人員（如食品技師比例）；其餘則為產業優先聘用或加薪優待。<br><br><strong>體育師培連結：</strong> 「中餐烹調（丙級）」對體育班學生的職涯彈性非常有助益，許多退役選手走向精緻體育膳食、健康餐盒創業，這張技術士證是基本的法規通行證。"
    },
    licence3: {
        title: "🏛️ 三、行政院各部會行總處署核發證照",
        color: "var(--accent-purple)",
        desc: "<strong>特徵與項數：</strong> 依據法規由各專業主管部會核發，計有 <strong>186 項</strong>。如交通部之一等船長適任證書、教育部之教師證書、體育署之專任運動教練證書等。<br><br><strong>法定保障效力：</strong> 其中高達 144 項為「執業所必須具備」；5 項為應置一定比率人員；28 項為產業優先聘用。<br><br><strong>體育師培連結：</strong> <strong>體育教師與專任教練的生命線！</strong> 教育部核發之「中等學校教師證書」及體育署核發之「專任運動教練證書」皆隸屬此類法定大證，代表著國家對健體教育專業的終身信賴與資格保障。"
    }
};

function selectComp(type) {
    const info = compInfo[type];
    const detailsDiv = document.getElementById('comp-details-box');
    const title = document.getElementById('comp-title');
    const desc = document.getElementById('comp-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}
