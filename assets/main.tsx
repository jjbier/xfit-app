import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router';
import router from './routes/router';
import SettingsProvider from "./providers/SettingsProvider";
import ThemeProvider from "./providers/ThemeProvider";
import BreakpointsProvider from "./providers/BreakpointsProvider";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <SettingsProvider>
            <ThemeProvider>
                <BreakpointsProvider>
                    <RouterProvider router={router} />
                </BreakpointsProvider>
            </ThemeProvider>
        </SettingsProvider>
    </StrictMode>,
);
