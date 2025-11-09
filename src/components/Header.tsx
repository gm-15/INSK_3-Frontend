
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; //  페이지 이동을 위해 useRouter import
// LogOut 아이콘을 추가로 import 합니다.
import { Menu, X, UserCircle, LogOut } from 'lucide-react'; 

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter(); // 

  //  로그아웃 처리 함수
  const handleLogout = () => {
    // 실제 애플리케이션에서는 여기서 토큰이나 사용자 세션을 삭제합니다.
  
    alert('로그아웃 되었습니다.');
    router.push('/'); // 로그인 페이지로 이동
  };

  const linkStyle: React.CSSProperties = {
    color: 'Black',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none',
  };

  return (
    <header
      style={{
        backgroundColor: 'white',
        padding: '20px 32px',
        boxShadow:
          '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      {/* 좌측 로고 */}
      <Link href="/dashboard" style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              fontSize: '48px',
              fontWeight: '800',
              fontStyle: 'italic',
              color: '#F97316',
              lineHeight: 1,
            }}
          >
            INSK
          </div>
        </div>
      </Link>

      {/* 우측 메뉴 영역 (계정 아이콘 + 로그아웃 아이콘 + 햄버거 메뉴) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
           {/* === 추가된 부분: 로그아웃 아이콘 === */}
        <button
          onClick={handleLogout}
          aria-label="로그아웃"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0, // 버튼 자체 패딩 제거
            display: 'flex',
            alignItems: 'center',
            color: '#F97316' // 아이콘 색상
          }}
        >
          <LogOut size={32} />
        </button>

        {/* 계정 아이콘 */}
        <Link 
          href="/account" 
          aria-label="계정 페이지로 이동"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <UserCircle size={32} color="#F97316" />
        </Link>
        
    

        {/* 햄버거 메뉴 아이콘 */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            alignItems: 'center'
          }}
          aria-label="메뉴 열기/닫기"
        >
          {menuOpen ? <X size={28} color="#F97316" /> : <Menu size={32} color="#F97316" />}
        </button>
      </div>

      {/* 드롭다운 메뉴 */}
      {menuOpen && (
        <nav
          style={{
            position: 'absolute',
            top: '100%',
            right: '32px',
            marginTop: '12px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow:
              '0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.08)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '12px',
            zIndex: 1000,
            minWidth: '200px',
          }}
        >
          <Link href="/dashboard" style={linkStyle} onClick={() => setMenuOpen(false)}>뉴스 대시보드</Link>
          <Link href="/trend" style={linkStyle} onClick={() => setMenuOpen(false)}>트렌드 분석</Link>
          <Link href="/chatbot" style={linkStyle} onClick={() => setMenuOpen(false)}>AI 뉴스 챗봇</Link>
          <Link href="/insight" style={linkStyle} onClick={() => setMenuOpen(false)}>인사이트</Link>
         

          
        
        </nav>
      )}
    </header>
  );
};

export default Header;