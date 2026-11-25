import type { Metadata } from "next";
import ForgotForm from "./ForgotForm";

export const metadata: Metadata = { title: "Reset password", description: "Reset your EDUVERSE password." };

export default function ForgotPage() {
  return <ForgotForm />;
}
