"use client";
import { EducationData, EducationItem, SkillItem } from "@/app/types/portfolio";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const EducationSkills = () => {
  const [educationData, setEductionData] = useState<EducationData | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setEductionData(data?.educationData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  // Prepare display items for seamless infinite scrolling
  const displaySkills = useMemo(() => {
    const list = educationData?.skills || [];
    if (list.length === 0) return [];
    // Ensure sufficient items so halfWidth is wider than the container
    let items = [...list];
    while (items.length < 16) {
      items = [...items, ...list];
    }
    return [...items, ...items];
  }, [educationData?.skills]);

  // Smooth continuous auto-scroll loop
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || displaySkills.length === 0) return;

    let animationFrameId: number;

    const step = () => {
      if (container && !isPausedRef.current) {
        container.scrollLeft += 0.8;
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [displaySkills]);

  const pauseAutoScrollTemporarily = () => {
    isPausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      if (!isHoveredRef.current) {
        isPausedRef.current = false;
      }
    }, 3500);
  };

  const handleScroll = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    pauseAutoScrollTemporarily();

    const scrollAmount = 220; // 1 card + gap
    const halfWidth = container.scrollWidth / 2;

    if (direction === "next") {
      if (halfWidth > 0 && container.scrollLeft >= halfWidth - 10) {
        container.scrollLeft -= halfWidth;
      }
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    } else {
      if (halfWidth > 0 && container.scrollLeft <= 10) {
        container.scrollLeft += halfWidth;
      }
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    isPausedRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    isPausedRef.current = false;
  };

  const handleTouchStart = () => {
    isPausedRef.current = true;
  };

  const handleTouchEnd = () => {
    pauseAutoScrollTemporarily();
  };

  return (
    <section>
      <div className="border-t border-softGray overflow-hidden">
        <div className="container relative z-10">
          <Image
            src={getImgPath(
              "/images/home/education-skill/edu-skill-vector.svg"
            )}
            alt="vector"
            width={260}
            height={170}
            className="no-print absolute top-0 left-0 transform -translate-y-1/2"
          />
          <div className="relative z-10 py-16 md:py-32">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 xl:mb-16">
              <h2>Education & Skills</h2>
              <p className="text-xl text-primary">( 03 )</p>
            </div>
            <div className="flex flex-col lg:flex-row items-start gap-10 xl:gap-20">
              {/* Left Column: Education */}
              <div className="w-full lg:max-w-md lg:shrink-0 flex flex-col gap-6 xl:gap-8">
                {educationData?.education?.map((value: EducationItem, index: number) => {
                  return (
                    <div key={index} className="flex items-start gap-6">
                      <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center border-black">
                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <h5>{value?.title}</h5>
                        <p className="font-normal text-secondary leading-relaxed">{value?.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Skills with Auto-Scroll & Buttons */}
              <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-4">
                {/* Header with Title and Scroll Buttons */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <h4 className="text-xl md:text-2xl font-semibold text-black">Skills & Technologies</h4>
                    {educationData?.skills?.length ? (
                      <span className="no-print text-xs md:text-sm font-medium px-2.5 py-0.5 rounded-full bg-softGray text-black">
                        {educationData.skills.length} Skills
                      </span>
                    ) : null}
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleScroll("prev")}
                      aria-label="Previous skills"
                      title="Previous"
                      className="relative overflow-hidden w-9 h-9 md:w-10 md:h-10 rounded-full border border-black flex items-center justify-center cursor-pointer group transition-transform active:scale-95"
                    >
                      <span className="relative z-10 flex items-center justify-center text-black group-hover:text-white transition-colors duration-300">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScroll("next")}
                      aria-label="Next skills"
                      title="Next"
                      className="relative overflow-hidden w-9 h-9 md:w-10 md:h-10 rounded-full border border-black flex items-center justify-center cursor-pointer group transition-transform active:scale-95"
                    >
                      <span className="relative z-10 flex items-center justify-center text-black group-hover:text-white transition-colors duration-300">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Scroller Container */}
                <div
                  className="relative w-full group/slider"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Subtle edge fade overlays */}
                  <div className="no-print pointer-events-none absolute left-0 top-0 bottom-0 w-8 md:w-12 bg-gradient-to-r from-white via-white/80 to-transparent z-10 opacity-70 group-hover/slider:opacity-90 transition-opacity" />
                  <div className="no-print pointer-events-none absolute right-0 top-0 bottom-0 w-8 md:w-12 bg-gradient-to-l from-white via-white/80 to-transparent z-10 opacity-70 group-hover/slider:opacity-90 transition-opacity" />

                  {/* Scrollable track */}
                  <div
                    ref={scrollContainerRef}
                    className="flex gap-4 xl:gap-5 overflow-x-auto py-2 px-1 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden print:grid print:grid-cols-4 print:gap-3 print:overflow-visible"
                  >
                    {displaySkills.map((value: SkillItem, index: number) => {
                      const originalCount = educationData?.skills?.length || 0;
                      const isDuplicate = index >= originalCount;
                      return (
                        <div
                          key={`${value?.name}-${index}`}
                          className={`w-[170px] sm:w-[190px] xl:w-[205px] h-[210px] sm:h-[225px] shrink-0 p-4 sm:p-5 xl:p-6 border border-softGray rounded-xl flex flex-col items-center justify-between bg-white hover:border-black/30 hover:shadow-md transition-all duration-300 ${
                            isDuplicate ? "print:hidden" : ""
                          }`}
                        >
                          <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
                            <div className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] flex items-center justify-center">
                              <Image
                                src={getImgPath(value?.icon)}
                                alt={value?.name || "skill icon"}
                                width={70}
                                height={70}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="text-black font-medium text-center text-sm sm:text-base truncate max-w-full" title={value?.name}>
                              {value?.name}
                            </p>
                          </div>
                          <div className="flex gap-1 items-center">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                width="9"
                                height="9"
                                viewBox="0 0 9 9"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <rect
                                  width="9"
                                  height="9"
                                  rx="4.5"
                                  fill={i < value?.rating ? "#FE4300" : "#C0D8E0"}
                                />
                              </svg>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Subtext info */}
                <div className="no-print flex items-center justify-between text-xs text-secondary mt-1">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Auto-scrolling • Hover to pause or use buttons
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;

