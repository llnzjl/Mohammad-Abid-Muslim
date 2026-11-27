import Image from "next/image";
import { LocalizedLink as Link } from "@/lib/i18n/client";
import { HiOutlineMapPin } from "react-icons/hi2";
import { siteData } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="hero profile-hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="page-container hero-content">
        <div className="hero-copy">
          <p className="hero-greeting">Humanitarian operations · Afghanistan</p>
          <h1><span className="gradient-text">{siteData.name}</span></h1>
          <p className="profile-role">{siteData.title}</p>
          <p className="hero-description">{siteData.intro}</p>
          <div className="hero-ctas">
            <Link href="/cv/" className="button-primary">View CV</Link>
            <a href="#experience" className="button-secondary">Explore work experience</a>
          </div>
          <p className="hero-location profile-location">
            <HiOutlineMapPin aria-hidden="true" /> {siteData.location}
          </p>
        </div>
        <div className="portrait-scene">
          <div className="portrait-frame profile-portrait">
            <Image
              src={siteData.portrait}
              alt={siteData.name}
              width={822}
              height={817}
              priority
              className="hero-portrait"
              sizes="(max-width: 720px) 90vw, 520px"
            />
          </div>
          <p className="profile-photo-caption">International Organization for Migration · Afghanistan</p>
        </div>
      </div>
    </section>
  );
}
