import { siteData } from "@/data/portfolio";

export default function Page() {
  return (
    <div className="inner-page page-container profile-page" lang="en" dir="ltr">
      <div className="page-heading"><h1>About</h1></div>
      <p className="profile-summary">{siteData.intro}</p>
      <p className="profile-summary">{siteData.profile}</p>
      <p className="profile-summary">{siteData.approach}</p>
    </div>
  );
}
