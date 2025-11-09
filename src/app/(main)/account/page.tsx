

'use client';

import { useState } from 'react';
import { UserCircle } from 'lucide-react';
import styles from '../page.module.css';


const AccountInfo = () => {
  const userEmail = 'user@example.com';
  const userName = 'Tester'; // 임시 데이터
  const userDepartment = '개발부'; // 임시 데이터

  return (
    <div>
      <h2 className={styles.contentTitle}>계정 정보</h2>
      <div className={styles.infoBox}>
        <span className={styles.infoLabel}>이메일</span>
        <span className={styles.infoValue}>{userEmail}</span>
      </div>
      <div className={styles.infoBox}>
        <span className={styles.infoLabel}>유저 이름</span>
        <span className={styles.infoValue}>{userName}</span>
      </div>
       <div className={styles.infoBox}>
        <span className={styles.infoLabel}>부서명</span>
        <span className={styles.infoValue}>{userDepartment}</span>
      </div>
    </div>
  );
};


const KeywordManager = () => {
  const PREDEFINED_KEYWORDS = [
    'LLM',
    'Infra',
    'Service',
    'Ecosystem',
   
  ];

  const [selectedKeywords, setSelectedKeywords] = useState([' ']);

  // 키워드 버튼을 클릭(토글)할 때 호출되는 함수
  const handleToggleKeyword = (keyword: string) => {
    setSelectedKeywords((prevSelected) => {
      // 이미 선택된 키워드인지 확인
      if (prevSelected.includes(keyword)) {
        // 이미 선택되었다면, 목록에서 제거 (선택 해제)
        return prevSelected.filter((k) => k !== keyword);
      } else {
        // 선택되지 않았다면, 목록에 추가 (선택)
        return [...prevSelected, keyword];
      }
    });
  };

  return (
    <div>
      <h2 className={styles.contentTitle}>관심 키워드 관리</h2>
      <p className={styles.description}>
        관심 있는 뉴스 카테고리를 선택해주세요.
      </p>
      <div className={styles.keywordList}>
        {PREDEFINED_KEYWORDS.map((keyword) => (
          <button
            key={keyword}
            onClick={() => handleToggleKeyword(keyword)}
            className={`${styles.categoryButton} ${
              selectedKeywords.includes(keyword) ? styles.selected : ''
            }`}
          >
            {keyword}
          </button>
        ))}
      </div>
    </div>
  );
};

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className={styles.pageContainer}>
      <div className={styles.titleContainer}>
        <UserCircle size={70} className={styles.titleIcon} />
        <h2 className={styles.title}>계정 설정</h2>
      </div>


      <div className={styles.layoutContainer}>

        <nav className={styles.sidebar}>
          <button
            onClick={() => setActiveTab('info')}
            className={`${styles.navButton} ${activeTab === 'info' ? styles.active : ''}`}
          >
            계정 정보
          </button>
          <button
            onClick={() => setActiveTab('keywords')}
            className={`${styles.navButton} ${activeTab === 'keywords' ? styles.active : ''}`}
          >
            관심 키워드 관리
          </button>
        </nav>

        <main className={styles.content}>
          {activeTab === 'info' && <AccountInfo />}
          {activeTab === 'keywords' && <KeywordManager />}
        </main>
      </div>
    </div>
  );
};

export default AccountPage;