import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import { BiCopyright, BiPhoneCall } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#0B1A2E] text-[#F1F5F9] px-4 sm:px-6 lg:px-8 py-12 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Intro */}
          <div>
            <h3 className="text-base font-semibold uppercase tracking-wide mb-4">Geo-Construct</h3>
            <p className="opacity-80">
              A location-based construction suitability analysis platform under the Department of Civil Engineering.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
                aria-label="GitHub"
              >
                <BsGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-semibold uppercase tracking-wide mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="/environmental" className="hover:text-blue-400">Environmental Analysis</a></li>
              <li><a href="/demographical" className="hover:text-blue-400">Demographical Insights</a></li>
              <li><a href="/geographical" className="hover:text-blue-400">Geographical Mapping</a></li>
              <li><a href="/public_amenities" className="hover:text-blue-400">Public Amenities</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-base font-semibold uppercase tracking-wide mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="/help" className="hover:text-blue-400">Help & Support</a></li>
              <li><a href="/documentation" className="hover:text-blue-400">Documentation</a></li>
              <li><a href="/services" className="hover:text-blue-400">All Services</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold uppercase tracking-wide mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <FaLocationDot className="w-4 h-4" />
                <span>Dhemaji Engineering College, Assam</span>
              </li>
              <li className="flex items-center gap-2">
                <BiPhoneCall className="w-4 h-4" />
                <span>+91 8638205442</span>
              </li>
              <li className="flex items-center gap-2">
                <MdEmail className="w-4 h-4" />
                <span>geoconstruct@dec.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2C3E50] mt-8 pt-4 text-center text-xs text-gray-400">
          <div className="flex items-center justify-center gap-1">
            <BiCopyright className="w-4 h-4" />
            <span>2024 Geo-Construct. All Rights Reserved. Government of Assam, India.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
