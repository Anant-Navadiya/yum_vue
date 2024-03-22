import { useRoute } from 'vue-router';
const route = useRoute();

const authRoutes = [
    {
        path: '/login',
        name: 'auth.login',
        meta: {
            title: ' Login | Yum - Multipurpose Food Tailwind CSS Template '
        },
        component: () => import('@/views/auth/login/index.vue'),
    },
    {
        path: '/register',
        name: 'auth.register',
        meta: {
            title: ' Register | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/auth/register/index.vue'),
    },
    {
        path: '/logout',
        name: 'auth.logout',
        meta: {
            title: ' Logout | Yum - Multipurpose Food Tailwind CSS Template '
        },
        component: () => import('@/views/auth/logout/index.vue'),
    },
    {
        path: '/forgot-password',
        name: 'auth.forgot-password',
        meta: {
            title: ' Recover password | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/auth/forgot-password/index.vue'),
    },
    {
        path: '/reset-password',
        name: 'auth.reset-password',
        meta: {
            title: ' Reset password | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/auth/reset-password/index.vue'),
    },
]


const landingRoutes = [
    {
        path: '/',
        name: 'landing',
        meta: {
            title: 'Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/index.vue'),
    },
];


const clientRoutes = [
    {
        path: "/home",
        name: "client.home",
        meta: {
            title: 'Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import("@/views/client/home/index.vue")
    },
    {
        path: '/dishes/grid',
        name: 'dishes.grid',
        meta: {
            title: 'Dishes | Multipurpose Food Tailwind CSS Template '
        },
        component: () => import("@/views/client/dishes/grid/index.vue")
    },
    {
        path: '/dishes',
        name: 'dishes.index',
        meta: {
            title: 'Yum | Dishes'
        },
        component: () => import("@/views/client/dishes/index.vue")
    },
    {
        path: '/dishes/:id',
        name: 'dishes.show',
        meta: {
            title: ' | Multipurpose Food Tailwind CSS Template '
        },
        component: () => import("@/views/client/dishes/show/index.vue")
    },
    {
        path: '/cart',
        name: 'client.cart',
        meta: {
            authRequired: true,
            title: 'Yum | Dishes - Cart '
        },
        component: () => import("@/views/client/cart/index.vue")
    },
    {
        path: '/wishlist',
        name: 'client.wishlist',
        meta: {
            authRequired: true,
            title: 'Wishlist | Dishes - Wishlist'
        },
        component: () => import("@/views/client/wishlist/index.vue")
    },
    {
        path: '/checkout',
        name: 'client.checkout',
        meta: {
            authRequired: true,
            title: 'Yum | Dishes - checkout'
        },
        component: () => import("@/views/client/checkout/index.vue")
    },
    {
        path: '/contact-us',
        name: 'client.contact',
        meta: {
            title: 'Yum | Dishes - Contact Us'
        },
        component: () => import("@/views/client/contact/index.vue")
    },
    {
        path: '/faqs',
        name: 'client.faqs',
        meta: {
            title: 'Yum | Dishes - Faqs'
        },
        component: () => import("@/views/client/faqs/index.vue")
    },
    {
        path: '/not-found',
        name: 'not-found',
        meta: {
            title: 'Yum | Dishes - Not Found'
        },
        component: () => import("@/views/not-found.vue")
    },
]

const adminRoutes = [

    {
        path: '/admin/dashboard',
        name: 'admin.dashboard',
        meta: {
            authRequired: true,
            title: ' Dashboard | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/admin/dashboard/index.vue')
    },
    {
        path: '/admin/manage',
        name: 'admin.manage',
        meta: {
            authRequired: true,
            title: ' Manage | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/admin/manage/index.vue')
    },

    {
        path: '/admin/orders',
        name: 'admin.orders',
        meta: { authRequired: true },
        children: [
            {
                path: '/admin/orders/',
                name: 'admin.orders.index',
                meta: {
                    title: 'Yum | Admin - Orders'
                },
                component: () => import('@/views/admin/orders/index.vue')
            },
            {
                path: '/admin/orders/:id',
                name: 'admin.orders.show',
                meta: {
                    title: 'Yum | Admin '
                },
                component: () => import('@/views/admin/orders/show/index.vue')
            },
        ]
    },
    {
        path: '/admin/customers',
        name: 'admin.customers',
        meta: { authRequired: true },
        children: [
            {
                path: '/admin/customers/',
                name: 'admin.customers.index',
                meta: {
                    title: 'Yum | Customers'
                },
                component: () => import('@/views/admin/customers/index.vue')
            },
            {
                path: '/admin/customers/:id',
                name: 'admin.customers.show',
                meta: {
                    title: 'Yum | Customers - Show'
                },
                component: () => import('@/views/admin/customers/show/index.vue')
            },
            {
                path: '/admin/customers/create',
                name: 'admin.customers.create',
                meta: {
                    title: 'Yum | Customers - Create'
                },
                component: () => import('@/views/admin/customers/create/index.vue')
            },
            {
                path: '/admin/customers/:id/edit',
                name: 'admin.customers.edit',
                meta: {
                    title: 'Yum | Customers - Edit'
                },
                component: () => import('@/views/admin/customers/edit/index.vue')
            },
        ]
    },

    {
        path: '/admin/restaurants',
        name: 'admin.restaurants',
        meta: { authRequired: true },
        children: [
            {
                path: '/admin/restaurants/',
                name: 'admin.restaurants.index',
                meta: {
                    title: 'Restaurants List | Yum - Multipurpose Food Tailwind CSS Template '
                },
                component: () => import('@/views/admin/restaurants/index.vue')
            },
            {
                path: '/admin/restaurants/:id',
                name: 'admin.restaurants.show',
                meta: {
                    title: 'Yum | Restaurant'
                },
                component: () => import('@/views/admin/restaurants/show/index.vue')
            },
            {
                path: '/admin/restaurants/create',
                name: 'admin.restaurants.create',
                meta: {
                    title: 'Yum | Restaurant - Create'
                },
                component: () => import('@/views/admin/restaurants/create/index.vue')
            },
            {
                path: '/admin/restaurants/:id/edit',
                name: 'admin.restaurants.edit',
                meta: {
                    title: 'Yum | Restaurant - Edit'
                },
                component: () => import('@/views/admin/restaurants/edit/index.vue')
            },
        ]
    },

    {
        path: '/admin/dishes',
        name: 'admin.dishes',
        meta: { authRequired: true },
        children: [
            {
                path: '/admin/dishes/',
                name: 'admin.dishes.index',
                meta: {
                    title: 'Yum | Dishes'
                },
                component: () => import('@/views/admin/dishes/index.vue')
            },
            {
                path: '/admin/dishes/:id',
                name: 'admin.dishes.show',
                meta: {
                    title: 'Yum | Dishes '
                },
                component: () => import('@/views/admin/dishes/show/index.vue')
            },
            {
                path: '/admin/dishes/create',
                name: 'admin.dishes.create',
                meta: {
                    title: 'Yum | Dishes Create'
                },
                component: () => import('@/views/admin/dishes/create/index.vue')
            },
            {
                path: '/admin/dishes/:id/edit',
                name: 'admin.dishes.edit',
                meta: {
                    title: 'Yum | Dishes '
                },
                component: () => import('@/views/admin/dishes/edit/index.vue')
            },
        ]
    },
    {
        path: '/admin/sellers',
        name: 'admin.sellers',
        meta: { authRequired: true },
        children: [
            {
                path: '/admin/sellers/index',
                name: 'admin.sellers.index',
                meta: {
                    title: 'Yum | Seller'
                },
                component: () => import('@/views/admin/sellers/index.vue')
            },
            {
                path: '/admin/sellers/:id',
                name: 'admin.sellers.show',
                meta: {
                    title: 'Yum | Seller '
                },
                component: () => import('@/views/admin/sellers/show/index.vue')
            },
            {
                path: '/admin/sellers/create',
                name: 'admin.sellers.create',
                meta: { title: 'Yum | Seller - Create' },
                component: () => import('@/views/admin/sellers/create/index.vue')
            },
            {
                path: '/admin/sellers/:id/edit',
                name: 'admin.sellers.edit',
                meta: {
                    title: 'Yum | Seller'
                },
                component: () => import('@/views/admin/sellers/edit/index.vue')
            },
        ]
    },

    {
        path: '/admin/wallet',
        name: 'admin.wallet',
        meta: {
            authRequired: true,
            title: ' Wallet | Yum - Multipurpose Food Tailwind CSS Template'
        },
        component: () => import('@/views/admin/wallet/index.vue')
    },

    {
        path: '/admin/profile',
        name: 'admin.profile',
        meta: {
            authRequired: true,
            title: 'Yum | Profile'
        },
        component: () => import('@/views/admin/profile/index.vue')
    },
]

export const allRoute = [...authRoutes, ...landingRoutes, ...clientRoutes, ...adminRoutes]