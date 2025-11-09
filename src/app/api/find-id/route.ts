import { NextResponse } from 'next/server';
import { db } from '../../../data/login';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { username, password } = body ?? {};

    if (!username || !password) {
      return NextResponse.json({ ok: false, message: 'username and password required' }, { status: 400 });
    }

    // 정확히 일치하는 사용자 검사 (이름(username) + 비밀번호)
    const user = db.users.find(u => u.username === username && u.password === password);
    if (!user) {
      return NextResponse.json({ ok: false, message: 'no matching user' }, { status: 404 });
    }

    // 일치하면 ID 반환
    return NextResponse.json({ ok: true, id: user.id });
  } catch (err) {
    return NextResponse.json({ ok: false, message: 'server error' }, { status: 500 });
  }
}