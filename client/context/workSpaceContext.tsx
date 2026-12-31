"use client";
import { createWorkSpaceResponse, WorkSpace } from "@/types/workSpace";
import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useLoading } from "./loadingContext";

type WorkSpaceContext = {
  workSpace: WorkSpace[] | [];
  createWorkSpace: (title: string) => Promise<createWorkSpaceResponse>;
  getAllWorkSpaces: (userId: string) => Promise<WorkSpace[]>;
  currentWorkSpaceId: string | null;
  setCurrentWorkSpaceId: React.Dispatch<React.SetStateAction<string | null>>;
  getCurrentWorkSpace: () => WorkSpace | null;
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
  const { setLoading } = useLoading();

  useEffect(() => {
    async function getWorkSpaces() {
      const response = await axios.get(
        "http://localhost:3001/app/v1/workspace",
        { headers: { Authorization: localStorage.getItem("token") } },
      );
      setWorkSpace(response.data.workSpaces);
    }

    if (localStorage.getItem("token")) {
      getWorkSpaces();
    }
  }, []);

  async function createWorkSpace(title: string) {
    const response = await axios.post(
      "http://localhost:3001/app/v1/workspace",
      { title },
      { headers: { Authorization: localStorage.getItem("token") } },
    );
    setWorkSpace([...workSpace, response.data.workSpace]);
    setCurrentWorkSpaceId(response.data.workSpace.id);
    localStorage.setItem("currentWorkSpaceId", response.data.workSpace.id);
    setLoading(false);
    return response.data;
  }

  async function getAllWorkSpaces() {
    const response = await axios.get("http://localhost:3001/app/v1/workspace", {
      headers: { Authorization: localStorage.getItem("token") },
    });
    setWorkSpace(response.data.workSpaces);
    return response.data;
  }

  function getCurrentWorkSpace() {
    const currentWorkSpace = workSpace.find(
      (workspace) =>
        workspace.id === localStorage.getItem("currentWorkSpaceId"),
    );

    if (!currentWorkSpace) {
      return null;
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
