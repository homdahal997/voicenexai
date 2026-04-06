import Image from "next/image";
import officialLogo from "../../public/voicenexailogo.png";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  size?: "header" | "footer";
};

export default function BrandLogo({
  className = "",
  priority = false,
  size = "header",
}: BrandLogoProps) {
  const imageWidth =
    size === "footer"
      ? "w-[200px] sm:w-[230px]"
      : "w-[188px] sm:w-[220px] xl:w-[245px]";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={officialLogo}
        alt="VoiceNex AI"
        preload={priority}
        sizes={
          size === "footer"
            ? "(max-width: 640px) 200px, 230px"
            : "(max-width: 640px) 188px, (max-width: 1280px) 220px, 245px"
        }
        className={`h-auto ${imageWidth} max-w-full object-contain`}
      />
    </span>
  );
}