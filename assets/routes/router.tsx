import React, { Suspense, lazy } from 'react';
import { Outlet, RouteObject, createBrowserRouter, useLocation } from 'react-router';
import App from "../App";
import MainLayout from "../layouts/main-layout";
import PageLoader from "../loading/PageLoader";
import paths from "./paths";
import Page404 from '../pages/errors/Page404';

const Analytics = lazy(() => import('pages/dashboard/Analytics'));
const Starter = lazy(() => import('pages/others/Starter'));
const ActivitiesList = lazy(() => import('pages/activities/ActivitiesList'));
const ImportData = lazy(() => import('pages/import/ImportData'));

export const SuspenseOutlet = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<PageLoader />}>
            <Outlet />
        </Suspense>
    );
};

export const routes: RouteObject[] = [
    {
        element: <App />,
        children: [
            {
                path: '/',
                element: (
                    <MainLayout>
                        <SuspenseOutlet />
                    </MainLayout>
                ),
                children: [
                    {
                        index: true,
                        element: <Analytics />,
                    },
                    {
                        path: paths.starter,
                        element: <Starter />,
                    },
                    {
                        path: paths.activities,
                        element: <ActivitiesList />,
                    },
                    {
                        path: paths.import,
                        element: <ImportData />,
                    },
                ]
            },
            {
                path: paths['404'],
                element: <Page404 />,
            },
            {
                path: '*',
                element: <Page404 />,
            },
        ]

    }
]

const router = createBrowserRouter(routes, {
    basename: '/',
});
export default router;
