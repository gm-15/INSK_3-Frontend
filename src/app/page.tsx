'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

type ErrorResp = { code?: 'BAD_CREDENTIALS' | 'USER_NOT_FOUND'; message?: string };
type LoginResp = { ok: boolean };

export default function LoginPage() {
  const router = useRouter();
  let activeItem;


  // 폼 상태 (아이디/비번)
  const [form, setForm] = useState({ userEmail: '', pw: '' });
  // 아이디 저장 체크박스
  const [remember, setRemember] = useState(true);
  // 로딩 상태
  const [loading, setLoading] = useState(false);
  // 진행 중 요청 컨트롤러
  const controllerRef = useRef<AbortController | null>(null);

  // 최초 로드 시 저장된 아이디 불러오기
  useEffect(() => {
    const saved = localStorage.getItem('insk:rememberId');
    if (saved) {
      setForm(f => ({ ...f, userEmail: saved }));
      setRemember(true);
    }
  }, []);

  // 컴포넌트 언마운트 시 진행중인 요청 취소 (추가 보강)
  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  //아이디 저장
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;
    if (name === 'remember' || type === 'checkbox') {
      setRemember(checked);
      return;
    }
    setForm(f => ({ ...f, [name]: value }));
  }, []);

  const onSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.userEmail || !form.pw) return alert('아이디와 비밀번호를 입력하세요.');
    setLoading(true);

    // 이전 요청 취소
    controllerRef.current?.abort();
    const ctrl = new AbortController();
    controllerRef.current = ctrl;

    try {
      // ✅ BASE URL 꼬임 방지 (뒤쪽 슬래시 제거)
      // const base = (process.env.NEXT_PUBLIC_BACKEND_URL ?? '').replace(/\/+$/, '');
      // const endpoint = `${base}/api/complete`;

      // const res = await fetch('/api/complete', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   credentials: 'include', // 세션 쿠키 사용 시 필요 (백엔드 CORS와 세트)
      //   body: JSON.stringify({ id: form.userId, password: form.pw }),
      //   signal: ctrl.signal,
      // });
      const res = await fetch('/api/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
      email: form.userEmail,  // 여기 키 이름이 userId 여야 함
      password: form.pw,    // 여기 키 이름은 password 여야 함
    }),

    });


      const payload = await res.json().catch(() => null);

  //     if (!res.ok) {
  //       const err = payload as ErrorResp | null;
  //       if (err?.code === 'USER_NOT_FOUND') alert('회원 정보가 없습니다.');
  //       else if (err?.code === 'BAD_CREDENTIALS') alert('회원 정보와 일치하지 않습니다.');
  //       else alert(err?.message ?? '로그인에 실패했습니다.');
  //       return;
  //     }

  //     const data = payload as LoginResp | null;
  //     if (data?.ok) {
  //       if (remember) localStorage.setItem('insk:rememberId', form.userId);
  //       else localStorage.removeItem('insk:rememberId');
  //       router.replace('/'); // 메인으로 이동
  //     } else {
  //       alert('로그인에 실패했습니다.');
  //     }
  //   } 
  //     router.replace('/news');
  //   catch (err) {
  //     if ((err as Error).name === 'AbortError') return; // 사용자가 다른 요청으로 대체한 경우
  //     alert('네트워크 오류가 발생했습니다.');
  //   } finally {
  //     setLoading(false);
  //     controllerRef.current = null;
  //   }
  // }, [form, remember, router]);
  if (!res.ok || !payload?.ok) {
      alert('회원 정보가 일치하지 않습니다.');
      return;
    }

    // ✅ 검사 통과 → 로그인 성공 → /news로 이동
    router.replace('/dashboard');
  } catch {
    alert('네트워크 오류가 발생했습니다.');
  } finally {
    setLoading(false);
  }
}, [form, router]);

  return (
    <main className={styles.bg}>
      <section className={styles.card}>
        <h1>
          <Link href="/" className={styles.brand}>INSK</Link>
        </h1>
        <h2  style={{ marginLeft: '55px' }}>로그인</h2>

        <form onSubmit={onSubmit} className={styles.form}>
          {/* 아이디 */}
            <span>이메일</span>
            <input
              name="userEmail"
              className={styles.inputBox}
              type="text"
              placeholder="이메일"
              autoComplete="username"
              value={form.userEmail}
              onChange={handleChange}
              disabled={loading}
            />
          

          {/* 비밀번호 */}
          <label>비밀번호 </label>
            {/* <span className="sr-only">비밀번호</span> */}
            <input
              name="pw"
              className={styles.inputBox}
              type="password"
              placeholder="비밀번호"
              autoComplete="current-password"
              value={form.pw}
              onChange={handleChange}
              disabled={loading}
            />
         

          {/* 아이디 저장 */}
          <label className={styles.checkRow}>
            <input
              name="remember"
              type="checkbox"
              checked={remember}
              onChange={handleChange}
              disabled={loading}
            />
            <span>이메일 저장</span>
          </label>

          {/* 로그인 버튼 */}
          <button type="submit" className={styles.button} disabled={loading}>
          {loading ? '로그인 중…' : '로그인'}
          </button>

        </form>

        <div className={styles.links}>
          {/* <a href="/login/find-id">아이디 찾기</a> */}
          <a href="/login/find-password">비밀번호 찾기</a> 
          {/* 비밀번호 초기화 -> 비밀번호 찾기로 변경함 */}
          <a href="/login/signup">회원가입</a>
        </div>
      </section>
    </main>
  );
}
