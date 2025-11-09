// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import styles from '../../page.module.css';
// import Link from 'next/link';

// export default function SignUpStep1Page() {
//   const router = useRouter();

//   // ... (다른 코드는 모두 그대로) ...
//   const [form1, setForm] = useState({
//     name: '',
//     birth: '',
//     department: '',
//     email: '',
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!form1.name || !form1.birth || !form1.department || !form1.email) {
//       alert('모든 항목을 입력하세요.');
//       return;
//     }
//     const code = Math.floor(100000 + Math.random() * 900000).toString();
//     localStorage.setItem('signup:name', form1.name);
//     localStorage.setItem('signup:birth', form1.birth);
//     localStorage.setItem('signup:department', form1.department);
//     localStorage.setItem('signup:email', form1.email);
//     localStorage.setItem('signup:code', code);
//     alert(`테스트용 인증코드: ${code}`);
//     router.push('/login/signup/1');
//   };

//   return (
//     <main className={styles.bg}>
//       <section className={styles.card}>
//           <h1>
//             <Link href="/" className={styles.brand}>INSK</Link>
//           </h1>
//           <h2 className={styles.sectionTitle}>Sign Up</h2>

//           <form className={styles.form1} onSubmit={handleSubmit}>
//             <label className={styles.label}>Name </label>
//             <input
//               type="text"
//               name="name"
//               value={form1.name}
//               onChange={handleChange}
//               className={styles.inputBox}
//               placeholder="홍길동"
//               required
//             />
            
//             <label className={styles.label}>Birth</label>
//             <input
//               type="text"
//               name="birth"
//               value={form1.birth}
//               onChange={handleChange}
//               className={styles.inputBox}
//               placeholder="010301"
//               required
//             />
            
//             <label className={styles.label}>department</label>
//             <input
//               type="text"
//               name="department"
//               value={form1.department}
//               onChange={handleChange}
//               className={styles.inputBox}
//               placeholder="development"
//               required
//             />
            
//             <label className={styles.label}>E-mail</label>
//             <input
//               type="email"
//               name="email"
//               value={form1.email}
//               onChange={handleChange}
//               className={styles.inputBox}
//               placeholder="example@gmail.com"
//               required
//             />

//             <button type="submit" className={styles.button} style={{ marginTop: '12px' }}>
//               다음
//             </button>
//           </form>
//       </section>
//     </main>
//   );
// }

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../page.module.css';
import Link from 'next/link';

// ✅ 1. 부서 목록을 상수로 정의합니다. (필요에 따라 수정하세요)
const DEPARTMENT_LIST = [
  '개발부',
  '디자인부',
  '마케팅부',
  '사업부',
  '인사과',

];

export default function SignUpStep1Page() {
  const router = useRouter();

  const [form1, setForm] = useState({
    name: '',
    birth: '',
    department: '', // 기본값을 '' (빈 문자열)로 설정
    email: '',
  });

  // 2. handleChange 타입을 <select>도 받을 수 있도록 수정합니다.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 'department'가 빈 값('')이 아닌지 확인합니다.
    if (!form1.name || !form1.birth || !form1.department || !form1.email) {
      alert('모든 항목을 입력하세요.');
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem('signup:name', form1.name);
    localStorage.setItem('signup:birth', form1.birth);
    localStorage.setItem('signup:department', form1.department);
    localStorage.setItem('signup:email', form1.email);
    localStorage.setItem('signup:code', code);
    alert(`테스트용 인증코드: ${code}`);
    router.push('/login/signup/1');
  };

  return (
    <main className={styles.bg}>
      <section className={styles.card}>
{/*           <h1>
            <Link href="/" className={styles.brand}>INSK</Link>
          </h1> */}
          <h2 className={styles.sectionTitle}>Sign Up</h2>

          <form className={styles.form1} onSubmit={handleSubmit}>
            <label className={styles.label}>Name </label>
            <input
              type="text"
              name="name"
              value={form1.name}
              onChange={handleChange}
              className={styles.inputBox}
              placeholder="홍길동"
              required
            />
            
            <label className={styles.label}>Birth</label>
            <input
              type="text"
              name="birth"
              value={form1.birth}
              onChange={handleChange}
              className={styles.inputBox}
              placeholder="010301"
              required
            />
            
            <label className={styles.label}>Department</label>
            <select
              name="department"
              value={form1.department}
              onChange={handleChange}
              className={styles.inputBox} 
              required
            >
              {/* 기본 '선택' 옵션 */}
              <option value="" disabled>부서를 선택하세요</option>

              {/* 목록을 <option> 태그로 렌더링 */}
              {DEPARTMENT_LIST.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            
            <label className={styles.label}>E-mail</label>
            <input
              type="email"
              name="email"
              value={form1.email}
              onChange={handleChange}
              className={styles.inputBox}
              placeholder="example@gmail.com"
              required
            />

            <button type="submit" className={styles.button} style={{ marginTop: '12px' }}>
              다음
            </button>
          </form>
      </section>
    </main>
  );
}
