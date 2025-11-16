import ContactList from "../_component/ContactList";
import { getSession } from "../_lib/session";
import { getContact } from "../api/contact";

const ContactPage = async () => {
  const user = await getSession();
  if (!user) {
    return (
      <div>
        Please{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          Login{" "}
        </a>
        to view contacts
      </div>
    );
  }
  const contacts = await getContact(user?.id);
  console.log("list of contacts", contacts);
  if (!contacts || contacts.length === 0) {
    return (
      <div>
        Please{" "}
        <a href="/contact/new" className="text-blue-600 hover:underline">
          Add a contact{" "}
        </a>
        to your contact list
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1>Your Contacts</h1>
        <a
          href="/contact/new"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
        >
          Add New Contact
        </a>
      </div>
      <ContactList contacts={contacts} />
    </div>
  );
};

export default ContactPage;
