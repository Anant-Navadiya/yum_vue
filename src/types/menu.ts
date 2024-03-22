import type {AnchorHTMLAttributes} from "vue";
import type {Icon} from "lucide-vue-next";
import type {RouteParamsRaw} from "vue-router";

export type RoutesProps = {
    path: string;
    name?: string;
    element?: HTMLElement;
    children?: RoutesProps[];
};

export type MenuItemType = {
    key: string
    label: string
    isTitle?: boolean
    name?: string
    target?: AnchorHTMLAttributes
    children?: MenuItemType[]
    parentKey?: string
    isMega?: boolean
    params?: RouteParamsRaw
}

export type SubMenus = {
    item: MenuItemType
    linkClassName?: string
    activeMenuItems?: Array<string>
    toggleMenu?: (item: MenuItemType, status: boolean) => void
    className?: string
}

export type AdminMenuItemType = Omit<MenuItemType, 'isMega'> & {
    icon?: Icon
}

export type AdminSubMenus = {
    item: AdminMenuItemType
    linkClassName?: string
    activeMenuItems?: Array<string>
    toggleMenu?: (item: AdminMenuItemType, status: boolean) => void
    className?: string
}
