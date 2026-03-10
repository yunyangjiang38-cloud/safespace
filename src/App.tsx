import React from 'react';
import Markdown from 'react-markdown';
import { 
  Home as HomeIcon, 
  FileText, 
  HeartHandshake, 
  User, 
  Bell, 
  ChevronRight, 
  ShieldCheck, 
  FolderOpen, 
  Info, 
  MessageSquareQuote,
  LogOut,
  ArrowLeft,
  Camera,
  Send,
  Mic,
  Lock,
  MoreVertical,
  Calendar,
  MapPin,
  Smartphone,
  Upload,
  Search,
  Users,
  BookOpen,
  Heart,
  MessageCircle,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Download,
  Image as ImageIcon,
  Smile,
  Hash,
  Play,
  Pause,
  RotateCcw,
  X,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

// --- Types ---
type Page = 'login' | 'register' | 'forgot-password' | 'home' | 'support' | 'profile' | 'report' | 'case-detail' | 'professional-chat' | 'guides' | 'community-feed' | 'education-feed' | 'article-detail' | 'share-post' | 'post-detail' | 'comment-edit' | 'nearby-clinics' | 'meditation' | 'my-evidence' | 'privacy-settings' | 'notification-settings' | 'about-us' | 'feedback' | 'medals' | 'reports-list';

interface Medal {
  id: string;
  name: string;
  desc: string;
  icon: string;
  isObtained: boolean;
  canClaim: boolean;
  date?: string;
}

interface Comment {
  id: string;
  user: string;
  time: string;
  content: string;
}

interface Post {
  id: string;
  user: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  commentsList?: Comment[];
}

interface Article {
  id: number;
  title: string;
  desc: string;
  type: string;
  color: string;
  img: string;
  content?: string;
}

const REPORTS_DATA = [
  { id: '1', title: '关于校园霸凌的匿名举报', date: '2023-11-15', status: '处理中', color: 'text-amber-500 bg-amber-500/10', icon: FileText, desc: '在学校西侧操场发现有高年级学生围堵低年级学生，疑似存在索要财物和言语恐吓行为。' },
  { id: '2', title: '网络暴力违规举报', date: '2023-10-24', status: '已解决', color: 'text-emerald-500 bg-emerald-500/10', icon: ShieldCheck, outcome: '经核实，该用户确实存在违规行为。平台已永久封禁该账号，并清理了相关违规言论。感谢您的监督。', desc: '某社交平台用户持续发布针对受害者的侮辱性言论，并煽动他人进行人肉搜索。' },
  { id: '3', title: '骚扰信息举报', date: '2023-09-12', status: '已关闭', color: 'text-slate-500 bg-slate-500/10', icon: ShieldAlert, desc: '频繁收到陌生账号发送的带有威胁性质的私信。', outcome: '由于证据不足，且对方账号已注销，本次举报已关闭。建议您开启私信过滤功能。' },
  { id: '4', title: '隐私泄露举报', date: '2023-08-05', status: '已解决', color: 'text-emerald-500 bg-emerald-500/10', icon: Lock, desc: '个人联系方式被非法公开在某论坛贴吧中。', outcome: '相关帖子已删除，泄露信息的账号已受到警告处理。' },
];

// --- Components ---

const LoginPage = ({ onLogin, onRegister, onForgotPassword }: { onLogin: () => void, onRegister: () => void, onForgotPassword: () => void }) => {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-8 pt-20">
      <div className="mb-12">
        <div className="size-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/20">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">欢迎回来</h1>
        <p className="text-slate-500">登录以进入 SafeSpace 匿名保护社区</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">用户名 / 手机号</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">密码</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
            <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary" />
            记住我
          </label>
          <button type="button" onClick={onForgotPassword} className="text-primary font-medium">忘记密码？</button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isLoading ? (
            <RotateCcw className="animate-spin" size={20} />
          ) : (
            '立即登录'
          )}
        </button>
      </form>

      <div className="mt-auto pb-12 text-center">
        <p className="text-slate-500 text-sm">
          还没有账号？ <button onClick={onRegister} className="text-primary font-bold">立即注册</button>
        </p>
      </div>
    </div>
  );
};

const RegisterPage = ({ onBack, onRegisterSuccess }: { onBack: () => void, onRegisterSuccess: () => void }) => {
  const [username, setUsername] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('两次输入的密码不一致');
      return;
    }
    setIsLoading(true);
    // Simulate registration
    setTimeout(() => {
      setIsLoading(false);
      onRegisterSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-8 pt-12">
      <button onClick={onBack} className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 mb-8">
        <ArrowLeft size={20} />
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">创建账号</h1>
        <p className="text-slate-500">加入 SafeSpace，开启您的匿名保护之旅</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">用户名</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请设置您的匿名昵称"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">手机号</label>
          <div className="relative">
            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="请输入您的手机号"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">密码</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请设置登录密码"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">确认密码</label>
          <div className="relative">
            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="请再次输入密码"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isLoading ? (
              <RotateCcw className="animate-spin" size={20} />
            ) : (
              '立即注册'
            )}
          </button>
        </div>
      </form>

      <div className="mt-8 text-center pb-12">
        <p className="text-slate-500 text-xs px-4">
          注册即代表您同意我们的 <button className="text-primary font-medium">服务协议</button> 和 <button className="text-primary font-medium">隐私政策</button>
        </p>
      </div>
    </div>
  );
};

const ForgotPasswordPage = ({ onBack }: { onBack: () => void }) => {
  const [phone, setPhone] = React.useState('');
  const [code, setCode] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSent, setIsSent] = React.useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('密码重置成功，请重新登录');
      onBack();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-8 pt-12">
      <button onClick={onBack} className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 mb-8">
        <ArrowLeft size={20} />
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">找回密码</h1>
        <p className="text-slate-500">验证手机号以重置您的登录密码</p>
      </div>

      <form onSubmit={handleReset} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">手机号</label>
          <div className="relative">
            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="请输入绑定的手机号"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">验证码</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="验证码"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSent(true);
                setTimeout(() => setIsSent(false), 60000);
              }}
              disabled={isSent}
              className="px-4 bg-primary/10 text-primary font-bold rounded-2xl hover:bg-primary/20 transition-all disabled:opacity-50 text-sm whitespace-nowrap"
            >
              {isSent ? '已发送' : '获取验证码'}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">新密码</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="请设置新密码"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-primary/30 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isLoading ? (
            <RotateCcw className="animate-spin" size={20} />
          ) : (
            '重置密码'
          )}
        </button>
      </form>
    </div>
  );
};

