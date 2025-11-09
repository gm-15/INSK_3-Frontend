// src/app/trend/page.tsx
"use client";

import { topKeywords } from "@/data/keywords";

export default function TrendPage() {
  const maxValue = Math.max(...topKeywords.map(item => item.value));

  return (
    <main style={{ padding: '32px' }}>
      <h1 style={{
        fontSize: '30px',
        fontWeight: 'bold',
        marginBottom: '32px',
        color: '#F97316'
      }}>
        키워드 트렌드
      </h1>

      <div style={{ display: 'grid', gap: '32px' }}>
        
        {/* 차트 영역 */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px', color: '#374151' }}>
            제목에서 추출한 키워드 TOP 10
          </h2>
          <div style={{ height: '256px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: '8px', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px' }}>
            {topKeywords.map((item) => (
              <div key={item.keyword} style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', textAlign: 'center' }}>
                <div 
                  title={`${item.keyword}: ${item.frequency}`}
                  style={{ 
                    width: '40%',
                    backgroundColor: '#F97316', 
                    borderRadius: '4px 4px 0 0', 
                    height: `${(item.value / maxValue) * 100}%`
                  }}
                ></div>
                <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>{item.keyword}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 테이블 영역 */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <table style={{ width: 'auto', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                {/* padding의 두 번째 값(좌우 여백)을 16px에서 48px로 늘렸습니다. */}
                <th style={{ padding: '12px 48px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>키워드</th>
                <th style={{ padding: '12px 48px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>빈도</th>
              </tr>
            </thead>
            <tbody>
              {topKeywords.map((item, index) => (
                <tr key={item.keyword} style={{ borderBottom: index === topKeywords.length - 1 ? 'none' : '1px solid #f3f4f6' }}>
                  {/* padding의 두 번째 값(좌우 여백)을 16px에서 48px로 늘렸습니다. */}
                  <td style={{ padding: '12px 48px', color: '#1f2937' }}>{item.keyword}</td>
                  <td style={{ padding: '12px 48px', color: '#1f2937' }}>{item.frequency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </main>
  );
}