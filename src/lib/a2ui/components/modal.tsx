"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { A2UIComponent, ModalComponent } from "a2ui-kit/schema";
import { useDataBinding, A2UIComponentRenderer } from "a2ui-kit/react";

export function A2UIModal({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const modal = component as ModalComponent;
  const [title] = useDataBinding<string>(surfaceId, modal.title ?? "");
  const [description] = useDataBinding<string>(surfaceId, modal.description ?? "");

  return (
    <Dialog>
      <DialogTrigger
        render={
          <div>
            <A2UIComponentRenderer componentId={modal.trigger} surfaceId={surfaceId} />
          </div>
        }
      />
      <DialogContent>
        {(title || description) && (
          <DialogHeader>
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
        )}
        <A2UIComponentRenderer componentId={modal.content} surfaceId={surfaceId} />
      </DialogContent>
    </Dialog>
  );
}
