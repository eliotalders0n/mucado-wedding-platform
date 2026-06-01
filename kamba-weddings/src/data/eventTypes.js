export const DEFAULT_EVENT_TYPE_ID = "wedding";

export const EVENT_TYPES = [
  {
    id: "wedding",
    label: "Wedding",
    shortLabel: "Wedding",
    description: "Ceremony, reception, guests, invitations, and wedding day details.",
    nameLabel: "Couple Names",
    dateLabel: "Wedding Date",
    timeLabel: "Wedding Time",
    hostLabel: "Couple",
    defaultBudget: 50000,
  },
  {
    id: "corporate",
    label: "Corporate Event",
    shortLabel: "Corporate",
    description: "Company functions, launches, retreats, and business celebrations.",
    nameLabel: "Event Name",
    dateLabel: "Event Date",
    timeLabel: "Event Time",
    hostLabel: "Organization",
    defaultBudget: 75000,
  },
  {
    id: "conference",
    label: "Conference",
    shortLabel: "Conference",
    description: "Multi-session programs with speakers, attendees, and schedules.",
    nameLabel: "Conference Name",
    dateLabel: "Conference Date",
    timeLabel: "Start Time",
    hostLabel: "Organizer",
    defaultBudget: 100000,
  },
  {
    id: "birthday",
    label: "Birthday",
    shortLabel: "Birthday",
    description: "Birthday parties, milestone birthdays, and guest celebrations.",
    nameLabel: "Celebration Name",
    dateLabel: "Birthday Date",
    timeLabel: "Party Time",
    hostLabel: "Celebrant",
    defaultBudget: 20000,
  },
  {
    id: "anniversary",
    label: "Anniversary",
    shortLabel: "Anniversary",
    description: "Personal, family, or company anniversary celebrations.",
    nameLabel: "Anniversary Name",
    dateLabel: "Anniversary Date",
    timeLabel: "Event Time",
    hostLabel: "Hosts",
    defaultBudget: 30000,
  },
  {
    id: "graduation",
    label: "Graduation",
    shortLabel: "Graduation",
    description: "Graduation ceremonies and after-parties for families or institutions.",
    nameLabel: "Graduation Event Name",
    dateLabel: "Graduation Date",
    timeLabel: "Event Time",
    hostLabel: "Graduate or Institution",
    defaultBudget: 25000,
  },
  {
    id: "traditional_ceremony",
    label: "Traditional Ceremony",
    shortLabel: "Traditional",
    description: "Cultural, family, and customary ceremonies with tailored planning.",
    nameLabel: "Ceremony Name",
    dateLabel: "Ceremony Date",
    timeLabel: "Ceremony Time",
    hostLabel: "Family or Hosts",
    defaultBudget: 45000,
  },
  {
    id: "gala",
    label: "Gala",
    shortLabel: "Gala",
    description: "Formal dinners, fundraisers, awards nights, and premium gatherings.",
    nameLabel: "Gala Name",
    dateLabel: "Gala Date",
    timeLabel: "Start Time",
    hostLabel: "Host Organization",
    defaultBudget: 120000,
  },
  {
    id: "private_party",
    label: "Private Party",
    shortLabel: "Private Party",
    description: "Invite-only social events, dinners, and personal celebrations.",
    nameLabel: "Party Name",
    dateLabel: "Party Date",
    timeLabel: "Party Time",
    hostLabel: "Host",
    defaultBudget: 25000,
  },
  {
    id: "community_event",
    label: "Community Event",
    shortLabel: "Community",
    description: "Community programs, festivals, public gatherings, and local events.",
    nameLabel: "Event Name",
    dateLabel: "Event Date",
    timeLabel: "Event Time",
    hostLabel: "Community or Organizer",
    defaultBudget: 50000,
  },
  {
    id: "memorial",
    label: "Memorial",
    shortLabel: "Memorial",
    description: "Memorial services, remembrance gatherings, and family programs.",
    nameLabel: "Memorial Name",
    dateLabel: "Memorial Date",
    timeLabel: "Service Time",
    hostLabel: "Honoree or Family",
    defaultBudget: 20000,
  },
];

export const EVENT_TYPE_IDS = EVENT_TYPES.map((type) => type.id);

export function normalizeEventType(eventType) {
  return EVENT_TYPE_IDS.includes(eventType) ? eventType : DEFAULT_EVENT_TYPE_ID;
}

export function getEventTypeConfig(eventType) {
  const normalizedType = normalizeEventType(eventType);
  return EVENT_TYPES.find((type) => type.id === normalizedType) || EVENT_TYPES[0];
}

export function getEventTypeLabel(eventType) {
  return getEventTypeConfig(eventType).label;
}

export function getEventDisplayName(event) {
  if (!event) return "Untitled Event";

  return (
    event.eventName ||
    event.title ||
    event.couple ||
    event.partnerNames ||
    `${getEventTypeLabel(event.eventType)} Event`
  );
}

export function getEventDate(event) {
  return event?.eventDate || event?.date || "";
}

export function getEventTime(event) {
  return event?.eventTime || event?.time || "";
}

export function getEventHostName(event) {
  return event?.hostName || event?.couple || event?.partnerNames || "";
}

export function normalizeEventData(data = {}, ownerId = null) {
  const eventType = normalizeEventType(data.eventType);
  const eventName = (
    data.eventName ||
    data.title ||
    data.couple ||
    data.partnerNames ||
    ""
  ).trim();
  const eventDate = data.eventDate || data.date || "";
  const eventTime = data.eventTime || data.time || "";
  const hostName = (data.hostName || data.couple || data.partnerNames || eventName || "").trim();

  return {
    ...data,
    eventType,
    eventName,
    eventDate,
    eventTime,
    hostName,
    title: data.title || eventName,
    // Compatibility fields for the existing wedding-backed data model.
    couple: data.couple || hostName || eventName,
    date: data.date || eventDate,
    time: data.time || eventTime,
    schemaVersion: Math.max(Number(data.schemaVersion) || 0, 2),
    ...(ownerId ? { primaryOwnerId: data.primaryOwnerId || ownerId } : {}),
  };
}

export function normalizeEventPatch(data = {}) {
  const patch = { ...data };

  if (data.eventType !== undefined) {
    patch.eventType = normalizeEventType(data.eventType);
  }

  const hasNameUpdate = ["eventName", "title", "couple", "partnerNames", "hostName"].some(
    (key) => data[key] !== undefined
  );

  if (hasNameUpdate) {
    const eventName = (
      data.eventName ||
      data.title ||
      data.couple ||
      data.partnerNames ||
      data.hostName ||
      ""
    ).trim();
    patch.eventName = eventName;
    patch.title = data.title !== undefined ? data.title : eventName;
    patch.couple = data.couple !== undefined ? data.couple : data.hostName || eventName;
    patch.hostName = data.hostName !== undefined ? data.hostName : data.couple || eventName;
  }

  if (data.eventDate !== undefined || data.date !== undefined) {
    const eventDate = data.eventDate || data.date || "";
    patch.eventDate = eventDate;
    patch.date = eventDate;
  }

  if (data.eventTime !== undefined || data.time !== undefined) {
    const eventTime = data.eventTime || data.time || "";
    patch.eventTime = eventTime;
    patch.time = eventTime;
  }

  patch.schemaVersion = Math.max(Number(data.schemaVersion) || 0, 2);

  return patch;
}
