import { Session } from "@/modules/sessions/interfaces";

export type RootStackParamList = {
  Login: undefined;
  OTP: { email: string };
  SessionCalendar: undefined;
  Workouts: undefined;
  DaySessions: { date: string };
  SingleSession: { sessionId: number };
};
