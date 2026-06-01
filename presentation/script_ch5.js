// Slide Deck Navigation Logic for Chapter 5
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const subNavContainer = document.getElementById('sub-nav-container');

let currentSlideIdx = 0;
const totalSlides = slides.length;

// Section index mapping for Chapter 5
const sections = [
    { label: "📌 第一節：課程與創新", start: 0, end: 12 },
    { label: "📊 第二節：行政與組織", start: 13, end: 24 },
    { label: "⚙️ 第三節：技專轉型變革", start: 25, end: 30 },
    { label: "🏫 教學與總結", start: 31, end: 32 }
];

// Elegant hand-curated short titles for high-density navigation (Chapter 5)
const slideShortTitles = [
    "封面", "師培導論", "章節地圖", "沿革：日治至1951", "沿革：單位行業", "沿革：群集課程", "沿革：能力本位", "沿革：暫行綱要", "108課綱理念", "技高課程架構", "專業與實習科目", "多元選修開課", "專題實作定位",
    "行政體系地圖", "教育部技職司", "國教署業務", "地方教育局處", "學校設立法源", "校長遴選任期", "一級行政處室", "二級處室組別", "台中高工組織", "教學研究會", "校務會議組成", "第二節小結",
    "專科與科大演進", "校院數消長", "少子化退場潮", "學術期刊糾正", "技術及職業教育法", "再造與深耕政策",
    "體育與技職融合教案", "結語與終極思辨"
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
// INTERACTIVE COMPONENT: 技能領域發展兩大模式 & 選修模式
// ==========================================================================
const skillsInfo = {
    mode1: {
        title: "⚙️ 技能領域發展模式一 (適用大群集)",
        color: "var(--accent-indigo)",
        desc: "<strong>運作特徵：</strong>適用於科別屬性與職業相關程度高，且群中各科之間有明確小群集者。如<strong>電機與電子群、機械群、農業群</strong>。<br><br><strong>機制解析：</strong>以職能分析為基礎，從職業分類典引導形成群中群之技能組合。以電機與電子群為例，資訊科與電子科共同修習「晶片設計」與「微電腦應用」技能領域，而控制科與電機科共同修習「自動控制」與「電機工程」技能領域，具有高度結構化的專業分流。<br><br><strong>體育教學連結：</strong> 體育高職的健康管理群科若採用模式一，可與物理治療、運動防護做強烈對應，學生能精準分流至運動防護技能模組或健康體能評測模組，培植具備專業技術深度之防護助理人才。"
    },
    mode2: {
        title: "⚓ 技能領域發展模式二 (適用少科別/高分殊群)",
        color: "var(--accent-emerald)",
        desc: "<strong>運作特徵：</strong>適用於群內所屬科別少，或彼此間對應的職類相關程度較弱者。如<strong>外語群、餐旅群、水產群、海事群</strong>。<br><br><strong>機制解析：</strong>群內科別間分殊性大，不易找到共通對應之職業項目，且群內多半僅有二個科別。因此，技能領域發展係以<strong>該群各科之核心基礎技能</strong>為主，不強制做細部跨科分流，而是著重於共同的實務基本功（如餐飲管理與觀光事業之共同餐旅基礎實習）。<br><br><strong>體育教學連結：</strong> 體育運動學程之技能領域通常採取模式二。由於運動休閒與競技運動分殊性大，在技能領域上以「基礎肌耐力運動指導」、「基礎活動安全維護」等大方向核心實作技能為主，保障學生掌握廣泛的體育休閒從業能力。"
    },
    elective: {
        title: "🏫 108課綱選修開課三大彈性軌道",
        color: "var(--accent-purple)",
        desc: "<strong>運作特徵：</strong>學校開設選修總學分數應達學生應修習學分數之 <strong>1.2-1.5 倍</strong>，打破班級壁壘。<br><br><strong>開課方式：</strong><br>- <strong>同科跨班：</strong> 培植學生專精能力，專攻該科之頂尖技術。<br>- <strong>同群跨科：</strong> 培植多元能力，如電機科學生選修資訊科之單晶片微處理機實習，成就多元專業。<br>- <strong>同校跨群：</strong> 培植跨域整合能力，如機械科學生選修商管群之電子商務，打造能製造亦能行銷的跨域達人！<br><br><strong>體育教育應用：</strong> 體育高職生可善用「同校跨群」選修商管群之社群行銷課程，學習如何經營「個人體育教練品牌」；或「同群跨科」選修餐飲科之運動營養調配課程，創造極具競爭力的跨域就業優勢！"
    }
};

function selectSkillsMode(type) {
    const info = skillsInfo[type];
    const detailsDiv = document.getElementById('skills-details-box');
    const title = document.getElementById('skills-title');
    const desc = document.getElementById('skills-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 技術型高中一級行政組織與體育教學支援
// ==========================================================================
const officeInfo = {
    academic: {
        title: "📖 教務處 (Office of Academic Affairs)",
        color: "var(--accent-indigo)",
        desc: "<strong>核心職掌：</strong> 負責課程編排、註冊招生、教學設備及實驗研究。設有教學、註冊、設備、課務等組。<br><br><strong>師資培育與體育班對接：</strong><br>1. <strong>學分抵免與補課機制：</strong> 體育班選手學生經常需要出外參加全國賽（如全中運），教務處必須依據教育部規定，協助安排公假期間之課業輔導與彈性學習補課計畫。<br>2. <strong>體育特色選修：</strong> 協助體育教師於「校訂選修課程」中增設「運動貼紮實務」或「戶外探索」，教務處給予課表彈性與開課名額審核支援。<br>3. <strong>跨群科開課：</strong> 統籌同群跨科或同校跨群之體育選修課，讓一般群科學生也能選修體適能指導課。"
    },
    student: {
        title: "🏃 學生事務處 (Office of Student Affairs)",
        color: "var(--accent-rose)",
        desc: "<strong>核心職掌：</strong> 負責學生生活輔導、訓育活動、社團活動、衛生保健及<strong>體育活動</strong>。下設生活輔導組、體育組、衛生組。<br><br><strong>師資培育與體育班對接：</strong><br>1. <strong>體育組的直接管轄：</strong> 學務處下設的<strong class='highlight-yellow'>「體育組」</strong>是學校所有運動代表隊、體育班術科教練、專任運動教練的直屬行政支援與考評單位。體育教師的組訓計畫、比賽公假簽核皆在此處理。<br>2. <strong>衛生組與健康中心：</strong> 體育生訓練受傷時的第一時間緊急醫療處置，由衛生組管轄之健康中心護理師給予支援，並與體育組協同防護。<br>3. <strong>品德與生活輔導：</strong> 協助引導代表隊學生維持優良之生活紀律與運動員道德精神，防範運動霸凌與操行偏差。"
    },
    general: {
        title: "🏫 總務處 (Office of General Affairs)",
        color: "var(--accent-amber)",
        desc: "<strong>核心職掌：</strong> 負責文書處理、庶務管理、出納收支與校產維護。下設文書組、庶務組、出納組。<br><br><strong>師資培育與體育班對接：</strong><br>1. <strong>運動場地與器材維護：</strong> 體育館、跑道、重訓室等設施設備，是體育班學生術科訓練的命脈。總務處庶務組負責場館修繕、新購器材招標採購，是體育教練最強大的後勤大腦。<br>2. <strong>保險與參賽經費核銷：</strong> 體育組帶隊參賽的交通費、住宿膳雜費，以及選手平安保險，皆由總務處出納組辦理款項核撥與經費決算。<br>3. <strong>綠色低碳校園建設：</strong> 與體育教師合作，規劃符合節能減碳與安全無障礙的綠色運動環境。"
    },
    practice: {
        title: "🛠️ 實習處 (Office of Practical Training) - 技高專屬",
        color: "var(--accent-emerald)",
        desc: "<strong>核心職掌：</strong> 技術型高中<strong>特設之一級行政處室</strong>！負責學生實習安全、就業輔導、技能檢定及建教合作。下設實習組、就業輔導組、技能檢定組。<br><br><strong>師資培育與體育班對接：</strong><br>1. <strong>運動證照檢定輔導：</strong> 實習處技能檢定組統籌全校證照考試。體育組可透過實習處，輔導體育生考取「救生員證」、「國民體適能指導員」或「C級裁判教練證」，將其納入實習處的輔導成效。<br>2. <strong>運動休閒產學攜手：</strong> 就業輔導組可對接大型連鎖健身企業、運動休閒品牌，為體育班轉型學生安排企業實習，暢通「畢業即就業」渠道。<br>3. <strong>實習場所安全規範：</strong> 協助體育班訓練場地比照工業類科實習工廠，訂定嚴格的「安全防護守則」並實施防災演練。"
    },
    guidance: {
        title: "🧠 輔導室 / 圖書館 (Guidance & Library)",
        color: "var(--accent-purple)",
        desc: "<strong>核心職掌：</strong> 輔導室負責學生心理諮商、生涯規劃與學習適應；圖書館負責資訊媒體與讀者服務。<br><br><strong>師資培育與體育班對接：</strong><br>1. <strong>體育生的生涯轉軌輔導：</strong> 當選手遭遇嚴重運動創傷（如十字韌帶斷裂）必須終止競技生涯時，輔導室的心理諮商與生涯規劃測評（如 Holland 興趣測驗）是協助學生走出陰霾、順利轉軌至技高其他專業科別的最關鍵防線。<br>2. <strong>圖書館大數據支援：</strong> 體育教師在指導「專題實作」時，可利用圖書館之資訊媒體組，教導學生檢索運動科學文獻（如 PubMed、華藝資料庫），充實體育生之學術探究素養。<br>3. <strong>原住民與特殊學生關懷：</strong> 技高體育班常有較多原住民學生，輔導室可提供專屬獎助學金申辦與生活文化適應輔導。"
    }
};

function selectOffice(type) {
    const info = officeInfo[type];
    const detailsDiv = document.getElementById('office-details-box');
    const title = document.getElementById('office-title');
    const desc = document.getElementById('office-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 技職專法《技術及職業教育法》四大核心條文
// ==========================================================================
const lawInfo = {
    advisory: {
        title: "📜 第4條：行政院定期召開審議會與發布《政策綱領》",
        color: "var(--accent-indigo)",
        desc: "<strong>條文精髓：</strong> 行政院定期召開技職教育審議會，每二年檢討並公告<strong>《技術及職業教育政策綱領》</strong>，建立宏觀技職發展政策藍圖，引導部會整合。<br><br><strong>師培思維與應用：</strong><br>1. <strong>跨部會橫向連結：</strong> 打破教育部的單一框架，將勞動部（技能檢定）、經濟部（產學鏈結）及內政部共同納入政策統整。這意味著體育運動產業（如體育署管轄之健身指導員與勞動部之檢定）能取得更高層級的跨部會法源定位。<br>2. <strong>引導學校本位發展：</strong> 政策綱領強調「適性揚才」，為技術高中提供開設運動健康休閒學程、結合地方觀光資源的政策綠燈。"
    },
    incentive: {
        title: "💼 第12-14條：實習課程與產業獎勵機制",
        color: "var(--accent-emerald)",
        desc: "<strong>條文精髓：</strong> 規範校外實習課程實施方式、學分採計；明定對長期提供優質實習名額且留用比率高之合作機構，以及派遣大量員工投入實務教學之企業，政府應給予<strong>公開獎勵與補助</strong>。<br><br><strong>師培思維與應用：</strong><br>1. <strong>實習保障法律化：</strong> 校外實習不再只是私下協定，而是必須簽訂正式契約，保障學生的勞動條件與人身安全。體育教師在輔導休閒科學生赴高爾夫球場、健身房實習時，有了專法的堅實靠山。<br>2. <strong>業界名師協同教學：</strong> 學校可大膽聘請知名國家級運動教練、奧運奪牌選手或連鎖健身集團執行長進入校園，協同講授運動管理，其薪資與評鑑機制獲得法條強力背書。"
    },
    articulation: {
        title: "🎯 第18-19條：課程銜接與實務優先招生管道",
        color: "var(--accent-purple)",
        desc: "<strong>條文精髓：</strong> 技專校院（科大）應與技術型高中共同建立<strong>「課程銜接機制」</strong>；技專校院得<strong>優先招收具備一定實務工作經驗之學生</strong>，並於招生中給予優待或加分。<br><br><strong>師培思維與應用：</strong><br>1. <strong>杜絕學術化回頭路：</strong> 確保科大與技高課程一貫，科大招生不能再只偏重學術考試（SCI/SSCI教師傾向），必須著重「實務選才」。<br>2. <strong>體育專長生的無縫銜接：</strong> 體育生在高職期間累積的運動賽事獎牌、體適能指導經驗，在科大甄選入學中，能獲得法定的「實務工作經驗」優待認可，優先入取國立科大，暢通技優升學！"
    },
    teacher: {
        title: "👩‍🏫 第26條：專業教師每6年需至產業研習至少半年",
        color: "var(--accent-rose)",
        desc: "<strong>條文精髓：</strong> 技職校院之專業科目或技術科目教師，<strong>每任教滿六年，應至與任教領域有關之產業，進行與專業或技術有關之研習或研究，期間應至少半年</strong>。<br><br><strong>師培思維與應用：</strong><br>1. <strong>消滅「學用落差」：</strong> 嚴防教師在學校「閉門造車」教授數十年前的老舊技術。教師必須每六年強迫進入產業「回爐重修」，掌握最新市場脈動。<br>2. <strong>體育班術科教師的考驗與轉機：</strong> 體育教師或專任運動教練，每六年也應赴業界大健康管理機構、職業運動球團、智能運動器材大廠進行實務研習至少半年，學習最新的運動科學防護技術（如 AI 動作偵測、科學化週期訓練），將最新科技帶回學校回饋選手學生，成為真正的「產學雙棲運動大師」！"
    }
};

function selectLaw(type) {
    const info = lawInfo[type];
    const detailsDiv = document.getElementById('law-details-box');
    const title = document.getElementById('law-title');
    const desc = document.getElementById('law-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}
