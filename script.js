// 全局变量
let currentPage = 'login';
let currentRole = 'user';
let captchaText = '';
let isLoggedIn = false;

// 助手人物系统
let currentAssistant = 'lingling'; // 'lingling' 或 'xiaoyi'
const assistants = {
    lingling: {
        name: '灵灵',
        avatar: 'images/灵灵.jpg',
        welcomeMessage: '嗨，我是灵灵，你的智能推荐小助手。今天想和我聊些什么有趣的书籍呢？',
        personality: 'cheerful' // 活泼可爱
    },
    xiaoyi: {
        name: '小弈',
        avatar: 'images/小弈.jpg',
        welcomeMessage: '你好，我是小弈。很高兴为你提供智能推荐服务，请告诉我你的阅读需求吧。',
        personality: 'gentle' // 沉稳温柔
    }
};

// 默认用户头像SVG
const defaultUserAvatar = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23C8E6E1'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.35em' fill='white' font-size='40' font-family='Arial' font-weight='bold'%3E用%3C/text%3E%3C/svg%3E`;

// 历史对话数据
const chatHistory = [
    {
        category: '计算机学习',
        expanded: true, // 默认展开
        items: [
            {
                id: 1,
                title: '如何学习Python数据分析？',
                preview: '推荐先掌握Python基础，再学习NumPy、Pandas等库...',
                time: '2025-11-03 14:30',
                fullContent: '推荐先掌握Python基础，再学习NumPy、Pandas等数据分析库。可以从《Python数据分析实战》这本书开始。'
            },
            {
                id: 2,
                title: '数据结构与算法入门推荐',
                preview: '为你推荐《数据结构、算法与应用》，这是一本经典教材...',
                time: '2025-11-02 10:15',
                fullContent: '为你推荐《数据结构、算法与应用》和《算法图解》，前者理论扎实，后者图文并茂，适合初学者。'
            },
            {
                id: 3,
                title: '深度学习框架选择',
                preview: '目前主流的深度学习框架有TensorFlow和PyTorch...',
                time: '2025-11-01 16:45',
                fullContent: 'TensorFlow适合工业部署，PyTorch更适合研究和学习。推荐《深度学习入门》和《动手学深度学习》。'
            },
            {
                id: 4,
                title: '前端开发学习路线',
                preview: '建议从HTML、CSS、JavaScript基础开始...',
                time: '2025-10-30 09:20',
                fullContent: '学习顺序：HTML/CSS基础 → JavaScript → React/Vue框架。推荐《JavaScript高级程序设计》。'
            }
        ]
    },
    {
        category: '四六级考试',
        expanded: true, // 默认展开
        items: [
            {
                id: 5,
                title: '六级词汇如何高效记忆？',
                preview: '建议使用词根词缀法和场景记忆法结合...',
                time: '2025-11-03 11:00',
                fullContent: '推荐《星火英语六级词汇》，采用词根词缀法。每天记忆50-100个单词，配合真题练习效果更好。'
            },
            {
                id: 6,
                title: '六级听力提升技巧',
                preview: '听力需要长期积累，建议每天坚持精听...',
                time: '2025-11-01 15:30',
                fullContent: '每天精听30分钟真题，注意连读、弱读。推荐《新东方英语六级听力》和BBC新闻练习。'
            },
            {
                id: 7,
                title: '四级阅读理解方法',
                preview: '阅读理解要注意定位关键词和同义替换...',
                time: '2025-10-28 14:20',
                fullContent: '先看题目再读文章，注意段落主旨和转折词。推荐《华研外语四级阅读理解》专项训练。'
            },
            {
                id: 8,
                title: '六级作文万能模板',
                preview: '作文需要积累好词好句和常用句型...',
                time: '2025-10-25 10:45',
                fullContent: '开头、主体、结尾要有清晰结构。推荐背诵高分范文，积累议论文、图表作文模板。'
            }
        ]
    },
    {
        category: '人工智能',
        expanded: false,
        items: [
            {
                id: 9,
                title: '大模型技术如何入门？',
                preview: '大模型是当前AI领域的热点，建议从基础开始...',
                time: '2025-10-22 16:00',
                fullContent: '推荐《大模型技术30讲》和《从零构建大模型》，这两本书从理论到实践都有详细讲解。'
            },
            {
                id: 10,
                title: 'DeepSeek使用指南',
                preview: 'DeepSeek是国产优秀大模型...',
                time: '2025-10-20 09:30',
                fullContent: '推荐《一本书玩转DeepSeek》，这本书详细介绍了DeepSeek的使用方法和应用场景。'
            }
        ]
    },
    {
        category: '文学阅读',
        expanded: false,
        items: [
            {
                id: 11,
                title: '科幻小说推荐',
                preview: '想看一些优秀的科幻小说...',
                time: '2025-10-18 15:20',
                fullContent: '强烈推荐刘慈欣的《三体》系列，这是中国科幻的巅峰之作，曾获雨果奖。'
            },
            {
                id: 12,
                title: '当代文学经典',
                preview: '想了解一些当代文学作品...',
                time: '2025-10-15 10:30',
                fullContent: '推荐余华的《活着》，这部作品深刻描绘了普通人的生存境遇，具有很强的人文关怀。'
            }
        ]
    },
    {
        category: '历史人文',
        expanded: false,
        items: [
            {
                id: 13,
                title: '世界历史入门书籍',
                preview: '想系统了解世界历史...',
                time: '2025-10-12 14:00',
                fullContent: '推荐尤瓦尔·赫拉利的《人类简史》，这本书用全新视角解读人类历史，非常值得一读。'
            },
            {
                id: 14,
                title: '中华传统文化学习',
                preview: '想深入了解中华文化...',
                time: '2025-10-08 09:15',
                fullContent: '推荐《中华文化概况》，这本书系统介绍了中华传统文化的各个方面。'
            }
        ]
    },
    {
        category: '其他',
        expanded: false,
        items: [
            {
                id: 15,
                title: '图书馆借阅规则',
                preview: '请问借阅图书有什么规定吗...',
                time: '2025-10-05 16:45',
                fullContent: '借阅期限为30天，可续借一次。逾期需支付滞纳金，每天0.1元/册。'
            }
        ]
    }
];

// 用户书架
let userBookshelf = JSON.parse(localStorage.getItem('userBookshelf')) || [];

// 视频存储（使用localStorage模拟）
let videoData = [];

// 每日激励语录（100句）
const dailyQuotes = [
    "书籍是人类进步的阶梯，每一步攀登都是心灵的升华。",
    "阅读不能改变人生的长度，但可以拓展生命的宽度。",
    "今天的你，比昨天更接近梦想一步。",
    "知识如光，照亮前行的道路，驱散内心的迷茫。",
    "每一页书，都是通往智慧殿堂的阶梯。",
    "在书海中遨游，发现更好的自己。",
    "坚持阅读，就是在投资未来的自己。",
    "文字有温度，书香能疗愈，阅读让心灵富足。",
    "不积跬步，无以至千里；不积小流，无以成江海。",
    "读书是对平庸生活的一次越狱。",
    "你读过的每一本书，都会成为你灵魂的一部分。",
    "时光会记住，你在书中留下的每一个脚印。",
    "让阅读成为习惯，让知识成为力量。",
    "书中自有黄金屋，书中自有颜如玉，更有精神的富足。",
    "每天进步一点点，日积月累成大器。",
    "阅读，是与智者对话的最佳方式。",
    "翻开书页，世界便在眼前铺展开来。",
    "书是灯塔，为迷航的船只指引方向。",
    "品一杯茶，读一本书，享受静谧时光。",
    "在文字中寻找力量，在书香中收获成长。",
    "今日所读之书，必成明日之智慧。",
    "与书为伴，永不孤单；与知识同行，勇往直前。",
    "阅读是最低成本的高贵。",
    "书山有路勤为径，学海无涯苦作舟。",
    "每一次阅读，都是一场心灵的旅行。",
    "把时间花在阅读上，就是为未来积累财富。",
    "书籍是智慧的钥匙，开启无限可能。",
    "静心阅读，沉淀自我，遇见更好的人生。",
    "读万卷书，行万里路，成就非凡人生。",
    "在书中寻找答案，在阅读中成就自我。",
    "每读一本好书，就像交到一位益友。",
    "知识改变命运，阅读成就未来。",
    "用阅读丰富内心，用知识武装头脑。",
    "书香浸润心灵，文字点亮人生。",
    "今天多读一页书，明天多一份底气。",
    "阅读是思想的翅膀，让心灵自由翱翔。",
    "书中的世界，比现实更广阔，比梦境更真实。",
    "每一本书，都是一扇窗，打开看见不同的世界。",
    "腹有诗书气自华，读书万卷始通神。",
    "在文字的海洋里，找到属于自己的宝藏。",
    "阅读使人充实，思考使人深刻，实践使人卓越。",
    "书是最好的老师，阅读是最佳的修行。",
    "让阅读成为生活的一部分，让智慧成为人生的底色。",
    "书籍是心灵的港湾，永远为你敞开怀抱。",
    "在喧嚣的世界里，书是最宁静的角落。",
    "每一次阅读，都是与作者穿越时空的对话。",
    "知识是翅膀，阅读是力量，梦想是方向。",
    "静读一本好书，胜过千言万语。",
    "书香致远，墨韵流长，阅读点亮人生。",
    "读书不觉已春深，一寸光阴一寸金。",
    "在书中找到方向，在阅读中找到力量。",
    "每天阅读30分钟，一年后遇见全新的自己。",
    "书是良药，阅读能医愚；书是阳光，阅读能驱霾。",
    "让灵魂在文字中徜徉，让思想在书海中升华。",
    "阅读是一种修养，更是一种生活态度。",
    "书籍是人类智慧的结晶，阅读是心灵的升华。",
    "在文字中找到共鸣，在书香中获得力量。",
    "每一页翻过，都是对未知的探索。",
    "读书使人明智，阅读让生活更美好。",
    "书香门第，不只是家境，更是一种修养。",
    "在阅读中成长，在成长中阅读。",
    "书是镜子，映照出最真实的自己。",
    "让阅读点亮梦想，让知识改变人生。",
    "今日读书种因，来日收获智慧之果。",
    "书籍是精神食粮，阅读是心灵的滋养。",
    "在书的世界里，没有到不了的远方。",
    "阅读是投资回报率最高的事业。",
    "每一本书，都是一次重生的机会。",
    "让书香伴随你的每一天，让智慧照亮你的每一步。",
    "读书破万卷，下笔如有神。",
    "在文字中寻找慰藉，在阅读中获得成长。",
    "书是钥匙，为你打开知识的宝库。",
    "阅读不仅是获取知识，更是塑造灵魂。",
    "每读一本书，就在心中种下一颗智慧的种子。",
    "让阅读成为你的生活方式，让知识成为你的竞争力。",
    "书山有路，唯勤是径；学海无涯，以书为舟。",
    "在喧嚣中寻一份宁静，在书香中觅一方净土。",
    "阅读是心灵的瑜伽，让思想更柔软更深邃。",
    "每一次翻页，都是对自己的一次投资。",
    "书籍是时间的朋友，阅读是人生的伴侣。",
    "在书中遇见更好的世界，在阅读中成就更好的自己。",
    "让文字点亮心灯，让阅读温暖人生。",
    "读书如品茶，越品越香，越读越有味。",
    "书香浸润岁月，知识成就人生。",
    "在阅读中找到答案，在书籍中遇见未来。",
    "每一本书，都是作者送给世界的礼物。",
    "让阅读成为习惯，让优秀成为品质。",
    "书是良师，书是益友，书是人生的导航。",
    "在文字的世界里，每个人都能找到属于自己的光。",
    "阅读，是通往智慧的捷径。",
    "书籍记录历史，阅读创造未来。",
    "让心灵在书海中遨游，让思想在阅读中飞翔。",
    "每天进步一点点，坚持阅读就是最好的投资。",
    "在书香中沉淀，在阅读中成长，在知识中升华。",
    "阅读是一种信仰，书籍是永恒的殿堂。",
    "让阅读点亮智慧之光，让书籍照亮前行之路。",
    "今天的阅读，是明天的底气。",
    "书中有黄金，更有精神的富矿。",
    "阅读让生命更有深度，让人生更有温度。"
];

// 获取随机语录（点击切换）
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * dailyQuotes.length);
    return dailyQuotes[randomIndex];
}

// 获取每日随机语录（初始加载）
function getDailyQuote() {
    const today = new Date().toDateString();
    let savedQuote = localStorage.getItem('dailyQuote');
    let savedDate = localStorage.getItem('dailyQuoteDate');
    
    // 如果日期变了，生成新语录
    if (savedDate !== today || !savedQuote) {
        savedQuote = getRandomQuote();
        localStorage.setItem('dailyQuote', savedQuote);
        localStorage.setItem('dailyQuoteDate', today);
    }
    
    return savedQuote;
}

// 默认账号配置
const accounts = {
    user: {
        username: 'user001',
        password: '123456'
    },
    admin: {
        username: 'admin001',
        password: 'admin123'
    }
};

// AI配置 - 后端API地址
const BACKEND_API_URL = 'http://localhost:5000';

let aiConfig = {
    endpoint: 'https://api.siliconflow.cn/v1/chat/completions',
    apiKey: '',
    model: 'Qwen/Qwen2.5-7B-Instruct',
    temperature: 0.7,
    maxTokens: 2048
};

// 示例书籍数据 - 包含images文件夹中的书籍
const sampleBooks = [
    // 大模型与AI类
    {
        id: 1,
        title: '大模型技术30讲',
        author: 'Sebastian Raschka',
        category: '人工智能',
        cover: 'images/大模型技术30讲.jpg',
        description: '从基础到实践，全面讲解大模型技术的核心原理与应用。',
        status: '可借阅'
    },
    {
        id: 2,
        title: '一本书玩转DeepSeek',
        author: '陈云飞',
        category: '人工智能',
        cover: 'images/一本书玩转deepseek.jpg',
        description: 'DeepSeek大模型的实战指南，帮助你快速上手AI应用开发。',
        status: '可借阅'
    },
    {
        id: 3,
        title: '从零构建大模型',
        author: 'Sebastian Raschka',
        category: '人工智能',
        cover: 'images/从零构建大模型.jpg',
        description: '手把手教你从零开始构建大型语言模型，深入理解其工作原理。',
        status: '可借阅'
    },
    {
        id: 4,
        title: '大模型应用开发极简入门',
        author: 'Aurélien Géron',
        category: '人工智能',
        cover: 'images/大模型应用开发极简入门.jpg',
        description: '快速入门大模型应用开发，适合初学者和开发者。',
        status: '可借阅'
    },
    {
        id: 5,
        title: '走进具身智能',
        author: '陈光',
        category: '人工智能',
        cover: 'images/走进具身智能.jpg',
        description: '探索具身智能的前沿技术，了解机器人与AI的融合发展。',
        status: '可借阅'
    },
    
    // 英语考试类
    {
        id: 6,
        title: '星火英语六级词汇',
        author: '星火英语考试研究中心',
        category: '英语考试',
        cover: 'images/星火英语六级词汇.jpg',
        description: '六级高频词汇精讲，配合真题例句，高效备考六级。',
        status: '可借阅'
    },
    {
        id: 7,
        title: '华研外语六级英语考试真题',
        author: '华研外语',
        category: '英语考试',
        cover: 'images/华研外语六级英语考试真题.jpg',
        description: '历年六级真题精选，详细解析，帮助你了解考试规律。',
        status: '可借阅'
    },
    {
        id: 8,
        title: '华研外语四级英语考试真题',
        author: '华研外语',
        category: '英语考试',
        cover: 'images/华研外语四级英语考试真题.jpg',
        description: '四级真题集锦，全面覆盖听说读写各项技能。',
        status: '可借阅'
    },
    {
        id: 9,
        title: '新东方英语六级',
        author: '新东方考试研究中心',
        category: '英语考试',
        cover: 'images/新东方英语六级.jpg',
        description: '新东方权威六级备考资料，名师指导，系统提升。',
        status: '可借阅'
    },
    {
        id: 10,
        title: '正版外刊精读点津',
        author: '外刊编辑部',
        category: '英语学习',
        cover: 'images/正版外刊精读点津.jpg',
        description: '精选外刊文章，提升英语阅读能力和理解水平。',
        status: '可借阅'
    },
    
    // 计算机与算法类
    {
        id: 11,
        title: '数据结构、算法与应用',
        author: 'Sartaj Sahni',
        category: '计算机科学',
        cover: 'images/数据结构、算法与应用.jpg',
        description: '经典计算机教材，全面讲解数据结构与算法的理论和实践。',
        status: '可借阅'
    },
    
    // 文学类
    {
        id: 12,
        title: '三体',
        author: '刘慈欣',
        category: '科幻小说',
        cover: 'images/三体.jpeg',
        description: '中国科幻小说巅峰之作，雨果奖获奖作品。',
        status: '可借阅'
    },
    {
        id: 13,
        title: '活着',
        author: '余华',
        category: '当代文学',
        cover: 'images/活着.jpg',
        description: '一个关于苦难与坚韧的故事，余华代表作品。',
        status: '可借阅'
    },
    {
        id: 14,
        title: '人类简史',
        author: '尤瓦尔·赫拉利',
        category: '历史',
        cover: 'images/人类简史.jpg',
        description: '从认知革命到科学革命，全面解读人类历史的发展脉络。',
        status: '可借阅'
    },
    {
        id: 15,
        title: '中华文化概况',
        author: '文化研究编委会',
        category: '文化',
        cover: 'images/中华文化概况.jpg',
        description: '系统介绍中华传统文化的精髓与传承。',
        status: '可借阅'
    }
];

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    generateCaptcha();
    setupEventListeners();
    loadVideos();
    initUserAvatar();
    loadHistoryPanel();
    initGlobalTitle();
});

// 初始化页面
function initializePage() {
    showPage('loginPage');
    
    // 加载保存的AI配置
    const savedConfig = localStorage.getItem('aiConfig');
    if (savedConfig) {
        aiConfig = JSON.parse(savedConfig);
        loadAIConfig();
    }
    
    // 初始化助手角色
    initializeAssistant();
}

// 初始化助手角色
function initializeAssistant() {
    // 尝试从localStorage恢复之前保存的角色
    const savedAssistant = localStorage.getItem('currentAssistant');
    if (savedAssistant && (savedAssistant === 'lingling' || savedAssistant === 'xiaoyi')) {
        currentAssistant = savedAssistant;
        console.log(`[初始化] 恢复保存的角色: ${currentAssistant}`);
    }
    
    const assistant = assistants[currentAssistant];
    
    // 更新头部显示
    const avatarImg = document.getElementById('assistantAvatar');
    if (avatarImg) {
        avatarImg.src = assistant.avatar;
    }
    
    const nameEl = document.getElementById('assistantName');
    if (nameEl) {
        nameEl.textContent = assistant.name;
    }
    
    // 更新欢迎消息
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        welcomeMessage.textContent = assistant.welcomeMessage;
    }
    
    // 更新欢迎消息的头像
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        const firstAvatar = chatMessages.querySelector('.assistant-avatar-mini img');
        if (firstAvatar) {
            firstAvatar.src = assistant.avatar;
        }
    }
    
    console.log(`[初始化] 当前助手: ${assistant.name} (${currentAssistant})`);
}

// 设置事件监听器
function setupEventListeners() {
    // 登录表单提交
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // 登录选项卡切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentRole = this.dataset.role;
            
            // 自动填充对应角色的用户名和密码
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            if (currentRole === 'user') {
                usernameInput.value = 'user001';
                passwordInput.value = '123456';
            } else if (currentRole === 'admin') {
                usernameInput.value = 'admin001';
                passwordInput.value = 'admin123';
            }
        });
    });
    
    // 用户端导航（圆形导航）
    const navCircles = document.querySelectorAll('.nav-circle');
    navCircles.forEach(circle => {
        circle.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            switchUserSection(page);
            
            // 更新active状态
            navCircles.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 管理员端导航
    const adminLinks = document.querySelectorAll('.admin-link');
    adminLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.adminPage;
            switchAdminSection(page);
        });
    });
    
    // 汉堡菜单
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // AI配置表单
    const aiConfigForm = document.getElementById('aiConfigForm');
    if (aiConfigForm) {
        aiConfigForm.addEventListener('submit', saveAIConfig);
    }
    
    // Temperature滑块
    const temperatureSlider = document.getElementById('temperature');
    const temperatureValue = document.getElementById('temperatureValue');
    if (temperatureSlider && temperatureValue) {
        temperatureSlider.addEventListener('input', function() {
            temperatureValue.textContent = this.value;
        });
    }
    
    // 验证码画布点击刷新
    const captchaCanvas = document.getElementById('captchaCanvas');
    if (captchaCanvas) {
        captchaCanvas.addEventListener('click', generateCaptcha);
    }
}

// 生成验证码
function generateCaptcha() {
    const canvas = document.getElementById('captchaCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    captchaText = '';
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 背景
    ctx.fillStyle = '#1E2126';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 生成验证码文本
    for (let i = 0; i < 4; i++) {
        captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // 绘制验证码
    ctx.font = 'bold 26px Arial';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    
    for (let i = 0; i < captchaText.length; i++) {
        ctx.fillStyle = `hsl(${Math.random() * 360}, 60%, 65%)`;
        ctx.save();
        ctx.translate(20 + i * 28, 24);
        ctx.rotate((Math.random() - 0.5) * 0.3);
        ctx.fillText(captchaText[i], 0, 0);
        ctx.restore();
    }
    
    // 添加干扰线
    for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(123, 139, 156, 0.3)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
    }
    
    // 添加干扰点
    for (let i = 0; i < 20; i++) {
        ctx.fillStyle = `rgba(123, 139, 156, ${Math.random() * 0.3})`;
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1, 0, 2 * Math.PI);
        ctx.fill();
    }
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const captcha = document.getElementById('captcha').value;
    
    // 验证验证码
    if (captcha.toUpperCase() !== captchaText) {
        alert('验证码错误，请重新输入');
        generateCaptcha();
        document.getElementById('captcha').value = '';
        return;
    }
    
    // 验证账号密码
    const account = accounts[currentRole];
    if (username === account.username && password === account.password) {
        isLoggedIn = true;
        
        const loginPage = document.getElementById('loginPage');
        
        // 添加淡出动画到登录页面
        loginPage.style.opacity = '0';
        loginPage.style.transition = 'opacity 0.5s ease';
        
        // 显示loading动画
        setTimeout(() => {
            loginPage.style.display = 'none';
            showLoadingScreen();
        }, 500);
        
        // 延迟跳转，创造丝滑转场效果
        setTimeout(() => {
            // 根据角色跳转到对应页面
            if (currentRole === 'user') {
                showPage('userPage');
                loadUserBooks();
            } else {
                showPage('adminPage');
                // 初始化数据管理页面
                initDataManagement();
            }
            
            // 清空表单
            document.getElementById('loginForm').reset();
            
            // 隐藏loading动画并确保登录页面不再显示
            hideLoadingScreen();
        }, 2000);
    } else {
        alert('用户名或密码错误');
        generateCaptcha();
        document.getElementById('captcha').value = '';
    }
}

// 显示loading屏幕
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('active');
    }
}

// 隐藏loading屏幕
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.remove('active');
        }, 300);
    }
}

// 退出登录
function logout() {
    isLoggedIn = false;
    const loginPage = document.getElementById('loginPage');
    
    // 重置登录页面样式
    loginPage.style.opacity = '1';
    loginPage.style.display = 'flex';
    
    showPage('loginPage');
    generateCaptcha();
}

// 显示页面
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 初始化全局标题
function initGlobalTitle() {
    const globalTitle = document.getElementById('globalTitle');
    if (globalTitle) {
        // 默认隐藏（首页使用自己的hero-title）
        globalTitle.style.opacity = '0';
    }
}

// 切换用户端页面
function switchUserSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === sectionId) {
            link.classList.add('active');
        }
    });
    
    // 关闭移动端菜单
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }
    
    // 控制快捷图标显示：在智能对话页面隐藏
    const assistantFab = document.getElementById('assistantFab');
    if (assistantFab) {
        if (sectionId === 'assistant') {
            assistantFab.style.display = 'none';
        } else {
            assistantFab.style.display = 'flex';
        }
    }
    
    // 控制全局标题显示：只在小助手页面显示
    const globalTitle = document.getElementById('globalTitle');
    if (globalTitle) {
        globalTitle.classList.remove('home-position', 'assistant-position');
        if (sectionId === 'assistant') {
            // 小助手页面：显示标题
            globalTitle.classList.add('assistant-position');
        } else {
            // 其他页面（包括首页）：隐藏全局标题
            globalTitle.classList.add('home-position');
        }
    }
}

// 切换管理员端页面
function switchAdminSection(sectionId) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // 如果是数据管理页面，重新初始化图表
        if (sectionId === 'data-management') {
            // 延迟初始化，确保DOM已渲染
            setTimeout(() => {
                if (typeof Chart !== 'undefined') {
                    initDataManagement();
                }
            }, 100);
        }
        
        // 如果是座位管理页面，初始化座位
        if (sectionId === 'seat-management') {
            setTimeout(() => {
                initSeatManagement();
            }, 100);
        }
    }
    
    const adminLinks = document.querySelectorAll('.admin-link');
    adminLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.adminPage === sectionId) {
            link.classList.add('active');
        }
    });
}

// 加载用户端书籍 - 显示在新布局中
function loadUserBooks() {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) {
        console.error('booksGrid元素未找到');
        return;
    }
    
    booksGrid.innerHTML = '';
    
    // 显示前6本书
    const displayBooks = sampleBooks.slice(0, 6);
    displayBooks.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
    
    // 立即初始化语录和水波纹
    console.log('=== 开始初始化语录和水波纹 ===');
    updateDailyQuote();
    setupHomePageRipples();
    console.log('=== 初始化完成 ===');
}

// 更新每日语录
function updateDailyQuote() {
    console.log('📖 开始更新每日语录');
    const quoteElement = document.getElementById('dailyQuote');
    if (quoteElement) {
        console.log('✅ 找到dailyQuote元素');
        quoteElement.textContent = getDailyQuote();
        // 添加点击事件监听器
        setupQuoteClickHandler();
    } else {
        console.error('❌ 未找到dailyQuote元素');
    }
}

// 创建真实水面涟漪效果 - 模拟小石头落入水面
function createWaterRipple(x, y) {
    // 创建4圈涟漪，从中心逐渐扩散，颜色透明淡雅，速度较快
    const rippleTypes = [
        'ripple-wave-1',
        'ripple-wave-2',
        'ripple-wave-3',
        'ripple-wave-4'
    ];
    
    rippleTypes.forEach(type => {
        const ripple = document.createElement('div');
        ripple.className = `water-ripple ${type}`;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        document.body.appendChild(ripple);
        
        // 3.4秒后清理（最长动画2.8s + 最大延迟0.55s + 缓冲0.05s）
        setTimeout(() => {
            ripple.remove();
        }, 3400);
    });
}

// 直接的全局函数 - 点击切换语录
function changeQuote() {
    console.log('🎯 changeQuote 被调用了！');
    
    const quoteElement = document.getElementById('dailyQuote');
    if (!quoteElement) {
        console.error('❌ 未找到 dailyQuote 元素');
        return;
    }
    
    // 创建水波纹效果
    const rect = quoteElement.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    createWaterRipple(x, y);
    console.log('💧 水波纹已创建');
    
    // 淡出效果
    quoteElement.style.transition = 'opacity 0.3s ease';
    quoteElement.style.opacity = '0.3';
    
    setTimeout(() => {
        // 切换到新的语录
        const newQuote = getRandomQuote();
        quoteElement.textContent = newQuote;
        console.log('✅ 切换到新语录：', newQuote);
        
        // 淡入效果
        quoteElement.style.opacity = '1';
    }, 300);
}

// 设置语录点击切换功能（备用）
function setupQuoteClickHandler() {
    console.log('✅ setupQuoteClickHandler 已被调用（HTML已有onclick）');
}

// 全局函数 - 处理首页点击
function handleHomeClick(e) {
    // 如果点击的是可交互元素，不产生背景水波纹
    const target = e.target;
    if (target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.book-card') ||
        target.closest('.add-plan-btn') ||
        target.id === 'dailyQuote') {
        return;
    }
    
    console.log('💧 首页空白区域被点击，产生水波纹');
    createWaterRipple(e.clientX, e.clientY);
}

// 设置首页全局水波纹效果（备用）
function setupHomePageRipples() {
    console.log('✅ setupHomePageRipples 已被调用（HTML已有onclick）');
}

// 更新学习进度
function updateLearningProgress() {
    const progressData = {
        completed: 3,
        ongoing: 2,
        planned: 5,
        total: 10
    };
    
    const percentage = Math.round((progressData.completed / progressData.total) * 100);
    
    // 更新百分比显示
    const percentageEl = document.getElementById('progressPercentage');
    if (percentageEl) {
        percentageEl.textContent = percentage + '%';
    }
    
    // 更新进度数字
    const progressNumber = document.getElementById('progressNumber');
    if (progressNumber) {
        progressNumber.textContent = progressData.completed;
    }
    
    // 更新统计数字
    document.getElementById('completedBooks').textContent = progressData.completed;
    document.getElementById('ongoingBooks').textContent = progressData.ongoing;
    document.getElementById('plannedBooks').textContent = progressData.planned;
    
    // 更新圆形进度条
    const progressCircle = document.getElementById('progressCircle');
    if (progressCircle) {
        const circumference = 2 * Math.PI * 44; // r=44
        const offset = circumference - (percentage / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
    }
}

// 快速打开小助手
function openAssistantQuick() {
    switchUserSection('assistant');
}

// 显示添加计划弹窗
function showAddPlanModal() {
    alert('添加学习计划功能即将上线！\n\n您可以创建新的学习计划，设置学习目标和进度。');
}

// 添加书籍到学习包
function addBookToPackage() {
    alert('添加书籍到学习包功能\n\n您可以从图书馆选择书籍添加到当前学习包中。');
}

// 添加书籍到书架
function addToBookshelfModal() {
    alert('添加书籍到书架功能\n\n您可以从已借阅的书籍中选择添加到书架展示。');
}

// 播放网课
function playCourse(courseName) {
    alert('播放网课：' + courseName + '\n\n视频播放功能开发中...');
}

// 创建书籍卡片
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.onclick = () => showBookDetails(book);
    
    card.innerHTML = `
        <div class="book-cover">
            <svg viewBox="0 0 220 280" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="bookGrad${book.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#${Math.floor(Math.random()*16777215).toString(16)};stop-opacity:0.3" />
                        <stop offset="100%" style="stop-color:#${Math.floor(Math.random()*16777215).toString(16)};stop-opacity:0.3" />
                    </linearGradient>
                </defs>
                <rect width="220" height="280" fill="url(#bookGrad${book.id})"/>
                <text x="110" y="140" text-anchor="middle" fill="#FFFFFF" font-size="18" font-family="Microsoft YaHei" font-weight="500">
                    ${book.title}
                </text>
            </svg>
        </div>
        <div class="book-info">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p style="color: ${book.status === '可借阅' ? '#7B8B9C' : '#E5E7EB'}; font-weight: 400;">${book.status}</p>
        </div>
    `;
    
    return card;
}

// 显示书籍详情
function showBookDetails(book) {
    const modal = document.getElementById('bookModal');
    const modalBody = document.getElementById('bookModalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div style="padding: 20px;">
            <h2 style="margin-bottom: 20px; color: #FFFFFF;">${book.title}</h2>
            <div style="margin-bottom: 15px;">
                <p style="margin-bottom: 10px;"><strong>作者：</strong>${book.author}</p>
                <p style="margin-bottom: 10px;"><strong>分类：</strong>${book.category}</p>
                <p style="margin-bottom: 10px;"><strong>状态：</strong><span style="color: ${book.status === '可借阅' ? '#7B8B9C' : '#E5E7EB'}">${book.status}</span></p>
            </div>
            <div style="margin-bottom: 20px;">
                <p style="line-height: 1.8;">${book.description}</p>
            </div>
            <div style="display: flex; gap: 15px;">
                <button style="flex: 1; padding: 12px; background: #7B8B9C; color: #FFFFFF; border: none; border-radius: 10px; cursor: pointer; font-size: 15px; font-weight: 500;" onclick="borrowBook(${book.id})">
                    ${book.status === '可借阅' ? '立即借阅' : '已借出'}
                </button>
                <button style="flex: 1; padding: 12px; background: #3A3D43; color: #FFFFFF; border: 1px solid #404349; border-radius: 10px; cursor: pointer; font-size: 15px; font-weight: 500;" onclick="addToFavorites(${book.id})">
                    加入收藏
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// 关闭书籍详情弹窗
function closeBookModal() {
    const modal = document.getElementById('bookModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 借阅书籍
function borrowBook(bookId) {
    const book = sampleBooks.find(b => b.id === bookId);
    if (book && book.status === '可借阅') {
        alert(`成功借阅《${book.title}》`);
        book.status = '已借出';
        closeBookModal();
        loadUserBooks();
    }
}

// 添加到收藏
function addToFavorites(bookId) {
    const book = sampleBooks.find(b => b.id === bookId);
    if (book) {
        alert(`已将《${book.title}》加入收藏`);
    }
}

// 发送聊天消息
function sendMessage() {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    
    if (!input || !messagesContainer) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    // 添加用户消息
    const userMessageDiv = document.createElement('div');
    userMessageDiv.className = 'user-message';
    userMessageDiv.innerHTML = `
        <div class="message-bubble">
            <p>${message}</p>
        </div>
    `;
    messagesContainer.appendChild(userMessageDiv);
    
    // 清空输入框
    input.value = '';
    
    // 滚动到底部
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // 模拟AI回复
    setTimeout(() => {
        getAIResponse(message);
    }, 1000);
}

// 创建书籍推荐卡片
function createBookRecommendationCard(book) {
    const card = document.createElement('div');
    card.className = 'book-recommendation-card';
    card.innerHTML = `
        <div class="book-rec-cover">
            <img src="${book.cover}" alt="${book.title}" onerror="this.style.display='none'">
        </div>
        <div class="book-rec-info">
            <h4 class="book-rec-title">${book.title}</h4>
            <p class="book-rec-author">${book.author}</p>
            <div class="book-rec-actions">
                <button class="book-rec-btn book-rec-btn-primary" onclick="borrowBookFromCard(${book.id})">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                        <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                    </svg>
                    立即借阅
                </button>
                <button class="book-rec-btn book-rec-btn-secondary" onclick="addToBookshelf(${book.id})">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                        <path fill="currentColor" d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                    </svg>
                    加入书架
                </button>
            </div>
        </div>
    `;
    return card;
}

// 从卡片借阅书籍
function borrowBookFromCard(bookId) {
    const book = sampleBooks.find(b => b.id === bookId);
    if (book && book.status === '可借阅') {
        alert(`成功借阅《${book.title}》！\n请在30天内归还。`);
        book.status = '已借出';
    } else if (book && book.status === '已借出') {
        alert('该书籍已被借出，请稍后再试。');
    }
}

// 加入书架
function addToBookshelf(bookId) {
    const book = sampleBooks.find(b => b.id === bookId);
    if (!book) return;
    
    // 检查是否已在书架中
    if (userBookshelf.some(b => b.id === bookId)) {
        alert('该书籍已在您的书架中！');
        return;
    }
    
    userBookshelf.push({
        id: book.id,
        title: book.title,
        author: book.author,
        cover: book.cover,
        addedDate: new Date().toISOString()
    });
    
    // 保存到localStorage
    localStorage.setItem('userBookshelf', JSON.stringify(userBookshelf));
    
    alert(`《${book.title}》已加入您的书架！`);
}

// 获取AI回复 - 连接后端API
async function getAIResponse(userMessage) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const assistant = assistants[currentAssistant];
    let aiReply = '';
    let recommendedBooks = [];
    
    try {
        // 构建对话历史（最近5轮）
        const historyMessages = [];
        const messages = messagesContainer.querySelectorAll('.user-message, .assistant-message');
        const recentMessages = Array.from(messages).slice(-10); // 最近10条（5轮）
        
        recentMessages.forEach(msg => {
            const bubble = msg.querySelector('.message-bubble p');
            if (bubble) {
                const role = msg.classList.contains('user-message') ? 'user' : 'assistant';
                historyMessages.push({
                    role: role,
                    content: bubble.textContent.trim()
                });
            }
        });
        
        // 移除最后一条（当前用户消息已经在请求中）
        if (historyMessages.length > 0 && historyMessages[historyMessages.length - 1].role === 'user') {
            historyMessages.pop();
        }
        
        // 调用后端API
        const response = await fetch(`${BACKEND_API_URL}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: userMessage,
                character: currentAssistant,
                history: historyMessages
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                aiReply = data.response;
                recommendedBooks = findBooksInResponse(aiReply);
            } else {
                aiReply = `抱歉，${assistant.name}遇到了一些问题：${data.error}`;
            }
        } else {
            throw new Error(`HTTP ${response.status}`);
        }
        
    } catch (error) {
        console.error('AI请求失败:', error);
        aiReply = `抱歉，${assistant.name}暂时无法回应。请确保后端服务器正在运行。\n\n错误信息: ${error.message}`;
    }
        
    // 显示AI回复
    const assistantMessageDiv = document.createElement('div');
    assistantMessageDiv.className = 'assistant-message';
    assistantMessageDiv.innerHTML = `
        <div class="assistant-avatar-mini">
            <img src="${assistant.avatar}" alt="助手">
        </div>
        <div class="message-bubble">
            <p>${aiReply}</p>
        </div>
    `;
    messagesContainer.appendChild(assistantMessageDiv);
    
    // 如果有推荐的书籍，显示书籍卡片
    if (recommendedBooks.length > 0) {
        recommendedBooks.forEach((book, index) => {
            setTimeout(() => {
                const bookCardWrapper = document.createElement('div');
                bookCardWrapper.className = 'assistant-message';
                bookCardWrapper.innerHTML = `
                    <div class="assistant-avatar-mini" style="opacity: 0;"></div>
                `;
                const bookCard = createBookRecommendationCard(book);
                bookCardWrapper.appendChild(bookCard);
                messagesContainer.appendChild(bookCardWrapper);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 500 + index * 300);
        });
    }
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 在AI回复中查找提到的书籍
function findBooksInResponse(responseText) {
    const foundBooks = [];
    sampleBooks.forEach(book => {
        // 检查回复中是否提到了书名
        if (responseText.includes(book.title) || responseText.includes(book.title.replace(/《|》/g, ''))) {
            foundBooks.push(book);
        }
    });
    return foundBooks.slice(0, 3); // 最多返回3本书
}

// 根据用户消息推荐书籍
function findRecommendedBooks(userMessage) {
    const message = userMessage.toLowerCase();
    const recommendedBooks = [];
    
    // 关键词匹配逻辑
    if (message.includes('ai') || message.includes('人工智能') || message.includes('大模型') || message.includes('deepseek')) {
        recommendedBooks.push(...sampleBooks.filter(b => b.category === '人工智能').slice(0, 2));
    }
    if (message.includes('六级') || message.includes('英语') || message.includes('考试')) {
        recommendedBooks.push(...sampleBooks.filter(b => b.category === '英语考试' || b.category === '英语学习').slice(0, 2));
    }
    if (message.includes('算法') || message.includes('数据结构') || message.includes('编程') || message.includes('计算机')) {
        recommendedBooks.push(...sampleBooks.filter(b => b.category === '计算机科学').slice(0, 2));
    }
    if (message.includes('小说') || message.includes('文学') || message.includes('故事')) {
        recommendedBooks.push(...sampleBooks.filter(b => b.category === '科幻小说' || b.category === '当代文学').slice(0, 2));
    }
    if (message.includes('历史') || message.includes('文化')) {
        recommendedBooks.push(...sampleBooks.filter(b => b.category === '历史' || b.category === '文化').slice(0, 2));
    }
    
    // 如果没有匹配到，随机推荐
    if (recommendedBooks.length === 0) {
        const randomBooks = [...sampleBooks].sort(() => Math.random() - 0.5).slice(0, 2);
        recommendedBooks.push(...randomBooks);
    }
    
    return recommendedBooks.slice(0, 3); // 最多返回3本书
}

// 生成模拟回复
function generateMockResponse(userMessage) {
    const assistant = assistants[currentAssistant];
    const message = userMessage.toLowerCase();
    
    // 根据不同主题生成回复
    if (message.includes('ai') || message.includes('人工智能') || message.includes('大模型')) {
        return assistant.personality === 'cheerful' 
            ? 'AI和大模型现在超级火呢。我为你找到了几本超棒的书籍，从理论到实践都有哦，这些书能帮你从零开始掌握大模型技术。'
            : '关于人工智能和大模型，我为你精选了几本优质书籍。这些书籍涵盖了从基础理论到实战应用的完整知识体系，适合不同层次的学习者。';
    }
    if (message.includes('六级') || message.includes('四级') || message.includes('英语') || message.includes('考试')) {
        return assistant.personality === 'cheerful'
            ? '考试加油呀。我给你挑了几本超实用的备考资料，词汇、真题、技巧全都有，跟着这些书好好准备，考试一定能过的。'
            : '针对你的英语考试需求，我为你推荐以下备考书籍。这些资料涵盖词汇、真题和技巧训练，能够系统提升你的应试能力。';
    }
    if (message.includes('算法') || message.includes('数据结构') || message.includes('编程')) {
        return assistant.personality === 'cheerful'
            ? '算法和数据结构是编程的基础呢。我找到了一些经典教材，讲解特别清楚，还有很多实例，跟着学肯定能打好基础。'
            : '数据结构与算法是计算机科学的核心基础。我为你推荐的这些书籍理论扎实、案例丰富，适合系统学习和深入研究。';
    }
    if (message.includes('小说') || message.includes('文学') || message.includes('故事')) {
        return assistant.personality === 'cheerful'
            ? '喜欢看小说吗？我也超爱。这里有几本特别棒的作品，有科幻也有现实题材，每一本都能让你沉浸其中。'
            : '根据你对文学作品的兴趣，我为你推荐以下书籍。这些作品题材多样、文笔优美，具有较高的文学价值和阅读价值。';
    }
    
    // 默认回复
    return assistant.personality === 'cheerful'
        ? '嗯嗯，我明白你的需求啦。让我为你找几本合适的书籍吧，这些书都是精心挑选的，相信你会喜欢的。'
        : '我理解你的阅读需求。根据你的问题，我为你推荐以下书籍，希望能够满足你的学习和阅读需求。';
}

// 保存AI配置
function saveAIConfig(e) {
    e.preventDefault();
    
    aiConfig = {
        endpoint: document.getElementById('apiEndpoint').value,
        apiKey: document.getElementById('apiKey').value,
        model: document.getElementById('modelName').value,
        temperature: parseFloat(document.getElementById('temperature').value),
        maxTokens: parseInt(document.getElementById('maxTokens').value)
    };
    
    // 保存到本地存储
    localStorage.setItem('aiConfig', JSON.stringify(aiConfig));
    
    // 更新状态显示
    const statusIndicator = document.querySelector('.status-indicator');
        if (statusIndicator) {
            statusIndicator.textContent = '已配置';
            statusIndicator.style.color = '#FFFFFF';
        }
    
    alert('AI配置已保存');
}

// 加载AI配置
function loadAIConfig() {
    document.getElementById('apiEndpoint').value = aiConfig.endpoint;
    document.getElementById('apiKey').value = aiConfig.apiKey;
    document.getElementById('modelName').value = aiConfig.model;
    document.getElementById('temperature').value = aiConfig.temperature;
    document.getElementById('temperatureValue').textContent = aiConfig.temperature;
    document.getElementById('maxTokens').value = aiConfig.maxTokens;
    
    if (aiConfig.apiKey) {
        const statusIndicator = document.querySelector('.status-indicator');
        if (statusIndicator) {
            statusIndicator.textContent = '已配置';
            statusIndicator.style.color = '#FFFFFF';
        }
    }
}

// 测试AI连接
async function testAIConnection() {
    const apiKey = document.getElementById('apiKey').value;
    const endpoint = document.getElementById('apiEndpoint').value;
    const model = document.getElementById('modelName').value;
    
    if (!apiKey) {
        alert('请先输入API密钥');
        return;
    }
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    {
                        role: 'user',
                        content: '测试连接'
                    }
                ],
                max_tokens: 10
            })
        });
        
        if (response.ok) {
            alert('连接测试成功！');
            const statusIndicator = document.querySelector('.status-indicator');
            if (statusIndicator) {
                statusIndicator.textContent = '连接正常';
                statusIndicator.style.color = '#FFFFFF';
            }
        } else {
            alert('连接失败，请检查API密钥和端点配置');
        }
    } catch (error) {
        console.error('测试连接失败:', error);
        alert('连接测试失败: ' + error.message);
    }
}

