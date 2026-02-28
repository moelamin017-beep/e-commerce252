import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

type DecodedToken = {
    token?: string;
} | null;

export async function getUserToken(): Promise<string | undefined> {
    const decodedToken = (await cookies()).get("next-auth.session-token")?.value;
    const token = (await decode({ token: decodedToken, secret: process.env.AUTH_SECRET! })) as DecodedToken;

    return token?.token as string;
}