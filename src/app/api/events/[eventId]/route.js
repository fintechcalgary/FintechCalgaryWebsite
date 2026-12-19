import { connectToDatabase } from "@/lib/mongodb";
import { updateEvent, deleteEvent } from "@/lib/models/event";
import { apiResponse, requirePermission, withErrorHandler } from "@/lib/api-helpers";
import { PERMISSIONS } from "@/lib/permissions";
import logger from "@/lib/logger";
import { ObjectId } from "mongodb";
import { processCustomQuestionsForSave } from "@/lib/eventCustomQuestions";
import { normalizeApplicationDocument } from "@/lib/eventHelpers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const GET = withErrorHandler(async (req, context) => {
  const { eventId } = await context.params;
  const db = await connectToDatabase();

  const event = await db.collection("events").findOne({
    _id: new ObjectId(eventId),
  });

  if (!event) {
    return apiResponse.notFound("Event not found");
  }

  return apiResponse.success(event);
});

export const PUT = withErrorHandler(async (req, context) => {
  const { error } = await requirePermission(PERMISSIONS.EVENTS);
  if (error) return error;

  const { eventId } = await context.params;
  const db = await connectToDatabase();
  const updates = await req.json();

  const { error: customQuestionError, questions: customQuestions } =
    processCustomQuestionsForSave(updates.customQuestions);
  if (customQuestionError) {
    return apiResponse.badRequest(customQuestionError);
  }
  if (customQuestions !== undefined) {
    updates.customQuestions = customQuestions;
  }

  if ("applicationDocument" in updates) {
    updates.applicationDocument = normalizeApplicationDocument(
      updates.applicationDocument,
    );
  }

  logger.logUserAction("update_event", { eventId });
  const result = await updateEvent(db, eventId, updates);

  return apiResponse.success(result);
});

export const DELETE = withErrorHandler(async (req, context) => {
  const { error } = await requirePermission(PERMISSIONS.EVENTS);
  if (error) return error;

  const { eventId } = await context.params;
  const db = await connectToDatabase();

  logger.logUserAction("delete_event", { eventId });
  const result = await deleteEvent(db, eventId);

  return apiResponse.success(result);
});
