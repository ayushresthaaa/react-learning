import { useGetCat } from "./useGetCatFact'";

export const Cat = () => {
  const { catData, isLoading, refetcData } = useGetCat();

  if (isLoading) return <h1>Loading</h1>;
  return (
    <>
      <button onClick={refetcData}>Click here</button>
      <h1>{catData?.fact}</h1>
    </>
  );
};
