"use client";

import {
    Settings,
    Package,
    Factory,
    CheckCircle,
    Zap,
    Archive,
    Monitor,
    Shield,
    ChevronDown,
    TabletSmartphone,
    LogOut,
} from "lucide-react";
import { useState, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PATH } from "../../path.js";
import { useRoles } from "@/hooks/useRoles";

const getMenuIcon = (menuText) => {
    const icons = {
        기준정보: Settings,
        입고관리: Package,
        공정관리: Factory,
        "품질/출고": CheckCircle,
        전기에너지: Zap,
        자재관리: Archive,
        모니터링: Monitor,
        POP: TabletSmartphone,
        시스템: Shield,
    };
    return icons[menuText] || Settings;
};

export default function MySidebar() {
    const router = useRouter();
    const pathname = usePathname();
    const { roles, isLoading } = useRoles();
    const [isExpanded, setIsExpanded] = useState(true);
    const [expandedMenus, setExpandedMenus] = useState({});

    const filteredMenus = useMemo(() => {
        if (!roles || roles.length === 0) return [];

        const hiddenMap = roles.reduce((acc, role) => {
            acc[role.moduleId] = role.isHidden;
            return acc;
        }, {});

        return PATH
            .map((menu) => {
                if (menu.children) {
                    const filteredChildren = menu.children.filter(
                        (child) => hiddenMap[child.no] === false
                    );
                    if (filteredChildren.length === 0) return null;
                    return { ...menu, children: filteredChildren };
                }
                return menu;
            })
            .filter(Boolean);
    }, [roles]);

    const toggleMenuExpanded = (menuText) => {
        setExpandedMenus((prev) => ({ ...prev, [menuText]: !prev[menuText] }));
    };

    const isMenuActive = (menuPath) => {
        if (!menuPath) return false;
        return pathname === menuPath || pathname.startsWith(menuPath + "/");
    };

    const handleMenuClick = (menu) => {
        if (menu.children && menu.children.length > 0) {
            toggleMenuExpanded(menu.text);
        } else if (menu.path) {
            router.push(menu.path);
        }
    };

    const handleSubMenuClick = (subMenu) => {
        if (subMenu.path) {
            router.push(subMenu.path);
        }
    };

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" });
        } catch (e) {
            console.error("로그아웃 실패", e);
        } finally {
            router.push("/login");
        }
    };

    return (
        <div className="relative h-screen">
            <div className="absolute inset-0 bg-brand-primary backdrop-blur-xl rounded-br-3xl" />
            <div
                className={`relative h-full transition-all duration-300 ease-in-out ${
                    isExpanded ? "w-52" : "w-24"
                } bg-white/10 backdrop-blur-md border-r border-white/20 rounded-br-3xl overflow-hidden`}
            >
                <div
                    className="absolute left-5 top-0 bottom-0 w-px opacity-30"
                    style={{ backgroundColor: "#fdba74" }}
                />
                <div className="relative p-6 border-b border-white/10 ml-4">
                    <div className="flex flex-col gap-3">
                        {isExpanded && (
                            <div className="transition-all duration-300">
                                <button
                                    onClick={() => router.push("/")}
                                    className="hover:scale-105 transition cursor-pointer"
                                >
                                    <img
                                        src="/image/logo.png"
                                        alt="제이티아이"
                                        className="h-24 w-auto object-contain"
                                    />
                                </button>
                                <div
                                    className="mt-2 w-12 h-px opacity-50"
                                    style={{ backgroundColor: "#fdba74" }}
                                />
                            </div>
                        )}
                        <button
                            onClick={handleLogout}
                            className={`
                flex items-center justify-center gap-2 
                px-4 py-1.5 rounded-full
                text-xs font-medium tracking-wide
                transition-all duration-200 hover:cursor-pointer
                ${isExpanded ? "" : "px-2"}
              `}
                            style={{
                                backgroundColor: "rgba(255,255,255,0.25)",
                                border: "1px solid rgba(255,255,255,0.3)",
                                color: "white",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(251,146,60,0.35)";
                                e.currentTarget.style.borderColor = "rgba(251,146,60,0.5)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.25)";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                            }}
                            title="로그아웃"
                        >
                            <LogOut size={13} />
                            {isExpanded && <span>LOGOUT</span>}
                        </button>
                    </div>
                </div>

                <div className="relative p-4 space-y-1 ml-4 overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-hidden">
                    {filteredMenus.map((menu) => {
                        const IconComponent = getMenuIcon(menu.text);
                        const isActive = isMenuActive(menu.path);
                        const isMenuExpanded = expandedMenus[menu.text] || false;
                        const hasChildren = menu.children && menu.children.length > 0;

                        return (
                            <div key={menu.text} className="space-y-1">
                                <button
                                    onClick={() => handleMenuClick(menu)}
                                    className={`
                    relative w-full flex items-center transition-all duration-200 group
                    ${
                                        isExpanded ? "p-3" : "p-3 justify-center"
                                    } rounded-xl hover:cursor-pointer
                    ${
                                        isActive
                                            ? "bg-white/20 text-white shadow-lg"
                                            : "text-white/70 hover:text-white hover:bg-white/10"
                                    }
                  `}
                                >
                                    <IconComponent
                                        size={isExpanded ? 20 : 24}
                                        className={isExpanded ? "" : "mx-auto"}
                                    />

                                    {isExpanded && (
                                        <>
                      <span className="ml-3 text-sm font-medium">
                        {menu.text}
                      </span>

                                            {hasChildren && (
                                                <div className="ml-auto">
                                                    {isMenuExpanded && <ChevronDown size={16} />}
                                                </div>
                                            )}
                                        </>
                                    )}

                                    {isActive && (
                                        <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-1 bg-orange-400 rounded-full" />
                                    )}
                                </button>

                                {hasChildren && isExpanded && isMenuExpanded && (
                                    <div className="ml-6 space-y-1 border-l border-white/10 pl-4">
                                        {menu.children.map((subMenu) => {
                                            const isSubActive = isMenuActive(subMenu.path);

                                            return (
                                                <button
                                                    key={subMenu.path}
                                                    onClick={() => handleSubMenuClick(subMenu)}
                                                    className={`
                            relative w-full text-left p-2 rounded-lg transition-all duration-150 text-xs hover:cursor-pointer
                            ${
                                                        isSubActive
                                                            ? "bg-white/15 text-white font-medium"
                                                            : "text-white/60 hover:text-white hover:bg-white/5"
                                                    }
                          `}
                                                >
                                                    <span className="block truncate">{subMenu.text}</span>

                                                    {isSubActive && (
                                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div
                    className="absolute left-5 top-24 w-2 h-2 rounded-full bg-white/20 shadow-inner"
                    style={{ transform: "translateX(-50%)" }}
                />
                <div
                    className="absolute left-5 top-40 w-2 h-2 rounded-full bg-white/15 shadow-inner"
                    style={{ transform: "translateX(-50%)" }}
                />
                <div
                    className="absolute left-5 top-56 w-2 h-2 rounded-full bg-white/20 shadow-inner"
                    style={{ transform: "translateX(-50%)" }}
                />
                <div
                    className="absolute left-5 top-72 w-2 h-2 rounded-full bg-white/15 shadow-inner"
                    style={{ transform: "translateX(-50%)" }}
                />
                <div
                    className="absolute left-5 top-88 w-2 h-2 rounded-full bg-white/20 shadow-inner"
                    style={{ transform: "translateX(-50%)" }}
                />
            </div>
        </div>
    );
}