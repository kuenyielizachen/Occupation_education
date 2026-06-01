// Slide Deck Navigation Logic for Chapter 1
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const subNavContainer = document.getElementById('sub-nav-container');

let currentSlideIdx = 0;
const totalSlides = slides.length;

// Section index mapping for Chapter 1
const sections = [
    { label: "📌 第一節：技職教育哲學", start: 0, end: 12 },
    { label: "📊 第二節：技職教育政策", start: 13, end: 24 },
    { label: "⚖️ 第三節：技職教育法令", start: 25, end: 30 },
    { label: "🏫 教學與總結", start: 31, end: 32 }
];

// Curated short titles for Chapter 1 navigation
const slideShortTitles = [
    "封面", "師培導論", "章節地圖", "哲學之涵義", "教育之涵義", "教育哲學內涵", "形式實質關係", "永恆精華主義", "進步重建主義", "存在行為主義", "多元變遷思潮", "科技AI時代", "第一節小結",
    "政策發展願景", "建構期演化", "成長興盛期", "解構重構期", "三大核心目標", "六大推動方向", "校數擴增問題", "定位模糊學用落差", "生源減少課題", "彈性學制改革", "多元升學證能合一", "第二節小結",
    "技職法之沿革", "技職專法總綱", "行政院審議會", "產業實習機制", "課程銜接規範", "教師研習條款",
    "體育融合與健體教案", "結語與終極思辨"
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
// INTERACTIVE COMPONENT: 技職教育六大哲學流派
// ==========================================================================
const philInfo = {
    perennialism: {
        title: "🏛️ 永恆主義 (Perennialism) 教育哲學",
        color: "var(--accent-indigo)",
        desc: "<strong>核心理念：</strong> 重視理性與絕對真理，認為人性是永恆不變的，應學習經典著作與偉大觀念。追求「追求卓越」的永恆性原則。<br><br><strong>技職應用：</strong> 技職教育在此流派下，著重培養學生追求完美的手藝與卓越的工作倫理，將日常的技術磨練視為一種心靈的修行與工匠精神的極致追求。<br><br><strong>體育教育連結：</strong> 體育的「奧林匹克精神」即是永恆主義的具體展現。要求學生反覆磨練基本動作、遵守賽場道德，將技術的修煉化為意志力與人性的永恆提升。"
    },
    essentialism: {
        title: "📚 精華主義 (Essentialism) 教育哲學",
        color: "var(--accent-purple)",
        desc: "<strong>核心理念：</strong> 教育旨在傳遞文化最核心、最基礎的知識精華，著重學力與學術訓練，強調教師權威與刻苦學習。<br><br><strong>技職應用：</strong> 強調國家、社會與個人實際需求之整合，學生必須在學校中徹底掌握該行業最根本、最精要的專業技術和學術基礎，奠定紮實的基本功。<br><br><strong>體育教育連結：</strong> 在運動訓練中，精華主義要求運動員嚴格執行「體能與基本技能（如運球、揮拍、下肢力量）」的繁複磨練，沒有任何花哨，純粹以最硬核的基礎素質作為競技的脊梁。"
    },
    progressivism: {
        title: "🌱 進步主義 (Progressivism) 教育哲學",
        color: "var(--accent-emerald)",
        desc: "<strong>核心理念：</strong> 以「學生為中心」，倡導「做中學」（Learning by doing）。強調教育即生長，學校即社會，重視生活適應與問題解決能力。<br><br><strong>技職應用：</strong> 提供各種必須的經驗以幫助學生熟悉在經濟方面自給自足的問題。在實習工場中透過實際解決生產問題來掌握技術，消弭書本與真實世界的距離。<br><br><strong>體育教育連結：</strong> 體育班的課堂情境完全符合進步主義！球員在球場的戰術演練中「做中學」，在不斷挫敗與修正中學會團隊合作、動態問題解決與自我突破的策略。"
    },
    reconstructionism: {
        title: "🔧 重建主義 (Reconstructionism) 教育哲學",
        color: "var(--accent-rose)",
        desc: "<strong>核心理念：</strong> 教育的最終目的是改革社會、重建世界秩序。倡導學生應主動面對社會不平等、氣候變遷等重大議題，發揮批判精神。<br><br><strong>技職應用：</strong> 技職教育能夠運用適當的途徑，以改善工作的本質、改良就業的情況，進而提升技術工人的社會地位與基本勞權，消滅階級剝削。<br><br><strong>體育教育連結：</strong> 在體育班教育中，重建主義體現於引導學生批判「唯金牌論」的扭曲文化，關注選手的心理健康、運動性平與身心障礙運動權利，以運動促進社會的融合與公平。"
    },
    existentialism: {
        title: "🔮 存在主義 (Existentialism) 教育哲學",
        color: "var(--accent-cyan)",
        desc: "<strong>核心理念：</strong> 「存在先於本質」，每個人都是自由且獨立的個體，必須為自己的生涯抉擇負起完全責任。強調自我覺察與真實人格的追尋。<br><br><strong>技職應用：</strong> 技職教育可以鼓舞學生去了義工作對個人的意義與目的，協助學生認識自己是技術的創造者，而不僅僅是生產線上的工具人。<br><br><strong>體育教育連結：</strong> <strong>選手生涯轉折的最關鍵防線：</strong> 當運動員選手遭遇重大運動創傷被迫終止競技生涯時，存在主義是協助他們走出陰霾、尋求自我重新定義的靈魂明燈，體育教師應以此輔導他們開啟第二職涯生涯。"
    },
    behaviorism: {
        title: "⚙️ 行為主義 (Behaviorism) 教育哲學",
        color: "var(--accent-amber)",
        desc: "<strong>核心理念：</strong> 重視外在行為的刺激與反應，認為學習是行為受到環境制約與強化的過程。強調精確的可量化目標與程序化教學。<br><br><strong>技職應用：</strong> 專家學者可以運用行為科學與心理學的理論，為生產事業的員工設計合宜的行為目標，藉由程序化操作與技能證照檢定，確保技術水準。<br><br><strong>體育教育連結：</strong> 體育訓練中反覆的「肌肉記憶」、戰術跑位引導，以及教練利用適當的口頭讚賞、懲罰機制來強化選手的戰術執行率，皆是行為主義最純粹的實踐應用。"
    }
};

function selectPhilosophy(type) {
    const info = philInfo[type];
    
    // Update Slide 8 details box
    const detailsDiv = document.getElementById('phil-details-box');
    const title = document.getElementById('phil-title');
    const desc = document.getElementById('phil-desc');

    if (info && detailsDiv) {
        if (title) {
            title.textContent = info.title;
            title.style.color = info.color;
        }
        if (desc) desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }

    // Update Slide 9 details box
    const detailsDiv2 = document.getElementById('phil-details-box-2');
    const title2 = document.getElementById('phil-title-2');
    const desc2 = document.getElementById('phil-desc-2');

    if (info && detailsDiv2) {
        if (title2) {
            title2.textContent = info.title;
            title2.style.color = info.color;
        }
        if (desc2) desc2.innerHTML = info.desc;
        
        detailsDiv2.style.borderColor = info.color;
        detailsDiv2.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 戰後臺灣技職政策五大演進階段
// ==========================================================================
const policyPeriods = {
    p1: {
        title: "📌 1. 建構期 (1945 - 1967)",
        color: "var(--accent-indigo)",
        desc: "<strong>特質背景：</strong> 臺灣职业學校基礎奠立於日治時期。戰後初期有系統地建置學制，後期中等教育就學人口呈緩慢穩定成長。<br><br><strong>行政思維：</strong> 由國家政府高度主導的主政思維，深刻影響往後的教育結構發展。1951年頒布暫行標準，奠定後續工業類科分流框架。<br><br><strong>體育對接：</strong> 早期為奠定基層生產人力之身體素質，軍事體育與基礎體能是職校核心，為初期的工業勞動提供健康的體力後盾。"
    },
    p2: {
        title: "📈 2. 成長期 (1968 - 1986)",
        color: "var(--accent-purple)",
        desc: "<strong>特質背景：</strong> 配合「九年國民義務教育」實施，政府大幅延伸中等技職學制。高職生占總就學人口比率從 3.21% 暴增至 8.68%，專科生由 2.20% 成長至 4.85%！<br><br><strong>行政思維：</strong> 政府積極規劃分流，高中生就學比率降至 3.98%。此時政策由政府主導的「由上而下」模式，全力服務臺灣工業化與十大建設。<br><br><strong>體育對接：</strong> 沙鹿高工於1969年開辦全省首創「輪調式建教合作班」，體育班在此時也開始萌芽，體育選手藉由建教與職校管道，取得學力與生計雙重支持。"
    },
    p3: {
        title: "👑 3. 興盛期 (1987 - 1995)",
        color: "var(--accent-emerald)",
        desc: "<strong>特質背景：</strong> 高職及專科就學人口合計高達 17.57% 的歷史高峰，技職教育在此處達到黃金興盛點！<br><br><strong>行政思維：</strong> 1987年解嚴後，經濟部門逐步退出，教育改革鬆綁聲浪四起。主要政策參與者加入民間與教改團體，開啟「由下而上」的民主論述爭論。<br><br><strong>體育對接：</strong> 運動休閒與觀光服務群科因應週休二日預期與經濟富裕而大爆發，體育班特招甄選制度逐步成熟，技職升學管道大暢通。"
    },
    p4: {
        title: "🌀 4. 解構期 (1996 - 2002)",
        color: "var(--accent-rose)",
        desc: "<strong>特質背景：</strong> 民間「410教改遊行」廣設大學訴求爆發。教育部推動「綜合高中」，並將高中職比例強制調整為 5 : 5 的歷史分化時刻。<br><br><strong>行政思維：</strong> 廣設大學使得大量專科學校改制技術學院，技專校院遽增，傳統實作技能在「合流發展」中面臨知識化與學術化侵蝕危機。<br><br><strong>體育對接：</strong> 體育生在此時同樣受惠於科技大學升格，升學管道大幅拓寬，但同時也出現「重升學、輕技能」的迷思，面臨學用落差的初次警訊。"
    },
    p5: {
        title: "⚙️ 5. 重構期 (2003 - 迄今)",
        color: "var(--accent-cyan)",
        desc: "<strong>特質背景：</strong> 面對學術化迷思與基層技術荒，教育部於2009年正式推出「第一期技職教育再造方案」，展開全面的重構復興計畫。<br><br><strong>行政思維：</strong> 以「務實致用」為最高原則，強制落實證能合一、推動教師多元升等、加強產學緊密合作與建置類產線場域。2014年更推動十二年國教，法制化邁向新頁。<br><br><strong>體育對接：</strong> 國立體大師培生面臨重構期大浪潮，必須帶領學生走向「跨域大健康」與「智慧運動科學」之務實應用，以符合當今產業育才現況！"
    }
};

function selectPolicyPeriod(type) {
    const info = policyPeriods[type];
    const detailsDiv = document.getElementById('policy-details-box');
    const title = document.getElementById('policy-title');
    const desc = document.getElementById('policy-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}


// ==========================================================================
// INTERACTIVE COMPONENT: 《技術及職業教育法》四大核心子法與實習規範
// ==========================================================================
const subLawInfo = {
    l1: {
        title: "📜 《直轄市及縣（市）主管機關辦理技術及職業教育獎勵辦法》",
        color: "var(--accent-indigo)",
        desc: "<strong>法條精神：</strong> 依據本法第7條第二項訂定。中央主管機關衡酌直轄市、縣（市）主管機關辦理技職教育之實施成效，提撥專款經費予以獎勵。<br><br><strong>師培實務對接：</strong> 激勵地方政府（如新北市設立專責技職科、台南市設立功能課程發展組）更積極推動區域國中技藝教育及高職適性分流，體育班與休閒防護特色課程能藉此獲得地方政府直接的政策紅包與專案經費注資。"
    },
    l2: {
        title: "🛠️ 《高級中等學校 / 專科以上學校實習課程績效評量辦法》",
        color: "var(--accent-emerald)",
        desc: "<strong>法條精神：</strong> 依據本法第13條第一項訂定。落實學校辦理實習課程之績效評量機制，確保其實施效益，消弭學校與就業市場的學用落差。<br><br><strong>師培實務對接：</strong> 明定實習安全守則與契約審查。未來體育教練在帶領運動休閒或防護專長班與企業簽約實習時，實習處必須依照本辦法進行合規績效評量，嚴格守護體育生的實習安全與工時保障。"
    },
    l3: {
        title: "🧑‍🏫 《高級中等學校 / 專科以上學校遴聘業界專家協同教學實施辦法》",
        color: "var(--accent-purple)",
        desc: "<strong>法條精神：</strong> 依據本法第14條第二項訂定。明定業界專家協同教學之認定資格、聘任程序、權利義務及開設課程之輔助規範。<br><br><strong>師培實務對接：</strong> <strong>體育名師入校的法律靠山！</strong> 學校體育班可名正言順遴聘「國家級教練、奧運得牌選手、大型連鎖健身企業CEO」入校擔任業界專家，與體育教師進行雙師協同教學，講授運動防護與商業營運實務，其薪資與資格獲得法定保障。"
    },
    l4: {
        title: "🏆 《高級中等以上學校推動教師及學生取得證照及參與技藝競賽獎勵辦法》",
        color: "var(--accent-rose)",
        desc: "<strong>法條精神：</strong> 依據本法第15條第三項訂定。獎勵學校推動師生考取勞動部技術士證或其他目的事業主管機關認可之專業證照，及參與全國高級中等學校學生技藝競賽。<br><br><strong>師培實務對接：</strong> 鼓勵體育生在高職及大學在學期間取得「救生員、國民體適能指導員、裁判教練證」及參與運動競賽。辦理績效優異之學校可獲得教育部的獎勵與額外招生名額優待，極大化提升體育生的就業籌碼！"
    }
};

function selectSubLaw(type) {
    const info = subLawInfo[type];
    const detailsDiv = document.getElementById('sublaw-details-box');
    const title = document.getElementById('sublaw-title');
    const desc = document.getElementById('sublaw-desc');

    if (info && detailsDiv) {
        title.textContent = info.title;
        title.style.color = info.color;
        desc.innerHTML = info.desc;
        
        detailsDiv.style.borderColor = info.color;
        detailsDiv.style.boxShadow = `0 10px 25px rgba(15, 23, 42, 0.08), 0 0 15px ${info.color}15`;
    }
}
