import Link from "next/link";
import { ContactType } from "../_types/contact";
import { FiDelete, FiEdit } from "react-icons/fi";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";

const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
  return (
    <div className="space-y-4">
      {contacts.map((contact) => {
        return (
          <div key={contact.id} className="p-4 border rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold">{contact.name}</h2>
                <p>{contact.email}</p>
              </div>
              <div className="flex items-center self-center gap-3">
                <Link
                  href={`/contact/edit/${contact.id}`}
                  className="flex items-center text-blue-600 gap-2 py-1 px-3 border rounded-lg hover:bg-blue-100"
                >
                  <FiEdit className="text-blue-600" />
                  Edit
                </Link>
                {/* <Link
                  href={`/contact/edit/${contact.id}`}
                  className="flex items-center text-red-600 gap-2 py-1 px-3 border rounded-lg hover:bg-red-100"
                >
                  <FiDelete className="text-red-600" />
                  Delete\
                </Link> */}
                <DeleteButton action={deleteContactAction} contact={contact} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ContactList;
