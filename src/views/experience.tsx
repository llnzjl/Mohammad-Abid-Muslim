import { WorkHistory } from "@/components/site/profile-details";

export default function Page() {
  return (
    <div className="inner-page page-container profile-page" lang="en" dir="ltr">
      <div className="page-heading"><h1>Work experience</h1></div>
      <WorkHistory />
    </div>
  );
}
