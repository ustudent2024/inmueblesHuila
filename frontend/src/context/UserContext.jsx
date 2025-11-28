import { createContext, useContext, useState, useEffect } from "react";
import { getUserProfileRequest, updateUserProfileRequest } from "../api/user";

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await getUserProfileRequest();
        setProfile(res.data);
      } catch (error) {
        setProfile(null);
      } finally {
        setLoadingProfile(false);
      }
    }

    loadProfile();
  }, []);

  const updateProfile = async (data) => {
    const res = await updateUserProfileRequest(data);
    setProfile(res.data);
    return res.data;
  };

  return (
    <UserContext.Provider
      value={{
        profile,
        setProfile,
        updateProfile,
        loadingProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}