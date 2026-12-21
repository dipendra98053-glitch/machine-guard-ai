export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/telemetry",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Python AI server returned an error");
    }

    const data = await response.json();

    return Response.json(data);
  } catch (error) {
    console.error("Python AI connection failed:", error);

    return Response.json(
      {
        success: false,
        source: "python-ai-model",
        error: "Python AI server is not available. Please start it.",
        machines: [],
      },
      { status: 503 }
    );
  }
}