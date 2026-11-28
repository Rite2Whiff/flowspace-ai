export type WorkSpace = {
  id: string;
  title: string;
  description: string;
  userId: string;
};

export type createWorkSpaceResponse = {
  message: string;
  workSpace: WorkSpace;
};
