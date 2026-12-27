
import {
  LayoutGridIcon,
  UserCircleIcon,
  ListIcon,
  TableIcon,
  PageIcon,
  PieChartIcon,
  BoxIcon,
} from "@/icons";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "dashboard",
    path: "/",
  },
  {
  icon: <ListIcon className="size-6" />,
  key: "specimenManagement",
  subItems: [
    {
      key: "receivedSpecimenRecord",
      path: "/specimens/received",
    },
    {
      key: "correctiveAction",
      path: "/specimens/corrective-action",
    },
    {
      key: "specimenDisposalRecord",
      path: "/specimens/disposal",
    },
 {
  key: "distributionRecord",
  path: "/specimens/distribution-record",
},
{
  key: "bookings",
  subItems: [
    {
      key: "fnac",
      path: "/specimens/bookings/fnac",
    },
    {
      key: "addOnTest",
      path: "/specimens/bookings/add-on-test",
    },
  ],
},
  ],
},
{
    icon: <UserCircleIcon className="size-6" />,
    key: "staffManagement",
    path: "/staff",
  },
  {
    icon: <BoxIcon className="size-6" />,
    key: "laboratoryManagement",
    path: "/laboratory",
  },
  {
    icon: <PageIcon className="size-6" />,
    key: "documentsLinks",
    path: "/documents",
  },
  {
    icon: <PieChartIcon className="size-6" />,
    key: "reports",
    path: "/reports",
  },
  {
    icon: <UserCircleIcon className="size-6" />,
    key: "userManagement",
    path: "/users",
    roles: ["super_admin"],
  },
  {
    icon: <UserCircleIcon className="size-6" />,
    key: "roleManagement",
    path: "/roles",
    roles: ["super_admin"],
  },
  {
    icon: <TableIcon className="size-6" />,
    key: "userProfile",
    path: "/profile",
  },
];

export const othersItems: NavItem[] = [];

export const supportItems: NavItem[] = [];
