import { NextResponse } from "next/server";
import { contactTypes, site } from "@/lib/site";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { sendInquiryEmail } from "@/lib/contact/notify";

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
    return NextResponse.json(
      { error: "문의 유형이 올바르지 않습니다." },
      { status: 400 },
    );
  }

  const company = body.company?.trim() ?? "";
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const phone = body.phone?.trim() || undefined;
  const product = body.type === "ir" ? undefined : body.product || undefined;
  const deployment =
    body.type === "ir" ? undefined : body.deployment || undefined;
  const irMeeting = body.type === "ir" ? Boolean(body.irMeeting) : false;

  if (!company || !name || !email || !message) {
    return NextResponse.json(
      { error: "필수 항목을 입력해 주세요." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "이메일 형식이 올바르지 않습니다." },
      { status: 400 },
    );
  }

  const payload = {
    type: body.type!,
    company,
    name,
    email,
    phone,
    message,
    product,
    deployment,
    irMeeting,
  };

  try {
    const supabase = getSupabaseAdmin();
    const { error: dbError } = await supabase.from("inquiries").insert({
      type: payload.type,
      company: payload.company,
      name: payload.name,
      email: payload.email,
      phone: payload.phone ?? null,
      message: payload.message,
      product: payload.product ?? null,
      deployment: payload.deployment ?? null,
      ir_meeting: payload.irMeeting,
    });

    if (dbError) {
      console.error("[contact] supabase insert failed", dbError);
      return NextResponse.json(
        { error: "문의 저장에 실패했습니다. 잠시 후 다시 시도해 주세요." },
        { status: 500 },
      );
    }
  } catch (err) {
    console.error("[contact] supabase config/error", err);
    return NextResponse.json(
      {
        error:
          "문의 시스템 설정이 완료되지 않았습니다. 관리자에게 문의해 주세요.",
      },
      { status: 500 },
    );
  }

  try {
    await sendInquiryEmail(payload);
  } catch (err) {
    // DB에는 저장된 상태. 메일만 실패한 경우 운영자가 대시보드에서 확인 가능.
    console.error("[contact] email failed", err);
    return NextResponse.json({
      ok: true,
      warning:
        "문의는 접수되었으나 알림 메일 발송에 실패했습니다. 담당자가 확인하겠습니다.",
      notified: false,
      notifyTo: process.env.CONTACT_TO_EMAIL || site.email,
    });
  }

  return NextResponse.json({
    ok: true,
    notified: true,
    notifyTo: process.env.CONTACT_TO_EMAIL || site.email,
  });
}