// 显示添加书籍弹窗
function showAddBookModal() {
    alert('添加书籍功能待实现');
}

// ==================== 视频管理功能 ====================

// 加载视频列表
function loadVideos() {
    const savedVideos = localStorage.getItem('seatVideos');
    if (savedVideos) {
        videoData = JSON.parse(savedVideos);
    }
    updateVideoList();
}

// ==================== 监控视频加载功能 ====================

// 加载监控视频
// 为指定座位加载监控视频
async function loadMonitoringVideoForSeat(seatId) {
    const video = document.getElementById('monitorVideo');
    const loadingPlaceholder = document.getElementById('loadingMonitor');
    const noSeatSelected = document.getElementById('noSeatSelected');
    const monitorTitle = document.getElementById('monitorTitle');
    const monitorStatus = document.getElementById('monitorStatus');
    const loadingText = document.getElementById('loadingText');
    
    if (!video || !loadingPlaceholder) {
        console.warn('[监控视频] 未找到视频元素');
        return;
    }
    
    try {
        // 隐藏"请选择座位"占位符
        if (noSeatSelected) {
            noSeatSelected.style.display = 'none';
        }
        
        // 显示加载状态
        loadingPlaceholder.style.display = 'flex';
        video.style.display = 'none';
        
        // 更新加载提示文本
        if (loadingText) {
            loadingText.textContent = `正在切换到 ${seatId} 号座位...`;
        }
        
        // 从后端获取监控视频列表
        const response = await fetch(`${BACKEND_API_URL}/api/monitoring/videos`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success || !data.videos || data.videos.length === 0) {
            throw new Error('没有可用的监控视频');
        }
        
        // 获取第一个视频（实际上所有座位都使用同一个视频）
        const monitoringVideo = data.videos[0];
        console.log(`[监控视频] 为座位 ${seatId} 加载: ${monitoringVideo.name}`);
        
        // 设置视频源
        const videoUrl = `${BACKEND_API_URL}${monitoringVideo.path}`;
        console.log(`[监控视频] 准备加载视频: ${videoUrl}`);
        
        // 清除之前的事件监听器
        video.onloadedmetadata = null;
        video.onerror = null;
        
        // 设置新的事件监听器
        video.onerror = function(e) {
            console.error('[监控视频] 加载失败，错误详情:', e);
            console.error('[监控视频] 视频URL:', videoUrl);
            console.error('[监控视频] 视频元素状态:', {
                networkState: video.networkState,
                readyState: video.readyState,
                error: video.error
            });
            
            loadingPlaceholder.style.display = 'flex';
            loadingPlaceholder.innerHTML = `
                <svg viewBox="0 0 24 24" width="48" height="48">
                    <path fill="#ef4444" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
                <p style="font-size: 13px; margin: 8px 0 4px 0; color: #ef4444;">监控视频加载失败</p>
                <span class="interface-note">错误代码: ${video.error ? video.error.code : '未知'}</span>
            `;
        };
        
        video.onloadedmetadata = function() {
            console.log(`[监控视频] 座位 ${seatId} 监控加载完成，时长: ${video.duration.toFixed(2)}秒`);
            
            // 隐藏加载状态
            loadingPlaceholder.style.display = 'none';
            
            // 显示视频
            video.style.display = 'block';
            
            // 更新标题显示座位编号
            if (monitorTitle) {
                monitorTitle.textContent = `📹 ${seatId} 号座位监控`;
            }
            
            // 显示监控状态
            if (monitorStatus) {
                monitorStatus.style.display = 'flex';
            }
            
            // 自动播放
            video.play().then(() => {
                console.log(`[监控视频] 座位 ${seatId} 开始播放`);
            }).catch(err => {
                console.warn('[监控视频] 自动播放失败:', err);
                // 如果自动播放失败，显示控制条让用户手动播放
                video.controls = true;
            });
        };
        
        // 设置视频源（在事件监听器之后）
        video.src = videoUrl;
        video.load(); // 强制重新加载
        
    } catch (error) {
        console.error('[监控视频] 错误:', error);
        loadingPlaceholder.innerHTML = `
            <svg viewBox="0 0 24 24" width="48" height="48">
                <path fill="#ef4444" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            <p style="font-size: 13px; margin: 8px 0 4px 0; color: #ef4444;">无法连接监控服务器</p>
            <span class="interface-note">${error.message}</span>
        `;
    }
}

