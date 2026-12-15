import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ orderId: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { orderId } = await params;
    const piUrl = process.env.PI_API_URL;

    if (!piUrl) {
      return NextResponse.json(
        { error: "Raspberry Pi API URL is not configured." },
        { status: 500 },
      );
    }

    const response = await fetch(
      `${piUrl}/orders/${encodeURIComponent(orderId)}/snapshot`,
      { cache: "no-store" },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Snapshot not available." },
        { status: response.status },
      );
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Snapshot API error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve the camera snapshot." },
      { status: 500 },
    );
  }
}
