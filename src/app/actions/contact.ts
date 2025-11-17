"use server";
import { revalidatePath } from "next/cache";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { error } from "console";
import { getSession } from "../_lib/session";
import { ContactType } from "../_types/contact";

export const createContactAction = async (
  prevState: any,
  formData: FormData
) => {
  if (!formData) {
    return { error: `Form data is missing` };
  }

  const user = await getSession();

  const newContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId: user?.id,
  };
  try {
    await createContact(newContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    return { error: "Failed to add contact" };
    console.log("Error adding the contact", error);
  }
};

export const updateContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const user = await getSession();
  if (!user) {
    return { error: "You must be logged in to update a contact." };
  }

  const id = formData.get("id") as string;
  if (!id) {
    return { error: "Contact ID is missing." };
  }

  const updatedContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId: user.id,
  };
  try {
    await updateContact(id, updatedContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error updating the contact", error);
    return { error: "Failed to update contact" };
  }
};

export const deleteContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const id = formData.get("id") as string;
  try {
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete contact" };
    console.log("Error deleting the contact", error);
  }
};
