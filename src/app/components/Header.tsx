import React from "react";
import Link from "next/link";
import {Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger} from "@/components/ui/menubar"
import { Import } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger} from "@/components/ui/dialog";
import { defaultArticle } from "./images";
import { DialogTitle } from "@radix-ui/react-dialog";


const Header = () => {
    return  (
            <div>
                <header className="flex flex-row justify-between items-center bg-blue-500 text-white my-5 mx-5 lg:mx-32 px-2 py-4 rounded-full">
                    <Link href= "/">
                    <h1 className="text-2xl lg:text-3xl font-bold ms-3">UrWorld</h1>
                    </Link>

                <Menubar className="text-white bg-[#0000] border-0 shadow-none hidden lg:flex">
                    <MenubarMenu>
                        <MenubarTrigger>
                           <Link href="/">Home</Link> 
                            </MenubarTrigger>
                    </MenubarMenu>
               

                
                    <MenubarMenu>
                        <MenubarTrigger>
                            <Link href="/categories">Categories</Link> 
                       </MenubarTrigger>
                    </MenubarMenu>
                

                
                    <MenubarMenu>
                        <MenubarTrigger>Dashboard</MenubarTrigger>
                        <MenubarContent>
                              {/* 1 */}
                            <MenubarItem>
                                <Link href="/dashboard">Overview</Link>
                            </MenubarItem>
                              {/* 2 */}
                            <MenubarItem>
                                <Link href="/dashboard/article/manage">Create Article</Link>
                            </MenubarItem>
                              {/* 3 */}
                            <MenubarItem>
                                <Link href="/dashboard/articles/all">Articles</Link>
                            </MenubarItem>

                              {/* 4 */}
                            <MenubarItem>
                                <Link href="/dashboard/profile">Edit Profile</Link>
                            </MenubarItem>

                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger>Pages</MenubarTrigger>
                        <MenubarContent>
                              {/* 1 */}
                            <MenubarItem>
                                <Link href="/pages/about">About</Link>
                            </MenubarItem>
                              {/* 2 */}
                            <MenubarItem>
                                <Link href="/pages/contact">Contacts</Link>
                            </MenubarItem>

                        </MenubarContent>
                    </MenubarMenu>
                
                  </Menubar>
                                           
                                           {/* BOOKMARK SECTION */}
                   
                  <Dialog>
                    <DialogTrigger>
                        {/* <button> */}
                            <i className="ri-heart-line text-2xl"></i>
                        {/* </button> */}
                    </DialogTrigger>
                    <DialogContent className={"max-w-xl text-white bg-[#050510] border border-gray-800 rounded-lg"}> 
                        
                        <DialogHeader>
                            <h3>Bookmarked Article (3)</h3>
                        </DialogHeader>
                        <div className="flex items-center space-x-2 mt-6">
                            <div>
                                <div>
                                    <div>
                                        <Link href="/">
                                         <div>
                                            <img src={defaultArticle} className="w-20 h-20 object-cover rounded-lg" alt=""/>
                                         </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                  </Dialog>

                </header>
            </div>
        
    );
};

export default Header