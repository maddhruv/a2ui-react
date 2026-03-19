"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { A2UIComponent, TabsComponent } from "a2ui-kit/schema";
import { A2UIComponentRenderer } from "a2ui-kit/react";

export function A2UITabs({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const tabs = component as TabsComponent;
  const defaultValue = `tab-${tabs.defaultTab ?? 0}`;

  return (
    <Tabs defaultValue={defaultValue}>
      <TabsList>
        {tabs.tabs.map((tab, index) => (
          <TabsTrigger key={`tab-${index}`} value={`tab-${index}`}>
            {typeof tab.label === "string" ? tab.label : `Tab ${index + 1}`}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.tabs.map((tab, index) => (
        <TabsContent key={`tab-${index}`} value={`tab-${index}`} className="mt-4">
          <A2UIComponentRenderer componentId={tab.child} surfaceId={surfaceId} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
