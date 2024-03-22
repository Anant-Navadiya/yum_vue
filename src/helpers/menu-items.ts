import {
    HotelIcon,
    LayoutGridIcon,
    ListOrderedIcon,
    Settings2Icon,
    SoupIcon,
    UserCogIcon,
    UsersIcon,
    WalletIcon
} from 'lucide-vue-next'
import type {AdminMenuItemType, MenuItemType} from "@/types/menu";

const clientMenuItems: MenuItemType[] = [
    {
        key: 'home-page',
        label: 'Home',
        name: 'client.home',
        isTitle: true,
    },
    {
        key: 'dish',
        label: 'Dishes',
        isTitle: true,
        children: [
            {
                key: 'dish-grid',
                label: 'Dishes Grid',
                name: 'dishes.grid',
                parentKey: 'dish',
            },
            {
                key: 'dish-list',
                label: 'Dishes List',
                name: 'dishes.index',
                parentKey: 'dish',
            },
            {
                key: 'dish-details',
                label: 'Dish Details',
                name: 'dishes.show',
                params: {id: 1001},
                parentKey: 'dish',
            },
        ],
    },
    {
        key: 'user-pages',
        label: 'Pages',
        isTitle: true,
        children: [
            {
                key: 'user-pages-account-cart',
                label: 'Cart',
                name: 'client.cart',
                parentKey: 'user-pages',
            },
            {
                key: 'user-pages-account-wishlist',
                label: 'Wishlist',
                name: 'client.wishlist',
                parentKey: 'user-pages',
            },
            {
                key: 'user-pages-checkout',
                label: 'Checkout',
                name: 'client.checkout',
                parentKey: 'user-pages',
            },
            {
                key: 'user-pages-faqs',
                label: 'FAQ',
                name: 'client.faqs',
                parentKey: 'user-pages',
            },
            {
                key: 'user-pages-contact-us',
                label: 'Contact Us',
                name: 'client.contact',
                parentKey: 'user-pages',
            },
            {
                key: 'user-pages-not-found',
                label: 'Error 404',
                name: 'not-found',
                parentKey: 'user-pages',
            },
            {
                key: 'auth-login',
                label: 'Login',
                name: 'auth.login',
                parentKey: 'user-pages',
            },
            {
                key: 'auth-register',
                label: 'Register',
                name: 'auth.register',
                parentKey: 'user-pages',
            },
            {
                key: 'auth-forgot-password',
                label: 'Forgot Password',
                name: 'auth.forgot-password',
                parentKey: 'user-pages',
            },
            {
                key: 'auth-reset-password',
                label: 'Reset Password',
                name: 'auth.reset-password',
                parentKey: 'user-pages',
            },
            {
                key: 'auth-logout',
                label: 'Logout',
                name: 'auth.logout',
                parentKey: 'user-pages',
            },
        ],
    },
    {
        key: 'admin-dashboard',
        label: 'Admin',
        name: 'admin.dashboard',
        isTitle: true,
    },
]

const megaMenuItem: MenuItemType = {
    key: 'mega-menu',
    label: 'Mega Menu',
    isTitle: true,
    isMega: true,
    children: [
        {
            key: 'mega-menu-1',
            label: 'Mega Menu',
            name: 'client.home',
            parentKey: 'mega-menu',
        },
    ],
}

const addMegaMenu = () => {
    const menuItems = [...clientMenuItems]
    menuItems.splice(2, 0, megaMenuItem)
    return menuItems
}

type FooterLink = {
    [title: string]: {
        name: string
        link?: string
    }[]
}

export const HORIZONTAL_MENU_ITEMS: MenuItemType[] = addMegaMenu()

export const CLIENT_VERTICAL_MENU_ITEMS: Omit<MenuItemType, 'isMega'>[] = clientMenuItems

