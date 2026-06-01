// Slide Deck Navigation Logic for Chapter 3 - Robust Defensive Version
(function() {
    try {
        const slides = document.querySelectorAll('.slide');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const progressBar = document.getElementById('progress-bar');
        const slideCounter = document.getElementById('slide-counter');
        const subNavContainer = document.getElementById('sub-nav-container');

        let currentSlideIdx = 0;
        const totalSlides = slides ? slides.length : 0;

        // Section index mapping for Chapter 3
        const sections = [
            { label: "📌 導言與背景", start: 0, end: 4 },
            { label: "📊 第一節：需求分析", start: 5, end: 13 },
            { label: "⚙️ 第二節：資源發展", start: 14, end: 24 },
            { label: "🌐 第三節：國際人資", start: 25, end: 30 },
            { label: "🏫 教學與總結", start: 31, end: 32 }
        ];

        // Elegant hand-curated short titles for high-density navigation
        const slideShortTitles = [
            "封面", "師培交會點", "核心地圖", "全球變局", "人口結構",
            "技職與職訓", "三大癥結", "課程演進", "建教保障", "產學三大計畫", "類產線基地", "產學聯盟", "企業生命週期", "第一節小結",
            "六大核心戰略", "精準健康", "人才需求推估", "智慧機械航空", "離岸風電綠能", "PwC十大人資", "零工經濟超級工作", "高感性工作轉型", "人資發展三部曲", "5G數位轉型", "第二節小結",
            "UN SDGs永續", "整合人力預測", "青年儲蓄帳戶", "提升職場品質", "人才流動相對獲利", "人資區塊鏈",
            "教案設計指引", "結語與反思"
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
                if (slides && slides[i]) {
                    const slide = slides[i];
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
            if (!slides || totalSlides === 0) return;

            // Switch active slide
            slides.forEach((slide, idx) => {
                if (slide) {
                    if (idx === currentSlideIdx) {
                        slide.classList.add('active');
                    } else {
                        slide.classList.remove('active');
                    }
                }
            });

            // Update navigation button states safely
            if (prevBtn) prevBtn.disabled = currentSlideIdx === 0;
            if (nextBtn) nextBtn.disabled = currentSlideIdx === totalSlides - 1;

            // Update progress bar safely
            if (progressBar && totalSlides > 1) {
                const progressPercent = (currentSlideIdx / (totalSlides - 1)) * 100;
                progressBar.style.width = `${progressPercent}%`;
            }

            // Update slide counter text safely
            if (slideCounter) {
                const padIdx = String(currentSlideIdx + 1).padStart(2, '0');
                const padTotal = String(totalSlides).padStart(2, '0');
                slideCounter.textContent = `${padIdx} / ${padTotal}`;
            }

            // Update active state in Section Navigation safely
            const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
            if (sectionNavBtns) {
                sectionNavBtns.forEach(btn => btn.classList.remove('active'));
            }
            
            let targetSlideAttr = "0";
            if (currentSlideIdx >= 0 && currentSlideIdx <= 4) {
                targetSlideAttr = "0";
            } else if (currentSlideIdx >= 5 && currentSlideIdx <= 13) {
                targetSlideAttr = "5";
            } else if (currentSlideIdx >= 14 && currentSlideIdx <= 24) {
                targetSlideAttr = "14";
            } else if (currentSlideIdx >= 25 && currentSlideIdx <= 30) {
                targetSlideAttr = "25";
            } else if (currentSlideIdx >= 31 && currentSlideIdx <= 32) {
                targetSlideAttr = "31";
            }

            const targetBtn = document.querySelector(`.section-nav-btn[data-target-slide="${targetSlideAttr}"]`);
            if (targetBtn) {
                targetBtn.classList.add('active');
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

        // Click listener for Section Navigation buttons safely
        const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
        if (sectionNavBtns) {
            sectionNavBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const targetSlide = parseInt(btn.getAttribute('data-target-slide'), 10);
                    if (!isNaN(targetSlide)) {
                        currentSlideIdx = targetSlide;
                        updateSlideView();
                    }
                });
            });
        }

        // Event Listeners for Nav Buttons safely
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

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


        // Interactive Component: 產業缺才三大癥結 Tabs safely
        const lackTabs = document.querySelectorAll('.lack-tab');
        const lackContents = document.querySelectorAll('.lack-content');

        if (lackTabs && lackContents) {
            lackTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const targetType = tab.getAttribute('data-type');
                    
                    // Update tabs active state
                    lackTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    
                    // Update content active state
                    lackContents.forEach(content => {
                        if (content) {
                            if (content.id === `lack-${targetType}`) {
                                content.classList.add('active');
                            } else {
                                content.classList.remove('active');
                            }
                        }
                    });
                });
            });
        }


        // Interactive Component: 國發會六大核心戰略產業 safely
        const ndcTabs = document.querySelectorAll('.ndc-tab');
        const ndcContents = document.querySelectorAll('.ndc-content');

        if (ndcTabs && ndcContents) {
            ndcTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const targetType = tab.getAttribute('data-type');
                    
                    // Update tabs active state
                    ndcTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    
                    // Update content active state
                    ndcContents.forEach(content => {
                        if (content) {
                            if (content.id === `ndc-${targetType}`) {
                                content.classList.add('active');
                            } else {
                                content.classList.remove('active');
                            }
                        }
                    });
                });
            });
        }

    } catch (criticalErr) {
        console.error("Defensive slide init encountered a critical error:", criticalErr);
    }
})();


