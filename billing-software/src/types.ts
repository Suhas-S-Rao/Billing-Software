export type Page = {
    name: string,
    icon: string,
    tagLine: string
}

export type TailwindColors =
    "red" |
    "orange" |
    "amber" |
    "yellow" |
    "lime" |
    "green" |
    "emerald" |
    "teal" |
    "cyan" |
    "sky" |
    "blue" |
    "indigo" |
    "violet" |
    "purple" |
    "fuchsia" |
    "pink" |
    "rose" |
    "slate" |
    "gray" |
    "zinc" |
    "neutral" |
    "stone" |
    "taupe" |
    "mauve" |
    "mist" |
    "olive";

export type Tile = {
    title: string,
    icon: string,
    color: TailwindColors,
    value: string
}

export type DashboardData = {
    tiles: Tile[],

}

export type RecentActivity = {
    title: string,
    placeholder: string,
    data: string[]
}
export type ClientData = {
    id?: string,
    name: string;
    phone: string;
    email: string;
    pan: string;
    gstin: string;
    address: string;
    notes: string;
    status: "Active" | "Inactive";
};

export type ClientModalProps = {
    isOpen: boolean,
    onClose: () => void,
    clientData?: ClientData,
    onSave: (clientData: ClientData) => void,
    readonly?: boolean
}

export type ServiceData = {
    id: string
    name: string
    description: string
    price: number
    status: "Active" | "Inactive"
}

export type ServiceModalProps = {
    isOpen?: boolean
    onClose: () => void
    onSave: (service: ServiceData) => void
    serviceData?: ServiceData
    readonly?: boolean
}