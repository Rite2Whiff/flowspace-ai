import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useWorkSpace from "@/context/workSpaceContext";
import { workSpaceSchema } from "@/lib/schemas/workSpaceSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

export function CreateWorkSpace() {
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
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button>Create Your First Workspace</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={form.handleSubmit(submitForm)}>
          <DialogHeader>
            <DialogTitle>Create Workspace</DialogTitle>
          </DialogHeader>
          <FieldGroup className="mt-5">
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...form.register("title")} />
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
