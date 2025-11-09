'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

import styles from '../../../../page.module.css';

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userEmail = searchParams.get('email');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. 비밀번호 유효성 검사
    if (!password || !confirmPassword) {
      setError('새 비밀번호와 비밀번호 확인을 모두 입력해주세요.');
      return;
    }
    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }
    // (선택) 비밀번호 복잡도 검사 (예: 8자 이상)
    if (password.length < 8) {
      setError('비밀번호는 8자 이상이어야 합니다.');
      return;
    }

    setLoading(true);

    try {
      // 2. 백엔드(또는 목 API)에 변경 요청 보내기
      const res = await fetch('/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, newPassword: password }),
      });

      if (res.ok) {
        // 3. 성공 시
        alert('비밀번호가 성공적으로 변경되었습니다. 다시 로그인해주세요.');
        router.push('/'); // 로그인 페이지로 이동
      } else {
        // 4. 실패 시
        const data = await res.json();
        setError(data.message || '비밀번호 변경에 실패했습니다.');
      }
    } catch (err) {
      setError('네트워크 오류가 발생했습니다.');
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
        <h2 className={styles.sectionTitle}>비밀번호 재설정</h2>
        <p className={styles.description}>
          새로운 비밀번호를 입력해주세요.
        </p>

        <form className={styles.form1} onSubmit={handleSubmit}>
          <label className={styles.label}>새 비밀번호</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.inputBox}
            placeholder="8자 이상 입력"
            required
            disabled={loading}
          />

          <label className={styles.label}>새 비밀번호 확인</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={styles.inputBox}
            placeholder="비밀번호 다시 입력"
            required
            disabled={loading}
          />
          
          {error && <p className={styles.errorMessage}>{error}</p>}

          <button type="submit" className={styles.button} style={{ marginTop: '20px' }} disabled={loading}>
            {loading ? '변경 중…' : '비밀번호 변경'}
          </button>
        </form>
      </section>
    </main>
  );
}