// 显示视频上传弹窗
function showAddVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.add('active');
        
        // 重置表单
        const form = document.getElementById('videoUploadForm');
        if (form) {
            form.reset();
        }
        
        // 隐藏文件信息
        const fileInfo = document.getElementById('fileInfo');
        if (fileInfo) {
            fileInfo.style.display = 'none';
        }
        
        // 显示上传占位符
        const placeholder = document.querySelector('.file-upload-placeholder');
        if (placeholder) {
            placeholder.style.display = 'block';
        }
    }
}

// 关闭视频上传弹窗
function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 处理文件选择
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('videoFileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                displayFileInfo(file);
            }
        });
    }
    
    // 视频上传表单提交
    const uploadForm = document.getElementById('videoUploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleVideoUpload();
        });
    }
});

// 显示文件信息
function displayFileInfo(file) {
    const fileInfo = document.getElementById('fileInfo');
    const placeholder = document.querySelector('.file-upload-placeholder');
    
    if (fileInfo && placeholder) {
        // 隐藏占位符，显示文件信息
        placeholder.style.display = 'none';
        fileInfo.style.display = 'block';
        
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        fileInfo.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <svg viewBox="0 0 24 24" width="32" height="32">
                    <path fill="#6B7C8C" d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>
                </svg>
                <div style="flex: 1;">
                    <p style="font-weight: 500; margin-bottom: 4px;">${file.name}</p>
                    <p style="font-size: 13px; color: var(--light-text);">${fileSizeMB} MB</p>
                </div>
            </div>
        `;
    }
}

// 处理视频上传
function handleVideoUpload() {
    const titleInput = document.getElementById('videoTitleInput');
    const descInput = document.getElementById('videoDescriptionInput');
    const fileInput = document.getElementById('videoFileInput');
    
    if (!titleInput || !descInput || !fileInput) return;
    
    const file = fileInput.files[0];
    if (!file) {
        alert('请选择视频文件');
        return;
    }
    
    // 检查文件大小（限制100MB）
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
        alert('视频文件大小不能超过100MB');
        return;
    }
    
    // 创建视频对象URL
    const reader = new FileReader();
    reader.onload = function(e) {
        const videoObj = {
            id: Date.now(),
            title: titleInput.value,
            description: descInput.value,
            fileName: file.name,
            fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
            uploadDate: new Date().toLocaleString('zh-CN'),
            url: e.target.result // Base64编码的视频数据
        };
        
        // 添加到视频列表
        videoData.push(videoObj);
        
        // 保存到localStorage
        try {
            localStorage.setItem('seatVideos', JSON.stringify(videoData));
            alert('视频上传成功！');
            closeVideoModal();
            updateVideoList();
        } catch (error) {
            // localStorage容量限制
            alert('视频文件过大，无法保存。建议使用较小的视频文件或使用服务器存储。');
            videoData.pop(); // 移除刚添加的视频
        }
    };
    
    reader.readAsDataURL(file);
}

// 更新视频列表
function updateVideoList() {
    const container = document.getElementById('videoListContainer');
    if (!container) return;
    
    if (videoData.length === 0) {
        container.innerHTML = `
            <div class="empty-video-state">
                <svg viewBox="0 0 24 24" width="48" height="48">
                    <path fill="#6B7C8C" d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>
                </svg>
                <p>暂无视频，请上传</p>
            </div>
        `;
    } else {
        container.innerHTML = videoData.map(video => `
            <div class="video-item" onclick="playVideo(${video.id})">
                <div class="video-item-thumbnail">
                    <svg viewBox="0 0 24 24" width="48" height="48">
                        <path fill="#FFFFFF" d="M8 5v14l11-7z"/>
                    </svg>
                </div>
                <div class="video-item-info">
                    <h4>${video.title}</h4>
                    <p>${video.fileName}</p>
                    <p class="video-item-meta">${video.fileSize} · ${video.uploadDate}</p>
                </div>
                <div class="video-item-actions">
                    <button class="video-action-btn" onclick="event.stopPropagation(); deleteVideo(${video.id})" title="删除">
                        <svg viewBox="0 0 24 24" width="20" height="20">
                            <path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// 播放视频
function playVideo(videoId) {
    const video = videoData.find(v => v.id === videoId);
    if (!video) return;
    
    const videoPlayer = document.getElementById('seatVideoPlayer');
    const placeholder = document.getElementById('noVideoPlaceholder');
    const videoInfo = document.getElementById('videoInfo');
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');
    
    if (videoPlayer && placeholder && videoInfo) {
        // 设置视频源
        videoPlayer.src = video.url;
        
        // 显示播放器，隐藏占位符
        videoPlayer.style.display = 'block';
        placeholder.style.display = 'none';
        
        // 显示视频信息
        videoInfo.style.display = 'block';
        if (videoTitle) videoTitle.textContent = video.title;
        if (videoDescription) videoDescription.textContent = video.description || '暂无描述';
        
        // 播放视频
        videoPlayer.load();
        videoPlayer.play().catch(err => {
            console.log('视频播放失败:', err);
        });
    }
}

// 删除视频
function deleteVideo(videoId) {
    if (!confirm('确定要删除这个视频吗？')) return;
    
    // 从数组中移除
    videoData = videoData.filter(v => v.id !== videoId);
    
    // 更新localStorage
    localStorage.setItem('seatVideos', JSON.stringify(videoData));
    
    // 更新列表
    updateVideoList();
    
    // 如果正在播放的是被删除的视频，清空播放器
    const videoPlayer = document.getElementById('seatVideoPlayer');
    const placeholder = document.getElementById('noVideoPlaceholder');
    const videoInfo = document.getElementById('videoInfo');
    
    if (videoPlayer && placeholder && videoInfo) {
        const currentVideo = videoData.find(v => v.url === videoPlayer.src);
        if (!currentVideo) {
            videoPlayer.pause();
            videoPlayer.src = '';
            videoPlayer.style.display = 'none';
            placeholder.style.display = 'flex';
            videoInfo.style.display = 'none';
        }
    }
    
    alert('视频已删除');
}

// 点击弹窗外部关闭
window.onclick = function(event) {
    const bookModal = document.getElementById('bookModal');
    const videoModal = document.getElementById('videoModal');
    const studyPackModal = document.getElementById('studyPackModal');
    
    if (event.target === bookModal) {
        closeBookModal();
    }
    
    if (event.target === videoModal) {
        closeVideoModal();
    }
    
    if (event.target === studyPackModal) {
        closeStudyPackModal();
    }
}

// 支持Enter发送消息
document.addEventListener('keydown', function(e) {
    const chatInput = document.getElementById('chatInput');
    if (chatInput && document.activeElement === chatInput) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    }
});

// ==================== 座位管理功能 ====================

// 座位数据
let totalSeats = 120; // 总座位数
let seatsPerPage = 56; // 每页显示座位数（7行x8列）
let currentSeatPage = 1;
let totalSeatPages = Math.ceil(totalSeats / seatsPerPage);
let seatData = [];

// 初始化座位数据
function initSeatData() {
    seatData = [];
    const statuses = ['available', 'occupied', 'temporarily-away'];
    
    for (let i = 1; i <= totalSeats; i++) {
        // 随机分配状态
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        seatData.push({
            id: i,
            status: randomStatus
        });
    }
}

// 渲染座位
function renderSeats() {
    const seatGrid = document.getElementById('seatGrid');
    if (!seatGrid) return;
    
    seatGrid.innerHTML = '';
    
    // 计算当前页显示的座位
    const startIndex = (currentSeatPage - 1) * seatsPerPage;
    const endIndex = Math.min(startIndex + seatsPerPage, totalSeats);
    
    // 渲染当前页的座位
    for (let i = startIndex; i < endIndex; i++) {
        const seat = seatData[i];
        const seatElement = document.createElement('div');
        seatElement.className = `seat-item ${seat.status}`;
        seatElement.innerHTML = `
            <svg class="seat-shape" viewBox="0 0 48 60" width="100%" height="100%">
                <!-- 椅背 -->
                <rect x="10" y="4" width="28" height="6" rx="3" fill="currentColor" opacity="0.85"/>
                <!-- 座位主体 -->
                <rect x="8" y="12" width="32" height="16" rx="5" fill="currentColor"/>
                <!-- 左扶手 -->
                <rect x="6" y="14" width="3" height="10" rx="1.5" fill="currentColor" opacity="0.75"/>
                <!-- 右扶手 -->
                <rect x="39" y="14" width="3" height="10" rx="1.5" fill="currentColor" opacity="0.75"/>
                <!-- 座位编号（放在下方） -->
                <text x="24" y="46" text-anchor="middle" dominant-baseline="middle" fill="#ffffff" font-size="22" font-weight="300" font-family="'SF Pro Display', 'Inter', 'Helvetica Neue', '-apple-system', 'system-ui', sans-serif" style="text-shadow: 0 1px 3px rgba(0,0,0,0.2); letter-spacing: -0.8px">${seat.id}</text>
            </svg>
        `;
        
        // 添加点击事件（可选）
        seatElement.addEventListener('click', () => {
            showSeatDetail(seat);
        });
        
        seatGrid.appendChild(seatElement);
    }
    
    // 统计全部120个座位的状态（而不是只统计当前页）
    let availableCount = 0;
    let occupiedCount = 0;
    let awayCount = 0;
    
    for (let i = 0; i < totalSeats; i++) {
        if (seatData[i].status === 'available') availableCount++;
        else if (seatData[i].status === 'occupied') occupiedCount++;
        else if (seatData[i].status === 'temporarily-away') awayCount++;
    }
    
    // 更新统计数据
    const availableCountEl = document.getElementById('availableCount');
    const occupiedCountEl = document.getElementById('occupiedCount');
    const awayCountEl = document.getElementById('awayCount');
    
    if (availableCountEl) availableCountEl.textContent = availableCount;
    if (occupiedCountEl) occupiedCountEl.textContent = occupiedCount;
    if (awayCountEl) awayCountEl.textContent = awayCount;
    
    // 更新分页信息
    updateSeatPagination();
}

// 更新分页信息
function updateSeatPagination() {
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (pageInfo) {
        pageInfo.textContent = `第 ${currentSeatPage} 页 / 共 ${totalSeatPages} 页`;
    }
    
    // 更新按钮状态
    if (prevBtn) {
        prevBtn.disabled = currentSeatPage === 1;
        prevBtn.style.opacity = currentSeatPage === 1 ? '0.4' : '1';
        prevBtn.style.cursor = currentSeatPage === 1 ? 'not-allowed' : 'pointer';
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentSeatPage === totalSeatPages;
        nextBtn.style.opacity = currentSeatPage === totalSeatPages ? '0.4' : '1';
        nextBtn.style.cursor = currentSeatPage === totalSeatPages ? 'not-allowed' : 'pointer';
    }
}

// 翻页功能
function changeSeatPage(direction) {
    const newPage = currentSeatPage + direction;
    
    if (newPage >= 1 && newPage <= totalSeatPages) {
        currentSeatPage = newPage;
        renderSeats();
    }
}

// 显示座位详情（可选功能）
function showSeatDetail(seat) {
    // 加载该座位的监控视频
    loadMonitoringVideoForSeat(seat.id);
    
    // 不再显示弹窗，直接通过视频监控展示
    console.log(`[座位详情] 切换到座位 ${seat.id} 的监控画面`);
}

// 切换区域
function switchArea() {
    alert('区域切换功能开发中...\n\n可切换的区域：\n- 共享学习空间A区\n- 共享学习空间B区\n- 阅览区C区\n- 自习区D区');
}

// ==================== 用户头像菜单功能 ====================

// 切换用户菜单显示/隐藏
function toggleUserMenu() {
    const menu = document.getElementById('userDropdownMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// 点击外部关闭菜单
document.addEventListener('click', function(e) {
    const userMenu = document.querySelector('.user-profile-menu');
    const dropdownMenu = document.getElementById('userDropdownMenu');
    
    if (userMenu && dropdownMenu && !userMenu.contains(e.target)) {
        dropdownMenu.classList.remove('active');
    }
});

// 打开个人中心
function openPersonalCenter(e) {
    if (e) e.preventDefault();
    toggleUserMenu();
    alert('个人中心功能开发中...\n\n将包含：\n- 个人信息管理\n- 借阅历史记录\n- 收藏夹\n- 学习统计');
}

// 打开账户设置
function openAccountSettings(e) {
    if (e) e.preventDefault();
    toggleUserMenu();
    alert('账户设置功能开发中...\n\n将包含：\n- 修改密码\n- 绑定邮箱/手机\n- 通知设置\n- 隐私设置');
}

// 打开头像上传
function openUploadAvatar(e) {
    if (e) e.preventDefault();
    toggleUserMenu();
    
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = handleAvatarUpload;
    input.click();
}

// 处理头像上传
function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // 检查文件大小（限制2MB）
    if (file.size > 2 * 1024 * 1024) {
        alert('图片大小不能超过2MB，请选择更小的图片。');
        return;
    }
    
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        const avatarData = event.target.result;
        
        // 更新所有头像显示
        const userAvatar = document.getElementById('userAvatar');
        const dropdownAvatar = document.getElementById('dropdownAvatar');
        
        if (userAvatar) userAvatar.src = avatarData;
        if (dropdownAvatar) dropdownAvatar.src = avatarData;
        
        // 保存到localStorage
        try {
            localStorage.setItem('userAvatar', avatarData);
            alert('头像更新成功！');
        } catch (error) {
            console.error('头像保存失败:', error);
            alert('头像保存失败，可能是存储空间不足。');
        }
    };
    
    reader.readAsDataURL(file);
}

// 加载保存的头像
function loadUserAvatar() {
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
        const userAvatar = document.getElementById('userAvatar');
        const dropdownAvatar = document.getElementById('dropdownAvatar');
        
        if (userAvatar) userAvatar.src = savedAvatar;
        if (dropdownAvatar) dropdownAvatar.src = savedAvatar;
    }
}

