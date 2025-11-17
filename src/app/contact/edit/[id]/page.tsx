import ContactForm from "@/app/_component/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";
import { use } from "react";

const EditContactPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const contact = use(getContactById(id));
  console.log("The contact to edit is:", contact);
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Update Contact</h1>
      <ContactForm action={updateContactAction} contact={contact} />
    </div>
  );
};

export default EditContactPage;
