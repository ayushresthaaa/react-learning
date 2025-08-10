import { useQuery } from "@tanstack/react-query";
import Axios from "axios";
export const useGetCat = () => {
  const {
    data: catData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["cat"],
    queryFn: async () => {
      return await Axios.get("https://catfact.ninja/fact").then(
        (res) => res.data
      );
    },
    refetchOnWindowFocus: false,
  });

  const refetcData = () => {
    refetch();
    alert("your data has been refetched");
  };

  return { catData, refetcData, isLoading };
};
