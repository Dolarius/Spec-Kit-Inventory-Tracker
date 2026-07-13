import { readInventorySnapshot, saveInventorySnapshot } from "@/lib/inventory-persistence";

export const runtime = "nodejs";

export async function GET() {
  const result = await readInventorySnapshot();
  return Response.json(result, { status: result.ok ? 200 : 500 });
}

export async function PUT(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, errorMessage: "Inventory state request body must be valid JSON." },
      { status: 400 },
    );
  }

  const result = await saveInventorySnapshot(body);
  return Response.json(result, { status: result.ok ? 200 : 400 });
}
