const Event = require("../models/Event");
const Organization = require("../models/Organization");
const OrganizationMember = require(
  "../models/OrganizationMember"
);
const EventRegistration = require("../models/EventRegistration");
// =========================
// CREATE EVENT
// =========================

const createEvent = async (req, res) => {
  try {
    const {
      name,
      description,
      startDate,
      endDate,
      location,
    } = req.body;

    const { organizationId } = req.params;

    if (!name || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message:
          "Event name, start date and end date are required",
      });
    }
    

    const organization = await Organization.findById(
      organizationId
    );

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }
    const membership =
  await OrganizationMember.findOne({
    organization: organizationId,
    user: req.user._id,
    status: "active",
  });

if (!membership) {
  return res.status(403).json({
    success: false,
    message:
      "You do not have permission to create events for this organization",
  });
}

    const slug =
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") +
      "-" +
      Date.now();

    const event = await Event.create({
      name,
      slug,
      description,
      startDate,
      endDate,
      location,
      organization: organizationId,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    });

  } catch (error) {
    console.error(
      "CREATE EVENT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to create event",
    });
  }
};


// =========================
// GET ORGANIZATION EVENTS
// =========================

const getOrganizationEvents = async (
  req,
  res
) => {
  try {
    const { organizationId } = req.params;
    const OrganizationMember = require(
  "../models/OrganizationMember"
);

const membership =
  await OrganizationMember.findOne({
    organization: organizationId,
    user: req.user._id,
    status: "active",
  });

if (!membership) {
  return res.status(403).json({
    success: false,
    message:
      "You do not have permission to view these events",
  });
}

    const events = await Event.find({
      organization: organizationId,
    }).sort({
      startDate: 1,
    });

    return res.status(200).json({
      success: true,
      events,
    });

  } catch (error) {
    console.error(
      "GET EVENTS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch events",
    });
  }
};


// =========================
// GET SINGLE EVENT
// =========================

const getEventById = async (
  req,
  res
) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId)
      .populate("organization", "name")
      .populate(
        "createdBy",
        "name email"
      );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      success: true,
      event,
    });

  } catch (error) {
    console.error(
      "GET EVENT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch event",
    });
  }
};

// =========================
// CANCEL EVENT REGISTRATION
// =========================

const cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;

    const registration =
      await EventRegistration.findOneAndDelete({
        event: eventId,
        user: req.user._id,
      });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "You are not registered for this event",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
    });

  } catch (error) {
    console.error(
      "CANCEL REGISTRATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to cancel registration",
    });
  }
};


// =========================
// UPDATE EVENT
// =========================

const updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    const {
      name,
      description,
      startDate,
      endDate,
      location,
    } = req.body;


    // Find event

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }


    // Check organization membership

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
          "You do not have permission to update this event",
      });
    }


    // Validate required fields

    if (!name || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message:
          "Event name, start date and end date are required",
      });
    }


    // Validate dates

    if (
      new Date(endDate) <=
      new Date(startDate)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "End date must be after start date",
      });
    }


    // Update event

    event.name = name.trim();

    event.description =
      description || "";

    event.startDate =
      startDate;

    event.endDate =
      endDate;

    event.location =
      location || "";


    await event.save();


    return res.status(200).json({
      success: true,
      message:
        "Event updated successfully",
      event,
    });

  } catch (error) {

    console.error(
      "UPDATE EVENT ERROR:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to update event",
    });
  }
};


// =========================
// DELETE EVENT
// =========================

const deleteEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Find event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check organization membership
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
          "You do not have permission to delete this event",
      });
    }

    // Delete event
    await Event.findByIdAndDelete(eventId);

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });

  } catch (error) {
    console.error(
      "DELETE EVENT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to delete event",
    });
  }
};
// =========================
// GET EVENT PARTICIPANTS
// =========================

const getEventParticipants = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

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
      totalParticipants:
        participants.length,
    });

  } catch (error) {
    console.error(
      "GET EVENT PARTICIPANTS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to load participants",
    });
  }
};

module.exports = {
  createEvent,
  getOrganizationEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  cancelRegistration,
  getEventParticipants,
};
