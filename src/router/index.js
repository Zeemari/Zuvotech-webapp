import { createRouter, createWebHistory } from "vue-router";
import SignUp from "@/auth/SignUp.vue";
import SignIn from "@/auth/SignIn.vue";
import SignUpLayout from "@/layout/SignUpLayout.vue";
import SignInLayout from "@/layout/SignInLayout.vue";
import ForgotPasswordLayout from "@/layout/ForgotPasswordLayout.vue";
import ForgotPassword from "@/auth/ForgotPassword.vue";
import DashboardPage from "@/views/DashboardPage.vue";
import DashboardLayout from "@/layout/DashboardLayout.vue";
import CataloguePage from "@/views/CataloguePage.vue";
import AnalyticsPage from "@/views/AnalyticsPage.vue";
import AddCatalogue from "@/views/AddCatalogue.vue";
import NotificationPage from "@/views/NotificationPage.vue";
import SettingsPage from "@/views/SettingsPage.vue";
import WalletPage from "@/views/WalletPage.vue";
import EditCatalogue from "@/views/EditCatalogue.vue";

const routes = [
  {
    path: "/",
    redirect: "/auth/sign-up",
  },
  {
    path: "/auth",
    component: SignUpLayout,
    children: [
      {
        path: "sign-up",
        name: "register",
        component: SignUp,
      },
    ],
  },
  {
    path: "/auth",
    component: SignInLayout,
    children: [
      {
        path: "sign-in",
        name: "login",
        component: SignIn,
      },
    ],
  },
  {
    path: "/auth",
    component: ForgotPasswordLayout,
    children: [
      {
        path: "forgot-password",
        name: "forgot-password",
        component: ForgotPassword,
      },
    ],
  },
  {
    path: "/dashboard",
    component: DashboardLayout,
    children: [
      {
        path: "",
        name: "dashboard",
        component: DashboardPage,
      },
      {
        path: "/catalogue",
        name: "catalogue",
        component: CataloguePage,
      },
      {
        path: "/catalogue/add-catalogue",
        name: "add-catalogue",
        component: AddCatalogue,
      },
      {
        path: "/catalogue/edit-catalogue",
        name: "edit-catalogue",
        component: EditCatalogue,
      },
      {
        path: "/analytics",
        name: "analytics",
        component: AnalyticsPage,
      },
      {
        path: "/wallet",
        name: "wallet",
        component: WalletPage,
      },
      {
        path: "/notifications",
        name: "notifications",
        component: NotificationPage,
      },
      {
        path: "/settings",
        name: "settings",
        component: SettingsPage,
      }
    ]
  }  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
