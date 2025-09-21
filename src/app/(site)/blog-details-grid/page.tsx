import React from "react";
import BlogDetails from "@/components/BlogDetails";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Blog Details Grid | NextCommerce Nextjs E-commerce template",
  description: "This is Blog Details Grid Page for NextCommerce Template",
  // other metadata
};

const BlogDetailsGridPage = () => {
  return (
    <>
      <BlogDetails />
    </>
  );
};

export default BlogDetailsGridPage;
