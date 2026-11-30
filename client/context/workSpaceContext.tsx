"use client";
import { createWorkSpaceResponse, WorkSpace } from "@/types/workSpace";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

type WorkSpaceContext = {
  workSpace: WorkSpace[] | [];
  currentWorkSpace: WorkSpace | null;
  createWorkSpace: (title: string) => Promise<createWorkSpaceResponse>;
  getAllWorkSpaces: (userId: string) => Promise<void>;
};

const WorkSpaceContext = createContext<WorkSpaceContext | null>(null);

export function WorkSpaceContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [workSpace, setWorkSpace] = useState<WorkSpace[] | []>([]);
  const [currentWorkSpace, setCurrenWorkSpace] = useState<WorkSpace | null>(
    null,
  );

  useEffect(() => {
    async function getWorkSpaces() {
      const response = await axios.get(
        "http://localhost:3001/app/v1/workspace",
        { headers: { Authorization: localStorage.getItem("token") } },
      );
      console.log(response);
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
    return response.data;
  }

  async function getAllWorkSpaces() {
    const response = await axios.get("http://localhost:3001/app/v1/workspace", {
      headers: { Authorization: localStorage.getItem("token") },
    });
    setWorkSpace(response.data.workSpaces);
  }

  return (
    <WorkSpaceContext.Provider
      value={{ createWorkSpace, workSpace, getAllWorkSpaces, currentWorkSpace }}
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
