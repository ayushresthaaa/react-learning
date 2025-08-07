import { use, useContext } from "react";
import { AppContext } from "../App";
import { useQuery } from "@tanstack/react-query";
import Axios from "axios";
export const Home = () => {
  const {
    data: catData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["cat"],
    queryFn: () => {
      return Axios.get("https://catfact.ninja/fact").then((res) => res.data);
    },
  });
  const { username } = useContext(AppContext);
  if (isLoading) return <h1>Loading</h1>;
  else {
    return (
      <div>
        <h1>This is the home page: {username} </h1>
        <h1>{catData.fact}</h1>

        <button onClick={refetch}>Refetch</button>
      </div>
    );
  }
};
