declare namespace InternalWasmWebApiBinding {
  class WasmStreamingObject {
    setURL(url: string): void;
    push(chunk: ArrayBufferView | ArrayBuffer): void;
    finish(): void;
    abort(error: unknown): void;
  }
}

export interface WasmWebApiBinding {
  setImplementation(
    callback: (
      streamState: InternalWasmWebApiBinding.WasmStreamingObject,
      source: unknown,
    ) => void,
  ): void;
}
