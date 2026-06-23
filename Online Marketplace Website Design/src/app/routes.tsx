import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Marketplace } from "./pages/Marketplace";
import { ProductDetails } from "./pages/ProductDetails";
import { Checkout } from "./pages/Checkout";
import { FarmerDashboard } from "./pages/FarmerDashboard";
import { CustomerDashboard } from "./pages/CustomerDashboard";
import { About } from "./pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Marketplace },
      { path: "product/:id", Component: ProductDetails },
      { path: "checkout", Component: Checkout },
      { path: "dashboard/farmer", Component: FarmerDashboard },
      { path: "dashboard/customer", Component: CustomerDashboard },
      { path: "about", Component: About },
    ],
  },
]);
