# 문의보내기 — Supabase + 메일 알림 설정

받는 메일: `ncy0002@gmail.com`

## 1. Supabase

연결된 프로젝트: `qxqbctognoguixstlfdh` (ap-southeast-1)  
`inquiries` 테이블·RLS는 이미 적용됨. 재실행이 필요하면 [`supabase/inquiries.sql`](../supabase/inquiries.sql)을 SQL Editor에서 실행.

Project Settings → API에서 값 복사:
- Project URL → `NEXT_PUBLIC_SUPABASE_URL` (`https://qxqbctognoguixstlfdh.supabase.co`)
- `service_role` (secret) → `SUPABASE_SERVICE_ROLE_KEY`

## 2. Resend (알림 메일)

1. [resend.com](https://resend.com) 가입 후 API Key 발급
2. `RESEND_API_KEY`에 넣기
3. 초기에는 `CONTACT_FROM_EMAIL=AL AI Soft <onboarding@resend.dev>` 사용 가능
4. 본인 도메인 인증 후 `CONTACT_FROM_EMAIL`을 회사 주소로 변경 권장

## 3. 로컬 환경 변수

프로젝트 루트에 `.env.local` 생성:

```env
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
RESEND_API_KEY=...
CONTACT_TO_EMAIL=ncy0002@gmail.com
CONTACT_FROM_EMAIL=AL AI Soft <onboarding@resend.dev>
```

## 4. Vercel

Project → Settings → Environment Variables에 위 값을 Production/Preview에 동일 등록 후 Redeploy.

## 동작

1. `/contact` 폼 제출
2. `POST /api/contact` 검증
3. Supabase `inquiries` 테이블에 저장
4. Resend로 `ncy0002@gmail.com`에 알림 메일 발송
5. `/contact/thanks`로 이동