// Interactive Component: 產業人力資源策略三部曲 safely (Global functions for inline onclick)
const strategyInfo = {
    education: {
        title: "🏫 1. 產業人力教育 (Human Resource Education)",
        color: "var(--accent-indigo)",
        desc: "<strong>核心目的：</strong>針對員工未來將擔任的職務或特定工作所準備的<strong>中長期培育課程</strong>。包含知識、技能與工作態度的系統化養成，著重於奠定穩固的能力基礎，為未來轉調職務作準備。<br><br><strong>體育實務案例：</strong> 健身房連鎖企業與國立體大師培中心開展「產學攜手合作專班」。高職三年加上大學四年，電商管理與運動健康學並進，不僅學習基礎體能教練技術，還加入運動傷害防護學、運動心理學、團隊協作及服務業倫理等課程，為公司長期儲備店長與防護專家。<br><br><strong>致命限制：</strong> 屬長期投資，攤提經營成本極高。企業常因害怕員工跳槽、流失而望之卻步，故主要依賴產學攜手或公營事業實施。"
    },
    training: {
        title: "🏋️ 2. 產業人力訓練 (Human Resource Training)",
        color: "var(--accent-emerald)",
        desc: "<strong>核心目的：</strong>以改善目前員工工作效能為目標的<strong>短期、即學即用</strong>學習活動。當工作崗位有新指派或技術更新時，實施有計畫、有系統的指引與研討，訓練目標具體、面向較窄，力求短期見效。<br><br><strong>體育實務案例：</strong> 健身俱樂部引進了最新型號的「智慧互聯阻力訓練器材」。為了讓在職教練能立即投入授課，公司於週末辦理 6 小時的「智慧阻力器材操作與數據解讀實務工作坊」，教練結訓後隔日即可上線指導VIP顧客。<br><br><strong>主要特質：</strong> 短期導向、即學即用、以工作知能與操作技巧為主，模式多為研討會、實作、手冊研讀等。"
    },
    development: {
        title: "📈 3. 產業人力發展 (Human Resource Development)",
        color: "var(--accent-purple)",
        desc: "<strong>核心目的：</strong>為滿足組織未來技術升級與適應市場變化，針對員工未來發展所進行的<strong>儲備性培訓活動</strong>。它不限於特定工作的技能訓練，而是強調組織整體發展與個人生涯規劃的結合，是升遷調薪的考量依據。<br><br><strong>體育實務案例：</strong> 連鎖運動休閒集團因應高齡社會來臨，規劃全面開展銀髮族精準運動健康業務。集團挑選 10 位優秀的資深個人教練，進行為期一年的「中高齡慢性病運動處方、高齡心理學及連鎖店經理領導力」儲備培訓，為未來開設新品牌據點做中長期人才扎根。<br><br><strong>主要特質：</strong> 長期戰略導向、潛能開發、注重個人與組織雙向成長、企業育才與留才的重要支柱。"
    }
};

