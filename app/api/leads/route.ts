import { NextResponse } from "next/server";
import { saveLead } from "@/lib/db";
import { sendOwnerNotification, sendCustomerConfirmation } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.honeypot) {
      return NextResponse.json({ success: true });
    }

    const lead = {
      type: body.type as "estimate" | "contact",
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
      service: body.service,
      estimateLow: body.estimateLow,
      estimateHigh: body.estimateHigh,
      marketingOptIn: body.marketingOptIn ?? false,
      createdAt: new Date().toISOString(),
    };

    await saveLead(lead);
    await Promise.all([
      sendOwnerNotification(lead),
      sendCustomerConfirmation(lead),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit" },
      { status: 500 }
    );
  }
}
