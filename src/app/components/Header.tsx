"use client";

import React from "react";
import Link from "next/link";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";
import { Heart, Menu, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { defaultArticle } from "./images";
import { DialogTitle } from "@radix-ui/react-dialog";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    return (
        <div className="relative">
            <header className="flex flex-row justify-between items-center bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white my-5 mx-5 lg:mx-32 px-6 py-5 rounded-2xl shadow-2xl backdrop-blur-md bg-opacity-90">
                {/* Logo */}
                <Link href="/" className="transition-transform duration-300 hover:scale-105">
                    <h1 className="text-3xl lg:text-4xl font-extrabold tracking-wide bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                        UrWorld
                    </h1>
                </Link>

                {/* Desktop Menubar */}
                <Menubar className="text-white bg-transparent border-0 shadow-none hidden lg:flex space-x-4">
                    <MenubarMenu>
                        <MenubarTrigger className="hover:bg-white/10 px-4 py-2 rounded-lg transition-colors duration-200">
                            <Link href="/" className="font-medium">Home</Link>
                        </MenubarTrigger>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="hover:bg-white/10 px-4 py-2 rounded-lg transition-colors duration-200">
                            <Link href="/categories" className="font-medium">Categories</Link>
                        </MenubarTrigger>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="hover:bg-white/10 px-4 py-2 rounded-lg transition-colors duration-200 font-medium">
                            Dashboard
                        </MenubarTrigger>
                        <MenubarContent className="bg-white text-gray-800 rounded-lg shadow-xl border-0">
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/dashboard/overview" className="w-full">Overview</Link>
                            </MenubarItem>
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/dashboard/article/manage" className="w-full">Create Article</Link>
                            </MenubarItem>
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/dashboard/articles/all" className="w-full">Articles</Link>
                            </MenubarItem>
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/dashboard/profile" className="w-full">Edit Profile</Link>
                            </MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="hover:bg-white/10 px-4 py-2 rounded-lg transition-colors duration-200 font-medium">
                            Pages
                        </MenubarTrigger>
                        <MenubarContent className="bg-white text-gray-800 rounded-lg shadow-xl border-0">
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/pages/about" className="w-full">About</Link>
                            </MenubarItem>
                            <MenubarItem className="hover:bg-gray-100 px-4 py-2">
                                <Link href="/pages/contact" className="w-full">Contacts</Link>
                            </MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>
                </Menubar>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-white hover:bg-white/10 p-2 rounded-lg transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Bookmark Dialog */}
                <Dialog>
                    <DialogTrigger asChild>
                        <button className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors duration-200 ml-4">
                            <Heart size={24} className="hover:fill-red-500 transition-colors duration-200" />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl text-white bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-xl shadow-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-center">Bookmarked Articles (3)</DialogTitle>
                        </DialogHeader>
                        <div className="flex items-center space-x-2 mt-6">
                            <div className="grid flex-1 gap-2">
                                <div className="overflow-y-auto max-h-96 space-y-4">
                                    {/* Example Bookmarked Article */}
                                    <div key={1} className="group">
                                        <Link href="/" className="block">
                                            <div className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl hover:bg-gray-700/50 transition-colors duration-300 group-hover:shadow-lg">
                                                <img
                                                    src={defaultArticle}
                                                    className="w-20 h-20 object-cover rounded-lg shadow-md"
                                                    alt="Article Thumbnail"
                                                />
                                                <div className="flex-1 space-y-2">
                                                    <h3 className="text-lg font-semibold group-hover:text-blue-400 transition-colors duration-200">
                                                        Example Article Title
                                                    </h3>
                                                    <div className="flex justify-between items-center">
                                                        <p className="text-sm text-gray-400 flex items-center gap-1">
                                                            <i className="fas fa-eye"></i> 123 views
                                                        </p>
                                                        <button className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors duration-200 text-sm">
                                                            <i className="fas fa-trash"></i> Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                    {/* Repeat for more articles */}
                                    <div key={2} className="group">
                                        <Link href="/" className="block">
                                            <div className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl hover:bg-gray-700/50 transition-colors duration-300 group-hover:shadow-lg">
                                                <img
                                                    src={defaultArticle}
                                                    className="w-20 h-20 object-cover rounded-lg shadow-md"
                                                    alt="Article Thumbnail"
                                                />
                                                <div className="flex-1 space-y-2">
                                                    <h3 className="text-lg font-semibold group-hover:text-blue-400 transition-colors duration-200">
                                                        Another Article Title
                                                    </h3>
                                                    <div className="flex justify-between items-center">
                                                        <p className="text-sm text-gray-400 flex items-center gap-1">
                                                            <i className="fas fa-eye"></i> 456 views
                                                        </p>
                                                        <button className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors duration-200 text-sm">
                                                            <i className="fas fa-trash"></i> Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                    <div key={3} className="group">
                                        <Link href="/" className="block">
                                            <div className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl hover:bg-gray-700/50 transition-colors duration-300 group-hover:shadow-lg">
                                                <img
                                                    src={defaultArticle}
                                                    className="w-20 h-20 object-cover rounded-lg shadow-md"
                                                    alt="Article Thumbnail"
                                                />
                                                <div className="flex-1 space-y-2">
                                                    <h3 className="text-lg font-semibold group-hover:text-blue-400 transition-colors duration-200">
                                                        Third Article Title
                                                    </h3>
                                                    <div className="flex justify-between items-center">
                                                        <p className="text-sm text-gray-400 flex items-center gap-1">
                                                            <i className="fas fa-eye"></i> 789 views
                                                        </p>
                                                        <button className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors duration-200 text-sm">
                                                            <i className="fas fa-trash"></i> Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                    Close
                                </button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-5 right-5 lg:left-32 lg:right-32 mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white rounded-2xl shadow-2xl p-6 z-50">
                    <nav className="space-y-4">
                        <Link href="/" className="block py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                            Home
                        </Link>
                        <Link href="/categories" className="block py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                            Categories
                        </Link>
                        <div className="space-y-2">
                            <h4 className="font-semibold">Dashboard</h4>
                            <Link href="/dashboard/overview" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                Overview
                            </Link>
                            <Link href="/dashboard/article/manage" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                Create Article
                            </Link>
                            <Link href="/dashboard/articles/all" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                Articles
                            </Link>
                            <Link href="/dashboard/profile" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                Edit Profile
                            </Link>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold">Pages</h4>
                            <Link href="/pages/about" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                About
                            </Link>
                            <Link href="/pages/contact" className="block py-1 px-6 rounded-lg hover:bg-white/10 transition-colors duration-200" onClick={() => setIsMobileMenuOpen(false)}>
                                Contacts
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </div>
    );
};

export default Header;