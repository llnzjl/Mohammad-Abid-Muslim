import { ContactDetails } from "@/components/site/profile-details";

export default function Page() {
  return (
    <div className="inner-page page-container profile-page" lang="en" dir="ltr">
      <div className="page-heading"><h1>Contact</h1></div>
      <ContactDetails />
    </div>
  );
}
