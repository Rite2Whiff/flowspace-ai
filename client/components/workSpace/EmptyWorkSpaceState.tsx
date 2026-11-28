import { CreateWorkSpace } from "./create-workspace";

export function EmptyWorkSpaceState() {
  return (
    <div className="min-h-full flex items-center justify-center flex-col gap-3">
      <h2 className="text-2xl">Welcome to Flowspace</h2>
      <p>
        Your projects and tasks will live inside workspaces. Let us create your
        first one to get started.
      </p>
      <CreateWorkSpace />
    </div>
  );
}
