'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import styles from '../page.module.css'; 
// ✅ Calendar 아이콘을 추가합니다.
import { Tags, Clock, TrendingUp, Search, Filter, Calendar } from 'lucide-react';

// --- (목 데이터는 이전과 동일) ---
const MOCK_ARTICLES = [
  { id: 1, category: 'LLM', title: 'AI, 2025년까지 인간 일자리 30% 대체 가능성', summary: '최신 연구에 따르면, 생성형 AI의 급격한 발전이 화이트칼라 직종을 중심으로...', publishedAt: '2025-05-10T09:00:00', tags: ['AI', '일자리', '미래'] },
  { id: 2, category: 'Infra', title: '미 연준, 금리 동결 결정... 시장은 안도', summary: '연방준비제도(Fed)가 예상대로 기준 금리를 동결했습니다...', publishedAt: '2025-05-10T07:30:00', tags: ['경제', '금리', '연준'] },
  { id: 3, category: 'Service', title: '기록적인 폭염, 전력 수급에 \'반도체\'', summary: '이른 더위가 찾아오면서 전국이 전력 수급 관리에 비상이 걸렸습니다...', publishedAt: '2025-05-09T14:20:00', tags: ['사회', '날씨', '전력난'] },
  { id: 4, category: 'Infra', title: '차세대 반도체, \'꿈의 소재\' 개발 성공', summary: '국내 연구진이 기존 실리콘의 한계를 뛰어넘는 새로운 반도체 소재를...', publishedAt: '2025-05-11T10:00:00', tags: ['반도체', 'IT/기술', '신소재'] },
];
const MOCK_RANKING = [
  { id: 10, title: 'AI가 분석한 하반기 유망 기술 Top 5' },
  { id: 11, title: '글로벌 공급망 재편, 한국의 위치는?' },
  { id: 12, title: '저출산 대책, 원점에서 재검토 시급' },
  { id: 13, title: '테슬라, 신형 모델 발표... 주가 급등' },
  { id: 14, title: '새로운 항암제 개발 성공, 기대감 고조' },
];
const MY_KEYWORDS = ['LLM', 'Infra', 'Service', 'Ecosystem'];
// --- (목 데이터 끝) ---

const DashboardPage = () => {
  // === 상태(State) 정의 ===
  const [activeFilter, setActiveFilter] = useState('전체 보기');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // === 필터링 및 정렬 로직 ===
  const filteredAndSortedArticles = useMemo(() => {
    let articles = MOCK_ARTICLES;

    // 1. 키워드 필터링
    if (activeFilter !== '전체 보기') {
      articles = articles.filter(article => article.category === activeFilter);
    }

    // 2. 검색어 필터링
    if (searchTerm.trim() !== '') {
      articles = articles.filter(
        article =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.summary.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // ✅ 3. 날짜 범위 필터링 (새로 추가된 로직)
    if (startDate) {
      // 선택한 시작일 00:00:00 부터
      articles = articles.filter(
        article => new Date(article.publishedAt) >= new Date(startDate)
      );
    }
    if (endDate) {
      // 선택한 종료일 23:59:59 까지
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999); 
      articles = articles.filter(
        article => new Date(article.publishedAt) <= endOfDay
      );
    }

    // 4. 날짜 정렬 (기존 3번 -> 4번)
    articles.sort((a, b) => {
      const dateA = new Date(a.publishedAt).getTime();
      const dateB = new Date(b.publishedAt).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return articles;
  }, [activeFilter, searchTerm, sortOrder, startDate, endDate]); // ✅ 의존성 배열에 startDate, endDate 추가

  return (
    <div className={styles.pageContainer}>
      <h2 className={styles.title}>뉴스 대시보드</h2>

      {/* 1. 관심 키워드 필터링 탭 (변경 없음) */}
      <div className={styles.filterTabs}>
        <button
          onClick={() => setActiveFilter('전체 보기')}
          className={`${styles.categoryButton} ${
            activeFilter === '전체 보기' ? styles.selected : ''
          }`}
        >
          전체 보기
        </button>
        {MY_KEYWORDS.map(keyword => (
          <button
            key={keyword}
            onClick={() => setActiveFilter(keyword)}
            className={`${styles.categoryButton} ${
              activeFilter === keyword ? styles.selected : ''
            }`}
          >
            {keyword}
          </button>
        ))}
      </div>

      {/* === ✅ 2 & 3. 검색 및 필터 컨트롤 (UI 수정) === */}
      <div className={styles.dashboardControls}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="제목 또는 내용 검색..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        {/* 필터 그룹 (날짜 + 정렬) */}
        <div className={styles.filterGroup}>
          {/* ✅ 날짜 필터 (새로 추가된 UI) */}
          <div className={styles.dateFilterBox}>
            <Calendar size={16} />
            <input
              type="date"
              className={styles.dateInput}
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
            <span>~</span>
            <input
              type="date"
              className={styles.dateInput}
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
            />
          </div>
          {/* 정렬 드롭다운 */}
          <div className={styles.sortDropdown}>
            <Filter size={16} />
            <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
              <option value="desc">최신순</option>
              <option value="asc">오래된순</option>
            </select>
          </div>
        </div>
      </div>

      {/* === 2단 레이아웃 컨테이너 (이하 변경 없음) === */}
      <div className={styles.dashboardLayout}>
        {/* 1. 왼쪽 기사 목록 */}
        <div className={styles.leftColumn}>
          <div className={styles.articleList}>
            {filteredAndSortedArticles.length > 0 ? (
              filteredAndSortedArticles.map(article => (
                <Link href={`/dashboard/${article.id}`} key={article.id} className={styles.cardLink}>
                  <article className={styles.articleCard}>
                    <span className={styles.cardCategory}>{article.category}</span>
                    <h3 className={styles.cardTitle}>{article.title}</h3>
                    <p className={styles.cardSummary}>{article.summary}</p>
                    <footer className={styles.cardFooter}>
                      <div className={styles.cardTags}><Tags size={10} />{article.tags.map(tag => <span key={tag}>#{tag}</span>)}</div>
                      <div className={styles.cardDate}><Clock size={10} /><span>{new Date(article.publishedAt).toLocaleString('ko-KR')}</span></div>
                    </footer>
                  </article>
                </Link>
              ))
            ) : (
              <p className={styles.noResults}>표시할 기사가 없습니다.</p>
            )}
          </div>
        </div>

        {/* 2. 오른쪽 랭킹 박스 */}
        <div className={styles.rightColumn}>
          <div className={styles.rankingBox}>
            <h3 className={styles.rankingTitle}><TrendingUp size={20} /> 실시간 인기 기사 Top 5</h3>
            <ol className={styles.rankingList}>
              {MOCK_RANKING.map((item, index) => (
                <li key={item.id}><span className={styles.rankingNumber}>{index + 1}</span><Link href={`/article/${item.id}`} className={styles.rankingLink}>{item.title}</Link></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;