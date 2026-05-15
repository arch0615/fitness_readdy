import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/home/page";
import Membership from "@/pages/membership/page";
import Login from "@/pages/login/page";
import Register from "@/pages/register/page";
import ClassesPage from "@/pages/classes/page";
import ForgotPassword from "@/pages/forgot-password/page";
import ResetPassword from "@/pages/reset-password/page";
import VerifyEmail from "@/pages/verify-email/page";
import TermsPage from "@/pages/terms/page";
import PrivacyPage from "@/pages/privacy/page";
import CookiesPage from "@/pages/cookies/page";
import Checkout from "@/pages/checkout/page";
import CheckoutSuccess from "@/pages/checkout-success/page";
import CheckoutError from "@/pages/checkout-error/page";
import CheckoutManual from "@/pages/checkout-manual/page";
import Dashboard from "@/pages/dashboard/page";
import ClassDetail from "@/pages/class-detail/page";
import Favorites from "@/pages/favorites/page";
import PlaylistsPage from "@/pages/playlists/page";
import PlaylistDetail from "@/pages/playlist-detail/page";
import Profile from "@/pages/profile/page";
import Subscription from "@/pages/subscription/page";
import AdminDashboard from "@/pages/admin-dashboard/page";
import AdminClasses from "@/pages/admin-classes/page";
import AdminClassNew from "@/pages/admin-class-new/page";
import AdminClassEdit from "@/pages/admin-class-edit/page";
import AdminCategories from "@/pages/admin-categories/page";
import AdminMembers from "@/pages/admin-members/page";
import AdminMemberDetail from "@/pages/admin-member-detail/page";
import AdminSubscriptions from "@/pages/admin-subscriptions/page";
import AdminPayments from "@/pages/admin-payments/page";
import AdminPlans from "@/pages/admin-plans/page";
import AdminConfig from "@/pages/admin-config/page";
import MemberLayout from "@/components/layouts/MemberLayout";
import AdminLayout from "@/components/layouts/AdminLayout";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/membresia",
    element: <Membership />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/registro",
    element: <Register />,
  },
  {
    path: "/recuperar",
    element: <ForgotPassword />,
  },
  {
    path: "/restablecer/:token",
    element: <ResetPassword />,
  },
  {
    path: "/verificar/:token",
    element: <VerifyEmail />,
  },
  {
    path: "/terminos",
    element: <TermsPage />,
  },
  {
    path: "/privacidad",
    element: <PrivacyPage />,
  },
  {
    path: "/cookies",
    element: <CookiesPage />,
  },
  {
    path: "/checkout",
    element: <Checkout />,
  },
  {
    path: "/checkout/exito",
    element: <CheckoutSuccess />,
  },
  {
    path: "/checkout/error",
    element: <CheckoutError />,
  },
  {
    path: "/checkout/manual",
    element: <CheckoutManual />,
  },
  {
    path: "/app",
    element: <MemberLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "clases", element: <ClassesPage /> },
      { path: "clase/:slug", element: <ClassDetail /> },
      { path: "favoritos", element: <Favorites /> },
      { path: "listas", element: <PlaylistsPage /> },
      { path: "listas/:id", element: <PlaylistDetail /> },
      { path: "perfil", element: <Profile /> },
      { path: "suscripcion", element: <Subscription /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "clases", element: <AdminClasses /> },
      { path: "clases/nueva", element: <AdminClassNew /> },
      { path: "clases/:id", element: <AdminClassEdit /> },
      { path: "categorias", element: <AdminCategories /> },
      { path: "miembros", element: <AdminMembers /> },
      { path: "miembros/:id", element: <AdminMemberDetail /> },
      { path: "suscripciones", element: <AdminSubscriptions /> },
      { path: "pagos", element: <AdminPayments /> },
      { path: "planes", element: <AdminPlans /> },
      { path: "configuracion", element: <AdminConfig /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;