import { sendTrack } from "@/utils/track";
import clsx from "clsx";
import toast from "react-hot-toast";
import { FaPaw } from "react-icons/fa";
import { HiOutlineHome, HiOutlineMail } from "react-icons/hi";
import { FaQq, FaTwitter, FaWeibo } from "react-icons/fa";
import { SiBilibili, SiXiaohongshu } from "react-icons/si";
import type { TFunction } from "next-i18next/pages";
import { FaFacebook } from "react-icons/fa6";
import { ReactNode } from "react";

function OrganizationLinkButton({
  icon,
  children,
  href,
  onClick,
  bgColorClass,
  label,
  channel,
  action = "click",
}: {
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  bgColorClass?: string;
  label?: ReactNode;
  channel: string;
  action?: "click" | "copy";
}) {
  const className = clsx(
    "flex items-center rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-white w-full text-left md:hover:-translate-x-2 active:opacity-90 shadow transition duration-300 min-w-0",
    bgColorClass,
  );

  const track = () => {
    sendTrack({
      eventName: "click-event-portal",
      eventValue: {
        label: channel,
        link: href,
        action,
      },
    });
  };
  const buttonContext = (
    <>
      {icon && <span className="mr-2 flex-shrink-0 text-xl">{icon}</span>}
      {icon && <span className="h-[16px] w-[2px] bg-white mx-3 sm:mx-4 opacity-50 shrink-0" />}
      <div className="min-w-0 flex-1">
        {label && <span className="text-xs block">{label}</span>}
        <p className="text-sm sm:text-base truncate">{children}</p>
      </div>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={className} onClick={track}>
      {buttonContext}
    </a>
  ) : (
    <button
      className={className}
      onClick={() => {
        onClick && onClick();
        track();
      }}
    >
      {buttonContext}
    </button>
  );
}

export const WebsiteButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton href={href} channel="website" bgColorClass="bg-sky-400" icon={<HiOutlineHome />}>
    {t("organization.website")}
  </OrganizationLinkButton>
);

export const QQGroupButton = ({ text, t }: { text: string; t: TFunction }) => (
  <OrganizationLinkButton
    channel="qq"
    action="copy"
    bgColorClass="bg-[#4d9aff]"
    icon={<FaQq />}
    onClick={() => {
      navigator.clipboard.writeText(text).then(() => toast.success(t("organization.qqCopySuccess")));
    }}
    label={t("organization.copyQq")}
  >
    {text}
  </OrganizationLinkButton>
);

export const BiliButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="bilibili" bgColorClass="bg-[#fb7299]" href={href} icon={<SiBilibili />}>
    {t("organization.bilibili")}
  </OrganizationLinkButton>
);

export const WeiboButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="weibo" bgColorClass="bg-[#ff5962]" href={href} icon={<FaWeibo />}>
    {t("organization.weibo")}
  </OrganizationLinkButton>
);

export const TwitterButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="twitter" bgColorClass="bg-[#1da1f2]" href={href} icon={<FaTwitter />}>
    {t("organization.twitter")}
  </OrganizationLinkButton>
);

export const EmailButton = ({ mail, t }: { mail: string; t: TFunction }) => (
  <OrganizationLinkButton
    channel="email"
    action="copy"
    bgColorClass="bg-emerald-500"
    onClick={() => {
      navigator.clipboard.writeText(mail).then(() => toast.success(t("organization.mailCopySuccess")));
    }}
    icon={<HiOutlineMail />}
    label={t("organization.copyMail")}
  >
    {mail}
  </OrganizationLinkButton>
);

export const WikifurButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="wikifur" bgColorClass="bg-blue-800" href={href} icon={<FaPaw />}>
    {t("organization.wikifur")}
  </OrganizationLinkButton>
);

export const FacebookButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="facebook" bgColorClass="bg-[#1877f2]" href={href} icon={<FaFacebook />}>
    {t("organization.facebook")}
  </OrganizationLinkButton>
);

export const PlurkButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="plurk" bgColorClass="bg-[#FF574D]" href={href} icon={<FaPaw />}>
    {t("organization.plurk")}
  </OrganizationLinkButton>
);

export const RednoteButton = ({ href, t }: { href: string; t: TFunction }) => (
  <OrganizationLinkButton channel="rednote" bgColorClass="bg-[#ff2442]" href={href} icon={<SiXiaohongshu />}>
    {t("organization.rednote")}
  </OrganizationLinkButton>
);

export default OrganizationLinkButton;
