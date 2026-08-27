const Event = require("../models/Event");
const Organization = require("../models/Organization");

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
        message: "Event name, start date and end date are required",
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

    const event = await Event.create({
      name,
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
    console.error("CREATE EVENT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create event",
    });
  }
};

module.exports = {
  createEvent,
};