// ==================== 助手人物切换功能 ====================

// 切换助手人物
function toggleAssistant() {
    // 切换角色
    currentAssistant = currentAssistant === 'lingling' ? 'xiaoyi' : 'lingling';
    const assistant = assistants[currentAssistant];
    
    console.log(`[角色切换] 切换到: ${assistant.name} (${currentAssistant})`);
    
    // 更新头部的大头像
    const avatarImg = document.getElementById('assistantAvatar');
    if (avatarImg) {
        avatarImg.src = assistant.avatar;
        console.log(`[头像更新] ${assistant.avatar}`);
    }
    
    // 更新名称
    const nameEl = document.getElementById('assistantName');
    if (nameEl) {
        nameEl.textContent = assistant.name;
        console.log(`[名称更新] ${assistant.name}`);
    }
    
    // ⚠️ 关键修复：清除历史对话，避免之前角色的回复混淆AI
    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        // 清空所有消息
        messagesContainer.innerHTML = '';
        console.log(`[清除历史] 已清空之前的对话记录`);
        
        // 添加切换消息
        const switchMessage = document.createElement('div');
        switchMessage.className = 'system-message';
        switchMessage.innerHTML = `
            <div class="system-message-content">
                <svg viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
                <span>已切换至${assistant.name}，对话已重置</span>
            </div>
        `;
        messagesContainer.appendChild(switchMessage);
        
        // 添加新的欢迎消息（使用新助手的头像）
        setTimeout(() => {
            const welcomeMsg = document.createElement('div');
            welcomeMsg.className = 'assistant-message';
            welcomeMsg.innerHTML = `
                <div class="assistant-avatar-mini">
                    <img src="${assistant.avatar}" alt="助手">
                </div>
                <div class="message-bubble">
                    <p>${assistant.welcomeMessage}</p>
                </div>
            `;
            messagesContainer.appendChild(welcomeMsg);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            console.log(`[欢迎消息] 已添加${assistant.name}的欢迎消息`);
        }, 300);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // 保存当前角色到localStorage
    try {
        localStorage.setItem('currentAssistant', currentAssistant);
        console.log(`[本地存储] 已保存当前角色: ${currentAssistant}`);
    } catch (e) {
        console.warn('[本地存储] 保存失败:', e);
    }
}

