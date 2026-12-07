import { redirect } from "next/navigation";
export default function Admin() {
  redirect("/auth/sign-in?next=/admin");
}
