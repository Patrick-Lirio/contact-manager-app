import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { getSession } from "../_lib/session";
import { logoutAction } from "../actions/auth";
const Navbar = async () => {
  const session = await getSession();
  const handleLogout = async () => {
    await logoutAction();
  };
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-black">
          Contact Manager
        </Link>
        <div className="flex items-center space-x-4">
          {session ? (
            <>
              <Link href="/contact" className=" hover:text-yellow-500 mr-8">
                Contacts
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-black hover:text-yellow-500 mr-5"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-black hover:text-yellow-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
