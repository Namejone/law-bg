import React from "react";
import FooterLogo from "/footer-logo.svg";
import Facebook from "/facebook.svg";
import Linkdine from "/linkdine.svg";
import Twitterx from "/x.svg";
import YoutubeIcons from "/youtube.svg";
import { Links } from "../Header/Header";

const Footer = () => {
  return (
    <footer className="bg-[#0b0b0b] text-gray-400 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-8">
          <img src={FooterLogo} alt="Footer Logo" />
        </div>

        {/* Navigation Links */}
        <nav className="mb-8">
          <ul className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-sm font-medium tracking-normal text-gray-300">
            {Links}
          </ul>
        </nav>

        {/* Divider Line */}
        <div className="w-full border-t border-gray-800/60 my-6 border-dashed"></div>

        {/* Social Media Icons */}
        <div className="flex items-center gap-5 mt-4">
          {/* Facebook */}
          <a href="#">
            <img src={Facebook} alt="facebook-icon" />
          </a>
          <a href="#">
            <img src={Twitterx} alt="twitterx" />
          </a>
          <a href="#">
            <img src={Linkdine} alt="linkdine" />
          </a>
          <a href="#">
            <img src={YoutubeIcons} alt="youtube" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
