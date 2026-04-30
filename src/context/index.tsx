import { createContext, useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/utils/use-mobile";
import { useMediaQuery } from "react-responsive";

type DialogContextType = {
  openDialog: (
    content: React.ReactNode,
    title?: string,
    widthContent?: string,
    className?: string
  ) => void;
  closeDialog: () => void;
};

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export const DialogProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogContent, setDialogContent] = useState<React.ReactNode>(null);
  const [dialogTitle, setDialogTitle] = useState<string>("");
  const [className, setDialogClassName] = useState<string>("");
  const [widthContent, setWidthContent] = useState<string>("40rem");
  const isLaptop = useMediaQuery({ maxWidth: 1200 });
  const openDialog = (
    content: React.ReactNode,
    title: string = "",
    widthContent: string = "40rem",
    className: string = ""
  ) => {
    setDialogContent(content);
    setDialogTitle(title);
    setDialogClassName(className);
    setWidthContent(widthContent);
    setIsOpen(true);
  };

  const closeDialog = () => {
    setIsOpen(false);
  };
  const isMobile = useIsMobile();

  return (
    <DialogContext.Provider value={{ openDialog, closeDialog }}>
      {children}

      {!isMobile ? (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent
            className={`bg-[#1d1d1a] rounded-2xl border-[#282929] ${className}`}
            style={{
              maxWidth: !isLaptop ? widthContent : "80%",
            }}
          >
            {dialogTitle && (
              <DialogHeader>
                <DialogTitle className="text-center font-normal text-white text-lg text-clip tracking-wider">
                  {dialogTitle}
                </DialogTitle>
              </DialogHeader>
            )}
            {dialogContent}
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer open={isOpen} onOpenChange={setIsOpen}>
          <DrawerContent
            className={`bg-[#1d1d1a] border-[#282929] px-4 pb-4 ${className}`}
          >
            {dialogTitle && (
              <div className="mx-auto w-full max-w-sm">
                <DrawerHeader>
                  <DrawerTitle className="text-center font-medium text-white">
                    {dialogTitle}
                  </DrawerTitle>
                </DrawerHeader>
              </div>
            )}
            {dialogContent}
          </DrawerContent>
        </Drawer>
      )}
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("useDialog must be used within a DialogProvider");
  }
  return context;
};
