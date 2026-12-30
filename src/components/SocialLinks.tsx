import type { ComponentType, SVGProps } from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { SOCIAL_URLS } from "@/lib/social-links";

type IconProps = SVGProps<SVGSVGElement>;

// Brand icons that lucide-react does not include.
const createBrandIcon = (path: string) => {
  const BrandIcon = (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d={path} />
    </svg>
  );
  return BrandIcon;
};

const TikTokIcon = createBrandIcon(
  "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48"
);
const XIcon = createBrandIcon(
  "M10.488 14.651L15.25 21h7l-7.858-10.478L20.93 3h-2.65l-5.117 5.886L8.75 3h-7l7.51 10.015L2.32 21h2.65zM16.25 19L5.75 5h2l10.5 14z"
);
const PinterestIcon = createBrandIcon(
  "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"
);
const MediumIcon = createBrandIcon(
  "M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"
);

const socialLinks: { name: string; href: string; Icon: ComponentType<IconProps> }[] = [
  { name: "Facebook", href: SOCIAL_URLS.facebook, Icon: Facebook },
  { name: "Instagram", href: SOCIAL_URLS.instagram, Icon: Instagram },
  { name: "YouTube", href: SOCIAL_URLS.youtube, Icon: Youtube },
  { name: "TikTok", href: SOCIAL_URLS.tiktok, Icon: TikTokIcon },
  { name: "X (Twitter)", href: SOCIAL_URLS.x, Icon: XIcon },
  { name: "LinkedIn", href: SOCIAL_URLS.linkedin, Icon: Linkedin },
  { name: "Pinterest", href: SOCIAL_URLS.pinterest, Icon: PinterestIcon },
  { name: "Medium", href: SOCIAL_URLS.medium, Icon: MediumIcon },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap md:flex-nowrap items-center gap-5 text-white/60">
      {socialLinks.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="hover:text-white transition-colors"
        >
          <Icon width={20} height={20} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
