
import { createBrowserRouter } from 'react-router';

import { AuthLayout } from './layouts/AuthLayout.js';
import { RequireAuth } from './RequireAuth.js';
import { NotFoundPage } from './NotFoundPage.js';

import { LoginPage } from '../features/auth/LoginPage.js';
import { RegisterPage } from '../features/auth/RegisterPage.js';
import { CheckEmailPage } from '../features/auth/CheckEmailPage.js';
import { VerifyEmailPage } from '../features/auth/VerifyEmailPage.js';

import { DiscoverPage } from '../features/discover/DiscoverPage.js';
import { SearchPage } from '../features/discover/SearchPage.js';

import { MyProfilePage } from '../features/profile/MyProfilePage.js';
import { EditProfilePage } from '../features/profile/EditProfilePage.js';

import { MyPlansPage } from '../features/plans/MyPlansPage.js';

import { CreateActivityPage } from '../features/activities/CreateActivityPage.js';
import { ActivityDetailPage } from '../features/activities/ActivityDetailPage.js';
import { EditActivityPage } from '../features/activities/EditActivityPage.js';
import { JoinSuccessPage } from '../features/activities/JoinSuccessPage.js';
import { ActivityFullPage } from '../features/activities/ActivityFullPage.js';

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/register/check-email', element: <CheckEmailPage /> },
      { path: '/verify-email', element: <VerifyEmailPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      { path: '/', element: <DiscoverPage /> },
      { path: '/search', element: <SearchPage /> },
      { path: '/plans', element: <MyPlansPage /> },
      { path: '/profile', element: <MyProfilePage /> },
      { path: '/profile/edit', element: <EditProfilePage /> },
      { path: '/activities/new', element: <CreateActivityPage /> },
      { path: '/activities/:id', element: <ActivityDetailPage /> },
      { path: '/activities/:id/edit', element: <EditActivityPage /> },
      { path: '/activities/:id/joined', element: <JoinSuccessPage /> },
      { path: '/activities/:id/full', element: <ActivityFullPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
