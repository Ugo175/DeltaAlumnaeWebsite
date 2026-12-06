import { SiteLink } from "@/components/ui/SiteLink";
import { HeroSlideshow } from "./HeroSlideshow";

import { hero } from "@/data/homepage";
import { destinations } from "@/config/navigation";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-content">
      <p className="eyebrow"><span />{hero.eyebrow}</p>
      <h1 id="hero-title">{hero.headline[0]}<br /><em>{hero.headline[1]}</em></h1>
      <p className="hero-intro">{hero.introduction}</p>
      <div className="hero-actions"><SiteLink className="button button-crimson" href={destinations.about}>Meet Monroe Alumnae</SiteLink><SiteLink className="hero-secondary" href={destinations.programs}>Explore our programs</SiteLink><SiteLink className="hero-secondary" href={destinations.national}>Our National Organization</SiteLink></div>
    </div>
    <HeroSlideshow />
  </section>;
}
