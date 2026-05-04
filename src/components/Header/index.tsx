"use client";
import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import CustomSelect from "./CustomSelect";
import { menuData } from "./menuData";
import Dropdown from "./Dropdown";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
import Image from "next/image";
import { MagnifyingGlassIcon, MobileIcon, PersonIcon, HeartIcon } from "@radix-ui/react-icons";

import { ShoppingCartIcon } from '@heroicons/react/24/outline'
import { useUser, useClerk } from "@clerk/nextjs";
import { Category } from "@/types/category";
import SearchInput from "@/components/Search/SearchInput";

interface HeaderProps {
  categories: Category[];
}

const Header = ({ categories }: HeaderProps) => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { openCartModal } = useCartModalContext();

  const { items: cartItems, getTotalPrice } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const totalPrice = getTotalPrice();
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const handleOpenCartModal = () => {
    openCartModal();
  };

  const handleSignOut = () => {
    signOut();
    setUserDropdownOpen(false);
  };


  // Sticky menu
  const handleStickyMenu = () => {
    if (window.scrollY >= 80) {
      setStickyMenu(true);
    } else {
      setStickyMenu(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyMenu);
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownOpen && !(event.target as Element).closest('.user-dropdown')) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userDropdownOpen]);

  // Create options from dynamic categories
  const options = useMemo(() => [
    { label: "All Categories", value: "0" },
    ...categories.map((category, index) => ({
      label: category.title.trim(), // Remove extra spaces
      value: category._id
    }))
  ], [categories]);
  return (
    <header
      className={`fixed left-0 top-0 w-full z-9999 bg-white transition-all ease-in-out duration-300 ${
        stickyMenu ? "shadow-1 border-b border-gray-3" : "border-b border-gray-3"
      }`}
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-7.5 xl:px-0">
        {/* <!-- header top start --> */}
        <div
          className={`flex flex-row items-center justify-between gap-4 ease-out duration-200 ${
            stickyMenu ? "py-3" : "py-4"
          }`}
        >
          {/* Logo */}
          <Link className="flex-shrink-0" href="/">
            <Image
              src="/images/logo/logo.svg"
              alt="NovaShop - Modern E-Commerce Platform"
              width={160}
              height={30}
            />
          </Link>

          {/* Search */}
          <div className="relative flex-1 max-w-[500px]">
            <SearchInput
              placeholder="Search..."
              className="w-full"
              showSuggestions={true}
            />
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-5 flex-shrink-0">
                {/* User Account Section */}
                {!isLoaded ? (
                  // Loading state
                  <div className="flex items-center gap-2.5">
                    <PersonIcon className="w-6 h-6" />
                    <p className="font-medium text-custom-sm text-dark whitespace-nowrap">Loading...</p>
                  </div>
                ) : user ? (
                  // Logged in user
                  <div className="relative user-dropdown">
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-2 border border-gray-3 flex items-center justify-center overflow-hidden">
                        <span className="text-dark text-xs font-semibold">
                          {user.firstName?.charAt(0) || user.emailAddresses[0]?.emailAddress.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <p className="font-medium text-custom-sm text-dark whitespace-nowrap">
                        {user.firstName || user.emailAddresses[0]?.emailAddress}
                      </p>
                    </button>

                    {/* User Dropdown */}
                    {userDropdownOpen && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-3 py-2 z-50">
                        <div className="px-4 py-2 border-b border-gray-3">
                          <p className="text-sm font-medium text-dark">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-xs text-dark-4">
                            {user.emailAddresses[0]?.emailAddress}
                          </p>
                        </div>
                        <Link
                          href="/my-account"
                          className="block px-4 py-2 text-sm text-dark hover:bg-gray-1"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          My Account
                        </Link>
                        <Link
                          href="/orders"
                          className="block px-4 py-2 text-sm text-dark hover:bg-gray-1"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          My Orders
                        </Link>
                        <div className="border-t border-gray-3 my-1"></div>
                        <Link
                          href="/admin"
                          className="block px-4 py-2 text-sm text-blue hover:bg-blue-light-5 font-medium"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          🔧 Admin Dashboard
                        </Link>
                        <button
                          onClick={handleSignOut}
                          className="block w-full text-left px-4 py-2 text-sm text-dark hover:bg-gray-1"
                        >
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  // Not logged in
                  <Link href="/signin" className="flex items-center gap-2.5">
                    <PersonIcon className="w-6 h-6" />
                    <p className="font-medium text-custom-sm text-dark whitespace-nowrap">Sign In / Register</p>
                  </Link>
                )}

                {/* Favorites/Wishlist Icon */}
                <Link href="/wishlist" className="flex items-center gap-2.5">
                  <div className="relative">
                    <HeartIcon className="w-6 h-6" />
                    <span className="flex items-center justify-center font-semibold text-2xs absolute -right-2 -top-2 bg-yellow text-dark w-4.5 h-4.5 rounded-full">
                      {wishlistItems.length}
                    </span>
                  </div>
                  <p className="font-medium text-custom-sm text-dark whitespace-nowrap">Favorites</p>
                </Link>

                {/* Cart Icon */}
                <button
                  onClick={handleOpenCartModal}
                  className="flex items-center gap-2.5"
                >
                  <div className="relative">
                    <ShoppingCartIcon className="w-6 h-6" />
                    <span className="flex items-center justify-center font-semibold text-2xs absolute -right-2 -top-2 bg-yellow text-dark w-4.5 h-4.5 rounded-full">
                      {cartItems.length}
                    </span>
                  </div>
                  <p className="font-medium text-custom-sm text-dark whitespace-nowrap">My Cart</p>
                </button>

              {/* <!-- Hamburger Toggle BTN --> */}
              <button
                id="Toggle"
                aria-label="Toggler"
                className="xl:hidden block"
                onClick={() => setNavigationOpen(!navigationOpen)}
              >
                <span className="block relative cursor-pointer w-5.5 h-5.5">
                  <span className="du-block absolute right-0 w-full h-full">
                    <span
                      className={`block relative top-0 left-0 bg-dark rounded-sm w-0 h-0.5 my-1 ease-in-out duration-200 delay-[0] ${
                        !navigationOpen && "!w-full delay-300"
                      }`}
                    ></span>
                    <span
                      className={`block relative top-0 left-0 bg-dark rounded-sm w-0 h-0.5 my-1 ease-in-out duration-200 delay-150 ${
                        !navigationOpen && "!w-full delay-400"
                      }`}
                    ></span>
                    <span
                      className={`block relative top-0 left-0 bg-dark rounded-sm w-0 h-0.5 my-1 ease-in-out duration-200 delay-200 ${
                        !navigationOpen && "!w-full delay-500"
                      }`}
                    ></span>
                  </span>

                  <span className="block absolute right-0 w-full h-full rotate-45">
                    <span
                      className={`block bg-dark rounded-sm ease-in-out duration-200 delay-300 absolute left-2.5 top-0 w-0.5 h-full ${
                        !navigationOpen && "!h-0 delay-[0] "
                      }`}
                    ></span>
                    <span
                      className={`block bg-dark rounded-sm ease-in-out duration-200 delay-400 absolute left-0 top-2.5 w-full h-0.5 ${
                        !navigationOpen && "!h-0 dealy-200"
                      }`}
                    ></span>
                  </span>
                </span>
              </button>
              {/* //   <!-- Hamburger Toggle BTN --> */}
          </div>
        </div>
        {/* <!-- header top end --> */}
      </div>

      <div className="border-t border-gray-3/60">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-7.5 xl:px-0">
          <div className="flex items-center justify-between">
            {/* <!--=== Main Nav Start ===--> */}
            <div
              className={`w-[288px] absolute right-4 top-full xl:static xl:w-auto h-0 xl:h-auto invisible xl:visible xl:flex items-center justify-between ${
                navigationOpen &&
                `!visible bg-white shadow-lg border border-gray-3 !h-auto max-h-[400px] overflow-y-scroll rounded-md p-5`
              }`}
            >
              {/* <!-- Main Nav Start --> */}
              <nav>
                <ul className="flex xl:items-center flex-col xl:flex-row gap-5 xl:gap-6">
                  {menuData.map((menuItem, i) =>
                    menuItem.submenu ? (
                      <Dropdown
                        key={i}
                        menuItem={menuItem}
                        stickyMenu={stickyMenu}
                      />
                    ) : (
                      <li
                        key={i}
                        className="group relative before:w-0 before:h-[2px] before:bg-dark before:absolute before:left-0 before:bottom-0 before:rounded-t-[2px] before:ease-out before:duration-200 hover:before:w-full"
                      >
                        <Link
                          href={menuItem.path}
                          className={`hover:text-dark-2 text-custom-sm font-medium text-dark-3 flex ${
                            stickyMenu ? "xl:py-4" : "xl:py-5"
                          }`}
                        >
                          {menuItem.title}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </nav>
              {/* //   <!-- Main Nav End --> */}
            </div>
            {/* // <!--=== Main Nav End ===--> */}

            {/* // <!--=== Nav Right Start ===--> */}
            <div className="hidden xl:flex items-center gap-5">
              <span className="text-custom-sm font-medium text-dark">
                Best Selling
              </span>
              <span className="bg-red text-white text-xs font-medium px-2 py-1 rounded">
                SALE
              </span>
            </div>
            {/* <!--=== Nav Right End ===--> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
