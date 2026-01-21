
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Facebook, 
  Hash, 
  Video, 
  Sparkles, 
  Trash2, 
  ChevronRight, 
  Copy, 
  Check, 
  Zap, 
  Coffee, 
  X, 
  AlertCircle 
} from 'lucide-react';
import { AppState, Tone } from './types';
import { generateProductContent } from './geminiService';
import LoadingSparkle from './components/LoadingSparkle';
import './index.css';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    productInfo: '',
    tone: 'Hài hước Gen Z',
    isLoading: false,
    result: null,
    error: null,
  });

  const [activeTab, setActiveTab] = useState<'tiktok' | 'facebook' | 'hashtags'>('tiktok');
  const [copied, setCopied] = useState<string | null>(null);
  const [isCoffeeModalOpen, setIsCoffeeModalOpen] = useState(false);
  const [isLimitModalOpen, setIsLimitModalOpen] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persistence logic for daily usage limit
  useEffect(() => {
    const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
    const storedUsage = localStorage.getItem('mini_fast_content_usage');
    
    if (storedUsage) {
      const { date, count } = JSON.parse(storedUsage);
      if (date === today) {
        setUsageCount(count);
      } else {
        localStorage.setItem('mini_fast_content_usage', JSON.stringify({ date: today, count: 0 }));
        setUsageCount(0);
      }
    } else {
      localStorage.setItem('mini_fast_content_usage', JSON.stringify({ date: today, count: 0 }));
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, image: reader.result as string, error: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateMagic = async () => {
    if (usageCount >= 3) {
      setIsLimitModalOpen(true);
      return;
    }

    if (!state.image) {
      setState(prev => ({ ...prev, error: 'Bà ơi, tải ảnh sản phẩm lên giùm tui cái!' }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null, result: null }));
    
    try {
      const result = await generateProductContent(state.image, state.productInfo, state.tone);
      
      const today = new Date().toLocaleDateString('en-CA');
      const newCount = usageCount + 1;
      localStorage.setItem('mini_fast_content_usage', JSON.stringify({ date: today, count: newCount }));
      setUsageCount(newCount);

      setState(prev => ({ ...prev, result, isLoading: false }));
      setActiveTab('tiktok');
    } catch (err: any) {
      setState(prev => ({ ...prev, isLoading: false, error: err.message || 'Có lỗi xảy ra rồi, thử lại nhé!' }));
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const tones: Tone[] = ['Hài hước Gen Z', 'Trang trọng doanh nhân', 'Chốt đơn máu lửa'];

  return (
    <div className="relative min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16 pb-24">
        {/* Logo & Slogan */}
        <header className="text-center mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-pink-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
              <div className="relative w-14 h-14 md:w-20 md:h-20 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-3xl flex items-center justify-center shadow-xl transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 border-2 border-white/50">
                <Zap className="w-8 h-8 md:w-12 md:h-12 text-white fill-current animate-bounce" style={{ animationDuration: '3s' }} />
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
              </div>
            </div>
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500 py-2">
              Mini Fast Content
            </h1>
          </div>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-lg mx-auto leading-relaxed px-4">
            Biến ảnh sản phẩm thành nội dung triệu view <br className="hidden md:block" /> chỉ trong 1 nốt nhạc ⚡
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-white/50 px-4 py-1.5 rounded-full border border-slate-100 text-[10px] md:text-xs font-bold text-slate-400 shadow-sm">
            Lượt dùng hôm nay: <span className={`${usageCount >= 3 ? 'text-red-500' : 'text-pink-500'}`}>{usageCount}/3</span>
          </div>
        </header>

        <main className="space-y-8">
          {/* Input Panel */}
          <section className="glass-panel rounded-[2.5rem] p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                  Sản phẩm của bạn
                </label>
                <div 
                  className={`relative group aspect-square rounded-[2rem] border-2 border-dashed transition-all duration-300 flex items-center justify-center overflow-hidden
                    ${state.image ? 'border-transparent' : 'border-slate-200 hover:border-pink-300 bg-slate-50/50'}`}
                  onClick={() => !state.image && fileInputRef.current?.click()}
                >
                  {state.image ? (
                    <>
                      <img src={state.image} alt="Preview" className="w-full h-full object-cover shadow-inner" />
                      <button 
                        onClick={(e) => { e.stopPropagation(); setState(prev => ({ ...prev, image: null })); }}
                        className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-red-50 text-red-500 rounded-full shadow-lg backdrop-blur-md transition-all active:scale-90"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  ) : (
                    <div className="text-center p-6 space-y-3 cursor-pointer">
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto group-hover:scale-110 group-hover:shadow-md transition-all">
                        <Upload className="w-8 h-8 text-pink-400" />
                      </div>
                      <p className="text-slate-400 font-medium">Tải ảnh hoặc kéo thả</p>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                </div>
              </div>

              {/* Form Config */}
              <div className="space-y-6 flex flex-col justify-center">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-1">
                    Tên / Mô tả sản phẩm
                  </label>
                  <input 
                    type="text"
                    placeholder="Ví dụ: Cốc sứ mèo cute, Sữa rửa mặt..."
                    value={state.productInfo}
                    onChange={(e) => setState(prev => ({ ...prev, productInfo: e.target.value }))}
                    className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 placeholder:text-slate-200 focus:outline-none focus:ring-4 focus:ring-pink-100 focus:border-pink-300 transition-all shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-1">
                    Chọn Vibe nội dung
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {tones.map((t) => (
                      <button
                        key={t}
                        onClick={() => setState(prev => ({ ...prev, tone: t }))}
                        className={`px-6 py-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group
                          ${state.tone === t 
                            ? 'bg-slate-800 text-white border-slate-800 font-bold shadow-lg' 
                            : 'bg-white border-slate-100 text-slate-500 hover:border-pink-200 hover:bg-pink-50/20'}`}
                      >
                        {t}
                        {state.tone === t && <ChevronRight className="w-4 h-4 animate-pulse" />}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleCreateMagic}
                  disabled={state.isLoading || !state.image}
                  className={`w-full py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl flex items-center justify-center gap-3 transition-all tracking-tight uppercase
                    ${state.isLoading || !state.image 
                      ? 'bg-slate-100 cursor-not-allowed text-slate-400 shadow-none' 
                      : 'btn-genz-vibe text-white'}`}
                >
                  <Sparkles className="w-6 h-6" />
                  Tạo ngay thôi
                </button>
              </div>
            </div>

            {state.error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-semibold animate-in fade-in slide-in-from-top-2 flex items-center gap-2">
                <AlertCircle size={16} /> {state.error}
              </div>
            )}
          </section>

          {/* Result Section */}
          {state.isLoading && <LoadingSparkle />}

          {state.result && (
            <section className="glass-panel rounded-[2.5rem] overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-700 shadow-2xl">
              <div className="flex border-b border-slate-50 bg-white/40 p-2 gap-2">
                {(['tiktok', 'facebook', 'hashtags'] as const).map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)} 
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] transition-all font-bold text-sm md:text-base
                      ${activeTab === tab ? 'tab-active text-slate-800' : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'}`}
                  >
                    {tab === 'tiktok' && <Video size={18} />}
                    {tab === 'facebook' && <Facebook size={18} />}
                    {tab === 'hashtags' && <Hash size={18} />}
                    <span className="capitalize">{tab}</span>
                  </button>
                ))}
              </div>

              <div className="p-8">
                {activeTab === 'tiktok' && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-pink-100 rounded-xl"><Video className="text-pink-600" size={20} /></div>
                        Kịch bản viral TikTok
                      </h3>
                      <button onClick={() => copyToClipboard(JSON.stringify(state.result?.tiktok, null, 2), 'tk')} className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-600">
                        {copied === 'tk' ? <Check size={14} className="text-green-500" /> : <Copy size={14} />} {copied === 'tk' ? 'Đã chép' : 'Sao chép'}
                      </button>
                    </div>
                    <div className="grid gap-4">
                      {state.result.tiktok.scenes.map((scene, idx) => (
                        <div key={idx} className="bg-white/60 rounded-3xl p-6 border border-slate-100 hover:shadow-lg transition-all duration-500">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-[10px] font-black bg-slate-800 text-white px-3 py-1 rounded-full uppercase tracking-widest">{scene.scene}</span>
                          </div>
                          <div className="grid md:grid-cols-2 gap-6">
                            <div><span className="text-[10px] text-slate-400 uppercase font-black block mb-2 tracking-widest">Cảnh quay</span><p className="text-sm text-slate-600 leading-relaxed font-medium">{scene.action}</p></div>
                            <div><span className="text-[10px] text-slate-400 uppercase font-black block mb-2 tracking-widest">Lời thoại</span><p className="text-base font-bold text-slate-800 italic">"{scene.audio}"</p></div>
                          </div>
                        </div>
                      ))}
                      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-6 border border-indigo-100/50">
                        <span className="text-[10px] text-indigo-400 uppercase font-black block mb-1 tracking-widest">Nhạc nền gợi ý</span>
                        <p className="font-black text-indigo-900 text-base">🎶 {state.result.tiktok.musicSuggestion}</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'facebook' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-xl"><Facebook className="text-blue-600" size={20} /></div>
                        Bài đăng Facebook
                      </h3>
                      <button onClick={() => copyToClipboard(state.result?.facebook || '', 'fb')} className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-600">
                        {copied === 'fb' ? <Check size={14} className="text-green-500" /> : <Copy size={14} />} {copied === 'fb' ? 'Đã chép' : 'Sao chép'}
                      </button>
                    </div>
                    <div className="bg-white/90 rounded-[2rem] p-8 border border-slate-100 shadow-sm whitespace-pre-wrap leading-[1.8] text-slate-700 text-lg font-light">
                      {state.result.facebook}
                    </div>
                  </div>
                )}

                {activeTab === 'hashtags' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-xl"><Hash className="text-orange-600" size={20} /></div>
                        Hashtags Thịnh hành
                      </h3>
                      <button onClick={() => copyToClipboard(state.result?.hashtags.join(' ') || '', 'ht')} className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-600">
                        {copied === 'ht' ? <Check size={14} className="text-green-500" /> : <Copy size={14} />} {copied === 'ht' ? 'Đã chép' : 'Sao chép'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {state.result.hashtags.map((tag, idx) => (
                        <span key={idx} className="bg-white border border-slate-100 hover:border-pink-200 hover:bg-pink-50 transition-all px-5 py-2.5 rounded-full text-sm font-black text-slate-600 cursor-default shadow-sm">
                          {tag.startsWith('#') ? tag : `#${tag}`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>

        <footer className="mt-20 text-center px-6">
          <p className="text-slate-400 text-[11px] md:text-xs leading-relaxed font-bold tracking-wide">
            © 2026 Mini Fast Content ✦ Thiết kế bởi Hồ Ngọc Tân ✦ Fb/hongoctan38 ✦ Đóng góp cả ❤️ cho cộng đồng sáng tạo Việt.
          </p>
        </footer>
      </div>

      {/* Floating Donation Button */}
      <button 
        onClick={() => setIsCoffeeModalOpen(true)} 
        className="fixed bottom-6 right-6 z-40 bg-slate-800 text-white px-6 py-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2 font-black group"
      >
        <Coffee size={20} className="group-hover:rotate-12 transition-transform" />
        <span className="hidden md:inline text-sm">Mời tôi ly cafe</span>
      </button>

      {/* Coffee Modal */}
      {isCoffeeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsCoffeeModalOpen(false)}></div>
          <div className="relative glass-panel bg-white/95 rounded-[3rem] w-full max-w-sm md:max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-white">
            <button onClick={() => setIsCoffeeModalOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors z-10">
              <X size={24} />
            </button>
            <div className="p-8 md:p-10 text-center space-y-6">
              <div className="inline-flex p-4 bg-orange-100 rounded-3xl"><Coffee size={40} className="text-orange-500" /></div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">Ủng hộ tác giả ☕</h2>
                <p className="text-sm md:text-base text-slate-500 leading-relaxed font-medium">Sự đóng góp của bạn giúp mình có thêm động lực duy trì app miễn phí cho cộng đồng.</p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] shadow-inner border border-slate-50 relative group">
                <img src="https://api.vietqr.io/image/970431-7000109041995-UfRre3f.jpg?accountName=HO%20NGOC%20TAN&amount=0" alt="QR" className="w-full max-w-[240px] h-auto mx-auto rounded-xl transition-all" />
                <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Chủ tài khoản</p>
                  <p className="text-xl font-black text-slate-800">Ho Ngoc Tan</p>
                  <p className="text-xs font-bold text-slate-400 mt-1 flex items-center justify-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Ngân hàng MSB</p>
                </div>
              </div>
              <button onClick={() => setIsCoffeeModalOpen(false)} className="w-full py-4 rounded-2xl bg-slate-800 text-white font-black hover:bg-slate-700 transition-all active:scale-95 text-base">Cảm ơn bạn rất nhiều!</button>
            </div>
          </div>
        </div>
      )}

      {/* Usage Limit Popup */}
      {isLimitModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsLimitModalOpen(false)}></div>
          <div className="relative glass-panel bg-white/95 rounded-[2.5rem] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-white p-10 text-center space-y-6">
            <div className="inline-flex p-5 bg-red-100 rounded-full animate-bounce"><AlertCircle size={48} className="text-red-500" /></div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Ố ồ.. Hết lượt rồi!</h2>
              <p className="text-slate-500 font-bold leading-relaxed">Bạn đã dùng hết 3 lượt tạo content hôm nay rồi, hãy quay lại vào ngày mai nhé!</p>
            </div>
            <button onClick={() => setIsLimitModalOpen(false)} className="w-full py-4 rounded-2xl bg-pink-500 text-white font-black hover:bg-pink-600 transition-all active:scale-95 shadow-xl shadow-pink-100">Okie, hẹn mai gặp lại!</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
