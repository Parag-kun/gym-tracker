import gymTrackerAxios from "@/core/axios";
import { APIResponse } from "@/core/interfaces";

import { Category, CategoryGroup } from "./interfaces";

interface FetchCategoriesResponse {
  categories: Category[];
  groups: CategoryGroup[];
}

export const fetchCategoriesAndGroups = async () => {
  const response =
    await gymTrackerAxios.get<APIResponse<FetchCategoriesResponse>>(
      "/categories",
    );

  return response.data.data;
};
