export interface IProductVariant {
    id: number;
    code: string;
    qrCode?: string;

    price: number;
    quantity: number;

    status: string;
    image?: string;
}