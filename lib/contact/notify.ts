import { Resend } from "resend";
import { contactTypes, site } from "@/lib/site";

export type InquiryPayload = {
  type: string;
  company: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  product?: string;
  deployment?: string;
  irMeeting?: boolean;
};

function typeLabel(type: string) {
  return contactTypes.find((item) => item.id === type)?.label ?? type;
}

export async function sendInquiryEmail(payload: InquiryPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY가 설정되지 않았습니다.");
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from =
    process.env.CONTACT_FROM_EMAIL || "AL AI Soft <onboarding@resend.dev>";

  const resend = new Resend(apiKey);
  const subject = `[문의] ${typeLabel(payload.type)} — ${payload.company}`;

  const lines = [
    `문의 유형: ${typeLabel(payload.type)}`,
    `회사명: ${payload.company}`,
    `이름: ${payload.name}`,
    `이메일: ${payload.email}`,
    `연락처: ${payload.phone || "-"}`,
    `관심 제품: ${payload.product || "-"}`,
    `희망 배포: ${payload.deployment || "-"}`,
    `IR 미팅 희망: ${payload.irMeeting ? "예" : "아니오"}`,
    "",
    "문의 내용:",
    payload.message,
  ];

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: payload.email,
    subject,
    text: lines.join("\n"),
  });

  if (error) {
    throw new Error(error.message || "메일 발송에 실패했습니다.");
  }
}
