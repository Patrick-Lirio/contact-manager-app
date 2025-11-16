"use client";
import { FiTrash } from "react-icons/fi";
import { ContactType } from "../_types/contact";
import { useActionState } from "react";

type DeleteButtonProps = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact: ContactType;
};
const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
  const [state, formAction] = useActionState(action, null);

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${contact.name}?`)) {
      //   startTransition(() => {
      //     // Call the server action
      //     deleteContactAction(contact.id);
      //   });
    }
  };

  return (
    <form action={formAction} method="POST">
      <input type="hidden" name="id" value={contact.id} />
      <button
        type="submit"
        className="flex items-center gap-2 px-3 py-1 border-red-300 text-red-600 border rounded-lg hover:border-red-400 hover:bg-red-200 cursor-pointer"
        onClick={handleDelete}
      >
        <FiTrash className="text-red-600 font-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
