"use client";

import { Navbar, type NavbarProps } from "./navbar";

/**
 * Site header — thin wrapper around the reusable Navbar.
 */
export function Header(props: NavbarProps) {
  return <Navbar {...props} />;
}
