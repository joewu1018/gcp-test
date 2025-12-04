import React, { useState } from 'react';
import { UserProfile, Gender, FortuneTopic } from '../types';
import { GENDER_OPTIONS, TOPIC_OPTIONS } from '../constants';

interface FortuneFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const FortuneForm: React.FC<FortuneFormProps> = ({ onSubmit, isLoading }) => {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    birthDate: '',
    birthTime: '',
    gender: Gender.Male,
    topic: FortuneTopic.General,
    specificQuestion: ''
  });

  const handleChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.birthDate) {
      onSubmit(profile);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-slate-900/60 backdrop-blur-md border border-indigo-500/30 rounded-2xl p-8 shadow-2xl">
      <h2 className="text-3xl font-serif text-center mb-8 bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">
        輸入命盤資料
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6 text-slate-200">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-indigo-300 mb-2">姓名 / Name</label>
          <input
            type="text"
            required
            value={profile.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 outline-none transition-all placeholder-slate-600"
            placeholder="請輸入您的姓名"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-indigo-300 mb-2">性別 / Gender</label>
          <div className="grid grid-cols-3 gap-3">
            {GENDER_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleChange('gender', option.value)}
                className={`py-2 px-4 rounded-lg border transition-all ${
                  profile.gender === option.value
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_10px_rgba(79,70,229,0.4)]'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-indigo-500/50'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-indigo-300 mb-2">出生日期 / Date of Birth</label>
            <input
              type="date"
              required
              value={profile.birthDate}
              onChange={(e) => handleChange('birthDate', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-amber-500/50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-300 mb-2">出生時間 / Time (Optional)</label>
            <input
              type="time"
              value={profile.birthTime}
              onChange={(e) => handleChange('birthTime', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-amber-500/50 outline-none transition-all text-slate-200"
            />
          </div>
        </div>

        {/* Topic */}
        <div>
          <label className="block text-sm font-medium text-indigo-300 mb-2">所求之事 / Topic</label>
          <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto custom-scrollbar">
            {TOPIC_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleChange('topic', option.value)}
                className={`flex items-center p-3 rounded-lg border text-left transition-all ${
                  profile.topic === option.value
                    ? 'bg-amber-900/20 border-amber-500/50 text-amber-100'
                    : 'bg-slate-800/30 border-slate-700 text-slate-400 hover:bg-slate-800 hover:border-indigo-500/30'
                }`}
              >
                <span className="text-xl mr-3">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Specific Question */}
        <div>
          <label className="block text-sm font-medium text-indigo-300 mb-2">心中疑惑 (選填) / Specific Question</label>
          <textarea
            rows={3}
            value={profile.specificQuestion}
            onChange={(e) => handleChange('specificQuestion', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-amber-500/50 outline-none transition-all placeholder-slate-600 resize-none"
            placeholder="例如：最近適合換工作嗎？或是今年的桃花運如何？"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 mt-6 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-amber-900/20 transform transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>天機演算中...</span>
            </>
          ) : (
            '開始算命'
          )}
        </button>
      </form>
    </div>
  );
};

export default FortuneForm;
