import Link from 'next/link';
import logoImg from '../../assets/img/logo.png'
import Image from 'next/image';
import MyLink from './MyLink';
import { FaGithub } from 'react-icons/fa';

const Navbar = () => {
    const navLinks = [
      {
        path: "/",
        text: "Home",
      },
      {
        path: "/apps",
        text: "Apps",
      },
      {
        path: "/installation",
        text: "Installation",
      },
    ];
    return (
      <div className="navbar bg-base-100 shadow-sm px-10">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navLinks.map((navLink, index) => (
                <li key={index}>
                  <MyLink href={navLink.path}>{navLink.text}</MyLink>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/" className="flex gap-2.5 items-center">
            <Image
              src={logoImg}
              alt="Hero.io logo"
              width="50"
              height="50"
            ></Image>
            <h1 className="text-base font-bold bg-linear-to-l from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              HERO.IO
            </h1>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navLinks.map((navLink, index) => (
              <li key={index}>
                <MyLink href={navLink.path}>{navLink.text}</MyLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <button className="btn bg-linear-to-l from-[#632EE3] to-[#9F62F2] text-white text-base font-semibold">
            <FaGithub />
            Contribute
          </button>
        </div>
      </div>
    );
};

export default Navbar;