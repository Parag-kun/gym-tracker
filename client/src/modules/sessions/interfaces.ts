export interface Session {
  id: number;
  date: string; // YYYY-MM-DD
  workouts: {
    id: number;
    sets: { rep?: number; weight?: number }[];
  }[];
}

export interface SessionParams {
  startDate: string;
  endDate: string;
}

export interface CreateSessionParams {
  date: string;
  workouts: {
    id: number;
    sets: { rep?: number; weight?: number }[];
  }[];
}

export interface LocalWorkout {
  id: Session["workouts"][0]["id"];
  name: string;
  sets: Session["workouts"][0]["sets"];
}
