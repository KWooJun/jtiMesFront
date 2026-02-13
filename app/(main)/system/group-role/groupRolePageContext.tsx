"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface GroupRolePageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedGroup: any;
    setSelectedGroup: Dispatch<SetStateAction<any>>;
}

const GroupRolePageContext = createContext<GroupRolePageContextType | null>(null);

export function GroupRolePageProvider({
                                          children,
                                      }: {
    children: React.ReactNode;
}) {
    const [selectedGroup, setSelectedGroup] = useState<any>(null);
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        setClientFilters(filterData.client);
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedGroup,
        setSelectedGroup,
    };

    return (
        <GroupRolePageContext.Provider value={value}>
            {children}
        </GroupRolePageContext.Provider>
    );
}

export function useGroupRolePage() {
    const context = useContext(GroupRolePageContext);
    if (!context) {
        throw new Error(
            "useGroupRolePage must be used within a GroupRolePageProvider"
        );
    }
    return context;
}