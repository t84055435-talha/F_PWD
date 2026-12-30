//test
const API_BASE_URL = (
  process.env.BUSINESSPILOT_API_BASE_URL ??
  "https://YOUR-BACKEND-DOMAIN"
).replace(/\\/$/, "");

type AuthEndpoint = "/auth/forgot-password" | "/auth/reset-password";

/**
 * Server-side proxy to the existing BusinessPilot API.
 * The browser calls the local Next.js route; this function forwards the
 * original JSON payload to the backend and returns its status/body.
 */
export async function forwardAuthRequest(
  request: Request,
  endpoint: AuthEndpoint,
) {
  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json(
        { message: "A valid JSON request body is required." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const upstream = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });

    const responseBody = await upstream.text();
    return new Response(responseBody, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error && error.name === "TimeoutError"
        ? "The BusinessPilot server took too long to respond. Please try again."
        : "Could not connect to the BusinessPilot server. Please try again.";

    return Response.json(
      { message },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
