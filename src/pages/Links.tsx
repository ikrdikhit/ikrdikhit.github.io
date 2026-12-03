import { useState } from 'react';
import {
  PiArrowLeft,
  PiArrowUpRight,
  PiCoffee,
  PiDiscordLogo,
  PiGithubLogo,
  PiGlobe,
  PiHeart,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiQrCode,
  PiXLogo,
} from 'react-icons/pi';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/config';
import SEO from '../components/SEO';
import UpiPopup from '../components/UpiPopup';

const links = [
  {
    title: 'Sponsor on GitHub',
    url: SOCIAL_LINKS.githubSponsor,
    Icon: PiHeart,
    className: 'text-pink-400',
  },
  {
    title: 'Buy Me a Coffee',
    url: SOCIAL_LINKS.buyMeACoffee,
    Icon: PiCoffee,
    className: 'text-amber-400',
  },
  { title: 'GitHub', url: SOCIAL_LINKS.github, Icon: PiGithubLogo },
  { title: 'Discord', url: SOCIAL_LINKS.discord, Icon: PiDiscordLogo },
  { title: 'X', url: SOCIAL_LINKS.x, Icon: PiXLogo },
  { title: 'LinkedIn', url: SOCIAL_LINKS.linkedin, Icon: PiLinkedinLogo },
  { title: 'Instagram', url: SOCIAL_LINKS.instagram, Icon: PiInstagramLogo },
  {
    title: `${SOCIAL_LINKS.discordServerTitle} Discord Server`,
    url: SOCIAL_LINKS.discordServer,
    Icon: PiDiscordLogo,
  },
  { title: 'Portfolio', url: PERSONAL_INFO.baseUrl, Icon: PiGlobe },
];

const linkClass =
  'flex items-center gap-4 p-4 rounded-2xl border border-border bg-raised hover:bg-hover hover:border-t-muted transition-colors cursor-pointer text-left';
const upiId = SOCIAL_LINKS.upiId?.trim();

export default function Links() {
  const [isUpiOpen, setIsUpiOpen] = useState(false);

  return (
    <main className="min-h-screen w-full bg-base text-t-primary pt-8 pb-16 md:pt-12 md:pb-24 px-6">
      <SEO
        title={`Links | ${PERSONAL_INFO.name}`}
        description={`Social and portfolio links for ${PERSONAL_INFO.name}.`}
        url={`${PERSONAL_INFO.baseUrl}/links`}
      />
      <div className="w-full max-w-md mx-auto">
        <Link to="/" className="content-back mb-9">
          <PiArrowLeft aria-hidden="true" /> Back to portfolio
        </Link>
        <header className="grid justify-items-center mb-8">
          <img
            src={PERSONAL_INFO.profilePicture}
            alt=""
            width={96}
            height={96}
            className="rounded-full border border-border bg-raised aspect-square object-cover mb-4"
            decoding="async"
          />
          <h1 className="text-3xl font-serif italic text-center">{PERSONAL_INFO.name}</h1>
        </header>
        <nav aria-label="Social and support links" className="grid gap-3">
          {upiId && (
            <button
              type="button"
              className={linkClass}
              aria-haspopup="dialog"
              onClick={() => setIsUpiOpen(true)}
            >
              <PiQrCode className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-medium">Pay with UPI</span>
            </button>
          )}
          {links.map(
            ({ title, url, Icon, className }) =>
              url && (
                <a
                  key={title}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${className ?? ''}`} aria-hidden="true" />
                  <span className="font-medium">{title}</span>
                  <PiArrowUpRight
                    className="w-4 h-4 ml-auto text-t-muted shrink-0"
                    aria-hidden="true"
                  />
                </a>
              )
          )}
        </nav>
      </div>
      {upiId && <UpiPopup id={upiId} isOpen={isUpiOpen} onClose={() => setIsUpiOpen(false)} />}
    </main>
  );
}
