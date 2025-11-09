

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../page.module.css';
import Link from 'next/link';

export default function FindPasswordPage() {
  const router = useRouter();
  // 'username' 상태 제거
  const [email, setUseremail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert('이메일을 입력하세요.');
      return;
    }
    setLoading(true);
    try {
      // API 요청 body에서 username 제거
      const res = await fetch('/api/find-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        // 성공 시, 백엔드로부터 받은 이메일(또는 입력한 이메일)을 다음 페이지로 전달
        router.push(`/login/find-password/password?userEmail=${email}`);
      } else {
        // 백엔드에 해당 이메일이 없을 경우
        alert('가입되지 않은 이메일입니다.');
      }
    } catch (err) {
      alert('네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.bg}>
      <section className={styles.card}>
        <h1>
          <Link href="/" className={styles.brand}>INSK</Link>
        </h1>
        <h2 className={styles.sectionTitle}>비밀번호 찾기</h2>
        <p className={styles.description}>
          가입하신 이메일 주소를 입력하시면,<br />
          비밀번호 재설정 코드를 보내드립니다.
        </p>

        <form className={styles.form1} onSubmit={handleSubmit}>
          {/* 사용자명 입력란 제거 */}
          <label className={styles.label}>이메일</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setUseremail(e.target.value)}
            className={styles.inputBox}
            placeholder="Email"
            required
            disabled={loading}
          />

          <button type="submit" className={styles.button} style={{ marginTop: '12px' }} disabled={loading}>
            {loading ? '확인 중…' : '확인'}
          </button>
        </form>
      </section>
    </main>
  );
}