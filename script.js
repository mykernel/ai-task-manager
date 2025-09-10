// AI任务管理系统 - 主要交互逻辑

class TaskManager {
    constructor() {
        this.tasks = [];
        this.isAnalyzing = false;
        this.currentSchedule = [];
        this.statistics = { totalTasks: 0, completedTasks: 0, totalTime: 0 };
        
        this.initializeElements();
        this.bindEvents();
        this.updateTodayDate();
        this.loadSampleData();
    }

    initializeElements() {
        // 主要UI元素
        this.taskInput = document.getElementById('taskInput');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.analyzingState = document.getElementById('analyzingState');
        this.charCount = document.getElementById('charCount');
        this.timeline = document.getElementById('timeline');
        this.taskCategories = document.getElementById('taskCategories');
        this.notification = document.getElementById('notification');
        this.notificationText = document.getElementById('notificationText');
        
        // 统计元素
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.estimatedTimeEl = document.getElementById('estimatedTime');
        this.progressFill = document.getElementById('progressFill');
        
        // 快捷按钮
        this.addWorkBtn = document.getElementById('addWorkBtn');
        this.addPersonalBtn = document.getElementById('addPersonalBtn');
        this.addLearningBtn = document.getElementById('addLearningBtn');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        
        // 弹窗元素
        this.taskModal = document.getElementById('taskModal');
        this.modalClose = document.getElementById('modalClose');
        this.modalCancel = document.getElementById('modalCancel');
        this.modalConfirm = document.getElementById('modalConfirm');
        this.modalBody = document.getElementById('modalBody');
    }

