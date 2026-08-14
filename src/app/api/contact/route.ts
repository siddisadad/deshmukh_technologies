import { validateContactForm, type ContactFormValues } from "@/lib/validations";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactFormValues;
    const errors = validateContactForm(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { message: "Please correct the highlighted fields.", errors },
        { status: 400 },
      );
    }

    return NextResponse.json({
      message:
        "Thank you. Your enquiry has been received and our team will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { message: "We could not process that request. Please try again." },
      { status: 500 },
    );
  }
}
