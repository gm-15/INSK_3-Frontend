// 'use client';

// import { useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import styles from '../../../page.module.css'; // 경로 수정

// export default function FindIdResultPage() {
//   const searchParams = useSearchParams();
//   const userId = searchParams.get('userId');

//   return (
//     <main className={styles.bg}>
//       <section className={styles.card}>
//         <h1>
//           {/* ✅ 로고 링크를 '/' (로그인 페이지)로 수정 */}
//           <Link href="/" className={styles.brand}>INSK</Link>
//         </h1>
//         <h2 className={styles.sectionTitle}>아이디 찾기 결과</h2>

//         <div style={{ marginLeft: 55, marginTop: 20 }}>
//           {userId ? (
//             <>
//               <p>회원님의 아이디는 <strong>{userId}</strong> 입니다.</p>
//               <Link href="/">
//                 <button className={styles.button} style={{ width: 'auto', padding: '0 20px', marginTop: '20px' }}>로그인하기</button>
//               </Link>
//             </>
//           ) : (
//             <p>아이디를 찾을 수 없습니다.</p>
//           )}
//         </div>
//       </section>
//     </main>
//   );
// }

