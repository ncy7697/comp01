import { NextResponse } from "next/server";
import { contactTypes } from "@/lib/site";

type ContactBody = {
  type?: string;
  company?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  product?: string;
  deployment?: string;
  irMeeting?: boolean;
};

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const typeOk = contactTypes.some((item) => item.id === body.type);
  if (!typeOk) {
    return NextResponse.json({ error: "문의 유형이 올바르지 않습니다." }, { status: 400 });
  }

  if (!body.company?.trim() || !body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
    return NextResponse.json({ error: "필수 항목을 입력해 주세요." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ error: "이메일 형식이 올바르지 않습니다." }, { status: 400 });
  }

  // 1차: 서버에서 검증 후 접수 성공 응답. 메일/CRM 연동은 후속.
  console.info("[contact]", {
    type: body.type,
    company: body.company,
    name: body.name,
    email: body.email,
    phone: body.phone,
    product: body.product,
    deployment: body.deployment,
    irMeeting: body.irMeeting,
    message: body.message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
