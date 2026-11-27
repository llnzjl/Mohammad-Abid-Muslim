import Image from "next/image";
import { PrintButton } from "@/components/site/print-button";
import { ContactDetails, LanguageList, Qualifications, SkillList, WorkHistory } from "@/components/site/profile-details";
import { siteData } from "@/data/portfolio";

export default function CvPage() {
  return (
    <div className="inner-page page-container cv-layout" lang="en" dir="ltr">
      <aside className="cv-sidebar">
        <Image src={siteData.portrait} alt={siteData.name} width={170} height={170} />
        <h1>{siteData.name}</h1>
        <p>{siteData.title}</p>
        <ContactDetails />
        <PrintButton />
      </aside>
      <div className="cv-content">
        <section>
          <h2>Profile</h2>
          <p className="profile-summary">{siteData.intro}</p>
          <p className="profile-summary">{siteData.profile}</p>
          <p className="profile-summary">{siteData.approach}</p>
        </section>
        <section><h2>Work experience</h2><WorkHistory /></section>
        <section><h2>Education</h2><Qualifications kind="education" /></section>
        <section><h2>Professional training</h2><Qualifications kind="training" /></section>
        <section><h2>Skills</h2><SkillList /></section>
        <section><h2>Languages</h2><LanguageList /></section>
      </div>
    </div>
  );
}
