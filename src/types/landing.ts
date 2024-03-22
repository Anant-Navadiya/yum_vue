import type {Icon} from "lucide-vue-next";

export type FrameworkType = {
    name: string
    icon: string
}

type ParamType = {
    id?: string | number;
    slug?: string
}

export type LandingDemoType = {
    image: string;
    name: string;
    route: string;
    params?: ParamType
}

export type FeatureType = {
    icon: Icon;
    title: string;
    description: string
}