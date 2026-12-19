import { ContactForm } from "@/components/contact-form";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getSettings } from "@/lib/queries";
import { socialUrl } from "@/lib/social";

export default async function AboutPage() {
  const [locale, settings] = await Promise.all([getLocale(), getSettings()]);
  const t = getDictionary(locale);

  const socials = [
    { name: "Instagram", href: socialUrl("instagram", settings?.instagram_url), Icon: InstagramIcon },
    { name: "TikTok", href: socialUrl("tiktok", settings?.tiktok_url), Icon: TikTokIcon },
    { name: "Facebook", href: socialUrl("facebook", settings?.facebook_url), Icon: FacebookIcon },
    { name: "YouTube", href: socialUrl("youtube", settings?.youtube_url), Icon: YoutubeIcon },
    {
      name: "WhatsApp",
      href: settings?.whatsapp ? `https://wa.me/${settings.whatsapp}` : null,
      Icon: WhatsAppIcon,
    },
  ].filter(
    (social): social is typeof social & { href: string } => social.href !== null,
  );

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <h1 className="font-serif text-5xl">{t.about.title}</h1>
      <p className="mt-4 text-muted">{t.about.tagline}</p>

      <div className="mt-10 flex items-center gap-6">
        {socials.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-foreground"
          >
            <Icon className="h-7 w-7" />
          </a>
        ))}
      </div>

      <div className="mt-16 w-full max-w-md border border-line p-8">
        <h2 className="font-serif text-2xl">{t.about.contactTitle}</h2>
        <p className="mt-2 text-sm text-muted">{t.about.contactDesc}</p>
        <ContactForm whatsapp={settings?.whatsapp ?? null} />
      </div>
    </div>
  );
}
