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

import useWorkSpace from "@/context/workSpaceContext";
import { DialogTrigger } from "./ui/dialog";

export function WorkSpaceSwitcher() {
  const { isMobile } = useSidebar();
  const { workSpace, setCurrentWorkSpaceId, getCurrentWorkSpace } =
    useWorkSpace();

  console.log("this page has been refreshed");
  console.log(workSpace);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className={
                  workSpace && workSpace.length > 0
                    ? "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                    : "hidden"
                }
              >
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {workSpace && workSpace.length > 0
                      ? getCurrentWorkSpace()?.title
                      : workSpace.length > 0
                        ? workSpace[workSpace.length - 1].title
                        : "loading..."}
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
            {workSpace.length > 0 ? (
              workSpace.map((workSpace, index) => (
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
              ))
            ) : (
              <DropdownMenuItem>{workSpace[0]?.title}</DropdownMenuItem>
            )}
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
