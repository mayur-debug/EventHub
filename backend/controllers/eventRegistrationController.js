const Event = require("../models/Event");
const EventRegistration = require("../models/EventRegistration");


// =========================
// REGISTER FOR EVENT
// =========================

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    const userId = req.user._id;


    // Check event exists

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }


    // Check whether user is already registered

    const existingRegistration =
      await EventRegistration.findOne({
        event: eventId,
        user: userId,
      });


    if (existingRegistration) {

      if (
        existingRegistration.status ===
        "registered"
      ) {
        return res.status(409).json({
          success: false,
          message:
            "You are already registered for this event",
        });
      }


      // Re-register if previously cancelled

      existingRegistration.status =
        "registered";

      await existingRegistration.save();

      return res.status(200).json({
        success: true,
        message:
          "Successfully registered for event",
        registration:
          existingRegistration,
      });
    }


    // Create registration

    const registration =
      await EventRegistration.create({
        event: eventId,
        user: userId,
        status: "registered",
      });


    return res.status(201).json({
      success: true,
      message:
        "Successfully registered for event",
      registration,
    });

  } catch (error) {

    console.error(
      "REGISTER EVENT ERROR:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to register for event",
    });
  }
};


// =========================
// CANCEL REGISTRATION
// =========================

const cancelRegistration = async (
  req,
  res
) => {
  try {

    const { eventId } = req.params;

    const userId = req.user._id;


    const registration =
      await EventRegistration.findOne({
        event: eventId,
        user: userId,
      });


    if (!registration) {
      return res.status(404).json({
        success: false,
        message:
          "Registration not found",
      });
    }


    registration.status =
      "cancelled";

    await registration.save();


    return res.status(200).json({
      success: true,
      message:
        "Event registration cancelled",
    });

  } catch (error) {

    console.error(
      "CANCEL REGISTRATION ERROR:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to cancel registration",
    });
  }
};


// =========================
// GET EVENT PARTICIPANTS
// =========================

const getEventParticipants = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Find the event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check whether the current user belongs
    // to the organization that owns this event
    const OrganizationMember = require(
      "../models/OrganizationMember"
    );

    const membership =
      await OrganizationMember.findOne({
        organization: event.organization,
        user: req.user._id,
        status: "active",
      });

    if (!membership) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have permission to view participants",
      });
    }

    // Get registered participants
    const participants =
      await EventRegistration.find({
        event: eventId,
        status: "registered",
      })
        .populate(
          "user",
          "firstName lastName email"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      success: true,
      participants,
    });
  } catch (error) {
    console.error(
      "GET PARTICIPANTS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch participants",
    });
  }
};


// =========================
// CHECK MY REGISTRATION
// =========================

const getMyRegistration = async (
  req,
  res
) => {
  try {

    const { eventId } = req.params;

    const userId = req.user._id;


    const registration =
      await EventRegistration.findOne({
        event: eventId,
        user: userId,
        status: "registered",
      });


    return res.status(200).json({
      success: true,
      registered:
        !!registration,
      registration:
        registration || null,
    });

  } catch (error) {

    console.error(
      "CHECK REGISTRATION ERROR:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to check registration",
    });
  }
};


module.exports = {
  registerForEvent,
  cancelRegistration,
  getEventParticipants,
  getMyRegistration,
};