// 切换历史对话面板
function toggleHistoryPanel() {
    const panel = document.getElementById('historyPanel');
    if (panel) {
        panel.classList.toggle('active');
    }
}

// 加载历史对话面板
function loadHistoryPanel() {
    const historyContent = document.getElementById('historyContent');
    if (!historyContent) return;
    
    historyContent.innerHTML = '';
    
    chatHistory.forEach((category, index) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'history-category';
        if (!category.expanded) {
            categoryDiv.classList.add('collapsed');
        }
        
        const categoryTitle = document.createElement('div');
        categoryTitle.className = 'history-category-title';
        categoryTitle.textContent = category.category;
        categoryTitle.onclick = () => toggleHistoryCategory(index);
        categoryDiv.appendChild(categoryTitle);
        
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'history-items';
        
        category.items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'history-item';
            itemDiv.onclick = () => loadHistoryChat(item);
            
            itemDiv.innerHTML = `
                <div class="history-item-header">
                    <h4 class="history-item-title">${item.title}</h4>
                    <span class="history-item-time">${item.time}</span>
                </div>
                <p class="history-item-preview">${item.preview}</p>
            `;
            
            itemsContainer.appendChild(itemDiv);
        });
        
        categoryDiv.appendChild(itemsContainer);
        historyContent.appendChild(categoryDiv);
    });
}

