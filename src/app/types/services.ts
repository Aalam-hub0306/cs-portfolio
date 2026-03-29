export type ServiceItem = {
    icon: string;
    title: string;
    description: string;
    skills?: string[];
};

export type ServiceCategory = {
    category: string;
    items: ServiceItem[];
};
