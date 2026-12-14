
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export async function submitContactForm(values) {
  console.log("1. Starting Firestore submission...");

  try {
    const submission = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      services: values.service,
      budget: values.budget || "Not specified",
      message: values.message.trim(),
      status: "new",
      createdAt: serverTimestamp(),
    };

    console.log("2. Submission data prepared:", submission);
    console.log("3. Sending data to Firestore...");

    const docRef = await addDoc(
      collection(db, "contactSubmissions"),
      submission
    );

    console.log("4. Submission successful:", docRef.id);

    return docRef.id;
  } catch (error) {
    console.error("Firestore submission failed:", error);
    throw error;
  }
}
