// 模拟AI分析结果数据
window.demoData = {
    // 示例任务输入和分析结果
    sampleAnalysis: {
        input: "明天要开会讨论项目进度，还要去健身房锻炼1小时，晚上学习Python编程2小时",
        analysis: {
            tasks: [
                {
                    id: 1,
                    title: "项目进度讨论会议",
                    description: "参加项目进度讨论会议，汇报当前工作状态",
                    category: "工作",
                    categoryIcon: "fas fa-briefcase",
                    categoryClass: "category-work",
                    priority: "高",
                    priorityClass: "priority-high",
                    estimatedTime: 60,
                    timeSlot: "09:00",
                    duration: "1小时",
                    tags: ["会议", "项目", "工作"],
                    status: "pending"
                },
                {
                    id: 2,
                    title: "健身房锻炼",
                    description: "进行1小时的体能训练和锻炼",
                    category: "健康",
                    categoryIcon: "fas fa-dumbbell",
                    categoryClass: "category-health",
                    priority: "中",
                    priorityClass: "priority-medium",
                    estimatedTime: 60,
                    timeSlot: "17:30",
                    duration: "1小时",
                    tags: ["健身", "运动", "健康"],
                    status: "pending"
                },
                {
                    id: 3,
                    title: "Python编程学习",
                    description: "学习Python编程基础知识和实践练习",
                    category: "学习",
                    categoryIcon: "fas fa-code",
                    categoryClass: "category-learning",
                    priority: "中",
                    priorityClass: "priority-medium",
                    estimatedTime: 120,
                    timeSlot: "19:30",
                    duration: "2小时",
                    tags: ["编程", "Python", "学习"],
                    status: "pending"
                }
            ],
            schedule: [
                {
                    time: "09:00",
                    title: "项目进度讨论会议",
                    duration: "1小时",
                    category: "工作",
                    priority: "高",
                    tags: ["会议", "项目"]
                },
                {
                    time: "17:30",
                    title: "健身房锻炼",
                    duration: "1小时",
                    category: "健康",
                    priority: "中",
                    tags: ["健身", "运动"]
                },
                {
                    time: "19:30",
                    title: "Python编程学习",
                    duration: "2小时",
                    category: "学习",
                    priority: "中",
                    tags: ["编程", "Python"]
                }
            ],
            statistics: {
                totalTasks: 3,
                totalTime: 240, // 分钟
                categories: {
                    "工作": 1,
                    "健康": 1,
                    "学习": 1
                },
                priorities: {
                    "高": 1,
                    "中": 2,
                    "低": 0
                }
            }
        }
    },
    
    // 更多示例数据
    sampleInputs: [
        "今天要买菜做饭，下午要接孩子放学，晚上要准备明天的工作报告",
        "周末计划：上午整理房间，下午看电影，晚上和朋友聚餐",
        "学习计划：每天练习英语口语30分钟，阅读技术文档1小时，写代码2小时",
        "健康管理：早上跑步30分钟，中午健康饮食，晚上瑜伽放松"
    ],
    
    // 任务分类配置
    categories: {
        "工作": {
            icon: "fas fa-briefcase",
            color: "#667eea",
            class: "category-work"
        },
        "个人": {
            icon: "fas fa-home",
            color: "#48bb78",
            class: "category-personal"
        },
        "学习": {
            icon: "fas fa-graduation-cap",
            color: "#ed8936",
            class: "category-learning"
        },
        "健康": {
            icon: "fas fa-heart",
            color: "#f56565",
            class: "category-health"
        },
        "娱乐": {
            icon: "fas fa-gamepad",
            color: "#9f7aea",
            class: "category-entertainment"
        },
        "社交": {
            icon: "fas fa-users",
            color: "#4299e1",
            class: "category-social"
        }
    },
    
    // 优先级配置
    priorities: {
        "高": {
            class: "priority-high",
            color: "#f56565",
            score: 3
        },
        "中": {
            class: "priority-medium",
            color: "#ed8936",
            score: 2
        },
        "低": {
            class: "priority-low",
            color: "#48bb78",
            score: 1
        }
    },
    
    // AI分析模板
    analysisTemplates: {
        work: [
            "开会", "会议", "报告", "项目", "工作", "任务", "汇报", "讨论", "方案", "计划"
        ],
        personal: [
            "买菜", "做饭", "购物", "家务", "整理", "清洁", "接孩子", "家庭", "生活"
        ],
        learning: [
            "学习", "学", "读书", "看书", "编程", "代码", "练习", "复习", "预习", "研究"
        ],
        health: [
            "锻炼", "健身", "跑步", "运动", "瑜伽", "游泳", "散步", "体检", "养生"
        ],
        entertainment: [
            "看电影", "游戏", "娱乐", "休息", "放松", "音乐", "电视", "小说"
        ],
        social: [
            "聚餐", "聚会", "见面", "约会", "社交", "朋友", "同事", "家人"
        ]
    },
    
    // 时间建议模板
    timeSlots: {
        morning: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00"],
        afternoon: ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
        evening: ["18:00", "19:00", "20:00", "21:00", "22:00"]
    },
    
    // 提醒消息模板
    reminderTemplates: [
        "🔔 该开始 {task} 了！",
        "⏰ 提醒：{task} 时间到了",
        "📝 别忘了 {task}",
        "🎯 现在是 {task} 的时间",
        "⚡ {task} 准备开始了"
    ],
    
    // AI回复模板
    aiResponses: {
        analyzing: [
            "正在分析您的任务...",
            "AI正在理解您的需求...",
            "正在为您制定智能计划...",
            "分析中，请稍候...",
            "正在生成个性化安排..."
        ],
        completed: [
            "分析完成！已为您生成智能安排",
            "任务分析完毕，请查看您的今日计划",
            "AI已为您制定了最优时间安排",
            "分析结果已生成，祝您高效完成任务！",
            "智能规划完成，开始您的高效一天吧！"
        ],
        empty: [
            "请告诉我您需要完成什么任务",
            "输入您的待办事项，我来帮您规划",
            "说说您今天的计划吧",
            "让我帮您安排今天的任务"
        ]
    },
    
    // 快捷输入模板
    quickInputs: {
        work: [
            "准备明天的工作报告",
            "参加下午2点的项目会议",
            "完成客户需求文档",
            "回复重要邮件",
            "整理工作计划"
        ],
        personal: [
            "去超市买菜做晚饭",
            "整理房间和书桌",
            "洗衣服和晾晒",
            "接孩子放学回家",
            "准备一周的午餐"
        ],
        learning: [
            "学习英语口语30分钟",
            "阅读专业技术文档1小时",
            "完成在线课程作业",
            "练习编程算法题",
            "复习考试重点内容"
        ],
        health: [
            "早晨跑步30分钟",
            "去健身房锻炼1小时",
            "做瑜伽放松身心",
            "准备健康营养晚餐",
            "冥想和深呼吸练习"
        ]
    }
};

