
// 'use client'; 


// import { useState } from 'react';
// import { mockNewsData } from "@/data/news";
// import { ThumbsUp, ThumbsDown } from 'lucide-react';

// export default function InsightPage() {
//   const totalNewsCount = mockNewsData.length;
//   const uniqueCategories = new Set(mockNewsData.map(item => item.category));
//   const categoryCount = uniqueCategories.size;
//   const mainCategory = "Telco";
//   const mainCategoryCount = mockNewsData.filter(item => item.category === mainCategory).length;
  
//   // 각 뉴스 항목(id)별 피드백 상태를 관리합니다 ('like', 'dislike', null)
//   const [feedback, setFeedback] = useState<{ [key: number]: 'like' | 'dislike' | null }>({});

//   // 피드백 버튼 클릭 시 실행될 핸들러
//   const handleFeedback = (id: number, type: 'like' | 'dislike') => {
//     setFeedback(prevFeedback => ({
//       ...prevFeedback,
//       [id]: prevFeedback[id] === type ? null : type
//     }));
//   };

//   // --- 버튼 스타일 정의 ---
//   const buttonStyle: React.CSSProperties = {
//     background: 'none',
//     border: 'none',
//     cursor: 'pointer',
//     padding: '4px',
//     color: '#6b7280', // 기본 회색
//     display: 'inline-flex',
//     alignItems: 'center',
//   };
//   const likedStyle: React.CSSProperties = {
//     ...buttonStyle,
//     color: 'blue' 
//   };
//   const dislikedStyle: React.CSSProperties = {
//     ...buttonStyle,
//     color: '#dc2626' // 싫어요 빨간색
//   };
//   // ---

//   return (
//     <main style={{ padding: '32px' }}>
//       <h1 style={{
//         fontSize: '30px',
//         fontWeight: 'bold',
//         marginBottom: '32px',
//         color: '#F97316' // 주황색으로 변경
//       }}>
//         데이터 인사이트 분석
//       </h1>
      
//       <div style={{ display: 'grid', gap: '24px' }}>
      
//         <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
//           <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#F97316' }}>주요 카테고리 분석</h2>
//           <p style={{ marginTop: '8px', color: '#4b5563' }}>
//             가장 많이 언급된 카테고리는 <span style={{ fontWeight: 'bold', color: '#1f2937' }}>"{mainCategory}"</span>이며, 총 <span style={{ fontWeight: 'bold', color: '#1f2937' }}>{mainCategoryCount}건</span>의 기사가 있습니다.
//           </p>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
//           <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
//             <h3 style={{ color: '#6b7280' }}>전체 뉴스 수</h3>
//             <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>{totalNewsCount}</p>
//           </div>
//           <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
//             <h3 style={{ color: '#6b7280' }}>카테고리 수</h3>
//             <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>{categoryCount}</p>
//           </div>
//           <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
//             <h3 style={{ color: '#6b7280' }}>중요 뉴스 수</h3>
//             <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>0</p>
//           </div>
//         </div>

//         <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
//           <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: '#374151' }}>상세 데이터</h2>
//           <div style={{ overflowX: 'auto' }}>
//             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//               <thead>
//                 <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
//                   <th style={{ padding: '12px 16px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>Title</th>
//                   <th style={{ padding: '12px 16px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>Summary</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {mockNewsData.map((item, index) => (
//                   <tr key={item.id} style={{ borderBottom: index === mockNewsData.length - 1 ? 'none' : '1px solid #f3f4f6' }}>
//                     <td style={{ padding: '12px 16px', fontWeight: '600', color: '#1f2937' }}>{item.title}</td>
                    

//                     <td style={{ padding: '12px 16px', color: '#6b7280' }}>
//                       {/* 1. 기존 요약 내용 */}
//                       {item.summary}
                      
//                       {/* 2. 좋아요/싫어요 버튼 영역 */}
//                       <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
//                         <button 
//                           style={feedback[item.id] === 'like' ? likedStyle : buttonStyle}
//                           onClick={() => handleFeedback(item.id, 'like')}
//                           aria-label="좋아요"
//                         >
//                           <ThumbsUp size={18} />
//                         </button>
//                         <button 
//                           style={feedback[item.id] === 'dislike' ? dislikedStyle : buttonStyle}
//                           onClick={() => handleFeedback(item.id, 'dislike')}
//                           aria-label="싫어요"
//                         >
//                           <ThumbsDown size={18} />
//                         </button>
//                       </div>
//                     </td>
                  

//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

'use client'; 

