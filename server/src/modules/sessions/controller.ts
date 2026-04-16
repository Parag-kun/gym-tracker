import * as SessionService from "./service.js";
import { asyncWrapper } from "@/utils/async-wrapper.js";
import {
  getSessionsSchema,
  createSessionSchema,
  updateSessionSchema,
  sessionIdSchema,
} from "./schema.js";

export const getSessionsHandler = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const { startDate, endDate } = getSessionsSchema.parse(req.query);

  const sessions = await SessionService.getSessionsByDateRange(
    userId,
    startDate,
    endDate,
  );

  return {
    data: { sessions },
    message: "Sessions fetched successfully",
  };
});

export const getSessionHandler = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const { id } = sessionIdSchema.parse(req.params);

  const session = await SessionService.getSessionById(id, userId);

  return {
    data: { session },
    message: "Session fetched successfully",
  };
});

export const createSessionHandler = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const data = createSessionSchema.parse(req.body);

  const session = await SessionService.createSession(userId, data);

  return {
    data: { session },
    message: "Session created successfully",
    status: 201,
  };
});

export const updateSessionHandler = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const { id } = sessionIdSchema.parse(req.params);
  const data = updateSessionSchema.parse(req.body);

  const session = await SessionService.updateSession(id, userId, data);

  return {
    data: { session },
    message: "Session updated successfully",
  };
});

export const deleteSessionHandler = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const { id } = sessionIdSchema.parse(req.params);

  const session = await SessionService.deleteSession(id, userId);

  return {
    data: { session },
    message: "Session deleted successfully",
  };
});
