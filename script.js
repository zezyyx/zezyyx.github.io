// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 游戏数据模拟
    let gameData = {
        deathCount: localStorage.getItem('deathCount') ? parseInt(localStorage.getItem('deathCount')) : 142,
        cellCount: localStorage.getItem('cellCount') ? parseInt(localStorage.getItem('cellCount')) : 3560,
        playTime: localStorage.getItem('playTime') ? parseInt(localStorage.getItem('playTime')) : 187
    };

    // 游戏技巧数据 - 按类别分类
    const gameTips = {
        all: [
            {text: "盾反是游戏中最强大的防御手段，成功盾反不仅能完全抵挡伤害，还能使敌人晕眩。", category: "combat"},
            {text: "尽量将卷轴集中加到一个属性上，而不是平均分配，这样能最大化伤害输出。", category: "progression"},
            {text: "在返回基地前尽量不要死亡，否则会丢失所有未使用的细胞。", category: "progression"},
            {text: "优先解锁那些能改变游戏玩法的武器和技能，比如符文和关键道具。", category: "progression"},
            {text: "利用地形优势，将敌人引到狭窄区域或边缘，可以更容易应对多个敌人。", category: "combat"},
            {text: "不要忽视陷阱和机关，它们可以对敌人造成大量伤害，合理利用可以轻松解决难缠的敌人。", category: "combat"},
            {text: "变异的选择应根据当前装备和打法来定，不要一成不变。", category: "equipment"},
            {text: "在BOSS战中，了解BOSS的攻击模式比盲目输出更重要，先保证生存。", category: "boss"},
            {text: "诅咒宝箱虽然危险，但提供的卷轴对于提升属性至关重要，高风险高回报。", category: "progression"},
            {text: "适当保留金币，用于在商店购买关键装备，而不是见到什么都买。", category: "progression"},
            {text: "每局游戏开始前，规划好路线，选择最适合当前装备的路线前进。", category: "progression"},
            {text: "使用道具和技能创造连击，许多武器和技能有协同效果，能造成额外伤害。", category: "combat"},
            {text: "记得使用药水，不要舍不得，死亡后药水次数会重置，不用白不用。", category: "progression"},
            {text: "对于新手，生存流是最容易上手的流派，高生命值和盾牌能提供更多容错空间。", category: "equipment"},
            {text: "尝试不同的武器组合，找到最适合自己风格的搭配，游戏乐趣会大大增加。", category: "equipment"}
        ],
        combat: [
            {text: "盾反是游戏中最强大的防御手段，成功盾反不仅能完全抵挡伤害，还能使敌人晕眩。", category: "combat"},
            {text: "利用地形优势，将敌人引到狭窄区域或边缘，可以更容易应对多个敌人。", category: "combat"},
            {text: "不要忽视陷阱和机关，它们可以对敌人造成大量伤害，合理利用可以轻松解决难缠的敌人。", category: "combat"},
            {text: "使用道具和技能创造连击，许多武器和技能有协同效果，能造成额外伤害。", category: "combat"},
            {text: "对付飞行敌人时，优先使用远程武器或带有范围攻击的武器。", category: "combat"},
            {text: "精英敌人通常会带有特殊光环，先打断他们的特殊技能再集中输出。", category: "combat"}
        ],
        progression: [
            {text: "尽量将卷轴集中加到一个属性上，而不是平均分配，这样能最大化伤害输出。", category: "progression"},
            {text: "在返回基地前尽量不要死亡，否则会丢失所有未使用的细胞。", category: "progression"},
            {text: "优先解锁那些能改变游戏玩法的武器和技能，比如符文和关键道具。", category: "progression"},
            {text: "诅咒宝箱虽然危险，但提供的卷轴对于提升属性至关重要，高风险高回报。", category: "progression"},
            {text: "适当保留金币，用于在商店购买关键装备，而不是见到什么都买。", category: "progression"},
            {text: "每局游戏开始前，规划好路线，选择最适合当前装备的路线前进。", category: "progression"},
            {text: "记得使用药水，不要舍不得，死亡后药水次数会重置，不用白不用。", category: "progression"}
        ],
        equipment: [
            {text: "变异的选择应根据当前装备和打法来定，不要一成不变。", category: "equipment"},
            {text: "对于新手，生存流是最容易上手的流派，高生命值和盾牌能提供更多容错空间。", category: "equipment"},
            {text: "尝试不同的武器组合，找到最适合自己风格的搭配，游戏乐趣会大大增加。", category: "equipment"},
            {text: "传奇武器虽然强大，但普通武器升级到高级后也能发挥巨大作用。", category: "equipment"},
            {text: "根据当前关卡敌人类型选择合适的武器，不要执着于单一武器。", category: "equipment"}
        ],
        boss: [
            {text: "在BOSS战中，了解BOSS的攻击模式比盲目输出更重要，先保证生存。", category: "boss"},
            {text: "每个BOSS都有弱点，找到并攻击弱点可以造成额外伤害。", category: "boss"},
            {text: "BOSS战前确保药水充足，并选择合适的变异应对特定BOSS。", category: "boss"},
            {text: "大部分BOSS都有阶段转换，熟悉各阶段的变化可以提前做好准备。", category: "boss"}
        ]
    };

    // 技巧统计数据
    let tipStats = {
        totalTips: localStorage.getItem('totalTips') ? parseInt(localStorage.getItem('totalTips')) : 0,
        todayTips: localStorage.getItem('todayTips') ? parseInt(localStorage.getItem('todayTips')) : 0,
        lastTipDate: localStorage.getItem('lastTipDate') || new Date().toDateString(),
        currentCategory: 'all'
    };

    // DOM元素获取
    const deathCountElement = document.getElementById('deathCount');
    const cellCountElement = document.getElementById('cellCount');
    const playTimeElement = document.getElementById('playTime');
    const randomTipBtn = document.getElementById('randomTipBtn');
    const tipTextElement = document.getElementById('tipText');
    const tipCountElement = document.getElementById('tipCount');
    const todayTipsElement = document.getElementById('todayTips');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    const buildTabs = document.querySelectorAll('.build-tab');
    const buildContents = document.querySelectorAll('.build-content');
    const viewMoreButtons = document.querySelectorAll('.view-more');
    const themeToggle = document.getElementById('themeToggle');
    const resetStatsBtn = document.getElementById('resetStats');
    const messageForm = document.getElementById('messageForm');
    const detailModal = document.getElementById('detailModal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const categoryTags = document.querySelectorAll('.category-tag');

    // 初始化页面数据
    function initPageData() {
        deathCountElement.textContent = gameData.deathCount;
        cellCountElement.textContent = gameData.cellCount;
        playTimeElement.textContent = gameData.playTime;
        
        // 检查是否需要重置每日技巧计数
        const today = new Date().toDateString();
        if (tipStats.lastTipDate !== today) {
            tipStats.todayTips = 0;
            tipStats.lastTipDate = today;
            saveTipStats();
        }
        
        // 更新技巧统计显示
        tipCountElement.textContent = tipStats.totalTips;
        todayTipsElement.textContent = tipStats.todayTips;
        
        // 设置一个随机技巧
        showRandomTip();
    }

    // 显示随机技巧
    function showRandomTip(category = tipStats.currentCategory) {
        const tipArray = gameTips[category];
        const randomIndex = Math.floor(Math.random() * tipArray.length);
        const selectedTip = tipArray[randomIndex];
        
        tipTextElement.textContent = selectedTip.text;
        
        // 更新统计
        tipStats.totalTips += 1;
        tipStats.todayTips += 1;
        
        // 保存到本地存储
        saveTipStats();
        
        // 更新显示
        tipCountElement.textContent = tipStats.totalTips;
        todayTipsElement.textContent = tipStats.todayTips;
        
        // 添加动画效果
        tipTextElement.style.animation = 'none';
        setTimeout(() => {
            tipTextElement.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }

    // 保存技巧统计数据
    function saveTipStats() {
        localStorage.setItem('totalTips', tipStats.totalTips);
        localStorage.setItem('todayTips', tipStats.todayTips);
        localStorage.setItem('lastTipDate', tipStats.lastTipDate);
    }

    // 更新游戏数据
    function updateGameData() {
        // 模拟增加游戏数据
        gameData.deathCount += Math.floor(Math.random() * 5);
        gameData.cellCount += Math.floor(Math.random() * 50);
        gameData.playTime += Math.floor(Math.random() * 2);
        
        // 保存到本地存储
        localStorage.setItem('deathCount', gameData.deathCount);
        localStorage.setItem('cellCount', gameData.cellCount);
        localStorage.setItem('playTime', gameData.playTime);
        
        // 更新显示
        deathCountElement.textContent = gameData.deathCount;
        cellCountElement.textContent = gameData.cellCount;
        playTimeElement.textContent = gameData.playTime;
    }

    // 切换流派标签
    function switchBuildTab(buildType) {
        // 移除所有active类
        buildTabs.forEach(tab => tab.classList.remove('active'));
        buildContents.forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
        });
        
        // 激活选中的标签和内容
        document.querySelector(`.build-tab[data-build="${buildType}"]`).classList.add('active');
        const activeContent = document.getElementById(buildType);
        activeContent.classList.add('active');
        activeContent.style.display = 'flex';
    }

    // 显示模态框
    function showModal(title, content) {
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        detailModal.style.display = 'flex';
    }

    // 关闭模态框
    function closeModalFunc() {
        detailModal.style.display = 'none';
    }

    // 切换主题
    function toggleTheme() {
        const body = document.body;
        const icon = themeToggle.querySelector('i');
        
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i> 切换主题';
        } else {
            body.classList.add('light-theme');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i> 切换主题';
        }
    }

    // 重置统计数据
    function resetStats() {
        if (confirm('确定要重置游戏统计数据吗？')) {
            gameData = {
                deathCount: 0,
                cellCount: 0,
                playTime: 0
            };
            
            localStorage.removeItem('deathCount');
            localStorage.removeItem('cellCount');
            localStorage.removeItem('playTime');
            
            initPageData();
        }
    }

    // 处理表单提交
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert(`感谢 ${name} 的留言！我们会尽快回复您。`);
            messageForm.reset();
        } else {
            alert('请填写所有字段！');
        }
    }

    // 切换技巧分类
    function switchTipCategory(category) {
        // 更新当前分类
        tipStats.currentCategory = category;
        
        // 更新分类标签状态
        categoryTags.forEach(tag => {
            if (tag.getAttribute('data-category') === category) {
                tag.classList.add('active');
            } else {
                tag.classList.remove('active');
            }
        });
        
        // 显示该分类的随机技巧
        showRandomTip(category);
    }

    // 创建图鉴详情内容
    function createGalleryDetail(type) {
        let title = '';
        let content = '';
        
        switch(type) {
            case 'weapons':
                title = '武器收集';
                content = `
                    <div class="gallery-detail">
                        <p>《重生细胞》拥有丰富的武器系统，分为近战武器、远程武器和盾牌三大类。</p>
                        <h3>主要武器类型：</h3>
                        <ul>
                            <li><strong>近战武器</strong>: 剑、匕首、长矛、巨镰等</li>
                            <li><strong>远程武器</strong>: 弓、弩、法术、投掷武器等</li>
                            <li><strong>盾牌</strong>: 各类盾牌，可用于格挡和反击</li>
                            <li><strong>双手武器</strong>: 占用两个武器栏，但威力强大</li>
                        </ul>
                        <h3>稀有度系统：</h3>
                        <p>武器分为普通、高级、超级和传奇四个稀有度等级，传奇武器具有特殊效果。</p>
                        <h3>我的收集进度：</h3>
                        <div class="progress-item">
                            <span>近战武器</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 85%"></div>
                            </div>
                            <span>85%</span>
                        </div>
                        <div class="progress-item">
                            <span>远程武器</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 75%"></div>
                            </div>
                            <span>75%</span>
                        </div>
                        <div class="progress-item">
                            <span>盾牌</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 60%"></div>
                            </div>
                            <span>60%</span>
                        </div>
                    </div>
                `;
                break;
                
            case 'enemies':
                title = '敌人图鉴';
                content = `
                    <div class="gallery-detail">
                        <p>游戏中有多种敌人类型，每种都有独特的攻击模式和弱点。</p>
                        <h3>主要敌人分类：</h3>
                        <ul>
                            <li><strong>普通敌人</strong>: 僵尸、弓箭手、盾兵、刺客等</li>
                            <li><strong>精英敌人</strong>: 带有特殊光环的强化敌人，击败后可获得奖励</li>
                            <li><strong>飞行敌人</strong>: 蝙蝠、飞虫等，需要特定武器应对</li>
                            <li><strong>陷阱敌人</strong>: 尖刺球、飞镖发射器等环境敌人</li>
                        </ul>
                        <h3>应对策略：</h3>
                        <p>不同敌人需要不同的应对方式：</p>
                        <ul>
                            <li>对盾兵使用跳跃攻击或绕后</li>
                            <li>对飞行敌人使用远程武器或范围攻击</li>
                            <li>对精英敌人优先打断其特殊技能</li>
                            <li>利用环境陷阱对付成群敌人</li>
                        </ul>
                        <h3>发现进度：</h3>
                        <div class="progress-item">
                            <span>普通敌人</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 95%"></div>
                            </div>
                            <span>95%</span>
                        </div>
                        <div class="progress-item">
                            <span>精英敌人</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 70%"></div>
                            </div>
                            <span>70%</span>
                        </div>
                    </div>
                `;
                break;
                
            case 'bosses':
                title = 'BOSS战';
                content = `
                    <div class="gallery-detail">
                        <p>每个区域都有强大的BOSS守卫，击败他们是游戏进程的关键。</p>
                        <h3>主要BOSS：</h3>
                        <ul>
                            <li><strong>看守者</strong>: 第一个BOSS，掌握其攻击节奏后不难应对</li>
                            <li><strong>时光守护者</strong>: 考验玩家的走位和时机把握</li>
                            <li><strong>巨人</strong>: 需要攻击特定部位才能造成伤害</li>
                            <li><strong>王手</strong>: 最终BOSS之一，拥有多种攻击模式</li>
                            <li><strong>收藏家</strong>: 游戏的真正最终BOSS，挑战极大</li>
                        </ul>
                        <h3>BOSS战技巧：</h3>
                        <p>每个BOSS都有独特的机制：</p>
                        <ul>
                            <li>观察BOSS的攻击前摇，预判躲避</li>
                            <li>利用BOSS攻击间隙输出，不要贪刀</li>
                            <li>携带合适的变异和装备应对特定BOSS</li>
                            <li>熟悉各阶段转换时的提示</li>
                        </ul>
                        <h3>击败进度：</h3>
                        <div class="progress-item">
                            <span>看守者</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 100%"></div>
                            </div>
                            <span>已击败</span>
                        </div>
                        <div class="progress-item">
                            <span>时光守护者</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 80%"></div>
                            </div>
                            <span>80%胜率</span>
                        </div>
                        <div class="progress-item">
                            <span>收藏家</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 30%"></div>
                            </div>
                            <span>30%胜率</span>
                        </div>
                    </div>
                `;
                break;
        }
        
        return { title, content };
    }

    // 初始化事件监听
    function initEventListeners() {
        // 随机技巧按钮
        randomTipBtn.addEventListener('click', () => {
            showRandomTip(tipStats.currentCategory);
            // 添加按钮点击动画
            randomTipBtn.style.animation = 'none';
            setTimeout(() => {
                randomTipBtn.style.animation = 'spin 0.5s ease';
            }, 10);
        });
        
        // 技巧分类标签切换
        categoryTags.forEach(tag => {
            tag.addEventListener('click', () => {
                const category = tag.getAttribute('data-category');
                switchTipCategory(category);
            });
        });
        
        // 移动端菜单切换
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // 点击导航链接关闭移动端菜单
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
        
        // 流派标签切换
        buildTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const buildType = tab.getAttribute('data-build');
                switchBuildTab(buildType);
            });
        });
        
        // 查看详情按钮
        viewMoreButtons.forEach(button => {
            button.addEventListener('click', () => {
                const type = button.getAttribute('data-type');
                const detail = createGalleryDetail(type);
                showModal(detail.title, detail.content);
            });
        });
        
        // 主题切换
        themeToggle.addEventListener('click', toggleTheme);
        
        // 重置统计数据
        resetStatsBtn.addEventListener('click', resetStats);
        
        // 表单提交
        messageForm.addEventListener('submit', handleFormSubmit);
        
        // 关闭模态框
        closeModal.addEventListener('click', closeModalFunc);
        
        // 点击模态框外部关闭
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) {
                closeModalFunc();
            }
        });
        
        // 平滑滚动到锚点
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#') return;
                
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // 模拟数据更新（每30秒更新一次）
        setInterval(updateGameData, 30000);
    }

    // 初始化页面
    function init() {
        initPageData();
        initEventListeners();
        
        // 为进度条添加动画效果
        setTimeout(() => {
            document.querySelectorAll('.progress-fill').forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            });
        }, 500);
        
        // 添加CSS动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    // 启动初始化
    init();
});