// 切换历史分类展开/收缩
function toggleHistoryCategory(index) {
    chatHistory[index].expanded = !chatHistory[index].expanded;
    loadHistoryPanel();
}

// 加载历史对话到聊天窗口
function loadHistoryChat(item) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // 清空当前消息
    messagesContainer.innerHTML = '';
    
    // 添加用户消息
    const userMsg = document.createElement('div');
    userMsg.className = 'user-message';
    userMsg.innerHTML = `
        <div class="message-bubble">
            <p>${item.title}</p>
        </div>
    `;
    messagesContainer.appendChild(userMsg);
    
    // 添加助手回复
    setTimeout(() => {
        const assistant = assistants[currentAssistant];
        const assistantMsg = document.createElement('div');
        assistantMsg.className = 'assistant-message';
        assistantMsg.innerHTML = `
            <div class="assistant-avatar-mini">
                <img src="${assistant.avatar}" alt="助手">
            </div>
            <div class="message-bubble">
                <p>${item.fullContent}</p>
            </div>
        `;
        messagesContainer.appendChild(assistantMsg);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 300);
}

// 创建新对话
function createNewChat() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // 保存当前对话到历史（如果有多条消息）
    const currentMessages = messagesContainer.querySelectorAll('.assistant-message, .user-message');
    if (currentMessages.length > 1) {
        // 提取第一条用户消息作为标题
        const firstUserMsg = messagesContainer.querySelector('.user-message');
        if (firstUserMsg) {
            const title = firstUserMsg.textContent.trim().substring(0, 50);
            const now = new Date();
            const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            
            // 添加到"其他"分类
            const otherCategory = chatHistory.find(c => c.category === '其他');
            if (otherCategory) {
                otherCategory.items.unshift({
                    id: Date.now(),
                    title: title,
                    preview: title,
                    time: timeStr,
                    fullContent: title
                });
                loadHistoryPanel();
            }
        }
    }
    
    // 清空消息并显示欢迎消息
    messagesContainer.innerHTML = '';
    const assistant = assistants[currentAssistant];
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'assistant-message';
    welcomeMsg.innerHTML = `
        <div class="assistant-avatar-mini">
            <img src="${assistant.avatar}" alt="助手">
        </div>
        <div class="message-bubble">
            <p>${assistant.welcomeMessage}</p>
        </div>
    `;
    messagesContainer.appendChild(welcomeMsg);
}

// 初始化用户头像
function initUserAvatar() {
    const userAvatarEl = document.getElementById('userChatAvatar');
    if (userAvatarEl) {
        const savedAvatar = localStorage.getItem('chatUserAvatar') || defaultUserAvatar;
        userAvatarEl.src = savedAvatar;
    }
}

// 打开头像上传模态框
function openUploadAvatar(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById('avatarModal');
    const preview = document.getElementById('avatarPreview');
    
    if (modal) {
        modal.classList.add('active');
        // 显示当前头像
        if (preview) {
            const currentAvatar = localStorage.getItem('chatUserAvatar') || defaultUserAvatar;
            preview.src = currentAvatar;
        }
    }
}

// 关闭头像上传模态框
function closeAvatarModal() {
    const modal = document.getElementById('avatarModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 预览头像
function previewAvatar(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件！');
        return;
    }
    
    // 检查文件大小（限制为2MB）
    if (file.size > 2 * 1024 * 1024) {
        alert('图片大小不能超过2MB！');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            preview.src = e.target.result;
        }
    };
    reader.readAsDataURL(file);
}

// 上传头像
function uploadAvatar() {
    const preview = document.getElementById('avatarPreview');
    if (!preview || !preview.src || preview.src === window.location.href) {
        alert('请先选择头像图片！');
        return;
    }
    
    // 保存头像到localStorage
    localStorage.setItem('chatUserAvatar', preview.src);
    
    // 更新所有显示头像的地方
    const userAvatarEl = document.getElementById('userChatAvatar');
    if (userAvatarEl) {
        userAvatarEl.src = preview.src;
    }
    
    // 关闭模态框
    closeAvatarModal();
    
    alert('头像更新成功！');
}

// 初始化座位管理
function initSeatManagement() {
    initSeatData();
    renderSeats();
    // 不再自动加载监控视频，等待用户点击座位
    console.log('[座位管理] 初始化完成，等待用户选择座位');
}

// ==================== 数据管理功能 ====================

let borrowTrendChart = null;
let categoryChart = null;

// 初始化数据管理页面
function initDataManagement() {
    // 确保Chart.js已加载
    if (typeof Chart === 'undefined') {
        console.error('Chart.js未加载');
        setTimeout(initDataManagement, 500); // 延迟重试
        return;
    }
    
    try {
        // 初始化图表
        initBorrowTrendChart();
        
        // 延迟初始化词云图，避免阻塞主流程
        setTimeout(() => {
            try {
                initWordCloud();
            } catch (error) {
                console.error('词云图初始化失败:', error);
            }
        }, 100);
        
        // 添加时间筛选按钮事件（仅首次添加）
        const timeFilters = document.querySelectorAll('.time-filter');
        timeFilters.forEach(btn => {
            // 移除旧的事件监听器，避免重复绑定
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
        });
        
        // 重新获取并绑定事件
        document.querySelectorAll('.time-filter').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.time-filter').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                updateBorrowTrendChart(this.dataset.period);
            });
        });
    } catch (error) {
        console.error('数据管理初始化失败:', error);
    }
}

// 初始化借阅趋势折线图
function initBorrowTrendChart() {
    const ctx = document.getElementById('borrowTrendChart');
    if (!ctx) return;
    
    // 如果已存在图表,先销毁
    if (borrowTrendChart) {
        borrowTrendChart.destroy();
    }
    
    borrowTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['11/25', '11/26', '11/27', '11/28', '11/29', '11/30', '12/01'],
            datasets: [
                // 前一周期数据（对比线）
                {
                    label: '前一周期',
                    data: [42, 48, 45, 52, 50, 55, 53],
                    borderColor: 'rgba(168, 223, 212, 0.6)',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    tension: 0.5,
                    fill: false,
                    pointRadius: 0,
                    pointHoverRadius: 2.5,
                    pointHoverBackgroundColor: 'rgba(168, 223, 212, 0.3)',
                    pointHoverBorderColor: 'rgba(168, 223, 212, 0.85)',
                    pointHoverBorderWidth: 1.2,
                    borderDash: [5, 5]
                },
                // 当前周期数据（主线）
                {
                    label: '本周期',
                    data: [44, 50, 47, 56, 52, 60, 57],
                    borderColor: '#7CBFB0',
                    backgroundColor: 'rgba(124, 191, 176, 0.08)',
                    borderWidth: 2.5,
                    tension: 0.5,
                    fill: true,
                    pointRadius: 0,
                    pointHoverRadius: 2.8,
                    pointHoverBackgroundColor: 'rgba(124, 191, 176, 0.35)',
                    pointHoverBorderColor: '#7CBFB0',
                    pointHoverBorderWidth: 1.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'line',
                        padding: 12,
                        font: {
                            size: 11,
                            family: 'Microsoft YaHei'
                        },
                        color: '#6b7280',
                        boxWidth: 20,
                        boxHeight: 2
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 26, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#7CBFB0',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    boxWidth: 8,
                    boxHeight: 8,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + ' 次';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.03)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#6b7280',
                        font: {
                            size: 11
                        },
                        padding: 8
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        color: '#6b7280',
                        font: {
                            size: 11
                        },
                        padding: 8
                    }
                }
            }
        }
    });
}

// 更新借阅趋势图表数据
function updateBorrowTrendChart(period) {
    if (!borrowTrendChart) return;
    
    let labels, currentData, previousData;
    
    switch(period) {
        case '7d':
            labels = ['11/25', '11/26', '11/27', '11/28', '11/29', '11/30', '12/01'];
            previousData = [42, 48, 45, 52, 50, 55, 53]; // 前一周
            currentData = [44, 50, 47, 56, 52, 60, 57]; // 本周
            break;
        case '30d':
            labels = ['10/02', '10/09', '10/16', '10/23', '10/30', '11/06', '11/13', '11/20', '11/27', '12/01'];
            previousData = [305, 362, 338, 398, 382, 428, 395, 460, 495, 468]; // 前30天
            currentData = [318, 375, 350, 415, 392, 445, 408, 480, 515, 485]; // 近30天
            break;
        case '90d':
            labels = ['9月', '10月', '11月'];
            previousData = [4280, 4950, 5380]; // 前90天
            currentData = [4520, 5230, 5680]; // 近90天
            break;
    }
    
    // 更新数据
    borrowTrendChart.data.labels = labels;
    borrowTrendChart.data.datasets[0].data = previousData;
    borrowTrendChart.data.datasets[1].data = currentData;
    
    // 完全重置点的样式配置，确保不显示
    borrowTrendChart.data.datasets[0].pointRadius = 0;
    borrowTrendChart.data.datasets[0].pointHoverRadius = 2.5;
    borrowTrendChart.data.datasets[0].pointBackgroundColor = 'transparent';
    borrowTrendChart.data.datasets[0].pointBorderColor = 'transparent';
    
    borrowTrendChart.data.datasets[1].pointRadius = 0;
    borrowTrendChart.data.datasets[1].pointHoverRadius = 2.8;
    borrowTrendChart.data.datasets[1].pointBackgroundColor = 'transparent';
    borrowTrendChart.data.datasets[1].pointBorderColor = 'transparent';
    
    // 使用 'none' 模式立即更新，不触发动画
    borrowTrendChart.update('none');
    
    // 强制重绘
    setTimeout(() => {
        if (borrowTrendChart) {
            borrowTrendChart.render();
        }
    }, 10);
}

