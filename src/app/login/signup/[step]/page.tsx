

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from '../../../page.module.css';
import Link from 'next/link';
import { db, User } from '@/data/login'; 

export default function SignupStepDynamic() {
  const router = useRouter();
  const { step } = useParams<{ step: string }>();

  const [code, setCode] = useState('');
  const [left, setLeft] = useState(60);
  const [password, setPassword] = useState('');
  const [isPasswordValid, setIsPasswordValid] = useState(true);


  useEffect(() => {
    if (left <= 0) return;
    const timer = setInterval(() => setLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [left]);

  const savedCode = typeof window !== 'undefined' ? localStorage.getItem('signup:code') : null;

  const verify = () => {
    if (code === savedCode) {
      alert('인증이 완료되었습니다.');
      router.push('/login/signup/2');
    } else {
      alert('코드가 일치하지 않습니다.');
    }
  };

  //  3. 비밀번호 유효성 검사 로직 (8자 이상, 문자, 숫자 포함)
  const validatePassword = (pw: string) => {
    const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return re.test(pw);
  };

  // 4. 비밀번호 input 핸들러 수정
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);

    // 사용자가 입력을 시작하면 유효성 검사 시작
    if (newPassword.length > 0) {
      setIsPasswordValid(validatePassword(newPassword));
    } else {
      // 비어있을 때는 에러 표시 안 함
      setIsPasswordValid(true);
    }
  };

  const complete = () => {
    //  5. 비밀번호 유효성 검사
    const isValid = validatePassword(password);
    setIsPasswordValid(isValid); // 유효하지 않으면 테두리를 빨갛게 함

    if (!isValid) {
      alert('비밀번호는 8자 이상, 문자 및 숫자를 포함해야 합니다.');
      return;
    }

    //  6. localStorage에서 모든 정보 가져오기
    const name = localStorage.getItem('signup:name');
    const email = localStorage.getItem('signup:email');
//     const birth = localStorage.getItem('signup:birth');
    const department = localStorage.getItem('signup:department'); // state가 아닌 localStorage에서 가져옴
    
    //  7. 유효성 검사에 department 포함
    if (!name || !email  || !department || !password) { 
      alert('회원가입 정보가 유실되었거나 비밀번호가 입력되지 않았습니다. 처음부터 다시 시도해주세요.');
      router.replace('/login/signup');
      return;
    }

    if (db.findUserByEmail(email)) {
      return alert('이미 가입된 이메일입니다.');
    }

    //  8. newUser 객체에 birth와 department(from localStorage) 추가
    const newUser: User = { 
      password, 
      username: name, 
      email, 
      department: department, 
      
     
    };
    db.addUser(newUser);
    
    // 9. 로컬스토리지 정리 (1단계에서 저장했던 department 포함)
    ['name', 'birth', 'department', 'email', 'code'].forEach(key => localStorage.removeItem(`signup:${key}`));
    
    router.push('/login/signup/3');
  };

  let content: React.ReactNode = null;

  if (step === '1') {
    // 2단계: 코드 입력
    content = (
      <>
        <label>이메일에 전송된 코드를 입력하세요.</label>
        <input
          className={styles.inputBox}
           placeholder="코드 입력"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className={styles.button} onClick={verify}>다음</button>
      </>
    );
  } else if (step === '2') {
    // 3단계: 계정 정보 입력
    content = (
      <>
        <label>Password</label>
        <input 
          className={`${styles.inputBox} ${!isPasswordValid ? styles.invalid : ''}`}
          type="password" 
          value={password} 
          onChange={handlePasswordChange} 
          placeholder="대소문자/숫자 포함 8자 이상"
        />
        <button className={styles.button} onClick={complete}>완료</button>
      </>
    );
  } else if (step === '3') {
    content = (
      <>
        <div>✔</div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>환영합니다</div>
        <div>회원가입이 완료되었습니다.</div>
        <button
          className={styles.button}
          onClick={() => router.replace('/')}
          style={{ width: 280, marginTop: 8}}
        >
          로그인하기
        </button>
      </>
    );
  } else {
    if (typeof window !== 'undefined') router.replace('/login/signup');
  }

  return (
    <main className={styles.bg}>
      <section className={styles.card}>
{/*         <h1>
          <Link href="/" className={styles.brand}>INSK</Link>
        </h1> */}
        <h2>Sign Up</h2>
        {content}
      </section>
    </main>
  );
}