import Image from "next/image";

interface PhoneMockupProps {
  imageSrc: string;
  alt: string;
}

export default function PhoneMockup({ imageSrc, alt }: PhoneMockupProps) {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]">
      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] border-[8px] border-dark/90 bg-dark/90 shadow-2xl overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-dark/90 rounded-b-2xl z-10" />

        {/* Screen */}
        <div className="relative aspect-[9/19.5] rounded-[2rem] overflow-hidden bg-white">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            className="object-cover"
            sizes="280px"
          />
        </div>
      </div>
    </div>
  );
}
