// src/app/chatbot/page.tsx
"use client";

import { useState } from "react";

export default function ChatbotPage() {
  const [input, setInput] = useState("");

  return (
    <main style={{ padding: '32px', display: 'flex', justifyContent: 'center' }}>
      {/* 1. 메인 컨테이너에 둥근 모서리와 주황색 테두리를 적용했습니다. */}
      <div style={{
        width: '100%',
        maxWidth: '896px',
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 150px)', // 화면 높이에 맞게 조절
        border: '2px solid #F97316', // 주황색 테두리
        borderRadius: '12px',      // 둥근 모서리
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        backgroundColor: 'white'
      }}>
        {/* 페이지 제목과 설명 */}
        <div style={{ padding: '16px', borderBottom: '1px solid #e5e7eb' }}>
          <h1 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937' }}>AI 뉴스 분석 챗봇</h1>
          <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
            수집된 뉴스 데이터를 기반으로 질문에 답변합니다. (Gemini 사용)
          </p>
        </div>

        {/* 채팅 내용이 표시될 영역 */}
        <div style={{ flex: 1, backgroundColor: '#f9fafb', padding: '24px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* 초기 안내 메시지 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '9999px', backgroundColor: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>🤖</span>
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '12px', border: '1px solid #e5e7eb' }}>
                <p style={{ color: '#374151' }}>안녕하세요! 수집된 뉴스에 대해 무엇이든 물어보세요.</p>
              </div>
            </div>
            {/* 예시 대화 (사용자) */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ backgroundColor: '#FFF7ED', borderRadius: '8px', padding: '12px', maxWidth: '75%' }}>
                <p style={{ color: '#9A3412' }}>Telco 뉴스 요약해줘</p>
              </div>
            </div>
            {/* 예시 대화 (챗봇) */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '9999px', backgroundColor: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>🤖</span>
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '12px', border: '1px solid #e5e7eb', maxWidth: '75%' }}>
                <p style={{ color: '#374151', marginBottom: '12px' }}>최근 통신업계(Telco)는 세 가지 주요 움직임을 보이고 있습니다. 첫째, 글로벌 경쟁력 강화를 위해 로밍 서비스 차별화 전략을 적극적으로 추진하고 있습니다...</p>
                <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '12px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#4b5563' }}>참고한 뉴스 보기</h4>
                  <ul style={{ fontSize: '12px', color: '#6b7280', listStyleType: 'disc', listStylePosition: 'inside', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Telco 'Roaming Service' differentiates itself</li>
                    <li>Consumer rights tied to Telco pricing plan What should I do?</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 사용자 입력창 */}
        <div style={{ backgroundColor: 'white', padding: '16px', borderTop: '1px solid #e5e7eb' }}>
          <form style={{ display: 'flex', gap: '12px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="예: 'MS 관련 최근 동향 요약해줘'"
              style={{
                flex: 1,
                backgroundColor: 'white',
                border: '1px solid #d1d5db',
                color: '#111827',
                borderRadius: '8px',
                padding: '8px 12px',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: '#F97316',
                color: 'white',
                fontWeight: '600',
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              전송
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}