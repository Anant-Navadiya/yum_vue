import {
    bunDemoImg,
    cssDemoImg,
    demo10Img,
    demo1Img,
    demo2Img,
    demo3Img,
    demo4Img,
    demo5Img,
    demo6Img,
    demo7Img,
    demo8Img,
    demo9Img,
    demoAdmin12Img,
    demoAdmin13Img,
    demoAdmin14Img, demoAdmin15Img,
    demoAdmin16Img, demoAdmin17Img,
    demoAdmin19Img,
    demoAdmin1Img,
    demoAdmin21Img,
    demoAdmin2Img, demoAdmin3Img, demoAdmin4Img,
    demoAdmin5Img, demoAdmin6Img,
    demoAdmin7Img, demoAdmin8Img,
    demoAdmin9Img,
    demoAdminImg,
    demoForgotPasswordImg,
    demoLoginImg,
    demoRegisterImg,
    demoResetPasswordImg,
    htmlDemoImg,
    javascriptDemoImg,
    reactDemoImg,
    tailwindcssDemoImg,
    typescriptDemoImg,
    vitejsDemoImg
} from '@/helpers/images'

import type {FeatureType, FrameworkType, LandingDemoType} from '@/types/landing'

import {
    AirplayIcon,
    CircuitBoardIcon,
    FeatherIcon,
    FigmaIcon,
    FileTextIcon,
    Globe2Icon,
    MoveIcon,
    PackageIcon,
    StarIcon,
    User2
} from 'lucide-vue-next'

export const frameworksData: FrameworkType[] = [
    {
        name: 'Tailwindcss',
        icon: tailwindcssDemoImg
    },
    {
        name: 'HTML',
        icon: htmlDemoImg
    },
    {
        name: 'CSS',
        icon: cssDemoImg
    },
    {
        name: 'Typescript',
        icon: typescriptDemoImg
    },
    {
        name: 'Javascript',
        icon: javascriptDemoImg
    },
    {
        name: 'React',
        icon: reactDemoImg
    },
    {
        name: 'Vite',
        icon: vitejsDemoImg
    },
    {
        name: 'Bun',
        icon: bunDemoImg
    }
]

export const mainDemosData: LandingDemoType[] = [
    {
        image: demo1Img,
        name: 'Home',
        route: 'client.home'
    },
    {
        image: demoAdminImg,
        name: 'Admin Panel',
        route: 'admin.dashboard'
    }
]

export const clientAppDemosData: LandingDemoType[] = [
    {
        image: demo2Img,
        name: 'Dishes Grid',
        route: 'dishes.grid'
    },
    {
        image: demo3Img,
        name: 'Dishes List',
        route: 'dishes.index'
    },
    {
        image: demo4Img,
        name: 'Dish Details',
        route: 'dishes.show',
        params: {id: 1001}
    },
    {
        image: demo5Img,
        name: 'Cart',
        route: 'client.cart'
    },
    {
        image: demo7Img,
        name: 'Checkout',
        route: 'client.checkout'
    },
    {
        image: demo6Img,
        name: 'Wishlist',
        route: 'client.wishlist'
    }
]

export const adminPanelDemosData: LandingDemoType[] = [
    {
        image: demoAdmin1Img,
        name: 'Wallet',
        route: 'admin.wallet'
    },
    {
        image: demoAdmin19Img,
        name: 'Manage',
        route: 'admin.manage'
    },
    {
        image: demoAdmin13Img,
        name: 'Restaurants List',
        route: 'admin.restaurants.index'
    },
    {
        image: demoAdmin12Img,
        name: 'Restaurant Details',
        route: 'admin.restaurants.show',
        params: {id: 901}
    },
    {
        image: demoAdmin16Img,
        name: 'Customer Details',
        route: 'admin.customers.show',
        params: {id: 701}
    },
    {
        image: demoAdmin9Img,
        name: 'Dishes List',
        route: 'admin.dishes.index'
    }
]

