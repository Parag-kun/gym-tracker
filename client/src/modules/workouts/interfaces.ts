export interface Workout {
  id: number;
  name: string;
  status: "ACTIVE" | "INACTIVE";
  categoryIds: number[];
  categories?: EnrichedCategory[];
}

export interface EnrichedCategory {
  id: number;
  name: string;
  groupName: string;
}

export interface CreateWorkoutParams {
  name: string;
  categoryIds: number[];
  status: "ACTIVE" | "INACTIVE";
}

export interface Category {
  id: number;
  name: string;
  categoryGroupId: number | null;
}

export interface CategoryGroup {
  id: number;
  name: string;
}
