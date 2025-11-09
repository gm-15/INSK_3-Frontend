// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import styles from '../../page.module.css';
// import Link from 'next/link';

// export default function FindIdPage() {
//   const router = useRouter();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!username || !password) {
//       alert('사용자명과 비밀번호를 모두 입력하세요.');
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch('/api/find-id', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, password }),
//       });
//       const data = await res.json().catch(() => null);
//       if (res.ok && data?.ok && data.id) {
//         router.push(`/login/find-id/find?userId=${data.id}`);
//       } else {
//         alert('이름 또는 아이디가 일치하지 않습니다.');
//       }
//     } catch (err) {
//       alert('네트워크 오류가 발생했습니다.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className={styles.bg}>
//       <section className={styles.card}>
//         <h1>
//           {/* ✅ 로고 링크를 '/' (로그인 페이지)로 수정 */}
//           <Link href="/" className={styles.brand}>INSK</Link>
//         </h1>
//         <h2 className={styles.sectionTitle}>아이디 찾기</h2>

//         <form className={styles.form1} onSubmit={handleSubmit}>
//           {/* ... (폼 내용은 그대로) ... */}
//         </form>
//       </section>
//     </main>
//   );
// }
// 'use client';

// // ...existing code...
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import styles from '../../page.module.css';
// import Link from 'next/link';

// export default function FindIdPage() {
//   const router = useRouter();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!username || !password) {
//       alert('사용자명과 비밀번호를 모두 입력하세요.');
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch('/api/find-id', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, password }),
//       });
//       const data = await res.json().catch(() => null);
//         if (res.ok && data?.ok && data.id) {
//        router.push(`/login/find-id/find?userId=${data.id}`);}
//         else {alert('이름 또는 아이디가 일치하지 않습니다.');}
//     } catch (err) {
//       alert('네트워크 오류가 발생했습니다.');
//     } finally {
//       setLoading(false);
//     }
    
//   };

//   return (
//     <main className={styles.bg}>
//       <section className={styles.card}>
//         <h1>
//           <Link href="/" className={styles.brand}>INSK</Link>
//         </h1>
//         <h2 className={styles.sectionTitle}>아이디 찾기</h2>

//         <form className={styles.form1} onSubmit={handleSubmit}>
//           <label className={styles.label}>사용자명</label>
//             <input
//               type="text"
//               name="username"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               className={styles.inputBox}
//               placeholder="홍길동"
//               required
//               disabled={loading}
//             />

//           <label className={styles.label}>비밀번호</label>
//             <input
//               type="password"
//               name="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className={styles.inputBox}
//               placeholder="비밀번호"
//               required
//               disabled={loading}
//             />

//           <button type="submit" className={styles.button} style={{ marginTop: '12px' }} disabled={loading}>
//             {loading ? '확인 중…' : '확인'}
//           </button>
//         </form>
//       </section>
//     </main>
//   );
// }
// // ...existing code...