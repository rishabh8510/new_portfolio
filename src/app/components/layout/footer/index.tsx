import Logo from "../logo";

const Footer = () => {
  return (
    <footer className="py-6 sm:py-14 flex items-center justify-center">
      <div className="container">
        <div className="flex flex-col gap-4 items-center sm:items-start">
          <div className="relative flex items-center w-full">
            <div className="flex-grow h-px bg-black" />
            <div className="mx-4">
              <Logo />
            </div>
            <div className="flex-grow h-px bg-black" />
          </div>
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-secondary">
            <p className="text-secondary font-medium">
              © {new Date().getFullYear()} Rishabh Tekam. All rights reserved.
            </p>
            <p className="text-secondary">
              Designed and built by{" "}
              <a
                href="https://github.com/rishabh8510"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Rishabh Tekam
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
