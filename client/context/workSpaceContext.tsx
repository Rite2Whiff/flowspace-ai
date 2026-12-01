"use client";
import { createWorkSpaceResponse, WorkSpace } from "@/types/workSpace";
import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

type WorkSpaceContext = {
  workSpace: WorkSpace[] | [];
  createWorkSpace: (title: string) => Promise<createWorkSpaceResponse>;
  getAllWorkSpaces: (userId: string) => Promise<void>;
  currentWorkSpaceId: string | null;
  setCurrentWorkSpaceId: React.Dispatch<React.SetStateAction<string | null>>;
  getCurrentWorkSpace: () => WorkSpace;
};

const WorkSpaceContext = createContext<WorkSpaceContext | null>(null);

export function WorkSpaceContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [workSpace, setWorkSpace] = useState<WorkSpace[] | []>([]);
  const [currentWorkSpaceId, setCurrentWorkSpaceId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    async function getWorkSpaces() {
      const response = await axios.get(
        "http://localhost:3001/app/v1/workspace",
        { headers: { Authorization: localStorage.getItem("token") } },
      );
      setWorkSpace(response.data.workSpaces);
    }

    getWorkSpaces();
  }, []);

  async function createWorkSpace(title: string) {
    const response = await axios.post(
      "http://localhost:3001/app/v1/workspace",
      { title },
      { headers: { Authorization: localStorage.getItem("token") } },
    );
    setWorkSpace(response.data.workSpace);
    setCurrentWorkSpaceId(response.data.workSpace.id);
    setCurrentWorkSpaceId(response.data.workSpace.id);
    localStorage.setItem("currentWorkSpaceId", response.data.workSpace.id);
    return response.data;
  }

  async function getAllWorkSpaces() {
    const response = await axios.get("http://localhost:3001/app/v1/workspace", {
      headers: { Authorization: localStorage.getItem("token") },
    });
    setWorkSpace(response.data.workSpaces);
  }

  function getCurrentWorkSpace() {
    const currentWorkSpace = workSpace.find(
      (workspace) =>
        workspace.id === localStorage.getItem("currentWorkSpaceId"),
    );

    if (!currentWorkSpace) {
      throw new Error("Workspace not found");
    }
    return currentWorkSpace;
  }

  return (
    <WorkSpaceContext.Provider
      value={{
        createWorkSpace,
        workSpace,
        getAllWorkSpaces,
        currentWorkSpaceId,
        setCurrentWorkSpaceId,
        getCurrentWorkSpace,
      }}
    >
      {children}
    </WorkSpaceContext.Provider>
  );
}

export default function useWorkSpace() {
  const context = useContext(WorkSpaceContext);

  if (!context) {
    throw new Error(
      "useWorkSpace must be used withing the WorkSpaceContextProvider",
    );
  }

  return context;
}
