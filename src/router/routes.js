// src/router/routes.js

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') },
      { path: '/setup', component: () => import('pages/RestaurantSetup.vue') },
      { path: '/items', component: () => import('pages/AllItemsPage.vue') },
      { path: '/orders', component: () => import('pages/OrderPage.vue') },
      // Invoice Page রাউট এখানে যোগ করা হয়েছে:
      { path: '/invoice', component: () => import('pages/InvoicePage.vue') } 
    ]
  }
]

export default routes