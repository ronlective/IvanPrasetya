import { NextResponse } from "next/server";
import {
  isRequestAuthenticated,
  isUsingDefaultPassword,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isRequestAuthenticated();
  return NextResponse.json(
    {
      authenticated,
      usingDefaultPassword: isUsingDefaultPassword(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
