import { createRouter, createWebHistory } from 'vue-router';
import { useUserStore } from '../stores/user';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import HomeView from '../views/HomeView.vue';
import BusinessListView from '../views/BusinessListView.vue';
import BusinessInfoView from '../views/BusinessInfoView.vue';
import CartView from '../views/CartView.vue';
import OrdersView from '../views/OrdersView.vue';
import PaymentView from '../views/PaymentView.vue';
import UserAddressView from '../views/UserAddressView.vue';
import AddUserAddressView from '../views/AddUserAddressView.vue';
import EditUserAddressView from '../views/EditUserAddressView.vue';
import OrderListView from '../views/OrderListView.vue';
import ProfileView from '../views/ProfileView.vue';
import FavoritesView from '../views/FavoritesView.vue';
import HelperPage from '../views/HelperPage.vue';

import FootprintsView from '../views/FootprintsView.vue';
import EditProfileView from '../views/EditProfileView.vue';

const routes = [
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/', component: HomeView, meta: { requiresAuth: true } },
  { path: '/businessList', component: BusinessListView, meta: { requiresAuth: true } },
  { path: '/businessInfo/:businessId', component: BusinessInfoView, meta: { requiresAuth: true } },
  { path: '/cart', component: CartView, meta: { requiresAuth: true } },
  { path: '/orders', component: OrdersView, meta: { requiresAuth: true } },
  { path: '/payment/:orderId', component: PaymentView, meta: { requiresAuth: true } },
  { path: '/userAddress', component: UserAddressView, meta: { requiresAuth: true } },
  { path: '/addUserAddress', component: AddUserAddressView, meta: { requiresAuth: true } },
  { path: '/editUserAddress/:addressId', component: EditUserAddressView, meta: { requiresAuth: true } },
  { path: '/orderList', component: OrderListView, meta: { requiresAuth: true } },
  { path: '/profile', component: ProfileView, meta: { requiresAuth: true } },
  { path: '/editProfile', component: EditProfileView, meta: { requiresAuth: true } },
  { path: '/favorites', component: FavoritesView, meta: { requiresAuth: true } },
  { path: '/footprints', component: FootprintsView, meta: { requiresAuth: true } },
  { path: '/helper', component: HelperPage, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const userStore = useUserStore();
  if (to.meta.requiresAuth && !userStore.isLoggedIn) return '/login';
  return true;
});

export default router;
