import { education, experience, languages, siteData, skills, training } from "@/data/portfolio";

export function ContactDetails() {
  return (
    <div className="cv-contact">
      <a href={`mailto:${siteData.email}`}><bdi>{siteData.email}</bdi></a>
      <a href={siteData.phoneHref}><bdi>{siteData.phone}</bdi></a>
      <span>{siteData.location}</span>
    </div>
  );
}

export function WorkHistory() {
  return experience.map(({ period, organization, role, location, duties }) => (
    <article className="cv-entry profile-entry work-entry" key={period}>
      <p className="mono">{period} · {location}</p>
      <h3>{role}</h3>
      <p className="work-organization">{organization}</p>
      <ul>
        {duties.map((duty) => <li key={duty}>{duty}</li>)}
      </ul>
    </article>
  ));
}

export function Qualifications({
  kind,
  heading: Heading = "h3",
}: {
  kind: "education" | "training";
  heading?: "h3" | "h4";
}) {
  return (kind === "education" ? education : training).map(({ title, provider, period }) => (
    <article className="cv-entry profile-entry" key={title}>
      <p className="mono">{period}</p>
      <Heading>{title}</Heading>
      <p>{provider}</p>
    </article>
  ));
}

export function SkillList() {
  return <ul className="tech-tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>;
}

export function LanguageList() {
  return (
    <ul className="profile-language-list">
      {languages.map(({ name, proficiency }) => (
        <li key={name}><strong>{name}</strong> · {proficiency} in speaking, reading, and writing</li>
      ))}
    </ul>
  );
}
