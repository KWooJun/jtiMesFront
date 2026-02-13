import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import { InoutPageProvider } from "./context";
import Buttons from "./_components/buttons";
import Filter from "./_components/filter";

export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <InoutPageProvider>
            <Template
                title="자재관리"
                subTitle="자재 입고/불출"
                filter={<Filter />}
                actionButtons={<Buttons />}
            >
                <Suspense fallback={<Skeleton />}>{children}</Suspense>
            </Template>
            {modal}
        </InoutPageProvider>
    );
}