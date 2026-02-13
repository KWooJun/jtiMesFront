"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface UserRolePageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const UserRolePageContext = createContext<UserRolePageContextType | null>(null);

export function UserRolePageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        console.log("필터 변경:", filterData);
        setClientFilters(filterData.client);
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
    };

    return (
        <UserRolePageContext.Provider value={value}>
            {children}
        </UserRolePageContext.Provider>
    );
}

export function useUserRolePage() {
    const context = useContext(UserRolePageContext);
    if (!context) {
        throw new Error(
            "useRoleUserPage must be used within a UserRolePageProvider"
        );
    }
    return context;
}
