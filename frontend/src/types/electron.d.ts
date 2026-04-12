export {};

declare global {
    interface Window {
        electronAPI: {
            window: {
                minimize: () => void;
                maximize: () => void;
                close: () => void;
                print: () => void;
            };
            app: {
                getLoginData: () => Promise<any>;
                resetLoginData: (data) => Promise<boolean>;
                checkInternet: () => Promise<boolean>;
            };
        };
    }
}
