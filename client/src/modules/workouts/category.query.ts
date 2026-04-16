import { useQuery } from "@tanstack/react-query";

import { fetchCategoriesAndGroups } from "./category.api";

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategoriesAndGroups,
  });
};