function selectStrategy(type) {
    try {
        const info = strategyInfo[type];
        const detailsDiv = document.getElementById('strategy-details-box');
        const title = document.getElementById('strategy-title');
        const desc = document.getElementById('strategy-desc');

        if (info && detailsDiv) {
            if (title) {
                title.textContent = info.title;
                title.style.color = info.color;
            }
            if (desc) {
                desc.innerHTML = info.desc;
            }
            detailsDiv.style.borderColor = info.color;
            detailsDiv.style.boxShadow = `0 10px 25px rgba(0, 0, 0, 0.25), 0 0 15px ${info.color}15`;
        }
    } catch(err) {
        console.error("Error in selectStrategy:", err);
    }
}


// Interactive Component: 青年儲蓄帳戶方案 (直達車 vs 區間車) safely (Global functions for inline onclick)
const trainInfo = {
    direct: {
        title: "🚂 過去到現在：高中職生升學直達車",
        desc: "<strong>運作模式：</strong>高中職畢業 ➔ 參加統測/指考 ➔ 大專校院四技二專 ➔ 投入職場。<br><br><strong>體育學子現況：</strong>體育班學生高三畢業後，順應慣性直接升學體育大學專項學系。然而在就學期間缺乏實際產業探索，畢業後面臨「競技巔峰已過、缺乏產業實務工作經驗、學用落差大」的困局。此即許勝雄所指「人找不到工作，工作也找不到人」的學歷通膨盲點。"
    },
    local: {
        title: "🚆 現在到未來：高中職生生涯發展區間車 (儲備方案)",
        desc: "<strong>運作模式：</strong>高中職畢業 ➔ <strong class=\"highlight-yellow\">加入青年就業儲蓄帳戶方案 (1-3年 Gap Year)</strong> ➔ 進行職場體驗/學習/國際體驗 ➔ 重返技專校院或留任職場。<br><br><strong>體育轉型優勢：</strong>體育生高三畢業後，先進入合作廠商（如大型運動俱樂部、兒童體育學校）擔任教練助理或活動企劃，進行 2 年的職場磨鍊與探索，釐清自己真正對「防護、行銷還是教學」感興趣。兩年後帶著積累的就業儲蓄（政府補助每月1萬）與實務經驗重返校園，學習動機更強，與產學落差大幅縮減！"
    }
};

function selectTrain(type) {
    try {
        const info = trainInfo[type];
        let detailsDiv = document.getElementById('train-details-container');
        
        if (info) {
            if (!detailsDiv) {
                const container = document.querySelector('.train-container');
                if (container) {
                    detailsDiv = document.createElement('div');
                    detailsDiv.id = 'train-details-container';
                    detailsDiv.style.marginTop = '1rem';
                    detailsDiv.style.padding = '1.25rem';
                    detailsDiv.style.borderRadius = '12px';
                    detailsDiv.style.background = 'rgba(255, 255, 255, 0.02)';
                    detailsDiv.style.border = '1px solid rgba(255, 255, 255, 0.05)';
                    detailsDiv.style.fontSize = '0.9rem';
                    detailsDiv.style.lineHeight = '1.5';
                    detailsDiv.style.transition = 'all 0.3s ease';
                    container.appendChild(detailsDiv);
                }
            }

            if (detailsDiv) {
                const color = type === 'direct' ? 'var(--accent-rose)' : 'var(--accent-cyan)';
                detailsDiv.style.borderColor = color;
                detailsDiv.style.boxShadow = `0 4px 12px ${color}10`;
                detailsDiv.innerHTML = `<h4 style="color: ${color}; font-weight: 700; margin-bottom: 0.5rem;">${info.title}</h4><p style="color: var(--text-secondary);">${info.desc}</p>`;
            }
        }
    } catch(err) {
        console.error("Error in selectTrain:", err);
    }
}
