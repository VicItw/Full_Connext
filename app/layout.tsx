'use client'

import type { ReactNode } from "react";
import { usePathname } from 'next/navigation';
import Sidebar from "./components/Sidebar";
import { Box } from "@mui/material";
import './globals.css';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const pathname = usePathname();

  // Hide sidebar on these routes
  const excludedRoutes = ['/login', '/register'];
  const hideLayout = excludedRoutes.includes(pathname);

  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, height: '100vh', width: '100vw' }}>
        {hideLayout ? (
          // Full-screen children for routes without sidebar
          <Box height="100%" width="100%">
            {children}
          </Box>
        ) : (
          // Layout with sidebar
          <Box display="flex" flexDirection="row" minHeight="100vh" width="100vw">
            <Box height="100vh" bgcolor="background.paper">
              <Sidebar />
            </Box>
            <Box flex="1" p={0}>
              {children}
            </Box>
          </Box>
        )}
      </body>
    </html>
  );
}
