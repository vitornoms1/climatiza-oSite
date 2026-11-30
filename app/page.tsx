import { FloatingContact } from '@/components/floating-contact';
import { OwnerNavigation } from '@/components/owner-navigation';
import { SiteMotion } from '@/components/site-motion';
import { SiteSections } from '@/components/site-sections';
import './owner-hero.css';
import './floating-contact.css';
import './fx.css';
import './sky-hero.css';
import '@fontsource/sora/600.css';
import { SkyHero } from '@/components/fx/sky-hero';
import { GlobalFx } from '@/components/fx/global-fx';

export default function Home() {
    return (
        <main id="topo" className="owner-home">
            <SiteMotion />
            <GlobalFx />
            <OwnerNavigation contactUrl="#contato" />

            <SkyHero />
            <SiteSections />
            <FloatingContact contactUrl="#contato" />
        </main>
    );
}