export const ADMIN_VERTICAL_MENU_ITEMS: AdminMenuItemType[] = [
    {
        key: 'dashboard-page',
        label: 'Dashboard',
        icon: LayoutGridIcon,
        name: 'admin.dashboard',
        isTitle: true,
    },
    {
        key: 'manage-page',
        label: 'Manage',
        icon: Settings2Icon,
        name: 'admin.manage',
        isTitle: true,
    },
    {
        key: 'orders',
        label: 'Orders',
        icon: ListOrderedIcon,
        isTitle: true,
        children: [
            {
                key: 'orders-list',
                label: 'Orders List',
                name: 'admin.orders.index',
                parentKey: 'orders',
            },
            {
                key: 'orders-details',
                label: 'Order Details',
                name: 'admin.orders.show',
                params: {id: '9f36ca'},
                parentKey: 'orders',
            },
        ],
    },
    {
        key: 'customers',
        label: 'Customers',
        icon: UsersIcon,
        isTitle: true,
        children: [
            {
                key: 'customers-list',
                label: 'Customers List',
                name: 'admin.customers.index',
                parentKey: 'customers',
            },
            {
                key: 'customers-details',
                label: 'Customer Details',
                name: 'admin.customers.show',
                params: {id: 701},
                parentKey: 'customers',
            },
            {
                key: 'customers-add',
                label: 'Add Customer',
                name: 'admin.customers.create',
                parentKey: 'customers',
            },
            {
                key: 'customers-edit',
                label: 'Edit Customer',
                name: 'admin.customers.edit',
                params: {id: 701},
                parentKey: 'customers',
            },
        ],
    },
    {
        key: 'restaurants',
        label: 'Restaurants',
        icon: HotelIcon,
        isTitle: true,
        children: [
            {
                key: 'restaurants-list',
                label: 'Restaurants List',
                name: 'admin.restaurants.index',
                parentKey: 'restaurants',
            },
            {
                key: 'restaurants-details',
                label: 'Restaurant Details',
                name: 'admin.restaurants.show',
                params: {id: 901},
                parentKey: 'restaurants',
            },
            {
                key: 'restaurants-add',
                label: 'Add Restaurant',
                name: 'admin.restaurants.create',
                parentKey: 'restaurants',
            },
            {
                key: 'restaurants-edit',
                label: 'Edit Restaurant',
                name: 'admin.restaurants.edit',
                params: {id: 901},
                parentKey: 'restaurants',
            },
        ],
    },
    {
        key: 'dishes',
        label: 'Dishes',
        icon: SoupIcon,
        isTitle: true,
        children: [
            {
                key: 'dishes-list',
                label: 'Dishes List',
                name: 'admin.dishes.index',
                parentKey: 'dishes',
            },
            {
                key: 'dishes-details',
                label: 'Dish Details',
                name: 'admin.dishes.show',
                params: {id: 1001},
                parentKey: 'dishes',
            },
            {
                key: 'dishes-add',
                label: 'Add Dish',
                name: 'admin.dishes.create',
                parentKey: 'dishes',
            },
            {
                key: 'dishes-edit',
                label: 'Edit Dish',
                name: 'admin.dishes.edit',
                params: {id: 1001},
                parentKey: 'dishes',
            },
        ],
    },
    {
        key: 'sellers',
        label: 'Sellers',
        icon: UserCogIcon,
        isTitle: true,
        children: [
            {
                key: 'sellers-list',
                label: 'Sellers List',
                name: 'admin.sellers.index',
                parentKey: 'sellers',
            },
            {
                key: 'sellers-details',
                label: 'Seller Details',
                name: 'admin.sellers.show',
                params: {id: 701},
                parentKey: 'sellers',
            },
            {
                key: 'sellers-add',
                label: 'Add Seller',
                name: 'admin.sellers.create',
                parentKey: 'sellers',
            },
            {
                key: 'sellers-edit',
                label: 'Edit Seller',
                name: 'admin.sellers.edit',
                params: {id: 701},
                parentKey: 'sellers',
            },
        ],
    },
    {
        key: 'wallet-page',
        label: 'Wallet',
        icon: WalletIcon,
        name: 'admin.wallet',
        isTitle: true,
    },
]

export const FOOTER_LINKS: FooterLink = {
    About: [{name: 'About Us'}, {name: 'Features'}, {name: 'News'}, {name: 'Careers'}, {name: 'Services'}],
    Company: [{name: 'Our Team'}, {name: 'Partner with Us'}, {name: 'FAQs'}, {name: 'Blog'}],
    Support: [
        {name: 'About'},
        {name: 'Support Center'},
        {name: 'Feedback'},
        {name: 'Contact Us', link: 'client.contact'},
        {name: 'Accessibility'},
    ],
}
