/**
 * Orchestrates dispatching parsed A2UI messages to the correct handlers.
 */

import type { A2UIMessage } from "../schema";
import { DataStore } from "./data-store";
import { SurfaceManager } from "./surface-manager";
import { parseJSONLStream } from "../stream";

export class MessageProcessor {
  constructor(
    private surfaceManager: SurfaceManager,
    private dataStore: DataStore
  ) {}

  process(message: A2UIMessage): void {
    if (message.createSurface) {
      this.surfaceManager.createSurface(message.createSurface);
      this.dataStore.createSurface(message.createSurface.surfaceId);
    }

    if (message.updateComponents) {
      this.surfaceManager.updateComponents(
        message.updateComponents.surfaceId,
        message.updateComponents.components
      );
    }

    if (message.updateDataModel) {
      const { surfaceId, path, value } = message.updateDataModel;
      if (message.updateDataModel.delete) {
        this.dataStore.applyDelete(surfaceId, path);
      } else {
        this.dataStore.applyUpdate(surfaceId, path, value);
      }
    }

    if (message.deleteSurface) {
      this.surfaceManager.deleteSurface(message.deleteSurface.surfaceId);
      this.dataStore.deleteSurface(message.deleteSurface.surfaceId);
    }
  }

  processAll(messages: A2UIMessage[]): void {
    for (const message of messages) {
      this.process(message);
    }
  }

  async processStream(response: Response): Promise<void> {
    if (!response.body) {
      throw new Error("Response has no body to stream");
    }
    const reader = response.body.getReader();
    for await (const message of parseJSONLStream(reader)) {
      this.process(message);
    }
  }
}
