/**
 * 灵弈平台配置文件
 * 可根据实际需求修改此文件中的配置
 */

// ==================== 账号配置 ====================

// 默认用户账号（可添加多个）
const USER_ACCOUNTS = [
    {
        username: 'user001',
        password: '123456',
        email: 'user001@lingyi.com',
        nickname: '用户001'
    },
    // 可添加更多用户
    // {
    //     username: 'user002',
    //     password: '123456',
    //     email: 'user002@lingyi.com',
    //     nickname: '用户002'
    // }
];

// 默认管理员账号
const ADMIN_ACCOUNTS = [
    {
        username: 'admin001',
        password: 'admin123',
        email: 'admin@lingyi.com',
        nickname: '系统管理员'
    }
];

// ==================== 平台配置 ====================

const PLATFORM_CONFIG = {
    name: '灵弈',
    fullName: 'AI智能图书推荐平台',
    version: '1.0.0',
    description: '基于AI的智能图书推荐平台，致力于为读者提供个性化的阅读体验',
    contact: {
        email: 'contact@lingyi.com',
        phone: '400-123-4567',
        website: 'https://lingyi.com'
    },
    copyright: '© 2025 灵弈AI智能图书推荐平台. 保留所有权利.'
};

// ==================== AI配置 ====================

const AI_DEFAULT_CONFIG = {
    // API端点
    endpoint: 'https://api.siliconflow.cn/v1/chat/completions',
    
    // 默认模型
    defaultModel: 'Qwen/Qwen2.5-7B-Instruct',
    
    // 可用模型列表
    availableModels: [
        {
            id: 'Qwen/Qwen2.5-7B-Instruct',
            name: 'Qwen2.5-7B-Instruct',
            description: '平衡性能与成本，适合大多数场景',
            recommended: true
        },
        {
            id: 'Qwen/Qwen2.5-14B-Instruct',
            name: 'Qwen2.5-14B-Instruct',
            description: '更强的理解能力，适合复杂推荐'
        },
        {
            id: 'Qwen/Qwen2.5-32B-Instruct',
            name: 'Qwen2.5-32B-Instruct',
            description: '最强性能，适合专业场景'
        },
        {
            id: 'deepseek-ai/DeepSeek-V2.5',
            name: 'DeepSeek-V2.5',
            description: '强大的推理能力'
        }
    ],
    
    // 默认参数
    defaultParams: {
        temperature: 0.7,
        maxTokens: 2048,
        topP: 0.9
    },
    
    // 系统提示词
    systemPrompt: '你是灵弈图书推荐系统的智能助手。请根据用户的需求，推荐合适的书籍。回答要简洁、专业且有帮助。在推荐书籍时，请说明推荐理由，并考虑用户的阅读水平和兴趣偏好。',
    
    // 欢迎语
    welcomeMessage: '您好，我是灵弈智能推荐助手。请告诉我您的阅读偏好，我会为您推荐合适的书籍。'
};

// ==================== 书籍数据配置 ====================

const BOOK_CATEGORIES = [
    '文学',
    '历史',
    '哲学',
    '科技',
    '艺术',
    '教育',
    '经济',
    '医学',
    '心理学',
    '社会科学',
    '自然科学',
    '工程技术',
    '计算机',
    '外语',
    '儿童读物'
];

