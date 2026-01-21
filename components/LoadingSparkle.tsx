
import React from 'react';

const LoadingSparkle: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div className="sparkle-container w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 border-4 border-slate-100 border-t-pink-400 rounded-full animate-spin"></div>
        {/* Sparkles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 1.5}s`,
              backgroundColor: i % 2 === 0 ? '#FF69B4' : '#8A2BE2'
            }}
          />
        ))}
        <div className="text-3xl animate-bounce">✨</div>
      </div>
      <div className="text-center">
        <p className="text-xl font-bold text-slate-700 animate-pulse">
          AI đang "phù phép" nội dung...
        </p>
        <p className="text-sm text-slate-400 mt-1 italic">
          Đang phân tích hình ảnh & bắt trend cực nhanh
        </p>
      </div>
    </div>
  );
};

export default LoadingSparkle;
