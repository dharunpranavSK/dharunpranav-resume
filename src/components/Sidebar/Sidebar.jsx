import React from 'react';
import './Sidebar.css';

import { CgMail } from "react-icons/cg";
import { FiLink } from "react-icons/fi";
import { MdLocalPhone, MdLocationOn } from "react-icons/md";

// Correct image imports
import profileImg from '../../assets/dp resume pic.jpg';
import indianFlag from '../../assets/indian flag.png';
import ukFlag from '../../assets/uk flag.png';
import linkedinLogo from '../../assets/LinkedIn logo.png';
import instagramLogo from '../../assets/instagram logo.jpeg';
import githubLogo from '../../assets/github logo.png';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="component">

        {/* Profile Section */}
        <img
          src={profileImg}
          alt="Dharun Pranav Profile"
          className="profile-img"
        />

        <h1>Dharun Pranav S K</h1>
        <h2>Aspiring Software Developer</h2>

        <p className="quote"></p>

        <div className="line"></div>

        {/* Personal Information */}
        <div className="personnel-info">

          {/* Email */}
          <div className="info">
            <div>
              <CgMail size={30} />
            </div>
            <div>
              <h4>Email</h4>
              <p>dharunpranavsk@gmail.com</p>
            </div>
          </div>

          {/* Website */}
          <div className="info">
            <div>
              <FiLink size={30} />
            </div>
            <div>
              <h4>Website</h4>
              <p>
                <a
                  href="https://dharunpranavsk.github.io/LinkVault/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkVault
                </a>
              </p>
            </div>
          </div>

          {/* Mobile */}
          <div className="info">
            <div>
              <MdLocalPhone size={30} />
            </div>
            <div>
              <h4>Mobile</h4>
              <p>(+91) 9345509925</p>
            </div>
          </div>

          {/* Address */}
          <div className="info">
            <div>
              <MdLocationOn size={30} />
            </div>
            <div>
              <h4>Address</h4>
              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Namakkal%2C+India"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Namakkal, India
                </a>
              </p>
            </div>
          </div>

          <div className="line"></div>
        </div>

        {/* Languages Section */}
        <div>
          <h3>Languages</h3>

          {/* Tamil */}
          <div className="info">
            <div>
              <img
                src={indianFlag}
                alt="Indian Flag"
                className="language-img"
              />
            </div>
            <div>
              <h4>Tamil</h4>
              <p>Native</p>
            </div>
          </div>

          {/* English */}
          <div className="info">
            <div>
              <img
                src={ukFlag}
                alt="UK Flag"
                className="language-img"
              />
            </div>
            <div>
              <h4>English</h4>
              <p>Professional Working</p>
            </div>
          </div>
        </div>

        <div className="line"></div>

        {/* Social Section */}
        <div>
          <h3>Social</h3>

          {/* LinkedIn */}
          <div className="info">
            <div>
              <img
                src={linkedinLogo}
                alt="LinkedIn"
                className="language-img"
              />
            </div>
            <div>
              <h4>LinkedIn</h4>
              <p>
                <a
                  href="https://www.linkedin.com/in/dharunpranavsk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  dharunpranavsk
                </a>
              </p>
            </div>
          </div>

          {/* Instagram */}
          <div className="info">
            <div>
              <img
                src={instagramLogo}
                alt="Instagram"
                className="language-img"
              />
            </div>
            <div>
              <h4>Instagram</h4>
              <p>
                <a
                  href="https://www.instagram.com/dharun_pranav/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  dharun_pranav
                </a>
              </p>
            </div>
          </div>

          {/* GitHub */}
          <div className="info">
            <div>
              <img
                src={githubLogo}
                alt="GitHub"
                className="language-img"
              />
            </div>
            <div>
              <h4>GitHub</h4>
              <p>
                <a
                  href="https://github.com/dharunpranavSK/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  dharunpranavSK
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="line"></div>

      </div>
    </div>
  );
};

export default Sidebar;
