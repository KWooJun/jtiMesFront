import { ProductInPageProvider } from "../product-in/productInPageContext";
import { ProductOutPageProvider } from "../product-out/productOutPageContext";

export default function Layout({
                                   children,
                                   modal
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <ProductInPageProvider>
            <ProductOutPageProvider>
                {children}
                {modal}
            </ProductOutPageProvider>
        </ProductInPageProvider>
    );
}