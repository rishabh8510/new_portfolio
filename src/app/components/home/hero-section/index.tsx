import { getImgPath } from "@/utils/image";
import Image from "next/image";

const index = () => {
  return (
    <section className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52">
      <div className="container">
        <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
          <div className="flex flex-col gap-4 md:gap-7 max-w-2xl">
            <div>
              <div className="flex items-center gap-4 sm:gap-6">
                <h1>I&apos;m Rishabh</h1>
                <div className="wave">
                  <Image
                    src={getImgPath("/images/home/banner/wave-icon.svg")}
                    alt="wave-icon"
                    width={62}
                    height={62}
                    className=""
                  />
                </div>
              </div>
              <h1>Frontend Developer</h1>
            </div>
            <p className="text-secondary font-normal max-w-md xl:max-w-xl text-base md:text-lg leading-relaxed">
              Frontend Developer with 2+ years of hands-on experience architecting scalable, enterprise-grade web applications using React.js, Next.js (App Router, SSR/SSG), and TypeScript. Specialized in building complex data-heavy interfaces, dynamic client-side PDF document engines, and high-performance SPAs.
            </p>
          </div>
          <div className="block lg:hidden w-full max-w-sm mx-auto aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white mt-6">
            <Image
              src={getImgPath("/images/photo.jpg")}
              alt="Rishabh Tekam"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>
      <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:flex items-center justify-end pr-8 xl:pr-16 2xl:pr-24">
        <div className="relative w-[420px] h-[500px] xl:w-[480px] xl:h-[580px] 2xl:w-[520px] 2xl:h-[620px] overflow-hidden border-4 border-white">
          <Image
            src={getImgPath("/images/photo.jpg")}
            alt="Rishabh Tekam"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default index;
