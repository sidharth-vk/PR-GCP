"use client";

import { useState, useCallback, useEffect } from "react";
import PageTransition from "./PageTransition";

interface PageWrapperProps {
  pageName: string;
  children: React.ReactNode;
}

export default function PageWrapper({ pageName, children }: PageWrapperProps) {
  const [loaded, setLoaded] = useState(false);

  const handleComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  // Enable scrolling on inner pages once loaded
  useEffect(() => {
    if (loaded) {
      document.documentElement.style.overflow = "auto";
      document.body.style.overflow = "auto";
      document.documentElement.style.height = "auto";
      document.body.style.height = "auto";
    } else {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.documentElement.style.height = "";
      document.body.style.height = "";
    };
  }, [loaded]);

  return (
    <>
      <PageTransition pageName={pageName} onComplete={handleComplete} />
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}>
        {children}
      </div>
    </>
  );
}
