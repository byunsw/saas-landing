'use client';

import { useState } from 'react';

const FEATURES = [
  {
    icon: '⚡',
    title: '빠른 설정',
    desc: '복잡한 설치 없이 5분 안에 시작하세요. 직관적인 인터페이스로 누구나 쉽게 사용할 수 있습니다.',
  },
  {
    icon: '🤖',
    title: 'AI 자동화',
    desc: '반복적인 업무를 AI가 자동으로 처리합니다. 팀의 생산성을 최대 3배까지 높여보세요.',
  },
  {
    icon: '📊',
    title: '실시간 분석',
    desc: '팀의 성과를 한눈에 파악하세요. 커스텀 대시보드로 중요한 지표를 실시간으로 모니터링합니다.',
  },
  {
    icon: '🔒',
    title: '엔터프라이즈 보안',
    desc: '은행 수준의 암호화로 데이터를 보호합니다. SOC2, ISO27001 인증을 획득한 검증된 보안입니다.',
  },
  {
    icon: '🔗',
    title: '손쉬운 연동',
    desc: 'Slack, Notion, Google Drive 등 100개 이상의 툴과 연동됩니다. 기존 워크플로우를 그대로 유지하세요.',
  },
  {
    icon: '💬',
    title: '24/7 지원',
    desc: '언제든지 도움이 필요하면 전문 팀이 대응합니다. 평균 응답 시간 2시간 이내를 보장합니다.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    price: '무료',
    desc: '개인 및 소규모 팀',
    features: ['최대 3명', '프로젝트 5개', '5GB 저장공간', '기본 분석'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₩29,000',
    desc: '성장하는 팀을 위한 플랜',
    features: ['무제한 팀원', '프로젝트 무제한', '100GB 저장공간', 'AI 자동화', '우선 지원'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '문의',
    desc: '대규모 조직',
    features: ['전용 서버', '커스텀 연동', 'SLA 보장', '전담 매니저'],
    highlight: false,
  },
];

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const submit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* 네비게이션 */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-slate-900 rounded-lg flex items-center justify-center text-white text-xs font-bold">P</div>
            <span className="font-semibold text-gray-900">Planly</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
            <a href="#features" className="hover:text-gray-900 transition-colors">기능</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">요금제</a>
            <a href="#contact" className="hover:text-gray-900 transition-colors">문의</a>
          </div>
          <a href="#contact" className="text-sm bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
            무료로 시작하기
          </a>
        </div>
      </nav>

      {/* 히어로 */}
      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full mb-6">
            🚀 현재 베타 오픈 중 — 무료로 시작하세요
          </div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            팀의 생산성을<br />
            <span className="text-slate-500">AI로 극대화하세요</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed">
            Planly는 AI 기반 프로젝트 관리 도구입니다.<br />
            반복 업무를 자동화하고, 팀 협업을 더 스마트하게 만들어 드립니다.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a href="#contact" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-slate-700 transition-colors text-lg">
              무료로 시작하기
            </a>
            <a href="#features" className="text-gray-500 px-8 py-4 rounded-xl font-medium hover:text-gray-900 transition-colors text-lg border border-gray-200 hover:border-gray-300">
              기능 보기 →
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">신용카드 불필요 · 14일 무료 체험</p>
        </div>
      </section>

      {/* 통계 */}
      <section className="py-12 border-y bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { num: '12,000+', label: '활성 사용자' },
            { num: '98%', label: '고객 만족도' },
            { num: '3배', label: '생산성 향상' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-gray-900 mb-1">{s.num}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 기능 */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">왜 Planly인가요?</h2>
            <p className="text-gray-500 text-lg">팀이 더 빠르게 일할 수 있도록 설계된 기능들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 요금제 */}
      <section id="pricing" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">합리적인 요금제</h2>
            <p className="text-gray-500 text-lg">팀 규모에 맞게 선택하세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((p) => (
              <div key={p.name} className={`rounded-2xl p-8 ${p.highlight ? 'bg-slate-900 text-white' : 'bg-white border border-gray-200'}`}>
                <div className={`text-sm font-medium mb-1 ${p.highlight ? 'text-slate-400' : 'text-gray-400'}`}>{p.name}</div>
                <div className={`text-3xl font-bold mb-1 ${p.highlight ? 'text-white' : 'text-gray-900'}`}>{p.price}</div>
                <div className={`text-sm mb-6 ${p.highlight ? 'text-slate-400' : 'text-gray-400'}`}>{p.desc}</div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${p.highlight ? 'text-slate-300' : 'text-gray-600'}`}>
                      <span className={p.highlight ? 'text-green-400' : 'text-green-500'}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`block text-center py-3 rounded-xl text-sm font-medium transition-colors ${p.highlight ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-700'}`}>
                  시작하기
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 문의 폼 */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">지금 시작하세요</h2>
            <p className="text-gray-500">문의 주시면 24시간 내에 답변 드립니다</p>
          </div>
          {status === 'done' ? (
            <div className="text-center py-16 bg-green-50 rounded-2xl">
              <div className="text-4xl mb-4">✅</div>
              <div className="font-semibold text-gray-900 mb-2">문의가 접수되었습니다</div>
              <div className="text-gray-500 text-sm">빠른 시일 내에 연락드리겠습니다</div>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="이름"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="이메일"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none"
                placeholder="문의 내용을 입력해주세요"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {status === 'error' && (
                <p className="text-red-500 text-sm">전송 중 오류가 발생했습니다. 다시 시도해주세요.</p>
              )}
              <button
                onClick={submit}
                disabled={status === 'loading'}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-medium hover:bg-slate-700 disabled:opacity-40 transition-colors"
              >
                {status === 'loading' ? '전송 중...' : '문의하기'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t py-8 px-6 text-center text-sm text-gray-400">
        © 2026 Planly. All rights reserved.
      </footer>
    </main>
  );
}