// 词云图大词库（理科70%，文科30%）
const wordCloudLibrary = [
    // 理科 - 计算机与技术类
    { text: '人工智能', category: 'tech' },
    { text: '机器学习', category: 'tech' },
    { text: '深度学习', category: 'tech' },
    { text: '神经网络', category: 'tech' },
    { text: 'Python编程', category: 'tech' },
    { text: 'Java开发', category: 'tech' },
    { text: 'C++设计', category: 'tech' },
    { text: 'JavaScript', category: 'tech' },
    { text: '数据结构', category: 'tech' },
    { text: '算法设计', category: 'tech' },
    { text: '大数据分析', category: 'tech' },
    { text: '云计算技术', category: 'tech' },
    { text: '网络安全', category: 'tech' },
    { text: '区块链应用', category: 'tech' },
    { text: '物联网开发', category: 'tech' },
    { text: '计算机网络', category: 'tech' },
    { text: '操作系统', category: 'tech' },
    { text: '数据库设计', category: 'tech' },
    { text: '分布式系统', category: 'tech' },
    { text: '前端技术', category: 'tech' },
    { text: '后端架构', category: 'tech' },
    { text: 'Web开发', category: 'tech' },
    { text: '移动应用', category: 'tech' },
    { text: 'Docker容器', category: 'tech' },
    { text: 'Linux系统', category: 'tech' },
    { text: 'Git版本控制', category: 'tech' },
    { text: 'React框架', category: 'tech' },
    { text: 'Vue.js', category: 'tech' },
    { text: '微服务架构', category: 'tech' },
    { text: '信息安全', category: 'tech' },
    { text: '密码学原理', category: 'tech' },
    { text: '计算机视觉', category: 'tech' },
    { text: '自然语言', category: 'tech' },
    { text: '推荐算法', category: 'tech' },
    { text: '数据挖掘', category: 'tech' },
    { text: '软件工程', category: 'tech' },
    { text: '编译原理', category: 'tech' },
    { text: '图形学', category: 'tech' },
    { text: '并行计算', category: 'tech' },
    { text: '量子计算', category: 'tech' },
    { text: '边缘计算', category: 'tech' },
    { text: '5G通信', category: 'tech' },
    { text: '虚拟现实', category: 'tech' },
    { text: '增强现实', category: 'tech' },
    { text: '图像处理', category: 'tech' },
    { text: '语音识别', category: 'tech' },
    { text: '智能硬件', category: 'tech' },
    { text: '嵌入式系统', category: 'tech' },
    
    // 理科 - 数学与科学类
    { text: '线性代数', category: 'science' },
    { text: '高等数学', category: 'science' },
    { text: '概率统计', category: 'science' },
    { text: '离散数学', category: 'science' },
    { text: '数值分析', category: 'science' },
    { text: '微积分学', category: 'science' },
    { text: '复变函数', category: 'science' },
    { text: '理论物理', category: 'science' },
    { text: '量子力学', category: 'science' },
    { text: '电磁理论', category: 'science' },
    { text: '热力学', category: 'science' },
    { text: '有机化学', category: 'science' },
    { text: '生物科学', category: 'science' },
    { text: '基因工程', category: 'science' },
    { text: '生物信息', category: 'science' },
    { text: '分子生物学', category: 'science' },
    { text: '天体物理', category: 'science' },
    
    // 理科 - 工程类
    { text: '电子工程', category: 'engineering' },
    { text: '通信技术', category: 'engineering' },
    { text: '自动化控制', category: 'engineering' },
    { text: '机械设计', category: 'engineering' },
    { text: '电气自动化', category: 'engineering' },
    { text: '材料科学', category: 'engineering' },
    { text: '新能源技术', category: 'engineering' },
    { text: '环境工程', category: 'engineering' },
    { text: '控制理论', category: 'engineering' },
    { text: '信号处理', category: 'engineering' },
    { text: '机器人技术', category: 'engineering' },
    { text: '航空航天', category: 'engineering' },
    { text: '土木工程', category: 'engineering' },
    { text: '建筑设计', category: 'engineering' },
    
    // 文科 - 经济管理类
    { text: '经济理财', category: 'business' },
    { text: '微观经济', category: 'business' },
    { text: '宏观经济', category: 'business' },
    { text: '金融投资', category: 'business' },
    { text: '会计财务', category: 'business' },
    { text: '市场营销', category: 'business' },
    { text: '企业管理', category: 'business' },
    { text: '战略规划', category: 'business' },
    { text: '人力资源', category: 'business' },
    { text: '供应链', category: 'business' },
    { text: '项目管理', category: 'business' },
    { text: '创业创新', category: 'business' },
    { text: '股票投资', category: 'business' },
    { text: '风险管理', category: 'business' },
    
    // 文科 - 人文社科类
    { text: '心理咨询', category: 'arts' },
    { text: '认知心理', category: 'arts' },
    { text: '社会心理', category: 'arts' },
    { text: '哲学思辨', category: 'arts' },
    { text: '逻辑推理', category: 'arts' },
    { text: '伦理道德', category: 'arts' },
    { text: '历史考古', category: 'arts' },
    { text: '文学鉴赏', category: 'arts' },
    { text: '语言学习', category: 'arts' },
    { text: '社会学', category: 'arts' },
    { text: '法律法规', category: 'arts' },
    { text: '教育心理', category: 'arts' },
    { text: '传媒传播', category: 'arts' },
    { text: '艺术设计', category: 'arts' },
    { text: '文化研究', category: 'arts' },
    { text: '政治理论', category: 'arts' },
    { text: '国际关系', category: 'arts' },
    { text: '新闻写作', category: 'arts' },
    { text: '古典文学', category: 'arts' },
    { text: '现代文学', category: 'arts' },
    { text: '诗歌鉴赏', category: 'arts' },
    { text: '戏剧表演', category: 'arts' },
    { text: '音乐理论', category: 'arts' },
    { text: '美术创作', category: 'arts' }
];

// 马卡龙颜色方案（理科改为淡青色系）
const colorSchemes = {
    tech: ['#A8DFD4', '#7CBFB0', '#6BB5A8', '#5AA89D', '#91D9CC', '#B8F0E8'], // 马卡龙青
    science: ['#A8EABD', '#7ED89B', '#6BC98F', '#58BA82', '#95E6AF', '#B8F0C9'], // 马卡龙绿
    engineering: ['#FFD6A5', '#FFC68A', '#FFB875', '#FFA95F', '#FFE0B8', '#FFEAD4'], // 马卡龙橙
    business: ['#C9B3E8', '#B399D9', '#A385CC', '#9370BF', '#D4C4ED', '#E0D4F2'], // 马卡龙紫
    arts: ['#FFB3C6', '#FF99B0', '#FF85A1', '#FF708C', '#FFC7D6', '#FFD6E3'] // 马卡龙粉
};

// 初始化词云图
function initWordCloud() {
    const container = document.getElementById('wordCloud');
    if (!container) return;
    
    // 清空容器
    container.innerHTML = '';
    
    // 容器尺寸
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const centerX = containerWidth / 2;
    const centerY = containerHeight / 2;
    
    // 分离理科和文科词汇
    const scienceWords = wordCloudLibrary.filter(w => 
        w.category === 'tech' || w.category === 'science' || w.category === 'engineering'
    );
    const artsWords = wordCloudLibrary.filter(w => 
        w.category === 'business' || w.category === 'arts'
    );
    
    // 按7:3比例选择
    const totalCount = 50 + Math.floor(Math.random() * 11);
    const scienceCount = Math.floor(totalCount * 0.7);
    const artsCount = totalCount - scienceCount;
    
    // 随机选择
    const shuffledScience = [...scienceWords].sort(() => Math.random() - 0.5);
    const shuffledArts = [...artsWords].sort(() => Math.random() - 0.5);
    const selectedWords = [
        ...shuffledScience.slice(0, scienceCount),
        ...shuffledArts.slice(0, artsCount)
    ];
    
    // 随机打乱顺序
    selectedWords.sort(() => Math.random() - 0.5);
    
    // 为词汇分配颜色
    const wordsWithColor = selectedWords.map(word => {
        const colors = colorSchemes[word.category];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return { ...word, color };
    });
    
    // 存储已放置词的位置信息和已使用的字体大小
    const placedWords = [];
    const usedFontSizes = [];
    
    // 先放置中心最大的词
    const centerWord = wordsWithColor[0];
    const centerElement = document.createElement('div');
    centerElement.className = 'word-item';
    centerElement.textContent = centerWord.text;
    
    // 中心词字体最大（36-42px）
    let centerFontSize = 36 + Math.random() * 6;
    usedFontSizes.push(centerFontSize);
    centerElement.style.fontSize = centerFontSize + 'px';
    centerElement.style.color = centerWord.color;
    centerElement.style.opacity = '1';
    
    // 中心词横向放置 - 向上和向左偏移
    centerElement.style.position = 'absolute';
    centerElement.style.transform = 'translate(-50%, -50%)';
    centerElement.style.left = (centerX - 40) + 'px'; // 向左偏移40px
    centerElement.style.top = (centerY - 60) + 'px'; // 向上偏移60px
    container.appendChild(centerElement);
    
    const centerRect = centerElement.getBoundingClientRect();
    placedWords.push({
        x: centerX - 40, // 记录实际位置
        y: centerY - 60,
        width: centerRect.width,
        height: centerRect.height
    });
    
    centerElement.addEventListener('click', function() {
        alert(`学科分类：${centerWord.text}\n热度指数：100`);
    });
    
    // 按索引分配基础字体大小（大词优先）- 扩大字体差异
    const sortedWords = wordsWithColor.slice(1).map((word, index) => {
        const baseSize = 30 - (index / wordsWithColor.length) * 20; // 30px到10px渐变，差异更明显
        return { ...word, baseSize, originalIndex: index };
    });
    
    // 按字体大小排序，大词先放置
    sortedWords.sort((a, b) => b.baseSize - a.baseSize);
    
    // 放置其他词
    sortedWords.forEach((word, sortedIndex) => {
        const wordElement = document.createElement('div');
        wordElement.className = 'word-item';
        wordElement.textContent = word.text;
        
        // 横竖比例6:4
        const rotations = [0, 0, 0, 0, 0, 0, 90, -90, 90, -90]; // 6横4竖
        const rotation = rotations[Math.floor(Math.random() * rotations.length)];
        
        // 临时添加到DOM以获取尺寸
        wordElement.style.position = 'absolute';
        wordElement.style.visibility = 'hidden';
        wordElement.style.transform = `rotate(${rotation}deg)`;
        wordElement.style.fontSize = word.baseSize + 'px'; // 使用基础大小
        container.appendChild(wordElement);
        
        // 尝试找到不重叠的位置
        let placed = false;
        let attempts = 0;
        const maxAttempts = 300;
        let finalNormalizedDistance = 0;
        
        // 确保字体大小唯一
        let currentFontSize = word.baseSize;
        while (usedFontSizes.some(size => Math.abs(size - currentFontSize) < 0.3)) {
            currentFontSize += 0.5;
        }
        wordElement.style.fontSize = currentFontSize + 'px';
        
        while (!placed && attempts < maxAttempts) {
            // 边距设置 - 上更小下更大，整体向上
            const topMargin = 3;
            const bottomMargin = 70;
            const sideMargin = 15;
            
            // 根据词的大小决定优先放置区域
            // 大词优先靠近中心，小词可以放更远
            const sizeRatio = word.baseSize / 30; // 0-1之间，更新为新的最大字体
            const maxRadius = Math.min(centerX, centerY) * (0.3 + sizeRatio * 0.7); // 大词限制在70%半径内，小词可以到100%
            
            // 使用螺旋算法从中心向外尝试 - 整体向上和向左偏移
            const angle = (attempts / maxAttempts) * Math.PI * 6 + Math.random() * Math.PI * 0.5;
            const radius = (attempts / maxAttempts) * maxRadius;
            
            let x = (centerX - 40) + Math.cos(angle) * radius; // 向左偏移40px
            let y = (centerY - 60) + Math.sin(angle) * radius; // 向上偏移60px
            
            // 确保在边界内
            const rect = wordElement.getBoundingClientRect();
            const wordWidth = rect.width;
            const wordHeight = rect.height;
            
            // 限制在边界内
            x = Math.max(sideMargin + wordWidth / 2, Math.min(containerWidth - sideMargin - wordWidth / 2, x));
            y = Math.max(topMargin + wordHeight / 2, Math.min(containerHeight - bottomMargin - wordHeight / 2, y));
            
            // 严格边界检查
            const actualLeft = x - wordWidth / 2;
            const actualRight = x + wordWidth / 2;
            const actualTop = y - wordHeight / 2;
            const actualBottom = y + wordHeight / 2;
            
            if (actualLeft < sideMargin || actualRight > containerWidth - sideMargin ||
                actualTop < topMargin || actualBottom > containerHeight - bottomMargin) {
                attempts++;
                continue;
            }
            
            // 计算实际到中心的距离
            const dx = x - centerX;
            const dy = y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
            const normalizedDistance = Math.min(distance / maxDistance, 1);
            
            // 检查是否与已放置的词重叠
            let overlaps = false;
            for (const placed of placedWords) {
                const dx = Math.abs(x - placed.x);
                const dy = Math.abs(y - placed.y);
                const minDistX = (wordWidth + placed.width) / 2 + 2;
                const minDistY = (wordHeight + placed.height) / 2 + 2;
                
                if (dx < minDistX && dy < minDistY) {
                    overlaps = true;
                    break;
                }
            }
            
            if (!overlaps) {
                // 放置词语
                wordElement.style.left = x + 'px';
                wordElement.style.top = y + 'px';
                wordElement.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
                wordElement.style.visibility = 'visible';
                
                // 设置颜色和透明度（根据大小）
                const opacity = 0.7 + sizeRatio * 0.3;
                wordElement.style.color = word.color;
                wordElement.style.opacity = opacity;
                
                // 保存最终的距离值
                finalNormalizedDistance = normalizedDistance;
                
                // 记录已使用的字体大小
                usedFontSizes.push(currentFontSize);
                
                placedWords.push({
                    x, y,
                    width: wordWidth,
                    height: wordHeight
                });
                
                placed = true;
            }
            
            attempts++;
        }
        
        // 如果无法放置，移除该元素
        if (!placed) {
            container.removeChild(wordElement);
        } else {
            // 添加点击事件
            wordElement.addEventListener('click', function() {
                const weight = Math.round(word.baseSize / 30 * 100);
                alert(`学科分类：${word.text}\n热度指数：${weight}`);
            });
        }
    });
}

