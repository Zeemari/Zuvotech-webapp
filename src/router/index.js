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
import ComposerPage from "@/views/ComposerPage.vue";
import AddComposer from "@/views/AddComposer.vue";
import EditComposer from "@/views/EditComposer.vue";
import ProfileManagement from "@/views/ProfileManagement.vue";
import PaymentSettings from "@/views/PaymentSettings.vue";
import SupportPage from "@/views/SupportPage.vue";
import LegalPage from "@/views/LegalPage.vue";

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
        path: "/composers",
        name: "Composer",
        component: ComposerPage,
      },
      {
        path: "/composers/add-composer",
        name: "add-composer",
        component: AddComposer,
      },
      {
        path: "/composer/edit-composer",
        name: "edit-composer",
        component: EditComposer,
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
      },
      {
        path: "/settings/profile-management",
        name: "profile-management",
        component: ProfileManagement,
      },
      {
        path: "/settings/payment-settings",
        name: "payment-settings",
        component: PaymentSettings,
      },
      {
        path: "/settings/support",
        name: "support",
        component: SupportPage,
      },
      {
        path: "/settings/legal-information",
        name: "legal-information",
        component: LegalPage,
      }
    ]
  }  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Add navigation guard
router.beforeEach((to, from, next) => {
  if (to.path === '/composer') {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'composer') {
      // Redirect to dashboard if user is a composer
      next('/dashboard');
    } else {
      // Allow access for non-composer users
      next();
    }
  } else {
    // Allow access to all other routes
    next();
  }
});

export default router;
