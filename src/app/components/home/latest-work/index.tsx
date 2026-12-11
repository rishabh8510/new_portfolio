"use client";
import { WorkItem } from "@/app/types/portfolio";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const LatestWork = () => {
  const [workData, setWorkData] = useState<WorkItem[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/work-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setWorkData(data?.workData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  const counts = useMemo(() => {
    const total = workData?.length || 0;
    const websites = workData?.filter((i) => i.category === "website").length || 0;
    const crms = workData?.filter((i) => i.category === "crm").length || 0;
    return { all: total, website: websites, crm: crms };
  }, [workData]);

  const categories = [
    { id: "all", label: "All", count: counts.all },
    { id: "website", label: "Websites", count: counts.website },
    { id: "crm", label: "CRM", count: counts.crm },
  ];

  const filteredWork = useMemo(() => {
    if (!workData) return [];
    if (selectedCategory === "all") return workData;
    return workData.filter((item) => item.category === selectedCategory);
  }, [workData, selectedCategory]);

  return (
    <section>
      <div className="bg-softGray">
        <div className="container">
          <div className="py-16 xl:py-32 ">
            {/* Header & Filter Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-black pb-7 mb-9 md:mb-14">
              <div className="flex items-center gap-3">
                <h2>Latest Works</h2>
                <p className="text-xl text-orange-500">( 04 )</p>
              </div>

              {/* Filter Tabs */}
              <div className="no-print flex items-center gap-2 sm:gap-3 flex-wrap">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`relative overflow-hidden cursor-pointer px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border text-sm sm:text-base font-medium transition-all duration-300 active:scale-95 group ${
                        isActive
                          ? "bg-black text-white border-black shadow-md"
                          : "bg-white text-black border-black/20 hover:border-black"
                      }`}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <span>{cat.label}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-semibold transition-colors ${
                            isActive
                              ? "bg-white text-black"
                              : "bg-softGray text-black group-hover:bg-black/10"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 xl:gap-y-12">
              {filteredWork?.map((value: WorkItem, index: number) => {
                const targetBlank = value?.link?.startsWith("http");
                return (
                  <div
                    key={`${value?.slug}-${index}`}
                    className="group flex flex-col gap-3 xl:gap-5 transition-all duration-300"
                  >
                    <div className="relative overflow-hidden rounded-xl border border-black/10 shadow-sm bg-white">
                      <Image
                        src={getImgPath(value?.image)}
                        alt={value?.title || "project image"}
                        width={570}
                        height={414}
                        className="rounded-xl w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <Link
                        href={value?.link || "#"}
                        target={targetBlank ? "_blank" : undefined}
                        rel={targetBlank ? "noopener noreferrer" : undefined}
                        className="absolute inset-0 backdrop-blur-xs bg-primary/20 w-full h-full hidden group-hover:flex rounded-xl items-center justify-center transition-all duration-300"
                      >
                        <span className="flex justify-center items-center p-5 w-full">
                          <svg
                            width="65"
                            height="64"
                            viewBox="0 0 65 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.333374"
                              width="64"
                              height="64"
                              rx="32"
                              fill="#FE4300"
                            />
                            <path
                              d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                              stroke="#FFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </Link>
                    </div>
                    <div className="flex flex-col gap-1 xl:gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <Link
                          href={value?.link || "#"}
                          target={targetBlank ? "_blank" : undefined}
                          rel={targetBlank ? "noopener noreferrer" : undefined}
                          className="hover:text-primary transition-colors flex-1"
                        >
                          <h5 className="font-semibold text-lg sm:text-xl line-clamp-1">{value?.title}</h5>
                        </Link>
                        <Link
                          href={value?.link || "#"}
                          target={targetBlank ? "_blank" : undefined}
                          rel={targetBlank ? "noopener noreferrer" : undefined}
                          className="shrink-0"
                        >
                          <Image
                            src={getImgPath("/images/icon/right-arrow-icon.svg")}
                            alt="right-arrow-icon"
                            width={30}
                            height={30}
                            className="hover:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                      <div className="flex items-center justify-between text-sm sm:text-base">
                        <p className="text-secondary">
                          Project / Client: <span className="text-black font-medium">{value?.client}</span>
                        </p>
                        <span className="no-print text-xs uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-secondary">
                          {value?.category === "crm" ? "CRM" : "Website"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

};

export default LatestWork;
