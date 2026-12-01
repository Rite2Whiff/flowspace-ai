"use client";

import { ChevronsUpDown, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { WorkSpace } from "@/types/workSpace";
import useWorkSpace from "@/context/workSpaceContext";
import { DialogTrigger } from "./ui/dialog";
import { useEffect } from "react";

export function WorkSpaceSwitcher({ workSpaces }: { workSpaces: WorkSpace[] }) {
  const { isMobile } = useSidebar();
  const {
    workSpace,
    currentWorkSpaceId,
    setCurrentWorkSpaceId,
    getCurrentWorkSpace,
  } = useWorkSpace();
  console.log(currentWorkSpaceId);

  useEffect(() => {
    if (localStorage.getItem("currentWorkSpaceId")) {
      setCurrentWorkSpaceId(localStorage.getItem("currentWorkSpaceId"));
    }
  }, [setCurrentWorkSpaceId]);

  if (!workSpaces[0]) {
    return null;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {getCurrentWorkSpace().title}
                  </span>
                </div>
                <ChevronsUpDown className="ml-auto" />
              </SidebarMenuButton>
            }
          ></DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Your Workspaces
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            {workSpace.map((workSpace, index) => (
              <DropdownMenuItem
                key={workSpace.id}
                className="gap-2 p-2"
                onClick={() => {
                  localStorage.setItem("currentWorkSpaceId", workSpace.id);
                  setCurrentWorkSpaceId(workSpace.id);
                }}
              >
                {workSpace.title}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DialogTrigger
              nativeButton={false}
              render={
                <DropdownMenuItem className="gap-2 p-2">
                  <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                    <Plus className="size-4" />
                  </div>
                  <div className="font-medium text-muted-foreground">
                    add workspace
                  </div>
                </DropdownMenuItem>
              }
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
