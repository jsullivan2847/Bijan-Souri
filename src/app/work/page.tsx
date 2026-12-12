import { redirect } from "next/navigation";

// The work list now lives on the home page.
export default function WorkPage() {
  redirect("/#work");
}
