import { Button } from "../ui/button";
import { DialogTrigger } from "../ui/dialog";

export function EmptyWorkSpaceState() {
  return (
    <div className="min-h-full flex items-center justify-center flex-col gap-3">
      <h2 className="text-2xl">Welcome to Flowspace</h2>
      <p>
        Your projects and tasks will live inside workspaces. Let us create your
        first one to get started.
      </p>
      <DialogTrigger render={<Button>Create your first workspace</Button>} />
    </div>
  );
}
