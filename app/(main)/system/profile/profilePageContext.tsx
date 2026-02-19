"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface ProfilePageContextType {
  profile: any;
  setProfile: Dispatch<SetStateAction<any>>;
}

const ProfilePageContext = createContext<ProfilePageContextType | null>(null);

export function ProfilePageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = useState<any>(null);

  const value = {
    profile,
    setProfile,
  };

  return (
    <ProfilePageContext.Provider value={value}>
      {children}
    </ProfilePageContext.Provider>
  );
}

export function useProfilePage() {
  const context = useContext(ProfilePageContext);
  if (!context) {
    throw new Error("useProfilePage must be used within a ProfilePageProvider");
  }
  return context;
}
