import { connectToDatabase } from "@/lib/mongodb";
import { registerForEvent, isUserRegistered } from "@/lib/models/event";
import {
  isRegistrationOpen,
  REGISTRATION_CLOSED_MESSAGE,
} from "@/lib/eventRegistration";
import { ObjectId } from "mongodb";
import { apiResponse, requireAdmin, withErrorHandler } from "@/lib/api-helpers";
import logger from "@/lib/logger";
import { applyCustomAnswersToRegistration } from "@/lib/eventCustomQuestions";

async function getEventById(db, eventId) {
  try {
    return await db
      .collection("events")
      .findOne({ _id: new ObjectId(eventId) });
  } catch (error) {
    logger.logApiError("getEventById", error);
    return null;
  }
}

export const POST = withErrorHandler(async (req, { params }) => {
  const registrationData = await req.json();
  const { eventId } = await params;
  const db = await connectToDatabase();

  registrationData.userEmail = registrationData.email;
  registrationData.registeredAt = new Date().toISOString();

  const event = await getEventById(db, eventId);
  if (!event) {
    return apiResponse.notFound("Event not found");
  }

  if (!isRegistrationOpen(event)) {
    return apiResponse.badRequest(REGISTRATION_CLOSED_MESSAGE);
  }

  const customAnswersError = applyCustomAnswersToRegistration(
    event,
    registrationData,
  );
  if (customAnswersError) {
    return apiResponse.badRequest(customAnswersError);
  }

  const alreadyRegistered = await isUserRegistered(
    db,
    eventId,
    registrationData.userEmail,
  );
  if (alreadyRegistered) {
    return apiResponse.badRequest("Already registered for this event");
  }

  const result = await registerForEvent(db, eventId, registrationData);

  logger.logUserAction("register_for_event", {
    eventId,
    email: registrationData.userEmail,
  });
  return apiResponse.success(result);
});

export const DELETE = withErrorHandler(async (req, { params }) => {
  const { error } = await requireAdmin();
  if (error) return error;

  const { eventId } = await params;
  const { registrationIndex } = await req.json();
  const db = await connectToDatabase();

  const event = await getEventById(db, eventId);
  if (!event) {
    return apiResponse.notFound("Event not found");
  }

  // Check if registration index is valid
  if (
    !event.registrations ||
    registrationIndex < 0 ||
    registrationIndex >= event.registrations.length
  ) {
    return apiResponse.badRequest("Invalid registration index");
  }

  // Remove the registration at the specified index
  const updatedRegistrations = event.registrations.filter(
    (_, index) => index !== registrationIndex,
  );

  const result = await db
    .collection("events")
    .updateOne(
      { _id: new ObjectId(eventId) },
      { $set: { registrations: updatedRegistrations } },
    );

  if (result.matchedCount === 0) {
    return apiResponse.notFound("Event not found");
  }

  logger.logUserAction("delete_event_registration", {
    eventId,
    registrationIndex,
  });
  return apiResponse.success({ success: true });
});