export const authDemosData: LandingDemoType[] = [
    {
        image: demoLoginImg,
        name: 'Login',
        route: 'auth.login'
    },
    {
        image: demoRegisterImg,
        name: 'Register',
        route: 'auth.register'
    },
    {
        image: demoForgotPasswordImg,
        name: 'Forgot Password',
        route: 'auth.forgot-password'
    },
    {
        image: demoResetPasswordImg,
        name: 'Reset Password',
        route: 'auth.reset-password'
    }
]

export const extraDemosData: LandingDemoType[] = [
    {
        image: demo8Img,
        name: 'FAQs',
        route: 'client.faqs'
    },
    {
        image: demo10Img,
        name: 'Error 404',
        route: 'not-found'
    },
    {
        image: demo9Img,
        name: 'Contact Us',
        route: 'client.contact'
    },
    {
        image: demoAdmin8Img,
        name: 'Dishes details',
        route: 'admin.dishes.show',
        params: {id: 1001}
    },
    {
        image: demoAdmin7Img,
        name: 'Dishes Add',
        route: 'admin.dishes.create'
    },
    {
        image: demoAdmin6Img,
        name: 'Dishes Edit',
        route: 'admin.dishes.edit',
        params: {id: 1001}
    },
    {
        image: demoAdmin17Img,
        name: 'Customers List',
        route: 'admin.customers.index'
    },
    {
        image: demoAdmin15Img,
        name: 'Customers Add',
        route: 'admin.customers.create'
    },
    {
        image: demoAdmin14Img,
        name: 'Customers Edit',
        route: 'admin.customers.edit',
        params: {id: 701}
    },
    {
        image: demoAdmin5Img,
        name: 'Seller List',
        route: 'admin.sellers.index'
    },
    {
        image: demoAdmin4Img,
        name: 'Seller Details',
        route: 'admin.sellers.show',
        params: {id: 701}
    },
    {
        image: demoAdmin3Img,
        name: 'Seller Add',
        route: 'admin.sellers.create'
    },
    {
        image: demoAdmin2Img,
        name: 'Seller Edit',
        route: 'admin.sellers.edit',
        params: {id: 701}
    },
    {
        image: demoAdmin21Img,
        name: 'Profile',
        route: 'admin.profile'
    }
]

export const landingFeaturesData: FeatureType[] = [
    {
        title: 'Ultra Responsive',
        description:
            'Our fully Responsive design ensures your content is beautifully presented no matter what device your audience is using.',
        icon: AirplayIcon
    },
    {
        title: 'Production Ready',
        description:
            'Our solutions have undergone extensive testing to ensure they can handle the demands of a production environment.',
        icon: PackageIcon
    },
    {
        title: 'Hygienic Design',
        description:
            'Our designs feature smooth and continuous surfaces, minimizing areas where dirt, bacteria, or contaminants can accumulate.',
        icon: FigmaIcon
    },
    {
        title: 'High Performance',
        description:
            'We understand that your requirements are unique. Our high-performance solutions are customizable to match your specific goals.',
        icon: CircuitBoardIcon
    },
    {
        title: 'Multi Browser Support',
        description:
            'Our e-commerce store is rigorously tested and optimized to work flawlessly on all major web browsers, offering a consistent shopping experience to all our customers.',
        icon: Globe2Icon
    },
    {
        title: 'Well Documented',
        description:
            "Our documentation is a treasure trove of valuable information, from getting started guides to advanced tutorials. It's all there to help you make the most of our services.",
        icon: FileTextIcon
    },
    {
        title: 'Great Support',
        description:
            "Our support team is always ready to help. Whether you have questions, encounter issues, or need guidance, we're just a message or call away.",
        icon: User2
    },
    {
        title: 'Highly Customizable',
        description:
            "Our product is designed to adapt to your specific requirements. Whether you're an individual, a business, or an organization, we provide the tools to customize it to your liking.",
        icon: MoveIcon
    },
    {
        title: 'Light as a Feather',
        description:
            "From our years of experience and expertise in Development, we know users vary, they could have slow of fast network. They all deserve seamless experience in shopping with you. That's why our product is developed with fewer lines.",
        icon: FeatherIcon
    },
    {
        title: 'UX Considered',
        description:
            "A good design does not need any explanation because a good design can speak for itself. Out app doesn't only have a good User Interface, we also have considered User experience.",
        icon: StarIcon
    }
]
