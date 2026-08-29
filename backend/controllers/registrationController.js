const Event = require("../models/Event");

const EventRegistration =
  require("../models/EventRegistration");


// =========================
// REGISTER FOR EVENT
// =========================

const registerForEvent = async (
  req,
  res
) => {
  try {
    const { eventId } = req.params;

    const event =
      await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }


    // Check event dates

    if (
      new Date() >=
      new Date(event.endDate)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Registration is closed for this event",
      });
    }


    // Check duplicate registration

    const existing =
      await EventRegistration.findOne({
        event: eventId,
        user: req.user._id,
      });

    if (existing) {

      if (
        existing.status ===
        "registered"
      ) {
        return res.status(409).json({
          success: false,
          message:
            "You are already registered for this event",
        });
      }


      existing.status =
        "registered";

      await existing.save();

      return res.status(200).json({
        success: true,
        message:
          "Registration successful",
        registration: existing,
      });
    }


    // Create registration

    const registration =
      await EventRegistration.create({
        event: eventId,
        user: req.user._id,
      });


    return res.status(201).json({
      success: true,
      message:
        "Registration successful",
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
// CHECK REGISTRATION
// =========================

const checkRegistration =
  async (req, res) => {
    try {

      const { eventId } =
        req.params;

      const registration =
        await EventRegistration.findOne({
          event: eventId,
          user: req.user._id,
          status: "registered",
        });


      return res.status(200).json({
        success: true,
        registered:
          !!registration,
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

  // =========================
// GET MY REGISTERED EVENTS
// =========================

const getMyRegistrations = async (
  req,
  res
) => {
  try {
    const registrations =
      await EventRegistration.find({
        user: req.user._id,
        status: "registered",
      })
        .populate({
          path: "event",
          select:
            "name description startDate endDate location organization",
          populate: {
            path: "organization",
            select: "name",
          },
        })
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      success: true,
      registrations,
    });

  } catch (error) {

    console.error(
      "GET MY REGISTRATIONS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to load your events",
    });
  }
};


module.exports = {
  registerForEvent,
  checkRegistration,
    getMyRegistrations,
};