// 示例书籍数据（可根据实际情况修改）
const SAMPLE_BOOKS = [
    {
        id: 1,
        title: '诗经选读',
        author: '佚名',
        category: '文学',
        isbn: '9787101001234',
        publisher: '中华书局',
        publishDate: '2020-01-01',
        pages: 320,
        description: '中国最早的诗歌总集，收录了西周初年至春秋中叶的诗歌作品。本书精选《诗经》中的经典篇目，配以详细注释和赏析，帮助读者更好地理解古代诗歌的魅力。',
        tags: ['古典文学', '诗歌', '中国古代'],
        status: '可借阅',
        stock: 5,
        borrowCount: 156
    },
    {
        id: 2,
        title: '论语',
        author: '孔子及其弟子',
        category: '哲学',
        isbn: '9787101002345',
        publisher: '中华书局',
        publishDate: '2019-06-15',
        pages: 280,
        description: '儒家经典著作，记录了孔子及其弟子的言行。本书是中国古代思想文化的重要组成部分，对中华文明产生了深远影响。',
        tags: ['儒家', '哲学', '经典'],
        status: '可借阅',
        stock: 8,
        borrowCount: 234
    },
    {
        id: 3,
        title: '红楼梦',
        author: '曹雪芹',
        category: '文学',
        isbn: '9787020001234',
        publisher: '人民文学出版社',
        publishDate: '2018-03-01',
        pages: 1280,
        description: '中国古代四大名著之一，描写了贾宝玉、林黛玉等人的爱情悲剧。本书以贾府的兴衰为背景，展现了封建社会末期的社会风貌。',
        tags: ['古典小说', '四大名著', '爱情'],
        status: '可借阅',
        stock: 3,
        borrowCount: 567
    },
    {
        id: 4,
        title: '人工智能简史',
        author: '尼克·波斯特洛姆',
        category: '科技',
        isbn: '9787115123456',
        publisher: '人民邮电出版社',
        publishDate: '2021-09-01',
        pages: 456,
        description: '深入浅出地介绍了人工智能的发展历程和未来展望。从图灵测试到深度学习，从专家系统到神经网络，全面解析AI技术的演进。',
        tags: ['人工智能', 'AI', '科技'],
        status: '可借阅',
        stock: 6,
        borrowCount: 342
    },
    {
        id: 5,
        title: '山海经',
        author: '佚名',
        category: '文学',
        isbn: '9787101003456',
        publisher: '中华书局',
        publishDate: '2017-12-01',
        pages: 380,
        description: '中国古代地理著作，记载了许多神话传说和奇异生物。本书是研究中国古代神话、地理、民俗的重要文献。',
        tags: ['神话', '地理', '古籍'],
        status: '已借出',
        stock: 0,
        borrowCount: 289
    },
    {
        id: 6,
        title: '道德经',
        author: '老子',
        category: '哲学',
        isbn: '9787101004567',
        publisher: '中华书局',
        publishDate: '2019-03-15',
        pages: 180,
        description: '道家哲学经典，阐述了道家的宇宙观和人生观。全书共八十一章，讲述了"道"的深刻内涵和修身养性之道。',
        tags: ['道家', '哲学', '养生'],
        status: '可借阅',
        stock: 7,
        borrowCount: 421
    },
    {
        id: 7,
        title: '三体',
        author: '刘慈欣',
        category: '科技',
        isbn: '9787536692930',
        publisher: '重庆出版社',
        publishDate: '2008-01-01',
        pages: 302,
        description: '中国科幻小说的巅峰之作，讲述了地球文明与三体文明的接触和冲突。获得雨果奖，享誉全球。',
        tags: ['科幻', '硬科幻', '雨果奖'],
        status: '可借阅',
        stock: 4,
        borrowCount: 892
    },
    {
        id: 8,
        title: '百年孤独',
        author: '加西亚·马尔克斯',
        category: '文学',
        isbn: '9787544253994',
        publisher: '南海出版公司',
        publishDate: '2011-06-01',
        pages: 360,
        description: '魔幻现实主义文学的代表作，讲述了布恩迪亚家族七代人的传奇故事。作者凭此书获得诺贝尔文学奖。',
        tags: ['魔幻现实主义', '诺贝尔奖', '拉美文学'],
        status: '可借阅',
        stock: 5,
        borrowCount: 678
    },
    {
        id: 9,
        title: 'Python编程：从入门到实践',
        author: 'Eric Matthes',
        category: '计算机',
        isbn: '9787115428028',
        publisher: '人民邮电出版社',
        publishDate: '2016-07-01',
        pages: 459,
        description: 'Python编程入门经典教材，适合零基础学习者。通过项目实践让读者快速掌握Python编程技能。',
        tags: ['Python', '编程', '入门'],
        status: '可借阅',
        stock: 10,
        borrowCount: 1245
    },
    {
        id: 10,
        title: '人类简史',
        author: '尤瓦尔·赫拉利',
        category: '历史',
        isbn: '9787508647357',
        publisher: '中信出版社',
        publishDate: '2014-11-01',
        pages: 440,
        description: '从认知革命、农业革命到科学革命，全面解读人类历史的发展脉络。一部颠覆性的人类史著作。',
        tags: ['历史', '人类学', '畅销书'],
        status: '可借阅',
        stock: 6,
        borrowCount: 934
    },
    {
        id: 11,
        title: '活着',
        author: '余华',
        category: '文学',
        isbn: '9787506365437',
        publisher: '作家出版社',
        publishDate: '2012-08-01',
        pages: 191,
        description: '一个关于苦难与坚韧的故事，讲述了福贵的一生。余华用朴实的语言描绘了命运的无常和生命的顽强。',
        tags: ['当代文学', '小说', '余华'],
        status: '可借阅',
        stock: 4,
        borrowCount: 523
    },
    {
        id: 12,
        title: '心理学与生活',
        author: '理查德·格里格',
        category: '心理学',
        isbn: '9787115111302',
        publisher: '人民邮电出版社',
        publishDate: '2003-10-01',
        pages: 686,
        description: '心理学入门经典教材，将心理学理论与日常生活紧密结合，深入浅出地介绍了心理学的各个领域。',
        tags: ['心理学', '教材', '科普'],
        status: '可借阅',
        stock: 8,
        borrowCount: 765
    }
];

