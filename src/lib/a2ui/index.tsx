// A2UI React Renderer - Demo App Entry Point
// Re-exports from a2ui-kit package + registers shadcn component implementations

"use client";

// Re-export everything from the package
export * from "a2ui-kit/schema";
export * from "a2ui-kit/core";
export {
  useA2UIContext,
  useA2UI,
  useSurface,
  useDataBinding,
  useAction,
  A2UISurface,
  A2UIComponentRenderer,
  createRegistry,
} from "a2ui-kit/react";
export type { ComponentRenderer, ComponentRegistry } from "a2ui-kit/react";
export { parseJSONLStream } from "a2ui-kit/stream";

// Shadcn component implementations (demo app only)
import { A2UIText } from "./components/text";
import { A2UIImage } from "./components/image";
import { A2UIIcon } from "./components/icon";
import { A2UIButton } from "./components/button";
import { A2UITextField } from "./components/text-field";
import { A2UICheckBox } from "./components/checkbox";
import { A2UIChoicePicker } from "./components/choice-picker";
import { A2UISlider } from "./components/slider";
import { A2UIDateTimeInput } from "./components/date-time-input";
import { A2UIRow } from "./components/row";
import { A2UIColumn } from "./components/column";
import { A2UIList } from "./components/list";
import { A2UICard } from "./components/card";
import { A2UITabs } from "./components/tabs";
import { A2UIModal } from "./components/modal";
import { A2UIDivider } from "./components/divider";
import { A2UIVideo } from "./components/video";
import { A2UIAudioPlayer } from "./components/audio-player";

import type { A2UIComponentType } from "a2ui-kit/schema";
import type { ComponentRenderer } from "a2ui-kit/react";

export const defaultComponents: Partial<
  Record<A2UIComponentType, ComponentRenderer>
> = {
  Text: A2UIText,
  Image: A2UIImage,
  Icon: A2UIIcon,
  Button: A2UIButton,
  TextField: A2UITextField,
  CheckBox: A2UICheckBox,
  ChoicePicker: A2UIChoicePicker,
  Slider: A2UISlider,
  DateTimeInput: A2UIDateTimeInput,
  Row: A2UIRow,
  Column: A2UIColumn,
  List: A2UIList,
  Card: A2UICard,
  Tabs: A2UITabs,
  Modal: A2UIModal,
  Divider: A2UIDivider,
  Video: A2UIVideo,
  AudioPlayer: A2UIAudioPlayer,
};

// Wrapped provider that includes default shadcn components
import React from "react";
import { A2UIProvider as BaseA2UIProvider } from "a2ui-kit/react";
import type { ResolvedActionEvent } from "a2ui-kit/schema";

interface A2UIProviderProps {
  children: React.ReactNode;
  onAction?: (event: ResolvedActionEvent) => Promise<Response | void> | void;
  registryOverrides?: Partial<Record<A2UIComponentType, ComponentRenderer>>;
}

export function A2UIProvider({
  children,
  onAction,
  registryOverrides,
}: A2UIProviderProps) {
  return (
    <BaseA2UIProvider
      onAction={onAction}
      registryOverrides={{ ...defaultComponents, ...registryOverrides }}
    >
      {children}
    </BaseA2UIProvider>
  );
}
