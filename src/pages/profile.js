import { ChangeProfile } from "../components/ChangeProfile";
import { AppContext } from "../App";
import { useContext } from "react";
export const Profile = () => {
  const { username } = useContext(AppContext);
  return (
    <div>
      <h1>This is the profile page : {username}</h1>
      <ChangeProfile />
    </div>
  );
};
