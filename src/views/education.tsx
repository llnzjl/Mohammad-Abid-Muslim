import { Qualifications } from "@/components/site/profile-details";

export default function Page() {
  return (
    <div className="inner-page page-container profile-page" lang="en" dir="ltr">
      <div className="page-heading"><h1>Education and training</h1></div>
      <div className="profile-qualifications"><div><Qualifications kind="education" /></div><div><Qualifications kind="training" /></div></div>
    </div>
  );
}
