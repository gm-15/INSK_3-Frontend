
'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../../../page.module.css'; 

export default function VerifyCodePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userEmail = searchParams.get('userEmail');

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // '인증하기' 버튼 클릭 시 실행될 함수
  const verifyAndProceed = async () => {
    if (!code) {
      alert('코드를 입력해주세요.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      // 실제로는 백엔드 API와 통신하여 코드를 검증해야 합니다.
      const res = await fetch('/api/verify-password-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, code }),
      });

      if (res.ok) {
        alert('인증이 완료되었습니다.');
        // 인증 성공 시, 새 비밀번호 설정 페이지로 이동
        router.push(`/login/reset-password?email=${userEmail}`);
      } else {
        alert('코드가 일치하지 않습니다.');
      }
    } catch (err) {
      alert('네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  // Enter 키를 눌렀을 때도 인증을 시도하도록 하는 함수
  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      verifyAndProceed();
    }
  };

  return (
    <main className={styles.bg}>
      <section className={styles.card}>
        <h1>
          <Link href="/" className={styles.brand}>INSK</Link>
        </h1>
        {
        <h3>비밀번호 찾기</h3>

        /* === UI를 참고용 코드와 동일하게 수정한 부분 === */}
        <h4>이메일에 전송된 코드를 입력하세요.</h4>
        <p className={styles.description} style={{ textAlign: 'center', marginBottom: '14px' }}>
          <strong>{userEmail}</strong>
        </p>
        <input
          className={styles.gInput} 
          placeholder="코드 입력"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyUp={handleKeyUp}
          disabled={loading}
        />
        <button 
          className={styles.button} 
          onClick={verifyAndProceed} 
          disabled={loading}
        >
          {loading ? '확인 중...' : '다음'}
        </button>
        {/* ========================================= */}

      </section>
    </main>
  );
}
