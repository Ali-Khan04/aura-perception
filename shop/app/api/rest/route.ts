import { NextResponse } from "next/server";

export async function POST() {
  try {
    const piUrl = process.env.PI_API_URL;

    if (!piUrl) {
      return NextResponse.json(
        { error: "Raspberry Pi API URL is not configured." },
        { status: 500 },
      );
    }

    const response = await fetch(`${piUrl}/rest`, {
      method: "POST",
      cache: "no-store",
    });

    const result = await response.json().catch(() => ({}));

    if (response.status === 409) {
      return NextResponse.json(
        { error: "The arm is busy. Try again in a moment." },
        { status: 409 },
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "The robot could not start the rest movement.",
          details: result,
        },
        { status: response.status },
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Rest API error:", error);

    return NextResponse.json(
      { error: "Unable to communicate with the robot." },
      { status: 500 },
    );
  }
}