// 辅助函数：模拟AI分析延迟
window.simulateAIAnalysis = function(input, callback) {
    const delay = Math.random() * 2000 + 1000; // 1-3秒随机延迟
    
    setTimeout(() => {
        const analysis = analyzeTaskInput(input);
        callback(analysis);
    }, delay);
};

// 模拟AI任务分析功能
function analyzeTaskInput(input) {
    const tasks = parseTasksFromInput(input);
    const schedule = generateSchedule(tasks);
    const statistics = calculateStatistics(tasks);
    
    return {
        tasks,
        schedule,
        statistics
    };
}

// 从输入文本解析任务
function parseTasksFromInput(input) {
    const sentences = input.split(/[，。,.\n]+/).filter(s => s.trim().length > 0);
    const tasks = [];
    let taskId = 1;
    
    sentences.forEach(sentence => {
        const task = createTaskFromSentence(sentence.trim(), taskId++);
        if (task) {
            tasks.push(task);
        }
    });
    
    return tasks;
}

// 从句子创建任务
function createTaskFromSentence(sentence, id) {
    if (!sentence || sentence.length < 2) return null;
    
    const category = detectCategory(sentence);
    const priority = detectPriority(sentence);
    const estimatedTime = detectTime(sentence);
    const tags = detectTags(sentence);
    
    return {
        id,
        title: cleanTaskTitle(sentence),
        description: `${sentence}的详细描述`,
        category: category.name,
        categoryIcon: category.icon,
        categoryClass: category.class,
        priority: priority.name,
        priorityClass: priority.class,
        estimatedTime: estimatedTime,
        timeSlot: generateTimeSlot(),
        duration: formatDuration(estimatedTime),
        tags: tags,
        status: "pending"
    };
}

// 检测任务类别
function detectCategory(text) {
    const categories = window.demoData.categories;
    const templates = window.demoData.analysisTemplates;
    
    for (const [categoryName, keywords] of Object.entries(templates)) {
        for (const keyword of keywords) {
            if (text.includes(keyword)) {
                const categoryConfig = categories[getCategoryDisplayName(categoryName)];
                return {
                    name: getCategoryDisplayName(categoryName),
                    icon: categoryConfig.icon,
                    class: categoryConfig.class
                };
            }
        }
    }
    
    // 默认分类
    return {
        name: "个人",
        icon: categories["个人"].icon,
        class: categories["个人"].class
    };
}

