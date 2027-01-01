"use client";
import { createContext, useContext, useState } from "react";

type DialogContext = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const DialogContext = createContext<DialogContext | null>(null);

export function DialogContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

export function UseDialog() {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(
      "Use Dialog must be used withtin the DialogContextProvider",
    );
  }

  return context;
}