// ==================== UI配置 ====================

const UI_CONFIG = {
    // 主题色
    colors: {
        primary: '#F5F5DC',      // 浅米白
        secondary: '#FFFFFF',     // 纯白
        darkText: '#2C3E50',      // 墨黑
        accentBlue: '#6B7C8C',    // 黛青
        accentBrown: '#8B5A3C',   // 赭石色
        lightGray: '#E8E8E8'      // 浅灰
    },
    
    // 动画配置
    animations: {
        hoverScale: 1.03,         // hover放大比例
        transitionDuration: '0.3s',
        fadeInDuration: '0.6s'
    },
    
    // 响应式断点
    breakpoints: {
        mobile: 768,
        tablet: 1024,
        desktop: 1366,
        widescreen: 1920
    },
    
    // 分页配置
    pagination: {
        itemsPerPage: 12,         // 每页显示数量
        maxPageButtons: 5         // 最多显示页码按钮数
    }
};

// ==================== 功能开关 ====================

const FEATURE_FLAGS = {
    enableUserRegistration: false,    // 用户注册功能
    enablePasswordReset: false,       // 密码重置功能
    enableBookReviews: false,         // 书评功能
    enableCommunity: false,           // 社区功能
    enableNotifications: false,       // 通知功能
    enableDataCharts: false,          // 数据图表
    enableQRCode: false,              // 二维码借还书
    enableAIChat: true,               // AI对话（默认开启）
    enableBookSearch: true,           // 书籍搜索（默认开启）
    enableAdvancedFilter: false       // 高级筛选
};

// ==================== 业务规则配置 ====================

const BUSINESS_RULES = {
    // 借阅规则
    borrowing: {
        maxBooksPerUser: 5,           // 每个用户最多借阅数
        borrowDays: 30,               // 借阅天数
        renewTimes: 2,                // 可续借次数
        overdueFinePerDay: 0.5        // 逾期罚金（元/天）
    },
    
    // 密码规则
    password: {
        minLength: 6,
        requireUppercase: false,
        requireNumber: false,
        requireSpecialChar: false
    },
    
    // 验证码配置
    captcha: {
        length: 4,
        characters: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
        caseSensitive: false
    },
    
    // AI对话限制
    aiChat: {
        maxMessagesPerDay: 100,       // 每日最大对话次数
        maxMessageLength: 500,        // 单条消息最大长度
        sessionTimeout: 3600          // 会话超时（秒）
    }
};

// ==================== 导出配置 ====================

// 如果在浏览器环境中使用
if (typeof window !== 'undefined') {
    window.CONFIG = {
        users: USER_ACCOUNTS,
        admins: ADMIN_ACCOUNTS,
        platform: PLATFORM_CONFIG,
        ai: AI_DEFAULT_CONFIG,
        books: SAMPLE_BOOKS,
        categories: BOOK_CATEGORIES,
        ui: UI_CONFIG,
        features: FEATURE_FLAGS,
        rules: BUSINESS_RULES
    };
}

// 如果在Node.js环境中使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        USER_ACCOUNTS,
        ADMIN_ACCOUNTS,
        PLATFORM_CONFIG,
        AI_DEFAULT_CONFIG,
        SAMPLE_BOOKS,
        BOOK_CATEGORIES,
        UI_CONFIG,
        FEATURE_FLAGS,
        BUSINESS_RULES
    };
}

