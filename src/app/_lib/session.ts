import { cookies } from "next/headers";
import { UserType } from "../_types/user";

//Set session cookie
export const setSession = async (user: UserType) => {
  (await cookies()).set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
};

//Get session cookies
export const getSession = async (): Promise<UserType | null> => {
  const session = (await cookies()).get("session")?.value;
  if (!session) return null;
  const user = JSON.parse(session);
  return user;
};

// Delete session cookie
export const deleteSession = async () => {
  const cookieStored = await cookies();
  cookieStored.delete("session");
};
