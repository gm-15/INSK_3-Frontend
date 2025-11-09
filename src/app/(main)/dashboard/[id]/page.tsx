'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import styles from '../../page.module.css'; 
import { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  Tags, Clock, Brain, ExternalLink, 
  ThumbsUp, ThumbsDown, Download 
} from 'lucide-react';

const MOCK_ARTICLES = [
  { id: 1, category: 'IT/기술', title: 'AI, 2025년까지 인간 일자리 30% 대체 가능성', summary: '최신 연구에 따르면, 생성형 AI의 급격한 발전이 화이트칼라 직종을 중심으로 빠른 속도의 변화를 이끌고 있으며, 특히 데이터 분석, 콘텐츠 생성, 고객 서비스 분야에서 두드러질 전망입니다.', insight: 'AI 도입은 단순한 비용 절감을 넘어, 기업의 핵심 경쟁력 재편을 요구하고 있습니다. 인간은 AI가 할 수 없는 창의적 문제 해결 및 전략 수립에 집중해야 할 시기입니다.', publishedAt: '2025-05-10T09:00:00', tags: ['AI', '일자리', '미래'], originalUrl: 'https://example.com/news/1' },
  { id: 2, category: '경제', title: '미 연준, 금리 동결 결정... 시장은 안도', summary: '연방준비제도(Fed)가 예상대로 기준 금리를 동결했습니다. 파월 의장은 인플레이션 둔화 신호를 더 확인해야 한다며 신중한 입장을 보였습니다.', insight: '시장은 금리 동결을 긍정적으로 반응했으나, 연준의 신중한 태도는 하반기 경제 불확실성이 여전히 높다는 것을 시사합니다. 당분간 변동성 장세가 이어질 전망입니다.', publishedAt: '2025-05-10T07:30:00', tags: ['경제', '금리', '연준'], originalUrl: 'https://example.com/news/2' },
  { id: 3, category: '사회', title: '기록적인 폭염, 전력 수급에 \'경고등\'', summary: '이른 더위가 찾아오면서 전국이 전력 수급 관리에 비상이 걸렸습니다. 정부는 예비 전력 확보에 총력을 기울이고 있으나, 노후화된 전력망이 문제입니다.', insight: '기후 변화로 인한 극단적 날씨가 일상화되면서, 에너지 인프라의 근본적인 점검과 스마트 그리드 도입 같은 차세대 대안 마련이 시급해 보입니다.', publishedAt: '2025-05-09T14:20:00', tags: ['사회', '날씨', '전력난'], originalUrl: 'https://example.com/news/3' },
  { id: 4, category: 'IT/기술', title: '차세대 반도체, \'꿈의 소재\' 개발 성공', summary: '국내 연구진이 기존 실리콘의 한계를 뛰어넘는 새로운 반도체 소재를 개발하는 데 성공했습니다. 이는 향후 10년간의 반도체 시장을 주도할 기술로 평가받습니다.', insight: '이번 신소재 개발은 메모리 반도체 강국인 한국이 시스템 반도체 분야에서도 초격차를 유지할 수 있는 핵심 기술이 될 것입니다. 상용화 시점이 관건입니다.', publishedAt: '2025-05-11T10:00:00', tags: ['반도체', 'IT/기술', '신소재'], originalUrl: 'https://example.com/news/4' },
];

const ArticleDetailPage = () => {
  const params = useParams();
  const articleId = params.id; 

  const summaryRef = useRef<HTMLElement>(null);
  const insightRef = useRef<HTMLElement>(null);
  const [loading, setLoading] = useState(false);

  const article = MOCK_ARTICLES.find(
    (a) => a.id.toString() === articleId
  );
  
  const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(null);
  const handleFeedback = (type: 'like' | 'dislike') => {
    setFeedback(prev => (prev === type ? null : type));
  };

  // PDF 다운로드 핸들러 (변경 없음)
  const handleDownloadPDF = async (targetRef: React.RefObject<HTMLElement | null>, filename: string) => {
    if (!targetRef.current) return;
    setLoading(true);
    try {
      const canvas = await html2canvas(targetRef.current, { scale: 2, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'px', format: 'a4', hotfixes: ['px_scaling'] });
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


  if (!article) {
    return (
      <div className={styles.pageContainer}>
        <p>기사를 찾을 수 없습니다.</p>
        <Link href="/dashboard">대시보드로 돌아가기</Link>
      </div>
    );
  }

  // --- 'article'이 null이 아닌 경우에만 이 코드가 실행됨 ---
  return (
    <div className={styles.pageContainer}>
      {/* --- 1. 기사 헤더 --- */}
      <header className={styles.detailHeader}>
        <span className={styles.detailCategory}>{article.category}</span>
        <h1 className={styles.detailTitle}>{article.title}</h1>
        <div className={styles.detailMeta}>
          <div className={styles.detailTags}>
             <Tags size={16} />
             {article.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
          <div className={styles.detailDate}>
            <Clock size={16} />
            <span>{new Date(article.publishedAt).toLocaleString('ko-KR')}</span>
          </div>
        </div>
      </header>
   
      {/* --- 2. AI 요약 (Summary) --- */}
      <section className={styles.detailSection} ref={summaryRef}>
        <div className={styles.detailSectionHeader}>
          <h2 className={styles.detailSectionTitle}>AI 뉴스 요약</h2>
          <button 
            className={styles.downloadButton}
            onClick={() => {
              // linter를 위해 한번 더 확인해줍니다.
              if (!article) return; 
              handleDownloadPDF(summaryRef, `${article.title}_요약`);
            }}
            disabled={loading}
          >
            <Download size={16} />
            {loading ? '생성 중...' : 'PDF 다운로드'}
          </button>
        </div>
        <p className={styles.detailSummary}>{article.summary}</p>
      </section>

      {/* --- 3. AI 인사이트 (Insight) --- */}
      <section className={styles.detailSection} ref={insightRef}>
        <div className={styles.detailSectionHeader}>
          <h2 className={styles.detailSectionTitle}>
            <Brain size={20} />
            AI 인사이트
          </h2>
          <button 
            className={styles.downloadButton}
           
            onClick={() => {
              if (!article) return;
              handleDownloadPDF(insightRef, `${article.title}_인사이트`);
            }}
            disabled={loading}
          >
            <Download size={16} />
            {loading ? '생성 중...' : 'PDF 다운로드'}
          </button>
        </div>
        <p className={styles.detailInsight}>{article.insight}</p>

        {/* '좋아요/싫어요' 버튼 (변경 없음) */}
        <div className={styles.feedbackContainer}>
            <button 
            className={`${styles.feedbackButton} ${feedback === 'like' ? styles.liked : ''}`}
            onClick={() => handleFeedback('like')}
            aria-label="좋아요"
          >
            <ThumbsUp size={18} />
            <span>도움됨</span>
          </button>
          <button 
            className={`${styles.feedbackButton} ${feedback === 'dislike' ? styles.disliked : ''}`}
            onClick={() => handleFeedback('dislike')}
            aria-label="싫어요"
          >
            <ThumbsDown size={18} />
            <span>도움 안됨</span>
          </button>
        </div>
      </section>

      {/* --- 4. 원본 기사 링크 (변경 없음) --- */}

       <div className={styles.detailLinkContainer}>
         <Link href={article.originalUrl} target="_blank" className={styles.detailLinkButton}>
          원본 기사 보러가기
          <ExternalLink size={18} />
         </Link>
      </div>
    </div>
  );
};

export default ArticleDetailPage;