const ShareModal = ({ isOpen, onClose, link }: { isOpen: boolean, onClose: () => void, link: string }) => {
  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    alert('链接已复制到剪贴板');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="bg-white w-full max-w-md rounded-t-[32px] sm:rounded-[32px] overflow-hidden shadow-2xl"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900">分享此内容</h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">分享链接</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm text-slate-600 truncate font-mono">{link}</p>
                </div>
                <button 
                  onClick={handleCopy}
                  className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dark transition-colors shrink-0"
                >
                  复制
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[
                { name: '微信', icon: '💬', color: 'bg-emerald-50' },
                { name: '朋友圈', icon: '🎡', color: 'bg-emerald-50' },
                { name: 'QQ', icon: '🐧', color: 'bg-blue-50' },
                { name: '微博', icon: '👁️', color: 'bg-rose-50' },
              ].map((item) => (
                <button key={item.name} className="flex flex-col items-center gap-2 group">
                  <div className={`size-14 rounded-2xl ${item.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full mt-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors"
          >
            取消
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const BottomNav = ({ activePage, onNavigate }: { activePage: Page, onNavigate: (page: Page) => void }) => {
  const navItems = [
    { id: 'home', label: '首页', icon: HomeIcon },
    { id: 'support', label: '支持', icon: HeartHandshake },
    { id: 'profile', label: '个人中心', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 px-6 pb-6 pt-2 z-50">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Page)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activePage === item.id ? 'text-primary' : 'text-slate-500'
            }`}
          >
            <item.icon size={24} fill={activePage === item.id ? 'currentColor' : 'none'} />
            <span className={`text-[10px] font-medium ${activePage === item.id ? 'font-bold' : ''}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

// --- Pages ---

const HomePage = ({ onNavigate, onSelectArticle, posts, onLikePost, onCommentPost, onSelectPost, onSharePost }: { 
  onNavigate: (page: Page) => void, 
  onSelectArticle: (article: Article) => void, 
  posts: Post[],
  onLikePost: (id: string) => void,
  onCommentPost: (id: string) => void,
  onSelectPost: (post: Post) => void,
  onSharePost: (post: Post) => void
}) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [scrollLeft, setScrollLeft] = React.useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const educationArticles: Article[] = [
    { id: 1, title: '什么是欺凌？', desc: '了解欺凌的迹象和微妙行为。', type: '视频', color: 'bg-primary', img: 'https://picsum.photos/seed/school/400/225', content: '欺凌是指一种长期的、重复的、故意的伤害行为。它可能表现为身体上的攻击、语言上的羞辱、社交上的排挤，或者是网络上的骚扰。了解欺凌的第一步是识别它的各种形式。' },
    { id: 2, title: '如何应对', desc: '成为一名支持者的安全方法。', type: '文章', color: 'bg-slate-500', img: 'https://picsum.photos/seed/support/400/225', content: '当你目睹欺凌发生时，你的行动至关重要。你可以选择安全地介入，或者在事后给予受害者支持。最重要的是，不要成为沉默的旁观者。' },
    { id: 3, title: '网络安全指南', desc: '保护您的在线隐私和社交安全。', type: '指南', color: 'bg-emerald-500', img: 'https://picsum.photos/seed/cyber/400/225', content: '在数字时代，网络欺凌变得越来越普遍。保护好你的个人信息，学会使用平台的举报功能，并记住：屏幕背后的言语同样具有伤害性。' },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <header className="flex items-center justify-between p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <div className="text-primary flex items-center justify-start">
          <ShieldCheck size={28} />
        </div>
        <h2 className="text-lg font-bold tracking-tight flex-1 text-center">安全空间</h2>
        <button className="p-2 text-slate-900">
          <Bell size={24} />
        </button>
      </header>

      <div className="px-4 py-6">
        <div className="flex overflow-x-auto gap-6 no-scrollbar pb-2">
          {[
            { id: 'report', label: '报告', icon: ShieldAlert, color: 'bg-primary' },
            { id: 'support', label: '支持', icon: HeartHandshake, color: 'bg-primary/40' },
            { id: 'guides', label: '指南', icon: BookOpen, color: 'bg-primary/40' },
          ].map((action) => (
            <button 
              key={action.id} 
              onClick={() => {
                if (action.id === 'report') onNavigate('report');
                else if (action.id === 'guides') onNavigate('guides');
                else onNavigate('support');
              }}
              className="flex flex-col items-center gap-2 shrink-0"
            >
              <div className={`size-16 rounded-full flex items-center justify-center border-2 ${action.id === 'report' ? 'border-primary' : 'border-primary/20'} bg-primary/10 text-primary`}>
                <action.icon size={28} />
              </div>
              <span className="text-[13px] font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      <section className="px-4 mt-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">教育中心</h3>
          <button 
            onClick={() => onNavigate('education-feed')}
            className="text-primary text-sm font-medium"
          >
            查看全部
          </button>
        </div>
        <div 
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`flex overflow-x-auto gap-4 pb-4 no-scrollbar snap-x snap-mandatory ${isDragging ? 'cursor-grabbing select-none scroll-auto' : 'cursor-grab scroll-smooth'}`}
        >
          {educationArticles.map((article) => (
            <button 
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="flex flex-col gap-3 rounded-xl min-w-[280px] bg-white p-3 shadow-sm border border-slate-100 text-left snap-start hover:border-primary/30 transition-colors"
            >
              <div className="relative aspect-video rounded-lg overflow-hidden">
                <img 
                  src={article.img} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute bottom-2 right-2 ${article.color} px-2 py-1 rounded text-[10px] font-bold text-white`}>{article.type}</div>
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">{article.title}</p>
                <p className="text-slate-500 text-sm line-clamp-1">{article.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">社区心声</h3>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('community-feed')}
              className="text-primary text-sm font-medium"
            >
              查看全部
            </button>
            <button 
              onClick={() => onNavigate('share-post')}
              className="bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-bold border border-primary/20 flex items-center gap-1 hover:bg-primary/20 transition-colors"
            >
              <FileText size={14} /> 匿名分享
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {posts.slice(0, 2).map((post) => (
            <div 
              key={post.id} 
              onClick={() => onSelectPost(post)}
              className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm cursor-pointer hover:border-primary/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <User size={16} />
                </div>
                <span className="text-xs font-medium text-slate-500">{post.user} • {post.time}</span>
              </div>
              <p className="text-sm leading-relaxed italic text-slate-700">“{post.content}”</p>
              <div className="flex items-center gap-4 mt-4 text-slate-500">
                <button 
                  onClick={(e) => { e.stopPropagation(); onLikePost(post.id); }}
                  className={`flex items-center gap-1 text-xs transition-colors ${post.isLiked ? 'text-rose-500' : 'hover:text-rose-500'}`}
                >
                  <Heart size={14} fill={post.isLiked ? 'currentColor' : 'none'} /> {post.likes}
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onCommentPost(post.id); }}
                  className="flex items-center gap-1 text-xs hover:text-primary transition-colors"
                >
                  <MessageCircle size={14} /> {post.comments}
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onSharePost(post); }}
                  className="flex items-center gap-1 text-xs ml-auto hover:text-primary transition-colors"
                >
                  <Send size={14} /> 分享
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ReportPage = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">报告事件</h1>
      </header>

      <div className="flex justify-center gap-3 py-5">
        <div className="h-2 w-8 rounded-full bg-primary"></div>
        <div className="h-2 w-2 rounded-full bg-primary/30"></div>
        <div className="h-2 w-2 rounded-full bg-primary/30"></div>
        <div className="h-2 w-2 rounded-full bg-primary/30"></div>
      </div>

      <div className="mx-4 mb-6 p-4 rounded-xl bg-primary/10 border border-primary/20 flex items-start gap-3">
        <Lock className="text-primary shrink-0" size={20} />
        <p className="text-sm text-slate-600">您的身份将保持完全匿名。我们优先考虑您的安全和隐私。</p>
      </div>

      <main className="flex-1 px-4 pb-32">
        <h3 className="text-2xl font-bold mb-2">事件详情</h3>
        <p className="text-sm text-slate-500 mb-4">您要报告哪种类型的事件？</p>
        
        <div className="flex gap-2 mb-6 flex-wrap">
          {['匿名提交', '言语欺凌', '网络欺凌', '排挤孤立'].map((type, i) => (
            <button 
              key={type} 
              className={`h-10 px-4 rounded-xl text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-base font-medium mb-2">什么时候发生的？</label>
            <input type="date" className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-primary outline-none" defaultValue="2023-10-27" />
          </div>
          <div>
            <label className="block text-base font-medium mb-2">地点（例如：食堂、走廊）</label>
            <input type="text" placeholder="输入地点" className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-primary outline-none" />
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-2xl font-bold mb-2">证据</h3>
          <p className="text-sm text-slate-500 mb-4">上传照片、截图或视频。</p>
          <div className="w-full border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center gap-3 bg-white hover:bg-primary/5 transition-colors cursor-pointer">
            <Upload className="text-primary" size={40} />
            <div className="text-center">
              <p className="font-medium">点击上传文件</p>
              <p className="text-xs text-slate-500">PNG, JPG or MP4 (Max 20MB)</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-base font-medium mb-2">详细描述</label>
          <textarea 
            placeholder="请详细描述发生了什么..." 
            className="w-full min-h-[120px] p-4 rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-primary outline-none resize-none"
          ></textarea>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 max-w-md mx-auto z-20">
        <button className="w-full bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
          <Send size={20} /> 匿名提交
        </button>
        <p className="text-center text-[10px] text-slate-400 mt-2 uppercase tracking-widest">加密且安全</p>
      </div>
    </div>
  );
};

const SupportPage = ({ onBack, onNavigate }: { onBack: () => void, onNavigate: (page: Page) => void }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">帮助</h1>
      </header>

      <main className="px-4">
        <div className="py-8 text-center">
          <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary">
            <Heart size={36} fill="currentColor" />
          </div>
          <h1 className="text-3xl font-bold mb-2">你并不孤单</h1>
          <p className="text-slate-600">我们会全程为您提供支持。随时联系我们。</p>
        </div>

        <button 
          onClick={() => onNavigate('professional-chat')}
          className="w-full h-16 bg-primary text-white rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-primary/20 mb-8 hover:opacity-90 transition-opacity"
        >
          <MessageCircle size={24} />
          <span className="text-lg font-bold">咨询专业人士</span>
        </button>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">危机热线 (24/7)</h3>
            <span className="text-xs font-medium px-2 py-1 rounded bg-red-500/10 text-red-500 uppercase tracking-wider">紧急</span>
          </div>
          <div className="space-y-3">
            {[
              { title: '危机短信平台', action: '发送 HOME 到 741741', icon: Bell },
              { title: '危机热线服务', action: '拨打 988 获取支持', icon: MessageCircle },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{item.title}</span>
                  <span className="text-primary font-bold text-lg">{item.action}</span>
                </div>
                <button className="p-3 rounded-full bg-primary/10 text-primary">
                  <item.icon size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">当地医疗服务</h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('nearby-clinics')}
              className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col items-center text-center gap-2 hover:border-primary/40 transition-colors"
            >
              <MapPin className="text-primary" size={32} />
              <span className="text-sm font-medium">附近的诊所</span>
            </button>
            <button 
              onClick={() => onNavigate('professional-chat')}
              className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col items-center text-center gap-2 hover:border-primary/40 transition-colors"
            >
              <Users className="text-primary" size={32} />
              <span className="text-sm font-medium">心理咨询</span>
            </button>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">资源与自我保健</h3>
          <div className="space-y-4">
            <button 
              onClick={() => onNavigate('meditation')}
              className="w-full relative overflow-hidden rounded-xl bg-slate-900 aspect-[16/7] text-left group"
            >
              <img 
                src="https://picsum.photos/seed/meditation/600/300" 
                alt="Meditation" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
                <h4 className="font-bold text-white">正念与冥想</h4>
                <p className="text-xs text-slate-300">5分钟平静心灵练习</p>
              </div>
            </button>
            <div className="space-y-2">
              {[
                { title: '了解欺凌', desc: '教育指南与权利说明', icon: BookOpen },
                { title: '安全计划', desc: '保护自身安全的步骤', icon: ShieldCheck },
              ].map((res, i) => (
                <button 
                  key={i} 
                  onClick={() => onNavigate('guides')}
                  className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <res.icon size={20} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-slate-800">{res.title}</p>
                    <p className="text-xs text-slate-500">{res.desc}</p>
                  </div>
                  <ChevronRight className="text-slate-400 group-hover:text-primary transition-colors" size={20} />
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const ReportsListPage = ({ onBack, onSelectCase }: { onBack: () => void, onSelectCase: (report: any) => void }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">举报记录</h1>
      </header>

      <main className="flex-1 p-4 space-y-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">累计举报</p>
            <p className="text-2xl font-bold text-slate-900">{REPORTS_DATA.length}</p>
          </div>
          <div className="w-px h-10 bg-slate-100"></div>
          <div>
            <p className="text-sm text-slate-500">已解决</p>
            <p className="text-2xl font-bold text-emerald-500">{REPORTS_DATA.filter(r => r.status === '已解决').length}</p>
          </div>
          <div className="w-px h-10 bg-slate-100"></div>
          <div>
            <p className="text-sm text-slate-500">处理中</p>
            <p className="text-2xl font-bold text-amber-500">{REPORTS_DATA.filter(r => r.status === '处理中').length}</p>
          </div>
        </div>

        <div className="space-y-3">
          {REPORTS_DATA.map((report) => (
            <button 
              key={report.id} 
              onClick={() => onSelectCase(report)}
              className="w-full bg-white border border-slate-100 p-4 rounded-2xl flex items-center justify-between shadow-sm hover:border-primary/20 transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <report.icon size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900">{report.title}</p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <Clock size={12} />
                    提交于 {report.date}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${report.color}`}>
                  {report.status}
                </span>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

const ProfilePage = ({ onNavigate, onSelectCase, medals }: { onNavigate: (page: Page) => void, onSelectCase: (report: any) => void, medals: Medal[] }) => {
  const obtainedCount = medals.filter(m => m.isObtained).length;
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center justify-between p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10">
        <button className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">个人中心</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1">
        <div className="px-4 py-6 flex flex-col items-center">
          <div className="relative">
            <div className="size-28 rounded-full border-4 border-primary/20 bg-primary/10 flex items-center justify-center overflow-hidden mb-4">
              <img 
                src="https://picsum.photos/seed/avatar/200/200" 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute bottom-4 right-0 bg-primary rounded-full p-1.5 border-2 border-white text-white">
              <FileText size={12} />
            </button>
          </div>
          <h2 className="text-2xl font-bold">匿名守护者</h2>
          <p className="text-sm text-slate-500 font-medium">ID: 8829341</p>
          
          <div className="mt-6 flex gap-8">
            <div className="text-center">
              <p className="text-lg font-bold text-primary">128</p>
              <p className="text-xs text-slate-500">守护天数</p>
            </div>
            <div className="w-px h-8 bg-slate-200 my-auto"></div>
            <div className="text-center">
              <p className="text-lg font-bold text-primary">12</p>
              <p className="text-xs text-slate-500">提供帮助</p>
            </div>
            <div className="w-px h-8 bg-slate-200 my-auto"></div>
            <button 
              onClick={() => onNavigate('medals')}
              className="text-center hover:bg-slate-50 p-2 rounded-xl transition-colors"
            >
              <p className="text-lg font-bold text-primary">{obtainedCount}</p>
              <p className="text-xs text-slate-500">获得勋章</p>
            </button>
          </div>
        </div>

        <section className="px-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">我的举报</h3>
            <button 
              onClick={() => onNavigate('reports-list')}
              className="text-sm text-primary font-medium hover:underline"
            >
              查看全部
            </button>
          </div>
          <div className="space-y-3">
            {REPORTS_DATA.slice(0, 2).map((report) => (
              <button 
                key={report.id} 
                onClick={() => onSelectCase(report)}
                className="w-full bg-white border border-slate-100 p-4 rounded-xl flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <report.icon size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-slate-900">{report.title}</p>
                    <p className="text-xs text-slate-500">提交于 {report.date}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${report.color}`}>{report.status}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="px-4 mt-8 space-y-2">
          {[
            { label: '我的证据库', icon: FolderOpen, page: 'my-evidence' as Page },
            { label: '隐私设置', icon: ShieldCheck, page: 'privacy-settings' as Page },
            { label: '通知管理', icon: Bell, badge: true, page: 'notification-settings' as Page },
            { label: '关于我们', icon: Info, page: 'about-us' as Page },
            { label: '意见反馈', icon: MessageSquareQuote, page: 'feedback' as Page },
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={() => item.page && onNavigate(item.page)}
              className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <item.icon className="text-primary" size={20} />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && <span className="size-2 bg-red-500 rounded-full"></span>}
                <ChevronRight className="text-slate-400" size={20} />
              </div>
            </button>
          ))}
        </section>

        <div className="px-4 mt-8">
          <button 
            onClick={() => onNavigate('login')}
            className="w-full py-4 rounded-xl border border-red-500/30 text-red-500 font-bold bg-red-500/5 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2"
          >
            <LogOut size={20} /> 退出登录
          </button>
        </div>
      </main>
    </div>
  );
};

const MedalsPage = ({ onBack, medals, onClaimMedal }: { onBack: () => void, medals: Medal[], onClaimMedal: (id: string) => void }) => {
  const [claimedId, setClaimedId] = React.useState<string | null>(null);

  const handleClaim = (id: string) => {
    onClaimMedal(id);
    setClaimedId(id);
    setTimeout(() => setClaimedId(null), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light relative overflow-hidden">
      {/* Success Toast */}
      <AnimatePresence>
        {claimedId && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold"
          >
            <Award size={20} />
            领取成功！荣誉值 +1
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">我的勋章</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm mb-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />
          <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
            <Award size={40} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">荣誉殿堂</h2>
          <p className="text-sm text-slate-500 mt-2">您已获得 {medals.filter(m => m.isObtained).length} 枚勋章，继续加油！</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-12">
          {medals.map((medal) => (
            <button 
              key={medal.id}
              onClick={() => medal.canClaim && !medal.isObtained && handleClaim(medal.id)}
              className={`p-6 rounded-3xl border flex flex-col items-center text-center transition-all relative group ${
                medal.isObtained 
                  ? 'bg-white border-slate-100 shadow-sm' 
                  : medal.canClaim
                    ? 'bg-white border-primary/30 shadow-md ring-2 ring-primary/5 scale-[1.02] active:scale-95'
                    : 'bg-slate-50 border-dashed border-slate-200 opacity-60'
              }`}
            >
              {/* Claimable Badge Indicator */}
              {medal.canClaim && !medal.isObtained && (
                <div className="absolute top-3 right-3 flex items-center justify-center">
                  <div className="size-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>
              )}

              <div className={`text-4xl mb-3 transition-all duration-700 ${medal.isObtained ? 'scale-110 rotate-[360deg]' : 'grayscale'}`}>
                {medal.icon}
              </div>
              <h3 className={`text-sm font-bold mb-1 ${medal.isObtained ? 'text-slate-900' : 'text-slate-400'}`}>
                {medal.name}
              </h3>
              
              <div className="flex flex-col gap-1">
                {!medal.isObtained && (
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">达成条件</span>
                )}
                <p className="text-[10px] text-slate-500 leading-tight">
                  {medal.desc}
                </p>
              </div>
              
              {medal.isObtained ? (
                <span className="mt-3 text-[9px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-full">
                  {medal.date || '刚刚'} 获得
                </span>
              ) : medal.canClaim ? (
                <span className="mt-3 text-[9px] font-bold text-white bg-primary px-3 py-1 rounded-full animate-bounce">
                  点击领取
                </span>
              ) : (
                <span className="mt-3 text-[9px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  未达成
                </span>
              )}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

const EducationFeedPage = ({ onBack, onSelectArticle }: { onBack: () => void, onSelectArticle: (article: Article) => void }) => {
  const articles: Article[] = [
    { id: 1, title: '什么是欺凌？', desc: '了解欺凌的迹象和微妙行为。', type: '视频', color: 'bg-primary', img: 'https://picsum.photos/seed/school/400/225', content: '欺凌是指一种长期的、重复的、故意的伤害行为。它可能表现为身体上的攻击、语言上的羞辱、社交上的排挤，或者是网络上的骚扰。了解欺凌的第一步是识别它的各种形式。' },
    { id: 2, title: '如何应对', desc: '成为一名支持者的安全方法。', type: '文章', color: 'bg-slate-500', img: 'https://picsum.photos/seed/support/400/225', content: '当你目睹欺凌发生时，你的行动至关重要。你可以选择安全地介入，或者在事后给予受害者支持。最重要的是，不要成为沉默的旁观者。' },
    { id: 3, title: '网络安全指南', desc: '保护您的在线隐私和社交安全。', type: '指南', color: 'bg-emerald-500', img: 'https://picsum.photos/seed/cyber/400/225', content: '在数字时代，网络欺凌变得越来越普遍。保护好你的个人信息，学会使用平台的举报功能，并记住：屏幕背后的言语同样具有伤害性。' },
    { id: 4, title: '心理健康自测', desc: '简单的自我评估工具，了解您的情绪状态。', type: '测试', color: 'bg-amber-500', img: 'https://picsum.photos/seed/mental/400/225', content: '心理健康与身体健康同样重要。通过这个简单的自测工具，你可以更好地了解自己的情绪波动，并在需要时寻求专业帮助。' },
    { id: 5, title: '法律常识', desc: '关于校园安全的相关法律法规解读。', type: '法律', color: 'bg-blue-500', img: 'https://picsum.photos/seed/law/400/225', content: '法律是保护我们的最后一道防线。了解《未成年人保护法》中关于校园欺凌的相关条款，知道在法律层面你拥有哪些权利。' },
    { id: 6, title: '家长手册', desc: '家长如何发现并帮助受欺凌的孩子。', type: '手册', color: 'bg-rose-500', img: 'https://picsum.photos/seed/parenting/400/225', content: '作为家长，你是孩子最坚实的后盾。学会观察孩子情绪和行为的细微变化，建立开放的沟通渠道，让孩子知道家永远是安全的避风港。' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">教育中心</h1>
      </header>

      <main className="px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 gap-6">
          {articles.map((article) => (
            <button 
              key={article.id} 
              onClick={() => onSelectArticle(article)}
              className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm border border-slate-100 hover:border-primary/20 transition-colors text-left"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <img 
                  src={article.img} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute bottom-3 right-3 ${article.color} px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider`}>
                  {article.type}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{article.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{article.desc}</p>
              </div>
              <div className="mt-2 text-primary text-sm font-bold flex items-center gap-1">
                立即阅读 <ChevronRight size={16} />
              </div>
            </button>
          ))}
        </div>
        
        <div className="text-center py-8">
          <p className="text-xs text-slate-400">持续更新中...</p>
        </div>
      </main>
    </div>
  );
};

const ArticleDetailPage = ({ article, onBack }: { article: Article, onBack: () => void }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white pb-12">
      <div className="relative h-64 w-full">
        <img 
          src={article.img} 
          alt={article.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <div className={`${article.color} inline-block px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider mb-2`}>
            {article.type}
          </div>
          <h1 className="text-2xl font-bold text-white">{article.title}</h1>
        </div>
      </div>

      <main className="px-6 py-8">
        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-slate-100">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">教育专家团队</p>
            <p className="text-xs text-slate-500">发布于 2024年3月</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6 font-medium">
            {article.desc}
          </p>
          <div className="text-slate-600 leading-relaxed space-y-4">
            <p>{article.content || '暂无详细内容。'}</p>
            <p>
              在面对这些情况时，保持冷静并寻求正确的帮助渠道是至关重要的。我们的平台致力于为您提供全方位的支持，确保每一位学生都能在安全、尊重的环境中学习和成长。
            </p>
            <p>
              如果您或您身边的人正在经历类似的情况，请不要犹豫，立即使用我们的匿名报告功能或联系专业咨询师。
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/10">
          <h3 className="text-primary font-bold mb-2">相关建议</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              记录下发生的时间、地点和参与人员。
            </li>
            <li className="flex items-start gap-2">
              <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              保留任何相关的电子证据（截图、消息等）。
            </li>
            <li className="flex items-start gap-2">
              <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              寻找信任的成年人进行沟通。
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
};

const CommunityFeedPage = ({ onBack, onNavigate, posts, onLikePost, onCommentPost, onSelectPost, onSharePost }: { 
  onBack: () => void, 
  onNavigate: (page: Page) => void, 
  posts: Post[],
  onLikePost: (id: string) => void,
  onCommentPost: (id: string) => void,
  onSelectPost: (post: Post) => void,
  onSharePost: (post: Post) => void
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">社区心声</h1>
      </header>

      <main className="px-4 py-6 space-y-4">
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
          {['全部', '最热', '最新', '互助'].map((tag, i) => (
            <button key={tag} className={`px-4 py-1.5 rounded-full text-xs font-bold border ${i === 0 ? 'bg-primary text-white border-primary' : 'bg-white text-slate-500 border-slate-200'}`}>
              {tag}
            </button>
          ))}
        </div>

        {posts.map((post) => (
          <div 
            key={post.id} 
            onClick={() => onSelectPost(post)}
            className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-primary/20 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <User size={16} />
              </div>
              <span className="text-xs font-medium text-slate-500">{post.user} • {post.time}</span>
            </div>
            <p className="text-sm leading-relaxed italic text-slate-700">“{post.content}”</p>
            <div className="flex items-center gap-4 mt-4 text-slate-500">
              <button 
                onClick={(e) => { e.stopPropagation(); onLikePost(post.id); }}
                className={`flex items-center gap-1 text-xs transition-colors ${post.isLiked ? 'text-rose-500' : 'hover:text-rose-500'}`}
              >
                <Heart size={14} fill={post.isLiked ? 'currentColor' : 'none'} /> {post.likes}
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onCommentPost(post.id); }}
                className="flex items-center gap-1 text-xs hover:text-primary transition-colors"
              >
                <MessageCircle size={14} /> {post.comments}
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onSharePost(post); }}
                className="flex items-center gap-1 text-xs ml-auto hover:text-primary transition-colors"
              >
                <Send size={14} /> 分享
              </button>
            </div>
          </div>
        ))}
        
        <div className="text-center py-8">
          <p className="text-xs text-slate-400">没有更多内容了</p>
        </div>
      </main>

      <button 
        onClick={() => onNavigate('share-post')}
        className="fixed bottom-28 right-6 size-14 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-30"
      >
        <Upload size={24} />
      </button>
    </div>
  );
};

const SharePostPage = ({ onBack, onSend }: { onBack: () => void, onSend: (content: string) => void }) => {
  const [content, setContent] = React.useState('');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between p-4 border-b border-slate-100">
        <button onClick={onBack} className="p-2 text-slate-500">
          取消
        </button>
        <h1 className="text-lg font-bold">匿名分享</h1>
        <button 
          onClick={() => content.trim() && onSend(content)}
          disabled={!content.trim()}
          className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
            content.trim() ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
          }`}
        >
          发布
        </button>
      </header>

      <main className="p-4 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">匿名用户</p>
            <p className="text-xs text-slate-500">您的身份将被严格保护</p>
          </div>
        </div>

        <textarea
          autoFocus
          placeholder="分享您的故事、感悟或对他人的支持..."
          className="flex-1 w-full resize-none border-none focus:ring-0 text-lg text-slate-700 placeholder:text-slate-300"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="py-4 border-t border-slate-100 flex items-center gap-6 text-slate-400">
          <button className="hover:text-primary transition-colors"><ImageIcon size={24} /></button>
          <button className="hover:text-primary transition-colors"><Smile size={24} /></button>
          <button className="hover:text-primary transition-colors"><Hash size={24} /></button>
          <button className="hover:text-primary transition-colors ml-auto"><ShieldCheck size={24} /></button>
        </div>
      </main>
    </div>
  );
};

const MeditationPage = ({ onBack }: { onBack: () => void }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(300); // 5 minutes
  const [phase, setPhase] = React.useState<'吸气' | '屏息' | '呼气'>('吸气');
  const [mode, setMode] = React.useState<'relax' | 'focus' | 'energy'>('relax');

  const modes = {
    relax: { name: '放松', color: 'bg-emerald-500', inhale: 4, hold: 4, exhale: 4 },
    focus: { name: '专注', color: 'bg-blue-500', inhale: 4, hold: 2, exhale: 4 },
    energy: { name: '活力', color: 'bg-amber-500', inhale: 2, hold: 1, exhale: 2 },
  };

  React.useEffect(() => {
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  React.useEffect(() => {
    if (!isActive) return;
    
    const currentMode = modes[mode];
    const cycleTime = currentMode.inhale + currentMode.hold + currentMode.exhale;
    
    const breathTimer = setInterval(() => {
      const elapsedInCycle = (300 - timeLeft) % cycleTime;
      if (elapsedInCycle < currentMode.inhale) {
        setPhase('吸气');
      } else if (elapsedInCycle < currentMode.inhale + currentMode.hold) {
        setPhase('屏息');
      } else {
        setPhase('呼气');
      }
    }, 100);

    return () => clearInterval(breathTimer);
  }, [isActive, timeLeft, mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setIsActive(false);
    setTimeLeft(300);
    setPhase('吸气');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white pb-12">
      <header className="flex items-center p-4 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">正念与冥想</h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-2">{formatTime(timeLeft)}</h2>
          <p className="text-slate-400 font-medium tracking-widest uppercase text-xs">{modes[mode].name}模式</p>
        </div>

        <div className="relative flex items-center justify-center w-64 h-64 mb-16">
          {/* Breathing Circle */}
          <motion.div 
            animate={{ 
              scale: phase === '吸气' ? 1.5 : phase === '呼气' ? 1 : 1.5,
              opacity: phase === '屏息' ? 0.8 : 1
            }}
            transition={{ 
              duration: phase === '吸气' ? modes[mode].inhale : phase === '呼气' ? modes[mode].exhale : modes[mode].hold,
              ease: "easeInOut"
            }}
            className={`absolute inset-0 rounded-full ${modes[mode].color} opacity-20 blur-3xl`}
          />
          <motion.div 
            animate={{ 
              scale: phase === '吸气' ? 1.2 : phase === '呼气' ? 0.8 : 1.2,
            }}
            transition={{ 
              duration: phase === '吸气' ? modes[mode].inhale : phase === '呼气' ? modes[mode].exhale : modes[mode].hold,
              ease: "easeInOut"
            }}
            className={`size-48 rounded-full border-2 border-white/30 flex items-center justify-center`}
          >
            <span className="text-xl font-bold tracking-widest">{phase}</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-12 w-full max-w-xs">
          {(Object.keys(modes) as Array<keyof typeof modes>).map((m) => (
            <button 
              key={m}
              onClick={() => { setMode(m); reset(); }}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${mode === m ? 'bg-white text-slate-950 scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              {modes[m].name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-8">
          <button 
            onClick={reset}
            className="p-4 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <RotateCcw size={24} />
          </button>
          <button 
            onClick={() => setIsActive(!isActive)}
            className="size-20 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-xl shadow-white/10 hover:scale-105 active:scale-95 transition-all"
          >
            {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} className="ml-1" fill="currentColor" />}
          </button>
          <div className="w-14" /> {/* Spacer for symmetry */}
        </div>
      </main>

      <div className="px-6 py-4 text-center">
        <p className="text-slate-500 text-sm italic">“平静的心灵是力量的源泉。”</p>
      </div>
    </div>
  );
};

const NearbyClinicsPage = ({ onBack }: { onBack: () => void }) => {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [places, setPlaces] = React.useState<any[]>([]);
  const [summary, setSummary] = React.useState<string>('');

  React.useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);
        
        // Default location (Beijing) if geolocation fails
        let lat = 39.9042;
        let lng = 116.4074;

        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
          });
          lat = position.coords.latitude;
          lng = position.coords.longitude;
        } catch (e) {
          console.log("Geolocation failed, using default location");
        }

        const data = await apiJson<{ summary: string; places: { title: string; uri: string }[] }>(
          '/api/ai/nearby-clinics',
          {
            method: 'POST',
            body: JSON.stringify({ lat, lng }),
          },
        );
        setSummary(data.summary || '');
        setPlaces(data.places || []);
      } catch (err) {
        console.error(err);
        setError("无法获取附近诊所信息，请稍后再试。");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">附近医疗机构</h1>
      </header>

      <main className="px-4 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="size-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium">正在为您搜寻附近的医疗机构...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 text-red-600 rounded-2xl border border-red-100 text-center">
            <ShieldAlert size={48} className="mx-auto mb-4 opacity-50" />
            <p className="font-bold mb-2">出错了</p>
            <p className="text-sm">{error}</p>
            <button onClick={() => window.location.reload()} className="mt-4 px-6 py-2 bg-red-600 text-white rounded-full text-sm font-bold">重试</button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="aspect-video bg-slate-100 rounded-xl mb-4 relative flex items-center justify-center overflow-hidden">
                {/* Mock Map View */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <MapPin size={40} className="text-primary animate-bounce" />
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">地图视图已激活</p>
                </div>
                {/* Markers */}
                {places.slice(0, 5).map((place, i) => (
                  <div 
                    key={i} 
                    className="absolute size-3 bg-primary rounded-full border-2 border-white shadow-lg"
                    style={{ 
                      top: `${20 + Math.random() * 60}%`, 
                      left: `${20 + Math.random() * 60}%` 
                    }}
                  ></div>
                ))}
              </div>
              <div className="prose prose-sm max-w-none text-slate-600">
                <div className="markdown-body">
                  <Markdown>{summary}</Markdown>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-500 px-2">找到的地点 ({places.length})</h3>
              {places.map((place, i) => (
                <a 
                  key={i} 
                  href={place.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin size={20} />
                    </div>
                    <span className="font-medium text-slate-900">{place.title}</span>
                  </div>
                  <ChevronRight className="text-slate-400" size={20} />
                </a>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const PostDetailPage = ({ post, onBack, onComment, onShare }: { post: Post, onBack: () => void, onComment: () => void, onShare: () => void }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center">心声详情</h1>
        <button onClick={onShare} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <Send size={20} className="text-slate-600" />
        </button>
      </header>

      <main className="px-4 py-6 pb-24">
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{post.user}</p>
              <p className="text-xs text-slate-500">{post.time}</p>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-slate-700 italic mb-6">“{post.content}”</p>
          <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Heart size={18} fill={post.isLiked ? '#f43f5e' : 'none'} className={post.isLiked ? 'text-rose-500' : ''} />
              <span className="text-sm font-medium">{post.likes} 点赞</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <MessageCircle size={18} />
              <span className="text-sm font-medium">{post.comments} 评论</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-500 px-2">评论 ({post.comments})</h3>
          {post.commentsList && post.commentsList.length > 0 ? (
            post.commentsList.map((comment) => (
              <div key={comment.id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <User size={12} />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{comment.user}</span>
                  <span className="text-[10px] text-slate-400 ml-auto">{comment.time}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-8">{comment.content}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
              <MessageCircle size={32} className="mx-auto text-slate-200 mb-2" />
              <p className="text-xs text-slate-400">暂无评论，快来抢沙发吧</p>
            </div>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 z-20">
        <button 
          onClick={onComment}
          className="w-full py-3 bg-slate-100 rounded-full text-slate-500 text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
        >
          <MessageCircle size={18} />
          写下您的评论...
        </button>
      </div>
    </div>
  );
};

const CommentEditPage = ({ post, onBack, onSend }: { post: Post, onBack: () => void, onSend: (content: string) => void }) => {
  const [content, setContent] = React.useState('');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between p-4 border-b border-slate-100">
        <button onClick={onBack} className="p-2 text-slate-500">
          取消
        </button>
        <h1 className="text-lg font-bold">写评论</h1>
        <button 
          onClick={() => content.trim() && onSend(content)}
          disabled={!content.trim()}
          className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
            content.trim() ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
          }`}
        >
          发送
        </button>
      </header>

      <main className="p-4 flex-1">
        <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-400 mb-2">回复 @{post.user}:</p>
          <p className="text-sm text-slate-600 line-clamp-2 italic">“{post.content}”</p>
        </div>

        <textarea
          autoFocus
          placeholder="友善评论，温暖他人..."
          className="w-full h-64 resize-none border-none focus:ring-0 text-lg text-slate-700 placeholder:text-slate-300"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </main>
    </div>
  );
};

