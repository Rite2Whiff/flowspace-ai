import { Loading } from "@/components/loading";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { useLoading } from "@/context/loadingContext";
import useWorkSpace from "@/context/workSpaceContext";
import { workSpaceSchema } from "@/lib/schemas/workSpaceSchema";
import { Input } from "@base-ui/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseDialog } from "@/context/dialogContext";

export default function CreateWorkSpace({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading } = useLoading();
  const { open, setOpen } = UseDialog();
  const router = useRouter();
  const { createWorkSpace } = useWorkSpace();
  const form = useForm<z.infer<typeof workSpaceSchema>>({
    resolver: zodResolver(workSpaceSchema),
    defaultValues: {
      title: "Software Design",
    },
  });

  async function submitForm(data: z.infer<typeof workSpaceSchema>) {
    const response = await createWorkSpace(data.title);
    console.log(response);
    setOpen(false);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {loading && <Loading />}
      <div className={loading ? "hidden" : "block"}>{children}</div>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={form.handleSubmit(submitForm)}>
          <DialogHeader>
            <DialogTitle>Create Workspace</DialogTitle>
          </DialogHeader>
          <FieldGroup className="mt-5">
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input id="title" className={"p-2"} {...form.register("title")} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Create Workspace</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
