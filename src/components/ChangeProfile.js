import { use, useState } from "react";
import { AppContext } from "../App";
import { useContext } from "react";
export const ChangeProfile = () => {
  const { setUsername } = useContext(AppContext);
  const [newUserName, setNewUsername] = useState("");
  return (
    <div>
      <input
        onChange={(event) => {
          setNewUsername(event.target.value);
        }}
      />
      <button
        onClick={() => {
          setUsername(newUserName);
        }}
      >
        {" "}
        Change Username
      </button>
    </div>
  );
};