// 导出数据功能
function exportData() {
    alert('数据导出功能开发中...\n\n将支持导出为:\n- Excel (.xlsx)\n- CSV (.csv)\n- PDF报告');
}

// 加载TOP10排行榜
function loadTopRankings() {
    const top3Section = document.getElementById('top3Section');
    const rankingsList = document.getElementById('rankingsList');
    
    if (!top3Section || !rankingsList) {
        console.error('排行榜容器未找到');
        return;
    }
    
    // TOP10热门书籍数据（使用真实图片）
    const topBooks = [
        { title: '大模型技术30讲', author: '塞巴斯蒂安·拉施卡', reads: 2856, trend: 'up', image: 'images/大模型技术30讲.jpg' },
        { title: '一本书玩转DeepSeek', author: '陈云飞', reads: 2341, trend: 'up', image: 'images/一本书玩转deepseek.jpg' },
        { title: '走进具身智能', author: '陈光', reads: 2103, trend: 'up', image: 'images/走进具身智能.jpg' },
        { title: '从零构建大模型', author: '塞巴斯蒂安·拉施卡', reads: 1967, trend: 'up', image: 'images/从零构建大模型.jpg' },
        { title: '大模型应用开发极简入门', author: '奥利维耶·卡埃朗', reads: 1852, trend: 'up', image: 'images/大模型应用开发极简入门.jpg' },
        { title: '活着', author: '余华', reads: 1734, trend: 'same', image: 'images/活着.jpg' },
        { title: '人类简史', author: '尤瓦尔·赫拉利', reads: 1628, trend: 'up', image: 'images/人类简史.jpg' },
        { title: '数据结构、算法与应用', author: 'Sartaj Sahni', reads: 1521, trend: 'down', image: 'images/数据结构、算法与应用.jpg' },
        { title: '星火英语六级词汇', author: '星火英语', reads: 1456, trend: 'up' },
        { title: '三体', author: '刘慈欣', reads: 1389, trend: 'same', image: 'images/三体.jpeg' }
    ];
    
    // 渲染TOP3 - 按照 第1、第2、第3 的顺序渲染（CSS会重新排序）
    top3Section.innerHTML = '';
    const top3Books = [topBooks[0], topBooks[1], topBooks[2]]; // 第1、第2、第3名
    const colors = [
        { start: '#D4DE8C', end: '#E0E8A8' }, // 第1名 - 金色
        { start: '#C0C0C0', end: '#E8E8E8' }, // 第2名 - 银色
        { start: '#CD7F32', end: '#E8A87C' }  // 第3名 - 铜色
    ];
    
    top3Books.forEach((book, index) => {
        const color = colors[index];
        
        const card = document.createElement('div');
        card.className = 'top3-card';
        card.onclick = () => {
            alert(`《${book.title}》\n作者：${book.author}\n阅读量：${book.reads}次`);
        };
        
        // 使用真实图片
        const coverContent = book.image 
            ? `<img src="${book.image}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover;">`
            : `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="top3Grad${index}" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:${color.start};stop-opacity:0.6" />
                            <stop offset="100%" style="stop-color:${color.end};stop-opacity:0.4" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="240" fill="url(#top3Grad${index})" rx="12"/>
                    <text x="100" y="120" text-anchor="middle" fill="#1a1a1a" font-size="16" font-weight="600">${book.title}</text>
                </svg>`;
        
        card.innerHTML = `
            <div class="top3-rank-badge">${index + 1}</div>
            <div class="top3-cover">
                ${coverContent}
            </div>
            <div class="top3-info">
                <p class="top3-title">${book.title}</p>
                <p class="top3-author">${book.author}</p>
            </div>
        `;
        
        top3Section.appendChild(card);
    });
    
    // 渲染4-10排名
    rankingsList.innerHTML = '';
    topBooks.slice(3, 10).forEach((book, index) => {
        const actualRank = index + 4;
        
        let trendIcon = '';
        if (book.trend === 'up') {
            trendIcon = '<span style="color: #ff6b6b;">↑</span>';
        } else if (book.trend === 'down') {
            trendIcon = '<span style="color: #6b9ae8;">↓</span>';
        } else {
            trendIcon = '<span style="color: #999;">-</span>';
        }
        
        const item = document.createElement('div');
        item.className = 'ranking-item';
        item.onclick = () => {
            alert(`《${book.title}》\n作者：${book.author}\n阅读量：${book.reads}次`);
        };
        
        item.innerHTML = `
            <div class="rank-number">${actualRank}</div>
            <div class="rank-book-info">
                <p class="rank-book-title">${book.title}</p>
                <p class="rank-book-meta">
                    <span>${book.author}</span>
                    <span>·</span>
                    <span>${book.reads} 阅读</span>
                    ${trendIcon}
                </p>
            </div>
        `;
        
        rankingsList.appendChild(item);
    });
}

// 页面加载时调用
document.addEventListener('DOMContentLoaded', function() {
    // 延迟加载排行榜，确保在用户登录后
    setTimeout(() => {
        if (document.getElementById('top3Section')) {
            loadTopRankings();
        }
    }, 500);
});

// ==================== 四六级学习包功能 ====================

// 显示学习包弹窗
function showStudyPackModal() {
    const modal = document.getElementById('studyPackModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// 关闭学习包弹窗
function closeStudyPackModal() {
    const modal = document.getElementById('studyPackModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 加入学习
function joinStudyPack() {
    alert('🎉 成功加入四六级备考学习包！\n\n学习资料已添加到您的学习中心，可以开始学习啦！');
    closeStudyPackModal();
}

// 切换部分展开/收缩
function toggleSection(button) {
    const section = button.closest('.study-pack-section');
    const contentBox = section.querySelector('.section-content-box');
    
    if (contentBox.classList.contains('collapsed')) {
        // 展开
        contentBox.classList.remove('collapsed');
        button.classList.remove('collapsed');
    } else {
        // 收缩
        contentBox.classList.add('collapsed');
        button.classList.add('collapsed');
    }
}

// 添加到书架
function addItemToShelf(itemName, type) {
    const typeText = type === 'book' ? '书籍' : '网课';
    
    // 查找按钮并添加已添加状态
    const buttons = document.querySelectorAll('.add-to-shelf-btn');
    buttons.forEach(btn => {
        const parent = btn.closest('.study-item');
        if (parent && parent.querySelector('.item-title').textContent.includes(itemName)) {
            btn.classList.add('added');
            btn.innerHTML = `
                <svg viewBox="0 0 24 24" width="18" height="18">
                    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
                </svg>
            `;
        }
    });
    
    // 显示提示
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #7CBFB0 0%, #A8DFD4 100%);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(124, 191, 176, 0.3);
        font-size: 14px;
        font-weight: 500;
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
    `;
    toast.textContent = `✓ ${typeText}已添加到书架`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// 添加动画样式
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(styleSheet);

// ==================== 视频上传和处理功能 ====================

// 当前视频处理任务ID
let currentVideoTaskId = null;
let processingInterval = null;

// 显示视频上传弹窗
function showVideoUploadModal() {
    const modal = document.getElementById('videoUploadModal');
    if (modal) {
        modal.classList.add('active');
        // 重置表单
        const form = document.getElementById('videoUploadForm');
        if (form) form.reset();
        const fileInfo = document.getElementById('videoFileInfo');
        if (fileInfo) fileInfo.style.display = 'none';
    }
}

// 关闭视频上传弹窗
function closeVideoUploadModal() {
    const modal = document.getElementById('videoUploadModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 处理视频上传
async function handleVideoUpload(event) {
    event.preventDefault();
    
    const fileInput = document.getElementById('videoFileInput');
    const submitBtn = document.getElementById('uploadSubmitBtn');
    
    if (!fileInput.files || fileInput.files.length === 0) {
        alert('请选择视频文件');
        return;
    }
    
    const file = fileInput.files[0];
    
    // 检查文件大小（500MB）
    const maxSize = 500 * 1024 * 1024;
    if (file.size > maxSize) {
        alert('视频文件过大，请选择小于500MB的文件');
        return;
    }
    
    // 禁用提交按钮
    submitBtn.disabled = true;
    submitBtn.textContent = '上传中...';
    
    try {
        // 创建FormData
        const formData = new FormData();
        formData.append('video', file);
        
        // 上传视频
        const uploadResponse = await fetch(`${BACKEND_API_URL}/api/video/upload`, {
            method: 'POST',
            body: formData
        });
        
        if (!uploadResponse.ok) {
            throw new Error(`上传失败: HTTP ${uploadResponse.status}`);
        }
        
        const uploadData = await uploadResponse.json();
        
        if (!uploadData.success) {
            throw new Error(uploadData.error || '上传失败');
        }
        
        // 获取视频ID
        currentVideoTaskId = uploadData.video_id;
        
        // 关闭上传弹窗
        closeVideoUploadModal();
        
        // 显示处理状态
        showProcessingStatus();
        
        // 开始处理视频
        await startVideoProcessing(currentVideoTaskId);
        
    } catch (error) {
        console.error('视频上传失败:', error);
        alert(`上传失败: ${error.message}`);
        submitBtn.disabled = false;
        submitBtn.textContent = '上传并处理';
    }
}

// 显示处理状态
function showProcessingStatus() {
    const placeholder = document.getElementById('noVideoPlaceholder');
    const video = document.getElementById('monitorVideo');
    const status = document.getElementById('processingStatus');
    
    if (placeholder) placeholder.style.display = 'none';
    if (video) video.style.display = 'none';
    if (status) status.style.display = 'block';
}

// 隐藏处理状态
function hideProcessingStatus() {
    const status = document.getElementById('processingStatus');
    if (status) status.style.display = 'none';
}

// 开始视频处理
async function startVideoProcessing(videoId) {
    try {
        // 请求处理视频
        const response = await fetch(`${BACKEND_API_URL}/api/video/process`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                video_id: videoId
            })
        });
        
        if (!response.ok) {
            throw new Error(`处理请求失败: HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || '处理请求失败');
        }
        
        // 开始轮询处理状态
        pollVideoStatus(videoId);
        
    } catch (error) {
        console.error('视频处理失败:', error);
        alert(`处理失败: ${error.message}`);
        hideProcessingStatus();
        document.getElementById('noVideoPlaceholder').style.display = 'flex';
    }
}

// 轮询视频处理状态
function pollVideoStatus(videoId) {
    // 清除之前的轮询
    if (processingInterval) {
        clearInterval(processingInterval);
    }
    
    // 每2秒查询一次状态
    processingInterval = setInterval(async () => {
        try {
            const response = await fetch(`${BACKEND_API_URL}/api/video/status/${videoId}`);
            
            if (!response.ok) {
                throw new Error('状态查询失败');
            }
            
            const data = await response.json();
            
            if (!data.success) {
                throw new Error(data.error || '状态查询失败');
            }
            
            const task = data.task;
            
            // 更新进度显示
            const progressText = document.getElementById('processingProgress');
            if (progressText) {
                progressText.textContent = `${task.progress || 0}%`;
            }
            
            // 检查状态
            if (task.status === 'completed') {
                // 处理完成
                clearInterval(processingInterval);
                onVideoProcessingComplete(task);
            } else if (task.status === 'failed') {
                // 处理失败
                clearInterval(processingInterval);
                onVideoProcessingFailed(task);
            }
            
        } catch (error) {
            console.error('状态查询失败:', error);
        }
    }, 2000);
}

// 视频处理完成
function onVideoProcessingComplete(task) {
    hideProcessingStatus();
    
    // 显示处理后的视频
    const video = document.getElementById('monitorVideo');
    if (video && task.result && task.result.video_url) {
        video.src = `${BACKEND_API_URL}${task.result.video_url}`;
        video.style.display = 'block';
        video.play().catch(e => console.log('自动播放失败:', e));
    }
    
    // 提示用户
    alert('视频处理完成！');
    
    // 可以在这里更新座位统计数据
    // updateSeatStatistics(task);
}

// 视频处理失败
function onVideoProcessingFailed(task) {
    hideProcessingStatus();
    document.getElementById('noVideoPlaceholder').style.display = 'flex';
    
    alert(`视频处理失败: ${task.error || '未知错误'}`);
}

// 文件选择后显示信息
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('videoFileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const fileInfo = document.getElementById('videoFileInfo');
                const placeholder = document.querySelector('#videoUploadModal .file-upload-placeholder');
                
                if (fileInfo && placeholder) {
                    placeholder.style.display = 'none';
                    fileInfo.style.display = 'block';
                    
                    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
                    fileInfo.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <svg viewBox="0 0 24 24" width="32" height="32">
                                <path fill="#6B7C8C" d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>
                            </svg>
                            <div style="flex: 1;">
                                <p style="font-weight: 500; margin-bottom: 4px;">${file.name}</p>
                                <p style="font-size: 13px; color: var(--light-text);">${fileSizeMB} MB</p>
                            </div>
                        </div>
                    `;
                }
            }
        });
    }
});

