import { siteData } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container profile-footer">
        <a href="#main-content">{siteData.name}</a>
        <a href={`mailto:${siteData.email}`}><bdi>{siteData.email}</bdi></a>
      </div>
    </footer>
  );
}