const GuidesPage = ({ onBack }: { onBack: () => void }) => {
  const sections = [
    {
      title: '什么是校园欺凌？',
      icon: BookOpen,
      tips: [
        { title: '基本定义', desc: '发生在校园内外，学生之间蓄意或恶意通过肢体、语言及网络等手段，实施欺压、侮辱，造成身体伤害、财产损失或精神损害的行为。' },
        { title: '核心特征', desc: '力量不均衡（强对弱）、重复发生（持续性）、主观恶意（故意伤害）。' },
        { title: '不仅是打架', desc: '欺凌不只是身体冲突，还包括言语攻击、社交孤立和网络暴力。' }
      ]
    },
    {
      title: '如何判断校园欺凌？',
      icon: Search,
      tips: [
        { title: '言语欺凌', desc: '起侮辱性绰号、嘲讽、威胁、恐吓、散布谣言或恶意中伤。' },
        { title: '社交欺凌', desc: '故意排挤、孤立、破坏他人的社交关系或名誉。' },
        { title: '肢体欺凌', desc: '打人、踢人、推搡、抢夺或损坏他人的财物。' },
        { title: '网络欺凌', desc: '在社交媒体、聊天群组发布侮辱性言论、照片或视频。' }
      ]
    },
    {
      title: '遇到欺凌怎么办？',
      icon: ShieldAlert,
      tips: [
        { title: '保持冷静', desc: '尽量保持镇定，不要表现出恐惧或愤怒，这通常是欺凌者想要看到的反应。' },
        { title: '明确拒绝', desc: '用坚定、清晰的声音说“住手”或“我不喜欢你这样做”，然后迅速离开。' },
        { title: '及时报告', desc: '不要独自承受。告诉老师、家长或其他信任的成年人。这不是“告密”，而是保护自己。' },
        { title: '寻找安全区', desc: '尽量待在有老师或同学在场的公共区域，避免独自前往偏僻角落。' }
      ]
    },
    {
      title: '如何预防欺凌？',
      icon: ShieldCheck,
      tips: [
        { title: '建立自信', desc: '通过参与感兴趣的活动来提升自信心。自信的外表往往能减少被选为目标的机会。' },
        { title: '结伴而行', desc: '欺凌者通常倾向于寻找落单的目标。在走廊、操场或上下学路上尽量与朋友同行。' },
        { title: '学习社交技巧', desc: '积极参与社交，建立健康的友谊圈。强大的社交支持系统是最好的防护网。' },
        { title: '尊重他人', desc: '以身作则，尊重每一个人。创造一个友善的氛围可以从源头上减少冲突。' }
      ]
    },
    {
      title: '作为旁观者可以做什么？',
      icon: Users,
      tips: [
        { title: '拒绝围观', desc: '不要围观、起哄或传播欺凌视频，这会助长欺凌者的气焰。' },
        { title: '给予支持', desc: '在安全的情况下，带受害者离开现场。事后主动关心受害者，让他们知道自己不孤单。' },
        { title: '匿名举报', desc: '利用本平台的匿名报告功能，向学校提供线索。您的一个小举动可能改变他人的一生。' }
      ]
    },
    {
      title: '个人安全计划',
      icon: ShieldCheck,
      tips: [
        { title: '识别预警信号', desc: '注意那些可能导致冲突的情况或地点，提前做好避开准备。' },
        { title: '确定安全出口', desc: '在学校和上下学路上，明确哪些地方是绝对安全的（如警卫室、开阔的办公室）。' },
        { title: '建立紧急联系人', desc: '将信任的朋友、老师或家长的电话设为快捷拨号，确保关键时刻能一键求助。' },
        { title: '保存证据', desc: '如果发生网络欺凌，截屏保存证据，不要回复，直接拉黑并报告。' }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">应对与预防指南</h1>
      </header>

      <main className="px-4 py-6 space-y-8">
        <div className="bg-primary/10 p-6 rounded-2xl border border-primary/20">
          <h2 className="text-xl font-bold text-primary mb-2">安全第一</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            校园应该是每一个孩子安全成长的港湾。了解这些技巧，不仅是为了保护自己，也是为了守护他人。
          </p>
        </div>

        {sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <section.icon size={24} />
              </div>
              <h3 className="text-lg font-bold">{section.title}</h3>
            </div>
            <div className="grid gap-4">
              {section.tips.map((tip, tIdx) => (
                <div key={tIdx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-primary/30 transition-colors">
                  <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-primary" />
                    {tip.title}
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{tip.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="p-6 bg-slate-900 rounded-2xl text-white text-center">
          <p className="text-sm font-medium mb-4">如果您正处于紧急危险中，请立即拨打：</p>
          <a href="tel:110" className="text-3xl font-bold text-primary block mb-2">110</a>
          <p className="text-xs text-slate-400 uppercase tracking-widest">或联系学校保卫处</p>
        </div>
      </main>
    </div>
  );
};

const ProfessionalChatPage = ({ onBack }: { onBack: () => void }) => {
  const [messages, setMessages] = React.useState([
    { 
      id: 1, 
      sender: '系统', 
      time: '现在', 
      text: '您好！我是您的专属心理咨询师。请问有什么我可以帮您的吗？我们的对话是完全保密的。', 
      isMe: false, 
      avatar: 'https://picsum.photos/seed/counselor/100/100'
    }
  ]);
  const [inputText, setInputText] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;
    
    const userText = inputText.trim();
    const newMessage = {
      id: Date.now(),
      sender: '我',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userText,
      isMe: true,
      avatar: 'https://picsum.photos/seed/user/100/100'
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const history = [...messages, newMessage]
        .filter((m: any) => m.sender === '我' || m.sender === '咨询师')
        .slice(-20)
        .map((m: any) => ({
          role: m.sender === '我' ? 'user' : 'assistant',
          text: m.text,
        }));

      const response = await apiJson<{ text: string }>('/api/ai/counselor-chat', {
        method: 'POST',
        body: JSON.stringify({ message: userText, history }),
      });

      const aiResponse = {
        id: Date.now() + 1,
        sender: '咨询师',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: response.text || '抱歉，我现在无法回应。请稍后再试。',
        isMe: false,
        avatar: 'https://picsum.photos/seed/counselor/100/100'
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: '系统',
        time: '现在',
        text: '连接咨询师时出现了一点问题，请稍后再试。',
        isMe: false,
        avatar: 'https://picsum.photos/seed/counselor/100/100'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-background-light">
      <header className="flex items-center p-4 bg-white border-b border-slate-200 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 px-4">
          <h2 className="text-lg font-bold">专业咨询</h2>
          <div className="flex items-center gap-1.5">
            <div className="size-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <p className="text-xs text-slate-500 font-medium">在线咨询中</p>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600">
          <Info size={20} />
        </button>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        <div className="flex justify-center py-2">
          <div className="px-4 py-1.5 bg-primary/5 border border-primary/10 rounded-full flex items-center gap-2">
            <Lock size={12} className="text-primary" />
            <p className="text-[10px] font-bold text-primary uppercase tracking-wider">安全加密对话</p>
          </div>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-start gap-3 max-w-[85%] ${msg.isMe ? 'flex-row-reverse self-end ml-auto' : ''}`}>
            <img className="size-9 rounded-full mt-1 shrink-0 border border-slate-100" src={msg.avatar} alt={msg.sender} referrerPolicy="no-referrer" />
            <div className={`flex flex-col ${msg.isMe ? 'items-end' : ''}`}>
              <span className="text-[10px] font-bold mb-1 text-slate-500">
                {msg.sender} • {msg.time}
              </span>
              <div className={`p-3 rounded-2xl shadow-sm border ${
                msg.isMe 
                  ? 'bg-primary text-white border-primary rounded-tr-none' 
                  : 'bg-white text-slate-900 border-slate-100 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-3 max-w-[85%]">
            <img className="size-9 rounded-full mt-1 shrink-0 border border-slate-100" src="https://picsum.photos/seed/counselor/100/100" alt="咨询师" referrerPolicy="no-referrer" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold mb-1 text-slate-500">咨询师正在输入...</span>
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 rounded-tl-none flex gap-1">
                <div className="size-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="size-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="size-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-end gap-2 max-w-4xl mx-auto">
          <button className="size-11 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
            <Upload size={20} />
          </button>
          <div className="flex-1 relative">
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              disabled={isTyping}
              className="w-full rounded-2xl bg-slate-100 border-none focus:ring-1 focus:ring-primary text-sm py-3.5 px-4 resize-none no-scrollbar" 
              placeholder={isTyping ? "咨询师正在思考..." : "输入消息..."} 
              rows={1}
            ></textarea>
          </div>
          <button 
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className={`size-11 flex items-center justify-center rounded-full transition-all ${
              inputText.trim() && !isTyping ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-200 text-slate-400'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const MyEvidenceLibraryPage = ({ onBack }: { onBack: () => void }) => {
  const cases = [
    {
      id: 'case1',
      title: '网络暴力违规举报',
      date: '2023-10-24',
      evidence: [
        { id: 1, name: '违规言论截图_01.jpg', size: '1.2 MB', date: '2023-10-24', type: 'image', thumbnail: 'https://picsum.photos/seed/ev1/200/200' },
        { id: 2, name: '违规言论截图_02.jpg', size: '850 KB', date: '2023-10-24', type: 'image', thumbnail: 'https://picsum.photos/seed/ev2/200/200' },
        { id: 4, name: '平台举报回执.png', size: '2.1 MB', date: '2023-10-26', type: 'image', thumbnail: 'https://picsum.photos/seed/ev3/200/200' },
      ]
    },
    {
      id: 'case2',
      title: '关于校园霸凌的匿名举报',
      date: '2023-11-15',
      evidence: [
        { id: 3, name: '相关链接记录.pdf', size: '45 KB', date: '2023-10-25', type: 'file' },
        { id: 5, name: '现场照片_01.jpg', size: '3.4 MB', date: '2023-11-15', type: 'image', thumbnail: 'https://picsum.photos/seed/ev4/200/200' },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">我的证据库</h1>
      </header>

      <main className="px-4 py-6 space-y-8">
        {cases.map((c) => (
          <section key={c.id} className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="text-xs text-slate-500">立案日期: {c.date}</p>
              </div>
              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">
                {c.evidence.length} 个证据
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {c.evidence.map((item) => (
                <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm group">
                  <div className="aspect-square bg-slate-100 relative">
                    {item.type === 'image' ? (
                      <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <FileText size={40} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button className="p-2 bg-white rounded-full shadow-lg text-slate-900">
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-[10px] text-slate-500">{item.size}</p>
                      <p className="text-[10px] text-slate-500">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 text-center">
          <ShieldCheck size={40} className="text-primary mx-auto mb-3 opacity-50" />
          <h4 className="font-bold text-slate-900 mb-1">证据安全保障</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            您的所有证据均已通过 AES-256 加密存储。除了您和案件处理小组，没有任何人（包括平台管理员）可以查看这些内容。
          </p>
        </div>
      </main>
    </div>
  );
};

const CaseDetailPage = ({ caseInfo, onBack }: { caseInfo: any, onBack: () => void }) => {
  const [showReport, setShowReport] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('安全聊天');
  const [showUploadModal, setShowUploadModal] = React.useState(false);
  const [newEvidenceName, setNewEvidenceName] = React.useState('');
  const [newEvidenceType, setNewEvidenceType] = React.useState<'image' | 'file'>('image');
  
  const [evidenceList, setEvidenceList] = React.useState([
    { id: 1, name: '违规言论截图_01.jpg', size: '1.2 MB', date: '2023-10-24', type: 'image', thumbnail: 'https://picsum.photos/seed/ev1/200/200' },
    { id: 2, name: '违规言论截图_02.jpg', size: '850 KB', date: '2023-10-24', type: 'image', thumbnail: 'https://picsum.photos/seed/ev2/200/200' },
    { id: 3, name: '相关链接记录.pdf', size: '45 KB', date: '2023-10-25', type: 'file' },
    { id: 4, name: '平台举报回执.png', size: '2.1 MB', date: '2023-10-26', type: 'image', thumbnail: 'https://picsum.photos/seed/ev3/200/200' },
  ]);

  const [messages, setMessages] = React.useState([
    { 
      id: 1, 
      sender: '系统通知', 
      time: '10:15 AM', 
      text: `您举报的“${caseInfo?.title || '案件'}”已受理。`, 
      isMe: false, 
      avatar: null,
      type: 'text',
      isSystem: true
    },
    { 
      id: 2, 
      sender: '老师 (主持人)', 
      time: '10:16 AM', 
      text: '大家好。这是一个处理近期事件的安全空间。我已经将初始报告上传到证据库中。', 
      isMe: false, 
      avatar: 'https://picsum.photos/seed/teacher/100/100',
      type: 'text'
    },
    {
      id: 3,
      sender: '老师 (主持人)',
      time: '10:17 AM',
      type: 'evidence',
      isMe: false,
      avatar: 'https://picsum.photos/seed/teacher/100/100'
    },
  ]);
  const [inputText, setInputText] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const isResolved = caseInfo?.status === '已解决';

  const handleSendMessage = () => {
    if (!inputText.trim() || isResolved) return;
    const newMessage = {
      id: Date.now(),
      sender: '家长 A',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputText,
      isMe: true,
      avatar: 'https://picsum.photos/seed/parent/100/100',
      type: 'text'
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-background-light">
      <header className="flex items-center p-4 bg-white border-b border-slate-200 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 px-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">{caseInfo?.title || '案件详情'}</h2>
            {isResolved && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-white uppercase tracking-wider">
                已解决
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 font-medium">案件编号: #882-INC</p>
        </div>
        <div className="flex gap-2">
          <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <Info size={20} />
          </button>
          <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      <div className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-sm font-bold">报告人匿名状态已开启</p>
              <p className="text-xs text-slate-500">所有参与者的身份均已屏蔽</p>
            </div>
          </div>
          <div className="relative inline-flex h-7 w-12 items-center rounded-full bg-primary cursor-pointer p-1">
            <div className="h-5 w-5 translate-x-5 rounded-full bg-white transition-transform shadow-sm"></div>
          </div>
        </div>
      </div>

      <div className="flex items-center px-4 py-2 gap-3">
        <div className="flex -space-x-3">
          <div className="size-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center text-primary overflow-hidden">
            <ShieldAlert size={16} />
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="size-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
              <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
        <p className="text-xs font-medium text-slate-500">4 位参与者在线</p>
      </div>

      <nav className="border-b border-slate-200 px-4 flex gap-6 overflow-x-auto no-scrollbar bg-white">
        {['安全聊天', '证据库', '处理进度'].map((tab) => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className={`pb-3 pt-4 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth no-scrollbar">
        {activeTab === '安全聊天' && (
          <>
            {isResolved && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mb-4">
                <div className="flex items-center gap-3 mb-3 text-emerald-700">
                  <CheckCircle2 size={20} />
                  <h3 className="font-bold">解决成果</h3>
                </div>
                <p className="text-sm text-emerald-800 leading-relaxed bg-white/50 p-3 rounded-xl border border-emerald-50">
                  {caseInfo.outcome || '该案件已圆满解决。'}
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-100 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">结案时间: {caseInfo.date}</span>
                  <button 
                    onClick={() => setShowReport(true)}
                    className="text-xs font-bold text-emerald-700 underline underline-offset-4"
                  >
                    查看结案报告
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col items-center py-2">
              <div className="px-3 py-1 bg-slate-200/50 rounded-full">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">10月24日 星期一</p>
              </div>
            </div>

            {messages.map((msg: any) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} ${msg.isSystem ? 'justify-center' : ''}`}
              >
                {msg.isSystem ? (
                  <div className="bg-slate-200/50 px-4 py-1 rounded-full">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{msg.text}</p>
                  </div>
                ) : (
                  <div className={`flex items-start gap-3 max-w-[85%] ${msg.isMe ? 'flex-row-reverse self-end ml-auto' : ''}`}>
                    {msg.isAnonymous ? (
                      <div className="size-8 rounded-full bg-slate-700 flex items-center justify-center text-white mt-1 shrink-0">
                        <ShieldAlert size={14} />
                      </div>
                    ) : (
                      <div className="size-8 rounded-full bg-slate-200 overflow-hidden mt-1 shrink-0">
                        {msg.avatar ? (
                          <img src={msg.avatar} alt={msg.sender} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                            <User size={16} />
                          </div>
                        )}
                      </div>
                    )}
                    <div className={`flex flex-col ${msg.isMe ? 'items-end' : ''}`}>
                      <span className={`text-[10px] font-bold mb-1 ${msg.isAnonymous ? 'text-primary' : 'text-slate-500'}`}>
                        {msg.sender} • {msg.time}
                      </span>
                      
                      {msg.type === 'text' && (
                        <div className={`p-3 rounded-lg shadow-sm border ${
                          msg.isMe 
                            ? 'bg-primary text-white border-primary rounded-tr-none' 
                            : msg.isAnonymous 
                              ? 'bg-slate-100 border-primary/20 rounded-tl-none italic'
                              : 'bg-white text-slate-900 border-slate-100 rounded-tl-none'
                        }`}>
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                        </div>
                      )}

                      {msg.type === 'evidence' && (
                        <div className="grid grid-cols-2 gap-2 w-full mt-1">
                          <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-200">
                            <img src="https://picsum.photos/seed/doc/200/120" alt="Evidence" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <FileText className="text-white" size={24} />
                            </div>
                          </div>
                          <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                            <Camera className="text-slate-400" size={24} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            <div className="flex justify-center py-2">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
                <Lock size={10} />
                端到端加密已开启
              </div>
            </div>
          </>
        )}

        {activeTab === '证据库' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">所有证据 ({evidenceList.length})</h3>
              <button 
                onClick={() => setShowUploadModal(true)}
                className="text-xs font-bold text-primary flex items-center gap-1"
              >
                <Upload size={14} />
                上传新证据
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {evidenceList.map((item) => (
                <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm group">
                  <div className="aspect-square bg-slate-100 relative">
                    {item.type === 'image' ? (
                      <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <FileText size={40} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button className="p-2 bg-white rounded-full shadow-lg text-slate-900">
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-[10px] text-slate-500">{item.size}</p>
                      <p className="text-[10px] text-slate-500">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 flex items-start gap-3">
              <Info size={18} className="text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-primary/80 leading-relaxed">
                所有上传的证据都经过加密处理，仅限案件处理小组成员查看。证据将作为后续法律行动的重要参考。
              </p>
            </div>
          </div>
        )}

        {activeTab === '处理进度' && (
          <div className="space-y-8 py-4">
            {[
              { title: '举报已提交', description: '您提交了关于网络暴力的匿名举报。', time: '2023-10-24 10:00', status: 'completed' },
              { title: '平台已受理', description: '安全专家已介入调查，并开启了加密讨论组。', time: '2023-10-24 10:15', status: 'completed' },
              { title: '证据核实中', description: '正在对提交的证据进行技术鉴定和多方核实。', time: '2023-10-25 14:30', status: 'completed' },
              { title: '处理方案确定', description: '已联合平台方确定处理方案：封禁账号并清理言论。', time: '2023-10-26 09:00', status: 'completed' },
              { title: '案件已结案', description: '处理结果已公示，受影响人已获得心理支持。', time: '2023-10-26 16:00', status: 'completed' },
            ].map((step, i, arr) => (
              <div key={i} className="flex gap-4 relative">
                {i !== arr.length - 1 && (
                  <div className="absolute left-[15px] top-8 bottom-[-20px] w-0.5 bg-emerald-100"></div>
                )}
                <div className={`size-8 rounded-full flex items-center justify-center shrink-0 z-10 ${
                  step.status === 'completed' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                }`}>
                  <CheckCircle2 size={16} />
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{step.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {activeTab === '安全聊天' && (
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-end gap-2 max-w-4xl mx-auto">
            <button 
              disabled={isResolved}
              className={`size-10 flex items-center justify-center rounded-full ${isResolved ? 'bg-slate-50 text-slate-300' : 'bg-slate-100 text-slate-500'}`}
            >
              <Upload size={20} />
            </button>
            <div className="flex-1 relative">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isResolved}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                className={`w-full rounded-xl border-none focus:ring-1 focus:ring-primary text-sm py-3 px-4 resize-none no-scrollbar ${
                  isResolved ? 'bg-slate-50 text-slate-400 italic' : 'bg-slate-100'
                }`} 
                placeholder={isResolved ? "该案件已结案，无法发送消息" : "输入加密消息..."} 
                rows={1}
              ></textarea>
            </div>
            <button 
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isResolved}
              className={`size-10 flex items-center justify-center rounded-full transition-colors ${
                inputText.trim() && !isResolved ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}

      {showUploadModal && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">上传新证据</h3>
              <button onClick={() => setShowUploadModal(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">证据名称</label>
                <input 
                  type="text" 
                  value={newEvidenceName}
                  onChange={(e) => setNewEvidenceName(e.target.value)}
                  placeholder="例如：聊天记录截图_03"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">证据类型</label>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setNewEvidenceType('image')}
                    className={`flex-1 py-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      newEvidenceType === 'image' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    <ImageIcon size={24} />
                    <span className="text-xs font-bold">图片/截图</span>
                  </button>
                  <button 
                    onClick={() => setNewEvidenceType('file')}
                    className={`flex-1 py-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      newEvidenceType === 'file' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    <FileText size={24} />
                    <span className="text-xs font-bold">文档/PDF</span>
                  </button>
                </div>
              </div>
              
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-slate-50/50">
                <div className="size-12 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400">
                  <Upload size={24} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-slate-900">点击或拖拽文件到此处</p>
                  <p className="text-xs text-slate-500 mt-1">支持 JPG, PNG, PDF (最大 10MB)</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-slate-50 flex gap-3">
              <button 
                onClick={() => setShowUploadModal(false)}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={() => {
                  if (!newEvidenceName.trim()) return;
                  const newItem = {
                    id: Date.now(),
                    name: newEvidenceName + (newEvidenceType === 'image' ? '.jpg' : '.pdf'),
                    size: '1.5 MB',
                    date: new Date().toISOString().split('T')[0],
                    type: newEvidenceType,
                    thumbnail: newEvidenceType === 'image' ? `https://picsum.photos/seed/${Date.now()}/200/200` : undefined
                  };
                  setEvidenceList([newItem, ...evidenceList]);
                  setShowUploadModal(false);
                  setNewEvidenceName('');
                }}
                disabled={!newEvidenceName.trim()}
                className="flex-1 py-3 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                确认上传
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const FeedbackPage = ({ onBack }: { onBack: () => void }) => {
  const [type, setType] = React.useState('功能建议');
  const [content, setContent] = React.useState('');
  const [contact, setContact] = React.useState('');
  const [images, setImages] = React.useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  const handleAddImage = () => {
    if (images.length >= 3) return;
    setImages([...images, `https://picsum.photos/seed/${Date.now()}/200/200`]);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        onBack();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">意见反馈</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-3">反馈类型</label>
          <div className="flex flex-wrap gap-2">
            {['功能建议', '遇到问题', '内容报错', '其他'].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  type === t 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white text-slate-500 border border-slate-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-3">反馈内容</label>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="请详细描述您遇到的问题或建议，我们将不断改进..."
              className="w-full h-40 p-4 text-sm resize-none focus:outline-none"
            />
            <div className="p-4 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-400">{content.length}/500</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-3">相关图片 (可选，最多3张)</label>
          <div className="flex gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative size-20 rounded-xl overflow-hidden border border-slate-100">
                <img src={img} alt="feedback" className="size-full object-cover" referrerPolicy="no-referrer" />
                <button 
                  onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="absolute top-1 right-1 size-5 bg-black/50 rounded-full flex items-center justify-center text-white"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {images.length < 3 && (
              <button 
                onClick={handleAddImage}
                className="size-20 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all"
              >
                <Camera size={20} />
                <span className="text-[10px] mt-1">添加图片</span>
              </button>
            )}
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-bold text-slate-700 mb-3">联系方式 (可选)</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="手机号或邮箱，方便我们联系您"
            className="w-full p-4 bg-white rounded-2xl border border-slate-100 shadow-sm text-sm focus:outline-none focus:border-primary/30 transition-all"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className="w-full py-4 rounded-2xl bg-primary text-white font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <RotateCcw className="animate-spin" size={20} />
              提交中...
            </>
          ) : (
            <>
              <Send size={20} />
              提交反馈
            </>
          )}
        </button>
      </main>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl max-w-xs w-full">
              <div className="size-16 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">提交成功</h3>
              <p className="text-sm text-slate-500 text-center">感谢您的宝贵建议，我们将尽快处理您的反馈！</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AboutUsPage = ({ onBack }: { onBack: () => void }) => {
  const [cacheSize, setCacheSize] = React.useState('24.5 MB');
  const [isClearing, setIsClearing] = React.useState(false);

  const handleClearCache = () => {
    setIsClearing(true);
    setTimeout(() => {
      setCacheSize('0 KB');
      setIsClearing(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">关于我们</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="flex flex-col items-center my-8">
          <div className="size-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 mb-4">
            <ShieldAlert size={40} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">SafeSpace</h2>
          <p className="text-sm text-slate-500">Version 1.2.4 (Build 20240304)</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
          <div className="p-4 border-b border-slate-50">
            <h3 className="font-bold text-slate-900">软件介绍</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              SafeSpace 是一款专为校园环境设计的欺凌干预与心理支持平台。我们通过匿名举报、证据存证、专业心理咨询以及法律援助，为受害者提供全方位的保护，致力于构建一个零欺凌、充满关怀的校园环境。
            </p>
          </div>
          
          <div className="p-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-slate-700">官方网站</span>
              <span className="text-sm text-primary">www.safespace.org</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-slate-700">联系邮箱</span>
              <span className="text-sm text-slate-500">support@safespace.org</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50">
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-primary" />
              <span className="text-sm font-medium text-slate-700">检查更新</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">已是最新版本</span>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </button>
          
          <button 
            onClick={handleClearCache}
            disabled={isClearing}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <RotateCcw size={20} className="text-primary" />
              <span className="text-sm font-medium text-slate-700">清除缓存</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">{isClearing ? '清理中...' : cacheSize}</span>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 mt-auto pb-8">
          <div className="flex gap-4 text-xs text-primary font-medium">
            <button>服务协议</button>
            <span className="text-slate-300">|</span>
            <button>隐私政策</button>
          </div>
          <p className="text-[10px] text-slate-400">© 2024 SafeSpace Team. All Rights Reserved.</p>
        </div>
      </main>
    </div>
  );
};

const NotificationSettingsPage = ({ onBack }: { onBack: () => void }) => {
  const [settings, setSettings] = React.useState({
    pushEnabled: true,
    caseUpdates: true,
    communityAlerts: false,
    systemMessages: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">通知管理</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Bell size={24} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">推送通知</h2>
              <p className="text-xs text-slate-500">开启后，您将在手机通知栏收到重要提醒。</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-3 border-t border-slate-50">
            <span className="text-sm font-medium text-slate-700">允许展示在通知栏</span>
            <button 
              onClick={() => toggleSetting('pushEnabled')}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.pushEnabled ? 'bg-primary' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 size-4 bg-white rounded-full transition-all ${settings.pushEnabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>

        {settings.pushEnabled && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">通知类型</h3>
            
            {[
              { id: 'caseUpdates', label: '案件进度更新', desc: '当您的举报有新的处理进展时通知。' },
              { id: 'communityAlerts', label: '社区互动提醒', desc: '当您的帖子收到回复或点赞时通知。' },
              { id: 'systemMessages', label: '系统公告', desc: '重要的平台更新和安全提醒。' },
            ].map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h4 className="font-bold text-slate-900 text-sm">{item.label}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
                <button 
                  onClick={() => toggleSetting(item.id as keyof typeof settings)}
                  className={`w-10 h-5 rounded-full transition-colors relative shrink-0 ${settings[item.id as keyof typeof settings] ? 'bg-primary' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-0.5 size-4 bg-white rounded-full transition-all ${settings[item.id as keyof typeof settings] ? 'left-5.5' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </motion.div>
        )}

        <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
          <div className="flex gap-3">
            <Smartphone className="text-primary shrink-0" size={20} />
            <p className="text-xs text-slate-600 leading-relaxed">
              <b>注意：</b> 如果您在应用内开启了通知但仍无法收到，请检查手机系统的“设置” - “通知”中是否已允许 SafeSpace 发送通知。
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

const PrivacySettingsPage = ({ onBack }: { onBack: () => void }) => {
  const permissions = [
    { 
      id: 'camera', 
      name: '相机权限', 
      desc: '用于拍摄并上传欺凌现场证据、文档照片等。', 
      icon: Camera,
      status: '已授权'
    },
    { 
      id: 'microphone', 
      name: '麦克风权限', 
      desc: '用于录制语音证据，以及在专业咨询中进行语音通话。', 
      icon: Mic,
      status: '已授权'
    },
    { 
      id: 'geolocation', 
      name: '地理位置权限', 
      desc: '用于查找您附近的心理咨询诊所和法律援助中心。', 
      icon: MapPin,
      status: '已授权'
    },
    { 
      id: 'storage', 
      name: '存储权限', 
      desc: '用于保存加密的证据文件到本地证据库。', 
      icon: FolderOpen,
      status: '已授权'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center p-4 sticky top-0 bg-background-light/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-4 text-lg font-bold text-slate-900">隐私设置</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">隐私保护承诺</h2>
              <p className="text-xs text-slate-500">我们严格遵守隐私政策，保护您的个人信息安全。</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            SafeSpace 采用匿名化处理技术，您的真实身份信息不会被公开。所有上传的证据均经过 AES-256 加密存储，仅在您授权的情况下用于调查。
          </p>
        </div>

        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">应用权限管理</h3>
        
        <div className="space-y-3">
          {permissions.map((perm) => (
            <div key={perm.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <perm.icon size={20} />
                  </div>
                  <h4 className="font-bold text-slate-900">{perm.name}</h4>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 flex items-center gap-1 px-2 py-1 rounded-full">
                  <CheckCircle2 size={12} /> {perm.status}
                </span>
              </div>
              <p className="text-sm text-slate-500 ml-13 leading-snug">
                {perm.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-slate-100 rounded-xl">
          <p className="text-xs text-slate-500 text-center">
            如果您想撤销某项权限，请前往手机系统的“设置” - “应用管理” - “SafeSpace”进行操作。
          </p>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<Page>('login');
  const [selectedArticle, setSelectedArticle] = React.useState<Article | null>(null);
  const [selectedPost, setSelectedPost] = React.useState<Post | null>(null);
  const [selectedCase, setSelectedCase] = React.useState<any>(null);
  const [showShareModal, setShowShareModal] = React.useState(false);
  const [shareLink, setShareLink] = React.useState('');
  const [medals, setMedals] = React.useState<Medal[]>([
    { id: '1', name: '初级守护者', desc: '成功提交第一份举报', icon: '🛡️', isObtained: true, canClaim: false, date: '2023-10-12' },
    { id: '2', name: '正义使者', desc: '累计提供 5 次有效帮助', icon: '⚖️', isObtained: true, canClaim: false, date: '2023-11-05' },
    { id: '3', name: '暖心伙伴', desc: '在社区获得 50 个点赞', icon: '❤️', isObtained: true, canClaim: false, date: '2023-11-20' },
    { id: '4', name: '知识达人', desc: '阅读完所有教育中心文章', icon: '📚', isObtained: true, canClaim: false, date: '2023-12-01' },
    { id: '5', name: '意见领袖', desc: '发布的心声获得 10 条以上评论', icon: '📢', isObtained: false, canClaim: true },
    { id: '6', name: '法律先锋', desc: '成功协助律师处理一起案例', icon: '⚖️', isObtained: false, canClaim: false },
    { id: '7', name: '冥想大师', desc: '累计进行 10 小时心理冥想', icon: '🧘', isObtained: false, canClaim: false },
    { id: '8', name: '全勤守护', desc: '连续登录 30 天', icon: '📅', isObtained: false, canClaim: false },
  ]);
  const [posts, setPosts] = React.useState<Post[]>([
    { 
      id: '1', 
      user: '匿名用户', 
      time: '2小时前', 
      content: '今天我在食堂为某人发声了。虽然很害怕，但我很高兴我这么做了。你永远不是一个人。', 
      likes: 24, 
      comments: 2,
      commentsList: [
        { id: 'c1', user: '匿名用户', time: '1小时前', content: '为你感到骄傲！' },
        { id: 'c2', user: '匿名用户', time: '30分钟前', content: '谢谢你的勇敢。' }
      ]
    },
    { id: '2', user: '匿名用户', time: '5小时前', content: '今天的支持小组会议真的很有帮助。感谢这个社区。', likes: 15, comments: 0, commentsList: [] },
    { id: '3', user: '匿名用户', time: '8小时前', content: '如果你正在经历困难，请记住：寻求帮助不是软弱的表现，而是勇敢的开始。', likes: 42, comments: 0, commentsList: [] },
    { id: '4', user: '匿名用户', time: '昨天', content: '我终于鼓起勇气向老师报告了那件事。现在感觉轻松多了，学校的处理也非常及时。', likes: 56, comments: 0, commentsList: [] },
    { id: '5', user: '匿名用户', time: '昨天', content: '这里的匿名功能真的给了我很大的安全感，谢谢开发者。', likes: 31, comments: 0, commentsList: [] },
    { id: '6', user: '匿名用户', time: '2天前', content: '正义可能会迟到，但绝不会缺席。我们要一起守护校园的安宁。', likes: 88, comments: 0, commentsList: [] },
  ]);

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
    setCurrentPage('article-detail');
  };

  const handleSelectPost = (post: Post) => {
    setSelectedPost(post);
    setCurrentPage('post-detail');
  };

  const handleSharePost = (post: Post) => {
    setShareLink(`https://safespace.app/post/${post.id}`);
    setShowShareModal(true);
  };

  const handleSendPost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      user: '匿名用户',
      time: '刚刚',
      content,
      likes: 0,
      comments: 0,
      isLiked: false,
      commentsList: []
    };
    setPosts([newPost, ...posts]);
    setCurrentPage('community-feed');
  };

  const handleLikePost = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        const updatedPost = {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1
        };
        if (selectedPost?.id === postId) setSelectedPost(updatedPost);
        return updatedPost;
      }
      return post;
    }));
  };

  const handleCommentPost = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      setSelectedPost(post);
      setCurrentPage('comment-edit');
    }
  };

  const handleSendComment = (content: string) => {
    if (!selectedPost) return;
    
    const newComment: Comment = {
      id: Date.now().toString(),
      user: '匿名用户',
      time: '刚刚',
      content
    };

    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === selectedPost.id) {
        const updatedPost = {
          ...post,
          comments: post.comments + 1,
          commentsList: [newComment, ...(post.commentsList || [])]
        };
        setSelectedPost(updatedPost);
        return updatedPost;
      }
      return post;
    }));
    
    setCurrentPage('post-detail');
  };

  const handleSelectCase = (report: any) => {
    setSelectedCase(report);
    setCurrentPage('case-detail');
  };

  const handleClaimMedal = (id: string) => {
    setMedals(prev => prev.map(m => 
      m.id === id ? { ...m, isObtained: true, canClaim: false, date: new Date().toISOString().split('T')[0] } : m
    ));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return (
          <LoginPage 
            onLogin={() => setCurrentPage('home')} 
            onRegister={() => setCurrentPage('register')} 
            onForgotPassword={() => setCurrentPage('forgot-password')}
          />
        );
      case 'register':
        return <RegisterPage onBack={() => setCurrentPage('login')} onRegisterSuccess={() => setCurrentPage('login')} />;
      case 'forgot-password':
        return <ForgotPasswordPage onBack={() => setCurrentPage('login')} />;
      case 'home':
        return (
          <HomePage 
            onNavigate={setCurrentPage} 
            onSelectArticle={handleSelectArticle} 
            posts={posts} 
            onLikePost={handleLikePost}
            onCommentPost={handleCommentPost}
            onSelectPost={handleSelectPost}
            onSharePost={handleSharePost}
          />
        );
      case 'report':
        return <ReportPage onBack={() => setCurrentPage('home')} />;
      case 'support':
        return <SupportPage onBack={() => setCurrentPage('home')} onNavigate={setCurrentPage} />;
      case 'professional-chat':
        return <ProfessionalChatPage onBack={() => setCurrentPage('support')} />;
      case 'guides':
        return <GuidesPage onBack={() => setCurrentPage('support')} />;
      case 'community-feed':
        return (
          <CommunityFeedPage 
            onBack={() => setCurrentPage('home')} 
            onNavigate={setCurrentPage} 
            posts={posts} 
            onLikePost={handleLikePost}
            onCommentPost={handleCommentPost}
            onSelectPost={handleSelectPost}
            onSharePost={handleSharePost}
          />
        );
      case 'education-feed':
        return <EducationFeedPage onBack={() => setCurrentPage('home')} onSelectArticle={handleSelectArticle} />;
      case 'article-detail':
        return selectedArticle ? (
          <ArticleDetailPage article={selectedArticle} onBack={() => { setSelectedArticle(null); setCurrentPage('home'); }} />
        ) : null;
      case 'share-post':
        return <SharePostPage onBack={() => setCurrentPage('home')} onSend={handleSendPost} />;
      case 'nearby-clinics':
        return <NearbyClinicsPage onBack={() => setCurrentPage('support')} />;
      case 'meditation':
        return <MeditationPage onBack={() => setCurrentPage('support')} />;
      case 'post-detail':
        return selectedPost ? (
          <PostDetailPage 
            post={selectedPost} 
            onBack={() => { setSelectedPost(null); setCurrentPage('community-feed'); }} 
            onComment={() => setCurrentPage('comment-edit')} 
            onShare={() => handleSharePost(selectedPost)}
          />
        ) : null;
      case 'comment-edit':
        return selectedPost ? (
          <CommentEditPage 
            post={selectedPost} 
            onBack={() => setCurrentPage('post-detail')} 
            onSend={handleSendComment} 
          />
        ) : null;
      case 'profile':
        return <ProfilePage onNavigate={setCurrentPage} onSelectCase={handleSelectCase} medals={medals} />;
      case 'my-evidence':
        return <MyEvidenceLibraryPage onBack={() => setCurrentPage('profile')} />;
      case 'privacy-settings':
        return <PrivacySettingsPage onBack={() => setCurrentPage('profile')} />;
      case 'notification-settings':
        return <NotificationSettingsPage onBack={() => setCurrentPage('profile')} />;
      case 'about-us':
        return <AboutUsPage onBack={() => setCurrentPage('profile')} />;
      case 'feedback':
        return <FeedbackPage onBack={() => setCurrentPage('profile')} />;
      case 'medals':
        return <MedalsPage onBack={() => setCurrentPage('profile')} medals={medals} onClaimMedal={handleClaimMedal} />;
      case 'reports-list':
        return <ReportsListPage onBack={() => setCurrentPage('profile')} onSelectCase={handleSelectCase} />;
      case 'case-detail':
        return <CaseDetailPage caseInfo={selectedCase} onBack={() => { setSelectedCase(null); setCurrentPage('profile'); }} />;
      default:
        return (
          <HomePage 
            onNavigate={setCurrentPage} 
            onSelectArticle={handleSelectArticle} 
            posts={posts} 
            onLikePost={handleLikePost}
            onCommentPost={handleCommentPost}
            onSelectPost={handleSelectPost}
            onSharePost={handleSharePost}
          />
        );
    }
  };

  return (
    <div className="max-w-md mx-auto bg-background-light min-h-screen relative shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      
      {['home', 'support', 'profile'].includes(currentPage) && (
        <BottomNav activePage={currentPage} onNavigate={setCurrentPage} />
      )}

      <ShareModal 
        isOpen={showShareModal} 
        onClose={() => setShowShareModal(false)} 
        link={shareLink} 
      />
    </div>
  );
}
