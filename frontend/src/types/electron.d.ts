export {};

declare global {
  interface Window {
    electronAPI: {
      window: {
        minimize: () => void;
        maximize: () => void;
        close: () => void;
        isMaximized: () => Promise<boolean>;
      };
      app: {
        saveAppData: () => Promise<void>;
      };
    };
  }
}