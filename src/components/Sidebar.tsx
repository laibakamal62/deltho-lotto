"use client"

import Link from "next/link"
import { useState } from "react"
import { 
  FaHome, 
  FaUser, 
  FaCreditCard, 
  FaChartPie, 
  FaLink, 
  FaAddressBook, 
  FaPuzzlePiece, 
  FaHashtag, 
  FaTrophy, 
  FaListOl, 
  FaUsers, 
  FaSignOutAlt 
} from "react-icons/fa";

const Sidebar = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const links = [
    { name: "Dashboard", href: "/", icon: FaHome },
    { name: "Add Seller", href: "/sellers", icon: FaUser },
    { name: "Recently Sold Lotteries", href: "/recentlysold", icon: FaCreditCard },
    { name: "Seller List", href: "/sellerlist", icon: FaUser },
    { name: "Lotteries", href: "/lottery", icon: FaChartPie },
    { name: "Limit Lottery", href: "/addlimit", icon: FaLink },
    { name: "Sale Report", href: "/salereport", icon: FaAddressBook },
    { name: "Riddles", href: "/riddles", icon: FaPuzzlePiece },
    { name: "Most Played Numbers", href: "/playednumbers", icon: FaHashtag },
    { name: "Add Winning Numbers", href: "/addwinningnumber", icon: FaTrophy },
    { name: "Win", href: "/win", icon: FaTrophy },
    { name: "Win Number List", href: "/winnumberlist", icon: FaListOl },
    { name: "Winning Clients", href: "/winnclient", icon: FaUsers },
    { name: "Logout", href: "/logout", icon: FaSignOutAlt },
  ]

  return (
    <aside className="w-80 bg-black text-orange-500 p-6 flex flex-col min-h-screen shadow-2xl border-r border-orange-600/50 overflow-y-auto">
      <div className="mb-8">
        <div className="mb-6 flex justify-center">
          <div className="bg-white p-2 rounded-lg">
<img src="/logo.webp" alt="Logo" className="w-36 h-24 object-contain" />
          </div>
        </div>
       
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="group flex items-center px-5 py-3 hover:bg-white hover:text-orange-500 rounded-xl transition-all duration-300 ease-in-out hover:shadow-md hover:scale-105"
          >
            <link.icon className="mr-4 text-2xl group-hover:text-orange-500" />
            <span className="text-base font-semibold tracking-wide">{link.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
