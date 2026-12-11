"use client";
import { ContactBarData, ContactItem, SocialItem } from "@/app/types/portfolio";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const ContactBar = () => {
  const [contactBarData, setContactBarData] = useState<ContactBarData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactBarData(data?.contactBar);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <div className="border-t border-softGray">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            {/* Contact Items */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-5 lg:gap-11">
              {contactBarData?.contactItems?.map(
                (value: ContactItem, index: number) => (
                  <Link
                    key={index}
                    href={value?.link || "#"}
                    target={value?.link?.startsWith("http") ? "_blank" : undefined}
                    rel={value?.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2 lg:gap-4 text-sm md:text-base group"
                  >
                    <Image
                      src={getImgPath(value?.icon)}
                      alt={value?.type || "icon"}
                      width={24}
                      height={24}
                      className="min-w-[24px] min-h-[24px]"
                    />

                    <h6 className="text-sm md:text-base xl:text-xl group-hover:text-primary transition-colors">
                      {value?.label}
                    </h6>
                  </Link>
                )
              )}
            </div>

            {/* Social Items */}
            <div className="flex items-center justify-center md:justify-end gap-4 md:gap-3">
              {contactBarData?.socialItems?.map((value: SocialItem, index: number) => (
                <Link
                  key={index}
                  href={value?.link || "#"}
                  target={value?.link?.startsWith("http") ? "_blank" : undefined}
                  rel={value?.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="hover:opacity-80 transition-opacity"
                >
                  <Image
                    src={getImgPath(value?.icon)}
                    alt={value?.platform || "social"}
                    width={30}
                    height={30}
                    className="hover:opacity-80"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;
