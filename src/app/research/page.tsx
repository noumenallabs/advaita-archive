import { redirect } from "next/navigation";

/* The Research section has been retired. Route now returns to the archive. */
export default function ResearchPage() {
  redirect("/");
}
