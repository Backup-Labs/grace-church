import Image from "next/image";
import type { ReactNode } from "react";

const photos = {
  worship: "/images/worship.jpg",
  scripture: "/images/scripture.jpg",
  sanctuary: "/images/sanctuary.jpg",
};

type Props = {
  title: string;
  description: string;
  photo: keyof typeof photos;
  home?: boolean;
  children?: ReactNode;
};

export function PageIntro({ title, description, photo, home, children }: Props) {
  return (
    <section className="relative isolate grid overflow-hidden bg-navy text-white">
      <Image src={photos[photo]} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/40 via-navy/70 to-navy/85" />
      <div className={`mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-20 text-center ${home ? "min-h-[min(46rem,85svh)] pb-24 sm:py-32" : "min-h-[24rem] sm:min-h-[30rem]"}`}>
        <span aria-hidden="true" className="mb-7 h-px w-16 bg-accent" />
        <h1 className={`font-semibold leading-[0.98] tracking-[-0.065em] text-balance ${home ? "text-5xl sm:text-7xl lg:text-8xl" : "text-4xl sm:text-6xl lg:text-7xl"}`}>{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-soft">{description}</p>
        {children}
      </div>
    </section>
  );
}
