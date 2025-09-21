import React from "react";
import BlogGridWithSidebar from "@/components/BlogGridWithSidebar";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Blog | NextCommerce Nextjs E-commerce template",
  description: "This is Blog Page for NextCommerce Template",
  // other metadata
};

const BlogPage = () => {
  return (
    <>
      <BlogGridWithSidebar />
    </>
  );
};

export default BlogPage;
