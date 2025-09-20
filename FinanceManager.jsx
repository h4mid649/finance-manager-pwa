import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  TrendingUp, 
  TrendingDown, 
  Brain,
  Target,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  BarChart3,
  Settings,
  Bell,
  Home,
  Receipt,
  Calculator,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Award,
  Calendar,
  CreditCard,
  Wallet,
  PieChart,
  Filter,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  MapPin,
  Camera,
  Mic,
  Share2,
  Lock,
  Unlock,
  DollarSign,
  RefreshCw,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Info,
  Zap
} from 'lucide-react';

const FinanceManager = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [balance, setBalance] = useState(2850000);
  const [hideBalance, setHideBalance] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currency, setCurrency] = useState('IRR');
  
  // حالت‌های پیشرفته
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [compareMode, setCompareMode] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'هشدار بودجه', message: 'بودجه رستوران 85% تمام شد', type: 'warning', read: false, timestamp: new Date() },
    { id: 2, title: 'درآمد جدید', message: 'درآمد فریلنس ثبت شد', type: 'success', read: false, timestamp: new Date() },
    { id: 3, title: 'یادآوری', message: 'زمان بررسی اهداف ماهانه', type: 'info', read: true, timestamp: new Date() }
  ]);
  
  const [accounts, setAccounts] = useState([
    { id: 1, name: 'حساب جاری', type: 'checking', balance: 2850000, bank: 'ملی', cardNumber: '**** 1234', isActive: true },
    { id: 2, name: 'حساب پس‌انداز', type: 'savings', balance: 5000000, bank: 'پاسارگاد', cardNumber: '**** 5678', isActive: true },
    { id: 3, name: 'کارت اعتباری', type: 'credit', balance: -500000, bank: 'تجارت', cardNumber: '**** 9012', creditLimit: 10000000, isActive: true }
  ]);
  
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'income', amount: 5000000, category: 'حقوق', description: 'حقوق ماهانه شهریور', date: '2025-09-15', ai_category: true, accountId: 1, location: 'تهران', receiptUrl: null, tags: ['monthly', 'salary'] },
    { id: 2, type: 'expense', amount: 150000, category: 'خرید', description: 'خرید مواد غذایی از هایپرستار', date: '2025-09-18', ai_category: true, accountId: 1, location: 'تهران', receiptUrl: null, tags: ['groceries'] },
    { id: 3, type: 'expense', amount: 80000, category: 'حمل و نقل', description: 'بنزین پراید', date: '2025-09-17', ai_category: true, accountId: 1, location: 'تهران', receiptUrl: null, tags: ['fuel'] },
    { id: 4, type: 'expense', amount: 250000, category: 'رستوران', description: 'شام خانوادگی رستوران سنتی', date: '2025-09-16', ai_category: true, accountId: 1, location: 'تهران', receiptUrl: null, tags: ['family', 'dinner'] },
    { id: 5, type: 'income', amount: 500000, category: 'فریلنس', description: 'پروژه طراحی وب‌سایت', date: '2025-09-14', ai_category: true, accountId: 2, location: 'تهران', receiptUrl: null, tags: ['freelance', 'design'] },
    { id: 6, type: 'expense', amount: 120000, category: 'بهداشت', description: 'خرید دارو از داروخانه', date: '2025-09-13', ai_category: true, accountId: 1, location: 'تهران', receiptUrl: null, tags: ['health'] }
  ]);
  
  const [filteredTransactions, setFilteredTransactions] = useState(transactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterAccount, setFilterAccount] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  
  const [newTransaction, setNewTransaction] = useState({
    type: 'expense',
    amount: '',
    description: '',
    category: '',
    accountId: '',
    date: new Date().toISOString().split('T')[0],
    location: '',
    tags: [],
    isRecurring: false,
    frequency: 'monthly'
  });
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  
  const [aiInsights, setAiInsights] = useState([]);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [aiPredictions, setAiPredictions] = useState([]);
  
  const [goals, setGoals] = useState([
    { id: 1, title: 'پس‌انداز برای سفر', target: 10000000, current: 2500000, deadline: '2025-12-01', priority: 'high', category: 'travel', autoSave: false },
    { id: 2, title: 'خرید خودرو', target: 50000000, current: 8500000, deadline: '2026-06-01', priority: 'medium', category: 'vehicle', autoSave: true },
    { id: 3, title: 'پس‌انداز اضطراری', target: 20000000, current: 5000000, deadline: '2025-11-01', priority: 'high', category: 'emergency', autoSave: true }
  ]);
  
  const [newGoal, setNewGoal] = useState({
    title: '',
    target: '',
    deadline: '',
    priority: 'medium',
    category: 'general',
    autoSave: false
  });
  const [showGoalForm, setShowGoalForm] = useState(false);
  
  const [budget, setBudget] = useState({
    monthly: 3000000,
    categories: {
      'خرید': { amount: 800000, spent: 0, alerts: true },
      'حمل و نقل': { amount: 300000, spent: 0, alerts: true },
      'رستوران': { amount: 400000, spent: 0, alerts: true },
      'سرگرمی': { amount: 300000, spent: 0, alerts: true },
      'بهداشت': { amount: 200000, spent: 0, alerts: true },
      'خانه': { amount: 2000000, spent: 0, alerts: true }
    }
  });

  const [investmentPortfolio, setInvestmentPortfolio] = useState([
    { id: 1, name: 'صندوق طلا', type: 'gold', amount: 2000000, purchasePrice: 1800000, currentPrice: 2000000, change: 11.11 },
    { id: 2, name: 'سپرده بانکی', type: 'deposit', amount: 5000000, purchasePrice: 5000000, currentPrice: 5200000, change: 4.0 },
    { id: 3, name: 'سکه', type: 'coin', amount: 3000000, purchasePrice: 2800000, currentPrice: 3100000, change: 10.71 }
  ]);

  // دسته‌بندی‌های پیشرفته
  const categories = {
    'حقوق': { icon: '💼', color: '#10b981', budget: true, subcategories: ['پایه', 'اضافه‌کار', 'پاداش'] },
    'فریلنس': { icon: '💻', color: '#3b82f6', budget: false, subcategories: ['طراحی', 'برنامه‌نویسی', 'مشاوره'] },
    'سرمایه‌گذاری': { icon: '📈', color: '#8b5cf6', budget: false, subcategories: ['سود سپرده', 'سود سهام', 'طلا'] },
    'خرید': { icon: '🛒', color: '#ef4444', budget: true, subcategories: ['مواد غذایی', 'پوشاک', 'لوازم خانه'] },
    'حمل و نقل': { icon: '🚗', color: '#f59e0b', budget: true, subcategories: ['بنزین', 'تاکسی', 'اتوبوس', 'تعمیر ماشین'] },
    'رستوران': { icon: '🍽️', color: '#ec4899', budget: true, subcategories: ['فست‌فود', 'رستوران', 'کافه'] },
    'سرگرمی': { icon: '🎬', color: '#06b6d4', budget: true, subcategories: ['سینما', 'بازی', 'سفر'] },
    'بهداشت': { icon: '🏥', color: '#84cc16', budget: true, subcategories: ['دارو', 'ویزیت', 'بیمه'] },
    'خانه': { icon: '🏠', color: '#6366f1', budget: true, subcategories: ['اجاره', 'قبوض', 'تعمیرات'] },
    'آموزش': { icon: '📚', color: '#f97316', budget: true, subcategories: ['کتاب', 'دوره', 'شهریه'] },
    'هدایا': { icon: '🎁', color: '#ec4899', budget: true, subcategories: ['تولد', 'عروسی', 'مناسبت'] },
    'سایر': { icon: '📋', color: '#6b7280', budget: false, subcategories: [] }
  };

  // محاسبه آمار پیشرفته
  const calculateAdvancedStats = () => {
    const now = new Date();
    const periods = {
      week: 7,
      month: 30,
      quarter: 90,
      year: 365
    };
    
    const periodDays = periods[selectedPeriod] || 30;
    const startDate = new Date(now.getTime() - periodDays * 24 * 60 * 60 * 1000);
    
    const periodTransactions = transactions.filter(t => new Date(t.date) >= startDate);
    
    const stats = {
      totalIncome: periodTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
      totalExpenses: periodTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
      transactionCount: periodTransactions.length,
      averageTransaction: periodTransactions.length > 0 ? periodTransactions.reduce((sum, t) => sum + t.amount, 0) / periodTransactions.length : 0,
      expensesByCategory: {},
      incomeByCategory: {},
      accountBalances: accounts.reduce((acc, account) => {
        acc[account.id] = account.balance;
        return acc;
      }, {}),
      savingsRate: 0,
      burnRate: 0
    };

    // تحلیل دسته‌بندی شده
    periodTransactions.forEach(t => {
      if (t.type === 'expense') {
        stats.expensesByCategory[t.category] = (stats.expensesByCategory[t.category] || 0) + t.amount;
      } else {
        stats.incomeByCategory[t.category] = (stats.incomeByCategory[t.category] || 0) + t.amount;
      }
    });

    // محاسبه نرخ پس‌انداز
    stats.netIncome = stats.totalIncome - stats.totalExpenses;
    stats.savingsRate = stats.totalIncome > 0 ? (stats.netIncome / stats.totalIncome) * 100 : 0;
    
    // محاسبه نرخ سوختن پول
    stats.burnRate = periodDays > 0 ? stats.totalExpenses / periodDays : 0;

    return stats;
  };

  // دسته‌بندی هوشمند
  const aiCategorizeTransaction = (description, amount = 0, date = '', location = '') => {
    const keywords = {
      'حقوق': ['حقوق', 'دستمزد', 'پاداش', 'عیدی'],
      'فریلنس': ['پروژه', 'فریلنس', 'طراحی', 'برنامه نویسی'],
      'خرید': ['خرید', 'فروشگاه', 'مواد غذایی', 'هایپر'],
      'حمل و نقل': ['بنزین', 'تاکسی', 'اتوبوس', 'مترو'],
      'رستوران': ['رستوران', 'فست فود', 'کافه', 'غذا'],
      'بهداشت': ['دارو', 'دکتر', 'بیمارستان', 'درمان']
    };

    const desc = description.toLowerCase();
    let bestMatch = 'سایر';
    let highestScore = 0;

    for (const [category, categoryKeywords] of Object.entries(keywords)) {
      const matches = categoryKeywords.filter(keyword => desc.includes(keyword));
      if (matches.length > highestScore) {
        highestScore = matches.length;
        bestMatch = category;
      }
    }

    return { 
      category: bestMatch, 
      confidence: highestScore > 0 ? Math.min(80 + (highestScore * 5), 95) : 60
    };
  };

  // تولید بینش‌های هوشمند
  const generateAIInsights = () => {
    const stats = calculateAdvancedStats();
    const insights = [];

    // امتیاز سلامت مالی
    let financialScore = 0;
    if (balance > 1000000) financialScore += 25;
    if (stats.netIncome > 0) financialScore += 25;
    if (stats.savingsRate > 10) financialScore += 25;
    if (goals.length > 0) financialScore += 25;

    insights.push({
      type: financialScore > 70 ? 'success' : financialScore > 50 ? 'info' : 'warning',
      title: `امتیاز سلامت مالی: ${financialScore}/100`,
      message: financialScore > 70 ? 'وضعیت مالی عالی!' : 'قابل بهبود است',
      icon: 'score'
    });

    // تحلیل پس‌انداز
    if (stats.savingsRate > 0) {
      insights.push({
        type: stats.savingsRate > 20 ? 'success' : 'info',
        title: 'نرخ پس‌انداز',
        message: `${stats.savingsRate.toFixed(1)}% از درآمد پس‌انداز می‌کنید`,
        icon: 'savings'
      });
    }

    // تحلیل هزینه غالب
    const topExpense = Object.entries(stats.expensesByCategory)
      .sort(([,a], [,b]) => b - a)[0];
    
    if (topExpense) {
      const percentage = ((topExpense[1] / stats.totalExpenses) * 100).toFixed(1);
      insights.push({
        type: 'info',
        title: 'بیشترین هزینه',
        message: `${topExpense[0]} با ${percentage}% از کل هزینه‌ها`,
        icon: 'chart'
      });
    }

    setAiInsights(insights);

    // تولید پیشنهادات
    const recommendations = [];
    if (stats.netIncome < 500000) {
      recommendations.push({
        id: 1,
        type: 'income_boost',
        title: 'افزایش منابع درآمد',
        description: 'درآمد خالص شما کم است',
        actions: ['جستجوی کار پاره‌وقت', 'توسعه مهارت‌های فریلنسی'],
        priority: 'high'
      });
    }

    if (stats.savingsRate < 10) {
      recommendations.push({
        id: 2,
        type: 'savings',
        title: 'افزایش پس‌انداز',
        description: 'نرخ پس‌انداز شما کم است',
        actions: ['کاهش هزینه‌های غیرضروری', 'تنظیم بودجه ماهانه'],
        priority: 'medium'
      });
    }

    setAiRecommendations(recommendations);
  };

  // فیلتر تراکنش‌ها
  useEffect(() => {
    let filtered = [...transactions];

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(t => t.category === filterCategory);
    }

    if (filterAccount !== 'all') {
      filtered = filtered.filter(t => t.accountId.toString() === filterAccount);
    }

    if (dateRange.start) {
      filtered = filtered.filter(t => t.date >= dateRange.start);
    }
    if (dateRange.end) {
      filtered = filtered.filter(t => t.date <= dateRange.end);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });

    setFilteredTransactions(filtered);
  }, [transactions, searchTerm, filterType, filterCategory, filterAccount, sortBy, dateRange]);

  useEffect(() => {
    generateAIInsights();
  }, [transactions, balance, selectedPeriod]);

  // عملیات تراکنش‌ها
  const addTransaction = () => {
    if (!newTransaction.amount || !newTransaction.description) {
      alert('لطفاً تمام فیلدهای ضروری را پر کنید');
      return;
    }

    const amount = parseInt(newTransaction.amount);
    let category = newTransaction.category;
    let confidence = 100;
    
    if (!category) {
      const aiResult = aiCategorizeTransaction(newTransaction.description, amount, newTransaction.date);
      category = aiResult.category;
      confidence = aiResult.confidence;
    }
    
    const transaction = {
      id: Date.now(),
      type: newTransaction.type,
      amount: amount,
      category: category,
      description: newTransaction.description,
      date: newTransaction.date,
      accountId: parseInt(newTransaction.accountId) || accounts[0].id,
      location: newTransaction.location,
      tags: newTransaction.tags,
      ai_category: !newTransaction.category,
      ai_confidence: confidence
    };

    setTransactions([transaction, ...transactions]);
    
    // به‌روزرسانی موجودی حساب
    setAccounts(accounts.map(a => 
      a.id === transaction.accountId 
        ? { ...a, balance: a.balance + (transaction.type === 'income' ? amount : -amount) }
        : a
    ));

    resetForm();
  };

  const editTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setNewTransaction({
      type: transaction.type,
      amount: transaction.amount.toString(),
      description: transaction.description,
      category: transaction.category,
      accountId: transaction.accountId.toString(),
      date: transaction.date,
      location: transaction.location || '',
      tags: transaction.tags || [],
      isRecurring: false,
      frequency: 'monthly'
    });
    setShowAddForm(true);
  };

  const deleteTransaction = (id) => {
    if (!window.confirm('آیا مطمئن هستید؟')) return;
    
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
      setTransactions(transactions.filter(t => t.id !== id));
      
      setAccounts(accounts.map(account => 
        account.id === transaction.accountId 
          ? { 
              ...account, 
              balance: account.balance + (transaction.type === 'income' ? -transaction.amount : transaction.amount) 
            }
          : account
      ));
    }
  };

  const resetForm = () => {
    setNewTransaction({
      type: 'expense',
      amount: '',
      description: '',
      category: '',
      accountId: '',
      date: new Date().toISOString().split('T')[0],
      location: '',
      tags: [],
      isRecurring: false,
      frequency: 'monthly'
    });
    setShowAddForm(false);
    setEditingTransaction(null);
  };

  // عملیات اهداف
  const addGoal = () => {
    if (!newGoal.title || !newGoal.target || !newGoal.deadline) {
      alert('لطفاً تمام فیلدها را پر کنید');
      return;
    }

    const goal = {
      id: Date.now(),
      title: newGoal.title,
      target: parseInt(newGoal.target),
      current: 0,
      deadline: newGoal.deadline,
      priority: newGoal.priority,
      category: newGoal.category,
      autoSave: newGoal.autoSave
    };

    setGoals([...goals, goal]);
    setNewGoal({ 
      title: '', 
      target: '', 
      deadline: '', 
      priority: 'medium',
      category: 'general',
      autoSave: false 
    });
    setShowGoalForm(false);
  };

  const updateGoalProgress = (goalId, amount) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, current: Math.min(goal.current + amount, goal.target) }
        : goal
    ));
  };

  // صفحه خانه
  const renderHomePage = () => (
    <div className="space-y-6">
      {/* کارت‌های حساب‌ها */}
      <div className="space-y-4">
        {accounts.filter(acc => acc.isActive).slice(0, 1).map(account => (
          <div key={account.id} className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-medium">{account.name}</h3>
                <p className="text-indigo-200 text-sm">{account.bank} • {account.cardNumber}</p>
              </div>
              <button
                onClick={() => setHideBalance(!hideBalance)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                {hideBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="text-3xl font-bold mb-2">
              {hideBalance ? '••••••••' : `${account.balance.toLocaleString('fa-IR')} تومان`}
            </div>
          </div>
        ))}
      </div>

      {/* آمار سریع */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">درآمد ماهانه</p>
              <p className="text-xl font-bold text-green-600">
                {calculateAdvancedStats().totalIncome.toLocaleString('fa-IR')}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">هزینه ماهانه</p>
              <p className="text-xl font-bold text-red-600">
                {calculateAdvancedStats().totalExpenses.toLocaleString('fa-IR')}
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* بینش‌های هوشمند */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center mb-4">
          <Brain className="w-6 h-6 text-indigo-600 ml-2" />
          <h3 className="text-lg font-bold">مشاور مالی هوشمند</h3>
        </div>
        
        <div className="space-y-3">
          {aiInsights.slice(0, 3).map((insight, index) => (
            <div key={index} className={`p-3 rounded-lg border-r-4 ${
              insight.type === 'success' ? 'bg-green-50 border-green-500' :
              insight.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
              'bg-blue-50 border-blue-500'
            }`}>
              <h4 className="font-semibold mb-1 text-sm">{insight.title}</h4>
              <p className="text-xs text-gray-600">{insight.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* اهداف فعال */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Target className="w-6 h-6 text-indigo-600 ml-2" />
            <h3 className="text-lg font-bold">اهداف مالی</h3>
          </div>
          <button
            onClick={() => setCurrentPage('goals')}
            className="text-indigo-600 text-sm hover:underline"
          >
            مشاهده همه
          </button>
        </div>
        <div className="space-y-4">
          {goals.slice(0, 2).map(goal => {
            const progress = (goal.current / goal.target) * 100;
            return (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{goal.title}</span>
                  <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* تراکنش‌های اخیر */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">تراکنش‌های اخیر</h3>
          <button
            onClick={() => setCurrentPage('transactions')}
            className="text-indigo-600 text-sm hover:underline"
          >
            مشاهده همه
          </button>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 5).map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="text-2xl ml-3">
                  {categories[transaction.category]?.icon || '📋'}
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-sm">{transaction.description}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span>{transaction.category}</span>
                    {transaction.ai_category && (
                      <div className="flex items-center mr-2">
                        <Brain className="w-3 h-3 text-indigo-500 mr-1" />
                        <span>AI</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-left">
                <p className={`font-bold text-sm ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {transaction.amount.toLocaleString('fa-IR')}
                </p>
                <p className="text-xs text-gray-500">{new Date(transaction.date).toLocaleDateString('fa-IR')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // صفحه تراکنش‌ها
  const renderTransactionsPage = () => (
    <div className="space-y-6">
      {/* فیلترها */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute right-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="جستجو در تراکنش‌ها..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="p-2 border rounded-lg text-sm"
            >
              <option value="all">همه تراکنش‌ها</option>
              <option value="income">درآمدها</option>
              <option value="expense">هزینه‌ها</option>
            </select>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="p-2 border rounded-lg text-sm"
            >
              <option value="all">همه دسته‌ها</option>
              {Object.keys(categories).map(cat => (
                <option key={cat} value={cat}>{categories[cat].icon} {cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* لیست تراکنش‌ها */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">تراکنش‌ها ({filteredTransactions.length})</h3>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center"
          >
            <PlusCircle className="w-4 h-4 ml-2" />
            جدید
          </button>
        </div>
        
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredTransactions.map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
              <div className="flex items-center flex-1">
                <div className="text-2xl ml-3">
                  {categories[transaction.category]?.icon || '📋'}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{transaction.description}</p>
                  <div className="flex items-center text-sm text-gray-600">
                    <span>{transaction.category}</span>
                    {transaction.ai_category && (
                      <div className="flex items-center mr-2">
                        <Brain className="w-3 h-3 text-indigo-500 mr-1" />
                        <span className="text-xs text-indigo-600">AI</span>
                      </div>
                    )}
                    <span className="mr-2">{new Date(transaction.date).toLocaleDateString('fa-IR')}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="text-left ml-4">
                  <p className={`font-bold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}
                    {transaction.amount.toLocaleString('fa-IR')}
                  </p>
                </div>
                
                <button
                  onClick={() => editTransaction(transaction)}
                  className="p-2 text-gray-500 hover:bg-gray-200 rounded"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="p-2 text-red-500 hover:bg-red-100 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // صفحه اهداف
  const renderGoalsPage = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Target className="w-6 h-6 text-indigo-600 ml-2" />
            <h3 className="text-lg font-bold">اهداف مالی</h3>
          </div>
          <button
            onClick={() => setShowGoalForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center"
          >
            <PlusCircle className="w-4 h-4 ml-2" />
            هدف جدید
          </button>
        </div>

        <div className="space-y-4">
          {goals.map(goal => {
            const progress = (goal.current / goal.target) * 100;
            const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
            
            return (
              <div key={goal.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold">{goal.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className={`px-2 py-1 rounded text-xs ${
                        goal.priority === 'high' ? 'bg-red-100 text-red-700' :
                        goal.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {goal.priority === 'high' ? 'اولویت بالا' : 
                         goal.priority === 'medium' ? 'اولویت متوسط' : 'اولویت پایین'}
                      </span>
                      <span>{daysLeft > 0 ? `${daysLeft} روز مانده` : 'مهلت گذشته'}</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-indigo-600">
                      {Math.round(progress)}%
                    </div>
                    {progress >= 100 && <Award className="w-5 h-5 text-yellow-500 mx-auto mt-1" />}
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        progress >= 100 ? 'bg-green-500' :
                        progress >= 75 ? 'bg-blue-500' :
                        'bg-indigo-500'
                      }`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm mb-3">
                  <div>
                    <span className="text-gray-600">فعلی: </span>
                    <span className="font-semibold">{goal.current.toLocaleString('fa-IR')} تومان</span>
                  </div>
                  <div>
                    <span className="text-gray-600">هدف: </span>
                    <span className="font-semibold">{goal.target.toLocaleString('fa-IR')} تومان</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => updateGoalProgress(goal.id, 100000)}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm hover:bg-green-200"
                  >
                    +100K
                  </button>
                  <button
                    onClick={() => updateGoalProgress(goal.id, 500000)}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-200"
                  >
                    +500K
                  </button>
                  <button
                    onClick={() => updateGoalProgress(goal.id, 1000000)}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded text-sm hover:bg-purple-200"
                  >
                    +1M
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showGoalForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold mb-4">هدف جدید</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="نام هدف"
              value={newGoal.title}
              onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            
            <input
              type="number"
              placeholder="مبلغ هدف (تومان)"
              value={newGoal.target}
              onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            
            <input
              type="date"
              value={newGoal.deadline}
              onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            
            <select
              value={newGoal.priority}
              onChange={(e) => setNewGoal({...newGoal, priority: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="low">اولویت پایین</option>
              <option value="medium">اولویت متوسط</option>
              <option value="high">اولویت بالا</option>
            </select>
            
            <div className="flex space-x-3">
              <button
                onClick={addGoal}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
              >
                ثبت هدف
              </button>
              <button
                onClick={() => setShowGoalForm(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // صفحه تحلیل‌ها
  const renderAnalyticsPage = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold mb-4">گزارش مالی</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">کل درآمد</p>
                <p className="text-xl font-bold">
                  {calculateAdvancedStats().totalIncome.toLocaleString('fa-IR')}
                </p>
              </div>
              <TrendingUp className="w-6 h-6 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">کل هزینه</p>
                <p className="text-xl font-bold">
                  {calculateAdvancedStats().totalExpenses.toLocaleString('fa-IR')}
                </p>
              </div>
              <TrendingDown className="w-6 h-6 text-red-200" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">تحلیل هزینه‌ها بر اساس دسته</h4>
          <div className="space-y-3">
            {Object.entries(calculateAdvancedStats().expensesByCategory)
              .sort(([,a], [,b]) => b - a)
              .map(([category, amount]) => {
                const totalExpenses = calculateAdvancedStats().totalExpenses;
                const percentage = totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0;
                
                return (
                  <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-xl ml-3">{categories[category]?.icon}</div>
                      <div>
                        <div className="font-medium">{category}</div>
                        <div className="text-sm text-gray-600">{amount.toLocaleString('fa-IR')} تومان</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{percentage}%</div>
                      <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="h-2 rounded-full bg-indigo-500 transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center mb-4">
          <Brain className="w-6 h-6 text-indigo-600 ml-2" />
          <h3 className="text-lg font-bold">پیشنهادات هوشمند</h3>
        </div>
        <div className="space-y-4">
          {aiRecommendations.map((rec, index) => (
            <div key={index} className={`p-4 rounded-xl border ${
              rec.priority === 'high' ? 'border-red-200 bg-red-50' :
              rec.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
              'border-blue-200 bg-blue-50'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-lg mb-1">{rec.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                  rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {rec.priority === 'high' ? 'فوری' : 'پیشنهاد'}
                </span>
              </div>
              
              {rec.actions && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">اقدامات پیشنهادی:</p>
                  <div className="space-y-1">
                    {rec.actions.map((action, actionIndex) => (
                      <div key={actionIndex} className="flex items-center text-sm text-gray-600">
                        <span className="w-2 h-2 bg-indigo-400 rounded-full ml-2"></span>
                        {action}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // فرم تراکنش
  const renderTransactionForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-4">
          {editingTransaction ? 'ویرایش تراکنش' : 'تراکنش جدید'}
        </h3>
        
        <div className="space-y-4">
          <div className="flex space-x-4">
            <button
              onClick={() => setNewTransaction({...newTransaction, type: 'expense'})}
              className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center ${
                newTransaction.type === 'expense' ? 'bg-red-100 text-red-700' : 'bg-gray-100'
              }`}
            >
              <ArrowDownCircle className="w-4 h-4 ml-2" />
              هزینه
            </button>
            <button
              onClick={() => setNewTransaction({...newTransaction, type: 'income'})}
              className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center ${
                newTransaction.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-gray-100'
              }`}
            >
              <ArrowUpCircle className="w-4 h-4 ml-2" />
              درآمد
            </button>
          </div>
          
          <input
            type="number"
            placeholder="مبلغ (تومان)"
            value={newTransaction.amount}
            onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          
          <input
            type="text"
            placeholder="توضیحات"
            value={newTransaction.description}
            onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          
          <select
            value={newTransaction.category}
            onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">دسته‌بندی خودکار (AI)</option>
            {Object.keys(categories).map(cat => (
              <option key={cat} value={cat}>{categories[cat].icon} {cat}</option>
            ))}
          </select>
          
          <input
            type="date"
            value={newTransaction.date}
            onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          
          <div className="flex space-x-3">
            <button
              onClick={editingTransaction ? () => {
                const amount = parseInt(newTransaction.amount);
                const oldAmount = editingTransaction.amount;
                
                const updatedTransaction = {
                  ...editingTransaction,
                  type: newTransaction.type,
                  amount: amount,
                  category: newTransaction.category || aiCategorizeTransaction(newTransaction.description).category,
                  description: newTransaction.description,
                  date: newTransaction.date
                };

                setTransactions(transactions.map(t => 
                  t.id === editingTransaction.id ? updatedTransaction : t
                ));

                setAccounts(accounts.map(account => {
                  if (account.id === editingTransaction.accountId) {
                    return {
                      ...account,
                      balance: account.balance + (editingTransaction.type === 'income' ? -oldAmount : oldAmount) + (updatedTransaction.type === 'income' ? amount : -amount)
                    };
                  }
                  return account;
                }));

                resetForm();
              } : addTransaction}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
            >
              {editingTransaction ? 'به‌روزرسانی' : 'ثبت تراکنش'}
            </button>
            <button
              onClick={resetForm}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      <div className="max-w-md mx-auto">
        {/* هدر */}
        <div className="bg-white shadow-sm p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Brain className="w-8 h-8 text-indigo-600 ml-2" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">مدیر مالی هوشمند</h1>
              <p className="text-xs text-gray-500">نسخه پیشرفته</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </div>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* محتوای اصلی */}
        <div className="p-4 pb-20">
          {currentPage === 'home' && renderHomePage()}
          {currentPage === 'transactions' && renderTransactionsPage()}
          {currentPage === 'analytics' && renderAnalyticsPage()}
          {currentPage === 'goals' && renderGoalsPage()}
        </div>

        {/* فرم تراکنش */}
        {showAddForm && renderTransactionForm()}

        {/* نوار ناوبری */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="max-w-md mx-auto">
            <div className="grid grid-cols-5 gap-1">
              <button
                onClick={() => setCurrentPage('home')}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg ${
                  currentPage === 'home' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-600'
                }`}
              >
                <Home className="w-5 h-5 mb-1" />
                <span className="text-xs">خانه</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('transactions')}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg ${
                  currentPage === 'transactions' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-600'
                }`}
              >
                <Receipt className="w-5 h-5 mb-1" />
                <span className="text-xs">تراکنش</span>
              </button>
              
              <button
                onClick={() => setShowAddForm(true)}
                className="flex flex-col items-center justify-center py-2 px-1 bg-indigo-600 text-white rounded-lg"
              >
                <PlusCircle className="w-6 h-6 mb-1" />
                <span className="text-xs">افزودن</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('analytics')}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg ${
                  currentPage === 'analytics' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-600'
                }`}
              >
                <BarChart3 className="w-5 h-5 mb-1" />
                <span className="text-xs">تحلیل</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('goals')}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg ${
                  currentPage === 'goals' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-600'
                }`}
              >
                <Target className="w-5 h-5 mb-1" />
                <span className="text-xs">اهداف</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceManager;