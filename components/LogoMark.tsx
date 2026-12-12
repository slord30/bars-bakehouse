import Image from "next/image";

type LogoSize = "sm" | "md" | "lg";

interface LogoMarkProps {
  size?: LogoSize;
}

export default function LogoMark({ size = "md" }: LogoMarkProps) {
  const sizes: Record<LogoSize, string> = {
    sm: "w-36",
    md: "w-48",
    lg: "w-64",
  };

  return (
    <div className={`inline-flex items-center select-none ${sizes[size]}`}>
      <Image
        src="/bars-bakehouse.svg"
        alt="BARS Bakehouse"
        width={400}
        height={220}
        priority
        className="w-full h-auto block"
      />
    </div>
  );
}
