export interface ErrorsBinding {
  setPrepareStackTraceCallback(
    callback: (globalThis: typeof globalThis, error: Error, trace: unknown[]) => unknown,
  ): void;
  setGetSourceMapErrorSource(
    callback: (fileName: string, lineNumber: number, columnNumber: number) => string | undefined,
  ): void;
  setSourceMapsEnabled(enabled: boolean): void;
  setMaybeCacheGeneratedSourceMap(callback: (content: string) => void): void;
  setEnhanceStackForFatalException(
    beforeInspector: (error: Error) => string,
    afterInspector: (error: Error) => string,
  ): void;
  noSideEffectsToString(value: unknown): string | undefined;
  triggerUncaughtException(error: unknown, fromPromise: boolean): void;
  getErrorSourcePositions(error: unknown): {
    sourceLine: string;
    scriptResourceName: string;
    lineNumber: number;
    startColumn: number;
  } | undefined;
  exitCodes: {
    kNoFailure: number;
    kGenericUserError: number;
    kInternalJSParseError: number;
    kInternalJSEvaluationFailure: number;
    kV8FatalError: number;
    kInvalidFatalExceptionMonkeyPatching: number;
    kExceptionInFatalExceptionHandler: number;
    kInvalidCommandLineArgument: number;
    kBootstrapFailure: number;
    kInvalidCommandLineArgument2: number;
    kUnsettledTopLevelAwait: number;
    kStartupSnapshotFailure: number;
    kProcessTimeout: number;
    kAbort: number;
  };
}