    bindEvents() {
        // 输入框事件
        this.taskInput.addEventListener('input', (e) => this.updateCharCount(e));
        this.taskInput.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                this.analyzeTask();
            }
        });

        // 分析按钮
        this.analyzeBtn.addEventListener('click', () => this.analyzeTask());

        // 快捷按钮
        this.addWorkBtn.addEventListener('click', () => this.addQuickTask('work'));
        this.addPersonalBtn.addEventListener('click', () => this.addQuickTask('personal'));
        this.addLearningBtn.addEventListener('click', () => this.addQuickTask('learning'));
        this.clearAllBtn.addEventListener('click', () => this.clearAllTasks());

        // 弹窗事件
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalCancel.addEventListener('click', () => this.closeModal());
        this.taskModal.addEventListener('click', (e) => {
            if (e.target === this.taskModal) this.closeModal();
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }

    updateTodayDate() {
        const today = new Date();
        const dateStr = today.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        });
        const dateElement = document.getElementById('todayDate');
        if (dateElement) {
            dateElement.textContent = dateStr;
        }
    }

    updateCharCount() {
        const length = this.taskInput.value.length;
        this.charCount.textContent = length;
        
        // 字数接近限制时改变颜色
        this.charCount.style.color = length > 450 ? '#f56565' : 
                                     length > 400 ? '#ed8936' : '#718096';
    }

    async analyzeTask() {
        const input = this.taskInput.value.trim();
        
        if (!input) {
            this.showNotification('请输入您要完成的任务', 'warning');
            return;
        }

        if (this.isAnalyzing) return;

        this.startAnalyzing();

        try {
            // 模拟AI分析延迟
            const analysis = await new Promise((resolve) => {
                window.simulateAIAnalysis(input, resolve);
            });

            this.processAnalysisResult(analysis);
            this.showNotification('✨ AI分析完成！已为您制定智能计划', 'success');
            
        } catch (error) {
            console.error('分析失败:', error);
            this.showNotification('分析失败，请重试', 'error');
        } finally {
            this.stopAnalyzing();
        }
    }

    startAnalyzing() {
        this.isAnalyzing = true;
        this.analyzeBtn.disabled = true;
        this.analyzingState.classList.remove('hidden');
        this.analyzingState.classList.add('flex');
        this.analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2 h-4 w-4"></i> 分析中...';
    }

    stopAnalyzing() {
        this.isAnalyzing = false;
        this.analyzeBtn.disabled = false;
        this.analyzingState.classList.add('hidden');
        this.analyzingState.classList.remove('flex');
        this.analyzeBtn.innerHTML = '<i class="fas fa-robot mr-2 h-4 w-4"></i> AI分析';
    }

    processAnalysisResult(analysis) {
        this.tasks = analysis.tasks;
        this.currentSchedule = analysis.schedule;
        this.statistics = analysis.statistics;

        this.renderSchedule();
        this.renderTaskCategories();
        this.updateStatistics();
        this.taskInput.value = ''; // 清空输入框
        this.updateCharCount();
    }

    renderSchedule() {
        if (this.currentSchedule.length === 0) {
            this.timeline.innerHTML = `
                <div class="flex flex-col items-center justify-center py-8 text-center">
                    <i class="fas fa-clock h-12 w-12 text-muted-foreground/50 mb-4"></i>
                    <p class="text-muted-foreground">输入任务后，AI将为您生成智能时间安排</p>
                </div>
            `;
            return;
        }

        this.timeline.innerHTML = this.currentSchedule.map((item, index) => `
            <div class="timeline-item fade-in" onclick="taskManager.showTaskDetail('${item.title}')" style="animation-delay: ${index * 0.1}s">
                <div class="timeline-time">${item.time}</div>
                <div class="timeline-content">
                    <div class="timeline-title">${item.title}</div>
                    <div class="timeline-meta">
                        <span class="task-tag tag-${this.getCategoryTag(item.category)}">${item.category}</span>
                        <span class="priority-tag priority-${item.priority === '高' ? 'high' : item.priority === '中' ? 'medium' : 'low'}">${item.priority}优先级</span>
                        <span class="text-muted-foreground">⏱ ${item.duration}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderTaskCategories() {
        const categorizedTasks = this.groupTasksByCategory();
        
        if (Object.keys(categorizedTasks).length === 0) {
            this.taskCategories.innerHTML = `
                <div class="flex flex-col items-center justify-center py-8 text-center">
                    <i class="fas fa-list h-12 w-12 text-muted-foreground/50 mb-4"></i>
                    <p class="text-muted-foreground">AI分析后将按类别展示您的任务</p>
                </div>
            `;
            return;
        }

        this.taskCategories.innerHTML = Object.entries(categorizedTasks).map(([category, tasks], groupIndex) => {
            const categoryConfig = window.demoData.categories[category] || window.demoData.categories['个人'];
            
            return `
                <div class="category-group slide-up" style="animation-delay: ${groupIndex * 0.1}s">
                    <div class="category-header">
                        <div class="category-icon ${categoryConfig.class}">
                            <i class="${categoryConfig.icon}"></i>
                        </div>
                        <span>${category} (${tasks.length})</span>
                    </div>
                    <div class="space-y-2">
                        ${tasks.map((task, taskIndex) => this.renderTaskItem(task, taskIndex)).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderTaskItem(task, index = 0) {
        return `
            <div class="task-item fade-in" onclick="taskManager.showTaskDetail('${task.title}')" style="animation-delay: ${index * 0.05}s">
                <div class="task-checkbox ${task.status === 'completed' ? 'checked' : ''}" 
                     onclick="taskManager.toggleTask(event, ${task.id})">
                    ${task.status === 'completed' ? '<i class="fas fa-check h-3 w-3"></i>' : ''}
                </div>
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-meta">
                        ${task.tags.map(tag => `<span class="task-tag">${tag}</span>`).join(' ')}
                        <span class="text-muted-foreground">⏱ ${task.duration}</span>
                    </div>
                </div>
            </div>
        `;
    }

    groupTasksByCategory() {
        const grouped = {};
        this.tasks.forEach(task => {
            if (!grouped[task.category]) {
                grouped[task.category] = [];
            }
            grouped[task.category].push(task);
        });
        return grouped;
    }

    updateStatistics() {
        const completedTasks = this.tasks.filter(task => task.status === 'completed').length;
        const totalHours = Math.round(this.statistics.totalTime / 60 * 10) / 10;
        const completionRate = this.statistics.totalTasks > 0 ? 
            Math.round((completedTasks / this.statistics.totalTasks) * 100) : 0;

        this.totalTasksEl.textContent = this.statistics.totalTasks;
        this.completedTasksEl.textContent = completedTasks;
        this.estimatedTimeEl.textContent = `${totalHours}h`;
        this.progressFill.style.width = `${completionRate}%`;
    }

    toggleTask(event, taskId) {
        event.stopPropagation();
        
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = task.status === 'completed' ? 'pending' : 'completed';
            this.renderTaskCategories();
            this.updateStatistics();
            
            const message = task.status === 'completed' ? 
                `✅ 任务「${task.title}」已完成！` : 
                `📝 任务「${task.title}」已重新开启`;
            this.showNotification(message, 'success');
        }
    }

    showTaskDetail(title) {
        const task = this.tasks.find(t => t.title === title);
        if (!task) return;

        this.modalBody.innerHTML = `
            <div class="task-detail">
                <h4>${task.title}</h4>
                <p><strong>描述：</strong>${task.description}</p>
                <p><strong>分类：</strong><span class="task-tag">${task.category}</span></p>
                <p><strong>优先级：</strong><span class="task-priority ${task.priorityClass}">${task.priority}</span></p>
                <p><strong>预计时间：</strong>${task.duration}</p>
                <p><strong>安排时间：</strong>${task.timeSlot}</p>
                <p><strong>标签：</strong>${task.tags.map(tag => `<span class="task-tag">${tag}</span>`).join(' ')}</p>
                <p><strong>状态：</strong><span class="task-status">${task.status === 'completed' ? '已完成' : '待完成'}</span></p>
            </div>
        `;
        
        this.showModal();
    }

    addQuickTask(type) {
        const quickInputs = window.demoData.quickInputs[type];
        if (!quickInputs) return;

        const randomInput = quickInputs[Math.floor(Math.random() * quickInputs.length)];
        this.taskInput.value = randomInput;
        this.updateCharCount();
        this.taskInput.focus();
        
        this.showNotification(`已添加${this.getCategoryName(type)}类型的示例任务`, 'info');
    }

    getCategoryName(type) {
        const mapping = {
            work: '工作',
            personal: '个人',
            learning: '学习',
            health: '健康'
        };
        return mapping[type] || '其他';
    }

    clearAllTasks() {
        if (this.tasks.length === 0) {
            this.showNotification('没有可清空的任务', 'info');
            return;
        }

        if (confirm('确定要清空所有任务吗？此操作不可撤销。')) {
            this.tasks = [];
            this.currentSchedule = [];
            this.statistics = { totalTasks: 0, completedTasks: 0, totalTime: 0 };
            
            this.renderSchedule();
            this.renderTaskCategories(); 
            this.updateStatistics();
            
            this.showNotification('✨ 所有任务已清空', 'success');
        }
    }

    showModal() {
        this.taskModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.taskModal.classList.remove('show');
        document.body.style.overflow = '';
    }

    showNotification(message, type = 'info') {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle', 
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        const colors = {
            success: 'text-green-600',
            error: 'text-red-600',
            warning: 'text-yellow-600',
            info: 'text-blue-600'
        };

        this.notificationText.textContent = message;
        const icon = this.notification.querySelector('i');
        icon.className = `${icons[type]} h-4 w-4 ${colors[type]}`;

        this.notification.classList.add('show');

        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 3000);
    }

    loadSampleData() {
        // 加载示例数据用于演示
        if (window.location.search.includes('demo=true')) {
            setTimeout(() => {
                const sampleAnalysis = window.demoData.sampleAnalysis;
                this.processAnalysisResult(sampleAnalysis.analysis);
                this.showNotification('🎉 欢迎使用AI任务管理系统！这是演示数据', 'info');
            }, 1000);
        }
    }

    // 获取分类标签的CSS类名
    getCategoryTag(category) {
        const mapping = {
            '工作': 'work',
            '个人': 'personal',
            '学习': 'learning',
            '健康': 'health',
            '娱乐': 'entertainment',
            '社交': 'social'
        };
        return mapping[category] || 'personal';
    }

    // 模拟定时提醒功能
    startReminders() {
        setInterval(() => {
            const now = new Date();
            const currentTime = now.toTimeString().substring(0, 5);
            
            this.currentSchedule.forEach(item => {
                if (item.time === currentTime && !item.reminded) {
                    this.showNotification(`⏰ 现在是${item.title}的时间了！`, 'info');
                    item.reminded = true;
                }
            });
        }, 60000); // 每分钟检查一次
    }

    // 导出功能
    exportTasks() {
        if (this.tasks.length === 0) {
            this.showNotification('没有可导出的任务', 'warning');
            return;
        }

        const data = {
            tasks: this.tasks,
            schedule: this.currentSchedule,
            statistics: this.statistics,
            exportTime: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('📁 任务已导出到文件', 'success');
    }

    // 键盘快捷键处理
    handleKeyboardShortcuts(event) {
        if (event.ctrlKey || event.metaKey) {
            switch (event.key) {
                case 'k':
                    event.preventDefault();
                    this.taskInput.focus();
                    break;
                case 'Enter':
                    if (document.activeElement === this.taskInput) {
                        event.preventDefault();
                        this.analyzeTask();
                    }
                    break;
                case 'e':
                    event.preventDefault();
                    this.exportTasks();
                    break;
            }
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
    
    // 绑定全局键盘事件
    document.addEventListener('keydown', (e) => {
        window.taskManager.handleKeyboardShortcuts(e);
    });

    // 启动提醒功能
    window.taskManager.startReminders();

    // 添加一些额外的交互效果
    addInteractiveEffects();
});

// 添加交互效果
function addInteractiveEffects() {
    // 鼠标跟踪效果
    document.addEventListener('mousemove', (e) => {
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }
    });

    // 页面滚动视差效果
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });

    // 卡片悬停效果增强
    document.querySelectorAll('.input-card, .schedule-card, .tasks-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 工具函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatTime(date) {
    return date.toTimeString().substring(0, 5);
}

function formatDate(date) {
    return date.toLocaleDateString('zh-CN');
}

// PWA支持
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW注册成功：', registration);
            })
            .catch(registrationError => {
                console.log('SW注册失败：', registrationError);
            });
    });
}

// 离线检测
window.addEventListener('online', () => {
    window.taskManager?.showNotification('🌐 网络连接已恢复', 'success');
});

window.addEventListener('offline', () => {
    window.taskManager?.showNotification('📱 当前处于离线模式', 'warning');
});