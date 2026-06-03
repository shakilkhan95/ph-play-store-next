'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const MyLink = ({href, children}) => {
    const pathname = usePathname();
    console.log(pathname)
    return (
      <Link
        href={href}
        className={`text-base font-semibold ${pathname === href ? " bg-linear-to-l from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent border-b-2 border-purple-700" : ""}`}
      >
        {children}
      </Link>
    );
};

export default MyLink;