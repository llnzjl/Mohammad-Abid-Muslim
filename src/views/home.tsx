import { HiOutlineClipboardDocumentCheck, HiOutlineShieldCheck, HiOutlineUsers } from "react-icons/hi2";
import { Documents } from "@/components/site/documents";
import { Hero } from "@/components/site/hero";
import { ContactDetails, LanguageList, Qualifications, SkillList, WorkHistory } from "@/components/site/profile-details";
import { experience, languages, siteData } from "@/data/portfolio";

const responsibilities = [
  {
    title: "Screening and eligibility",
    description: "Interview returnees, assess household needs, verify eligibility, and explain the process so families know what to expect.",
    icon: HiOutlineUsers,
  },
  {
    title: "Protection and referrals",
    description: "Recognize people who need additional support, coordinate referrals, and report urgent protection concerns promptly.",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "Records and accountability",
    description: "Maintain accurate registration data, prepare operational reports, and help track distributions and beneficiary feedback.",
    icon: HiOutlineClipboardDocumentCheck,
  },
];

export default function HomePage() {
  return (
    <div lang="en" dir="ltr">
      <Hero />
      <div className="page-container profile-overview">
        <dl>
          <div><dt>IOM Afghanistan programme experience</dt><dd>3+ years</dd></div>
          <div><dt>Roles across humanitarian and data operations</dt><dd>{experience.length} roles</dd></div>
          <div><dt>Pashto, Dari, and English</dt><dd>{languages.length} languages</dd></div>
        </dl>
      </div>
      <div className="page-container profile-sections">
        <section id="about" aria-labelledby="about-heading">
          <div className="profile-section-label">About</div>
          <h2 id="about-heading">Supporting people through the return process</h2>
          <p className="profile-summary">{siteData.profile}</p>
          <p className="profile-summary">{siteData.approach}</p>
          <div className="profile-responsibilities">
            {responsibilities.map(({ title, description, icon: Icon }) => (
              <article key={title} className="profile-panel">
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Work experience</h2>
          <p className="profile-summary">From managing education records and organizing community assistance in Kabul to supporting high-volume screening and registration at Torkham Border.</p>
          <div className="profile-work-history"><WorkHistory /></div>
        </section>
        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education and training</h2>
          <div className="profile-qualifications">
            <div className="profile-panel"><h3>Academic qualifications</h3><Qualifications kind="education" heading="h4" /></div>
            <div className="profile-panel"><h3>Professional training</h3><Qualifications kind="training" heading="h4" /></div>
          </div>
        </section>
        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills and languages</h2>
          <div className="profile-qualifications">
            <div className="profile-panel"><h3>Field operations and data tools</h3><SkillList /></div>
            <div className="profile-panel"><h3>Language proficiency</h3><LanguageList /></div>
          </div>
        </section>
        <Documents />
        <section id="contact" className="profile-contact-panel" aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading">Contact Mohammad</h2>
            <p className="profile-summary">For inquiries about humanitarian field operations, beneficiary screening, or data management.</p>
          </div>
          <ContactDetails />
        </section>
      </div>
    </div>
  );
}
