// import { NextResponse } from 'next/server';
// import { db } from '../../../data/login';

// export async function POST(req: Request) {
//   try {
//     const body = await req.json().catch(() => ({}));
//     const { username, email } = body ?? {};

//     if (!username || !email) {
//       return NextResponse.json({ ok: false, message: 'username and password required' }, { status: 400 });
//     }

//     // 정확히 일치하는 사용자 검사 (이름(username) + 아이디)
//     const user = db.users.find(u => u.username === username && u.email === email);
//     if (!user) {
//       return NextResponse.json({ ok: false, message: 'no matching user' }, { status: 404 });
//     }

//     // 일치하면 password 반환
//     return NextResponse.json({ ok: true, password: user.password });
//   } catch (err) {
//     return NextResponse.json({ ok: false, message: 'server error' }, { status: 500 });
//   }
// }

// app/api/find-password/route.ts

import { db } from '@/data/login'; // 로그인 목 데이터를 가져옵니다.
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // 프론트엔드에서 보낸 email 데이터를 받습니다.
    const { email } = await req.json();

    // 목 데이터(db.users)에 해당 이메일이 있는지 찾아봅니다.
    const user = db.findUserByEmail(email); // (db.ts에 이 함수가 있다고 가정)
    // 만약 findUserByEmail 함수가 없다면 아래 코드를 사용하세요.
    // const user = db.users.find(u => u.email === email);

    if (!user) {
      // 사용자를 찾지 못하면, 실패 응답을 보냅니다.
      return NextResponse.json(
        { ok: false, message: '가입되지 않은 이메일입니다.' },
        { status: 404 } // Not Found
      );
    }

    // 사용자를 찾으면, 성공 응답을 보냅니다.
    // 실제 백엔드라면 여기서 이메일 전송 로직이 실행됩니다.
    return NextResponse.json({ ok: true });

  } catch (error) {
    // 기타 서버 오류 처리
    return NextResponse.json(
      { ok: false, message: '서버에서 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}