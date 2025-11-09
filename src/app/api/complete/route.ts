
import { db, User } from '@/data/login';
import { emit } from 'process';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = db.users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return new Response(
      JSON.stringify({ ok: false, code: 'BAD_CREDENTIALS', message: '로그인 실패' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return new Response(
    JSON.stringify({ ok: true, email: user.email, password: user.password }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
