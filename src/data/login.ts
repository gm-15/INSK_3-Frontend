export type User = {
  // id: string;
  username: string;
  password: string;
  // nickname: string;
  email: string;
  department: string;
};

type CodeRecord = { email: string; code: string; expiresAt: number };

const now = () => Date.now();

// class MockStore {
//   users: User[] = [
//     {
//        id: 'u123456',       // 로그인용 아이디 
//       username: 'Tester',    // 이름 (표시용)
//       password: 'Aa123456',  // 비밀번호
//       nickname: '테스터',
//       email: 'test@example.com',
//     },
//   ];


class MockStore {
  users: User[] = [
    {
      
      username: 'Tester',    
      password: 'Aa123456',  
      email: 'test@example.com',
      department: 'Development',

    },
  ];
  codes: CodeRecord[] = [];

  // === USER ===
  // findUserById(id: string) {
  //   return this.users.find(u => u.id === id);
  // }

  // findUserByNickname(nickname: string) {
  //   return this.users.find(u => u.nickname === nickname);
  // }

  findUserByEmail(email: string) {
    return this.users.find(u => u.email === email);
  }

  addUser(user: User) {
    this.users.push(user);
    return user;
  }

  // === CODE (E-mail)===
  saveCode(email: string, code: string, ttlSec = 300) {
    const expiresAt = now() + ttlSec * 1000;
    this.codes = this.codes.filter(c => c.email !== email);
    this.codes.push({ email, code, expiresAt });
  }

  verifyCode(email: string, code: string) {
    const rec = this.codes.find(c => c.email === email);
    if (!rec) return { ok: false, reason: 'NO_CODE' as const };
    if (rec.expiresAt < now()) return { ok: false, reason: 'EXPIRED' as const };
    if (rec.code !== code) return { ok: false, reason: 'MISMATCH' as const };
    this.codes = this.codes.filter(c => c.email !== email);
    return { ok: true as const };
  }
}

// 단일 인스턴스 (개발 서버가 살아있는 동안 유지)
export const db = new MockStore();
