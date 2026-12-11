"use client";

import { getImgPath } from "@/utils/image";
import Logo from "../logo";

const Header = () => {
    return (
        <header className="navbar top-0 left-0 z-999 w-full absolute">
            <div className="container">
                <nav className="py-7">
                    <div className="flex items-center justify-between gap-4 sm:gap-8">
                        <div>
                            <Logo />
                        </div>

                        <a
                            href={getImgPath("/Rishabh_Tekam_Resume.pdf")}
                            download="Rishabh_Tekam_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative overflow-hidden cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-black hover:border-black bg-transparent hover:bg-black rounded-full group inline-flex items-center justify-center transition-all duration-300"
                        >
                            <span className="relative z-10 text-base sm:text-lg md:text-xl font-medium text-black group-hover:text-white transition-colors duration-300">
                                Download PDF Resume
                            </span>
                        </a>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
