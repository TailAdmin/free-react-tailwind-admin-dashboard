
import React from "react";

export type MenuType = "main" | "support" | "others";

export type UserRole =
  | "super_admin"
  | "pegawai_sains"
  | "pakar_patologi"
  | "staff";

export interface SubItem {
  key: string;
  path?: string;
  pro?: boolean;
  new?: boolean;
  target?: string;
  subItems?: SubItem[];
}

export interface NavItem {
  key: string;
  icon: React.ReactNode;
  path?: string;
  new?: boolean;
  target?: string;
  roles?: UserRole[];
  subItems?: SubItem[];
}