// 获取分类显示名称
function getCategoryDisplayName(templateKey) {
    const mapping = {
        work: "工作",
        personal: "个人", 
        learning: "学习",
        health: "健康",
        entertainment: "娱乐",
        social: "社交"
    };
    return mapping[templateKey] || "个人";
}

// 检测优先级
function detectPriority(text) {
    const priorities = window.demoData.priorities;
    
    // 高优先级关键词
    if (/重要|紧急|必须|一定要|关键/.test(text)) {
        return { name: "高", class: priorities["高"].class };
    }
    
    // 低优先级关键词
    if (/有空|闲时|可以|不急/.test(text)) {
        return { name: "低", class: priorities["低"].class };
    }
    
    // 默认中优先级
    return { name: "中", class: priorities["中"].class };
}

// 检测时间
function detectTime(text) {
    // 查找明确的时间描述
    const timeMatches = text.match(/(\d+)\s*([小时时分钟])/g);
    if (timeMatches) {
        let totalMinutes = 0;
        timeMatches.forEach(match => {
            const number = match.match(/\d+/)[0];
            if (match.includes('小时') || match.includes('时')) {
                totalMinutes += parseInt(number) * 60;
            } else if (match.includes('分钟') || match.includes('分')) {
                totalMinutes += parseInt(number);
            }
        });
        return totalMinutes;
    }
    
    // 根据任务类型推测时间
    if (/会议|开会/.test(text)) return 60;
    if (/锻炼|运动|健身/.test(text)) return 60;
    if (/学习|编程|读书/.test(text)) return 90;
    if (/买菜|购物/.test(text)) return 45;
    if (/做饭|烹饪/.test(text)) return 60;
    
    // 默认30分钟
    return 30;
}

// 检测标签
function detectTags(text) {
    const tags = [];
    
    // 常见标签映射
    const tagMapping = {
        '会议': ['会议', '工作'],
        '开会': ['会议', '工作'],
        '学习': ['学习', '教育'],
        '锻炼': ['健身', '健康'],
        '健身': ['健身', '健康'],
        '运动': ['运动', '健康'],
        '买菜': ['购物', '生活'],
        '做饭': ['烹饪', '生活'],
        '编程': ['编程', '技术'],
        '代码': ['编程', '技术']
    };
    
    for (const [keyword, relatedTags] of Object.entries(tagMapping)) {
        if (text.includes(keyword)) {
            tags.push(...relatedTags);
        }
    }
    
    // 去重并限制数量
    return [...new Set(tags)].slice(0, 3);
}

// 清理任务标题
function cleanTaskTitle(sentence) {
    return sentence
        .replace(/^(要|需要|得|应该)/, '')
        .replace(/\d+小时|\d+分钟/g, '')
        .trim()
        .substring(0, 20);
}

// 生成时间段
function generateTimeSlot() {
    const timeSlots = window.demoData.timeSlots;
    const allSlots = [...timeSlots.morning, ...timeSlots.afternoon, ...timeSlots.evening];
    return allSlots[Math.floor(Math.random() * allSlots.length)];
}

// 格式化时长
function formatDuration(minutes) {
    if (minutes >= 60) {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return remainingMinutes > 0 ? `${hours}小时${remainingMinutes}分钟` : `${hours}小时`;
    }
    return `${minutes}分钟`;
}

// 生成日程安排
function generateSchedule(tasks) {
    return tasks
        .sort((a, b) => {
            // 按优先级和时间排序
            const priorityOrder = { "高": 3, "中": 2, "低": 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        })
        .map(task => ({
            time: task.timeSlot,
            title: task.title,
            duration: task.duration,
            category: task.category,
            priority: task.priority,
            tags: task.tags.slice(0, 2) // 只显示前两个标签
        }));
}

// 计算统计信息
function calculateStatistics(tasks) {
    const totalTasks = tasks.length;
    const totalTime = tasks.reduce((sum, task) => sum + task.estimatedTime, 0);
    
    const categories = {};
    const priorities = {};
    
    tasks.forEach(task => {
        categories[task.category] = (categories[task.category] || 0) + 1;
        priorities[task.priority] = (priorities[task.priority] || 0) + 1;
    });
    
    return {
        totalTasks,
        totalTime,
        categories,
        priorities
    };
}