import { useState, useRef } from 'react';
import { mockNewsData } from "@/data/news";
import { ThumbsUp, ThumbsDown, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function InsightPage() {
  const totalNewsCount = mockNewsData.length;
  const uniqueCategories = new Set(mockNewsData.map(item => item.category));
  const categoryCount = uniqueCategories.size;
  const mainCategory = "Telco";
  const mainCategoryCount = mockNewsData.filter(item => item.category === mainCategory).length;
  
  const [feedback, setFeedback] = useState<{ [key: number]: 'like' | 'dislike' | null }>({});

  // ===  PDF 기능을 위한 변수 추가 ===
  const [loading, setLoading] = useState(false);
  const pageRef = useRef<HTMLElement>(null); 

  const handleFeedback = (id: number, type: 'like' | 'dislike') => {
    setFeedback(prevFeedback => ({
      ...prevFeedback,
      [id]: prevFeedback[id] === type ? null : type
    }));
  };
  

  const handleDownloadPDF = async (
    targetRef: React.RefObject<HTMLElement | null>, 
    filename: string
  ) => {
    
    if (!targetRef.current) return;
    setLoading(true);

    try {
      const canvas = await html2canvas(targetRef.current, { 
        scale: 2, 
        backgroundColor: '#ffffff',
        width: targetRef.current.scrollWidth,
        height: targetRef.current.scrollHeight,
      });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4',
        hotfixes: ['px_scaling']
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error("PDF 생성 오류:", error);
      alert("PDF를 생성하는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };


  // --- (버튼 스타일 정의) ---
  const buttonStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    color: '#6b7280', // 기본 회색
    display: 'inline-flex',
    alignItems: 'center',
  };
  const likedStyle: React.CSSProperties = {
    ...buttonStyle,
    color: '#F97316' // ✅ 'blue'를 다시 테마 색상으로 수정
  };
  const dislikedStyle: React.CSSProperties = {
    ...buttonStyle,
    color: '#dc2626' // 싫어요 빨간색
  };
  // ---

  return (
    <main style={{ padding: '32px' }} ref={pageRef}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{
          fontSize: '30px',
          fontWeight: 'bold',
          color: '#F97316'
        }}>
          데이터 인사이트 분석
        </h1>
        
        {/* PDF 다운로드 버튼 */}
        <button
          className="pdf-download-button" // (버튼 식별용 클래스)
          onClick={() => handleDownloadPDF(pageRef, "데이터_인사이트_분석")}
          disabled={loading}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            backgroundColor: '#f3f4f6',
            color: '#374151',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '0.9rem',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
          }}
        >
          <Download size={16} />
          {loading ? '생성 중...' : 'PDF 다운로드'}
        </button>
      </div>

      <div style={{ display: 'grid', gap: '24px' }}>
        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#F97316' }}>주요 카테고리 분석</h2>
          <p style={{ marginTop: '8px', color: '#4b5563' }}>
            가장 많이 언급된 카테고리는 <span style={{ fontWeight: 'bold', color: '#1f2937' }}>"{mainCategory}"</span>이며, 총 <span style={{ fontWeight: 'bold', color: '#1f2937' }}>{mainCategoryCount}건</span>의 기사가 있습니다.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
            <h3 style={{ color: '#6b7280' }}>전체 뉴스 수</h3>
            <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>{totalNewsCount}</p>
          </div>
          <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
            <h3 style={{ color: '#6b7280' }}>카테고리 수</h3>
            <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>{categoryCount}</p>
          </div>
          <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
            <h3 style={{ color: '#6b7280' }}>중요 뉴스 수</h3>
            <p style={{ fontSize: '30px', fontWeight: 'bold', marginTop: '8px', color: '#1f2937' }}>0</p>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: '#374151' }}>상세 데이터</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <th style={{ padding: '12px 16px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>Title</th>
                  <th style={{ padding: '12px 16px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>Summary</th>
                </tr>
              </thead>
              <tbody>
                {mockNewsData.map((item, index) => (
                  <tr key={item.id} style={{ borderBottom: index === mockNewsData.length - 1 ? 'none' : '1px solid #f3f4f6' }}>
                    <td style={{ padding: '12px 16px', fontWeight: '600', color: '#1f2937' }}>{item.title}</td>
                    
                    <td style={{ padding: '12px 16px', color: '#6b7280' }}>
                      {item.summary}
                      <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                        <button 
                          style={feedback[item.id] === 'like' ? likedStyle : buttonStyle}
                          onClick={() => handleFeedback(item.id, 'like')}
                          aria-label="좋아요"
                        >
                          <ThumbsUp size={18} />
                        </button>
                        <button 
                          style={feedback[item.id] === 'dislike' ? dislikedStyle : buttonStyle}
                          onClick={() => handleFeedback(item.id, 'dislike')}
                          aria-label="싫어요"
                        >
                          <ThumbsDown size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}