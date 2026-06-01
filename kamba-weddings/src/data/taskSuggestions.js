import { DEFAULT_EVENT_TYPE_ID, normalizeEventType } from "./eventTypes";

const BASE_CATEGORIES = [
  "Foundation",
  "Vendors & Venue",
  "Guests & Communications",
  "Program & Experience",
  "Final Checks",
  "Event Day",
  "After Event",
];

const task = (title, description, category, priority = "medium") => ({
  title,
  description,
  category,
  priority,
});

export const eventTaskSuggestions = {
  wedding: [
    task("Confirm ceremony and reception plan", "Define the ceremony style, reception format, and core guest experience.", "Foundation", "high"),
    task("Set event budget", "Agree on the total budget and reserve funds for the highest-risk vendors.", "Foundation", "high"),
    task("Book venue", "Confirm the ceremony and reception spaces, capacity, setup rules, and backup weather plan.", "Vendors & Venue", "high"),
    task("Book photographer or videographer", "Secure media coverage and define must-have moments.", "Vendors & Venue", "high"),
    task("Confirm catering and menu", "Select food, drinks, service style, dietary handling, and final headcount deadlines.", "Vendors & Venue", "high"),
    task("Create guest list", "Build the guest list with contacts, groups, plus-ones, and RSVP needs.", "Guests & Communications", "high"),
    task("Send invitations", "Share invitations and RSVP instructions with guests.", "Guests & Communications", "high"),
    task("Plan ceremony program", "Confirm officiant, readings, vows, music, and procession order.", "Program & Experience", "high"),
    task("Prepare seating plan", "Assign tables or reserved seating based on RSVPs and family needs.", "Final Checks", "medium"),
    task("Confirm vendor arrival times", "Share the final schedule, contacts, loading instructions, and payment status.", "Final Checks", "high"),
    task("Run event-day timeline", "Track setup, ceremony, reception, meals, speeches, photos, and teardown.", "Event Day", "high"),
    task("Send thank-you notes", "Thank guests, family, and vendors after the event.", "After Event", "medium"),
  ],
  corporate: [
    task("Define business objective", "Clarify the event goal, audience, success metric, and decision owner.", "Foundation", "high"),
    task("Confirm budget and approval", "Lock budget, procurement requirements, and approval workflow.", "Foundation", "high"),
    task("Book venue or meeting space", "Confirm capacity, seating, accessibility, parking, and brand requirements.", "Vendors & Venue", "high"),
    task("Secure AV and production", "Plan microphones, screens, livestream, staging, lighting, and technical support.", "Vendors & Venue", "high"),
    task("Confirm catering", "Choose food and beverage service that matches the schedule and guest profile.", "Vendors & Venue", "medium"),
    task("Build attendee list", "Prepare invited teams, partners, VIPs, and registration needs.", "Guests & Communications", "high"),
    task("Send agenda and logistics", "Share date, time, venue, parking, dress code, and program expectations.", "Guests & Communications", "high"),
    task("Prepare run of show", "Map arrivals, remarks, presentations, breaks, networking, and closing.", "Program & Experience", "high"),
    task("Approve brand materials", "Review signage, slides, name badges, backdrop, and printed items.", "Final Checks", "medium"),
    task("Brief speakers and hosts", "Confirm talking points, timing, handoffs, and rehearsal needs.", "Final Checks", "high"),
    task("Manage check-in", "Track arrivals, badges, VIP support, and issue escalation.", "Event Day", "high"),
    task("Send follow-up", "Share recap, photos, survey, leads, and next actions.", "After Event", "medium"),
  ],
  conference: [
    task("Define conference theme", "Set the topic, audience, format, tracks, and attendee value proposition.", "Foundation", "high"),
    task("Create planning budget", "Estimate venue, speakers, AV, food, registration, marketing, and staffing costs.", "Foundation", "high"),
    task("Book conference venue", "Secure rooms, breakout spaces, exhibit areas, registration flow, and accessibility.", "Vendors & Venue", "high"),
    task("Confirm production partner", "Plan stage, sound, screens, recording, livestream, internet, and technical crew.", "Vendors & Venue", "high"),
    task("Build speaker roster", "Invite speakers, panelists, moderators, and workshop leads.", "Program & Experience", "high"),
    task("Publish agenda", "Create session titles, times, speaker names, room assignments, and breaks.", "Program & Experience", "high"),
    task("Open registration", "Set registration forms, ticket rules, attendee data needs, and confirmation messages.", "Guests & Communications", "high"),
    task("Send attendee logistics", "Share travel, parking, check-in, badges, schedule, and venue map.", "Guests & Communications", "medium"),
    task("Confirm sponsor deliverables", "Review booth needs, logos, mentions, signage, and speaking slots.", "Final Checks", "medium"),
    task("Run technical rehearsal", "Test microphones, slides, internet, streaming, lights, and session transitions.", "Final Checks", "high"),
    task("Manage registration desk", "Handle badges, walk-ins, speaker arrivals, and attendee questions.", "Event Day", "high"),
    task("Share conference recap", "Send recordings, photos, survey, certificates, and sponsor reports.", "After Event", "medium"),
  ],
  birthday: [
    task("Choose celebration style", "Decide the theme, guest size, dress code, and tone of the party.", "Foundation", "high"),
    task("Set party budget", "Plan spending for venue, food, cake, entertainment, decor, and gifts.", "Foundation", "medium"),
    task("Book venue or home setup", "Confirm space, seating, weather plan, parking, and cleanup needs.", "Vendors & Venue", "high"),
    task("Order cake or desserts", "Choose cake size, design, flavor, pickup or delivery time.", "Vendors & Venue", "medium"),
    task("Plan food and drinks", "Choose menu, snacks, drinks, serving flow, and dietary options.", "Vendors & Venue", "medium"),
    task("Send invitations", "Share party details, RSVP date, location, and any dress/theme notes.", "Guests & Communications", "high"),
    task("Plan entertainment", "Book DJ, games, activities, performer, photo booth, or playlist.", "Program & Experience", "medium"),
    task("Prepare decorations", "Confirm theme decor, balloons, signage, table setup, and photo area.", "Final Checks", "medium"),
    task("Confirm guest count", "Update food, seating, and party favor quantities after RSVPs.", "Final Checks", "high"),
    task("Run party timeline", "Track guest arrival, food, cake, speeches, games, and photos.", "Event Day", "medium"),
    task("Share photos", "Upload photos and thank guests after the celebration.", "After Event", "low"),
  ],
  anniversary: [
    task("Define anniversary tone", "Choose whether the event is intimate, family-centered, formal, or public.", "Foundation", "high"),
    task("Set budget", "Allocate funds for venue, food, decor, media, entertainment, and gifts.", "Foundation", "medium"),
    task("Book venue", "Confirm capacity, layout, accessibility, and timing.", "Vendors & Venue", "high"),
    task("Confirm catering", "Plan meal style, drinks, cake or dessert, and dietary needs.", "Vendors & Venue", "high"),
    task("Prepare guest list", "List family, friends, colleagues, VIPs, and out-of-town guests.", "Guests & Communications", "high"),
    task("Send invitations", "Share event details, RSVP deadline, and dress code.", "Guests & Communications", "high"),
    task("Collect memories", "Gather photos, videos, messages, speeches, and milestone moments.", "Program & Experience", "medium"),
    task("Plan tribute program", "Schedule speeches, slideshow, toast, performance, or renewal moment.", "Program & Experience", "medium"),
    task("Confirm decor and signage", "Prepare table decor, photo wall, welcome signage, and milestone display.", "Final Checks", "medium"),
    task("Confirm vendor timing", "Share setup, food service, program, and teardown schedule.", "Final Checks", "high"),
    task("Host celebration", "Manage arrivals, program flow, photos, meal service, and closing.", "Event Day", "high"),
    task("Send appreciation messages", "Thank attendees and share selected photos or videos.", "After Event", "low"),
  ],
  graduation: [
    task("Confirm graduation details", "Record ceremony date, venue, school requirements, and family plan.", "Foundation", "high"),
    task("Set celebration budget", "Plan venue, food, attire, photos, decor, transport, and gifts.", "Foundation", "medium"),
    task("Book celebration venue", "Confirm home setup, restaurant, hall, or outdoor venue.", "Vendors & Venue", "medium"),
    task("Book photography", "Plan portraits, ceremony coverage, and family photos.", "Vendors & Venue", "medium"),
    task("Plan food and drinks", "Choose menu, service style, cake, and dietary options.", "Vendors & Venue", "medium"),
    task("Create guest list", "Prepare family, friends, classmates, teachers, and mentors.", "Guests & Communications", "high"),
    task("Send invitations", "Share ceremony or party details, RSVP date, and location instructions.", "Guests & Communications", "high"),
    task("Prepare graduate spotlight", "Collect photos, achievements, certificates, and messages.", "Program & Experience", "medium"),
    task("Confirm attire and regalia", "Check outfit, gown, cap, accessories, and backup items.", "Final Checks", "high"),
    task("Confirm transport", "Plan arrival times, parking, pickup points, and family movement.", "Final Checks", "medium"),
    task("Run celebration timeline", "Track arrivals, photos, meal, speeches, cake, and gifts.", "Event Day", "medium"),
    task("Send thank-you messages", "Thank guests and share photos after the celebration.", "After Event", "low"),
  ],
  traditional_ceremony: [
    task("Confirm cultural requirements", "Align with elders and family on customs, roles, sequence, and expectations.", "Foundation", "high"),
    task("Set ceremony budget", "Plan spending for venue, food, attire, gifts, transport, decor, and ceremonial items.", "Foundation", "high"),
    task("Book ceremony venue", "Confirm home, village, hall, outdoor space, seating, and weather plan.", "Vendors & Venue", "high"),
    task("Plan traditional catering", "Confirm menu, serving flow, family contributions, and guest count.", "Vendors & Venue", "high"),
    task("Prepare ceremonial items", "List required gifts, fabrics, utensils, symbolic items, and presentation needs.", "Program & Experience", "high"),
    task("Confirm family roles", "Assign spokespeople, elders, ushers, food leads, and protocol support.", "Guests & Communications", "high"),
    task("Invite guests and family groups", "Share date, time, location, dress expectations, and protocol notes.", "Guests & Communications", "high"),
    task("Plan attire", "Confirm traditional outfits, colors, accessories, and backup clothing.", "Final Checks", "medium"),
    task("Confirm music and program", "Set sequence for arrival, greetings, rituals, performances, meal, and closing.", "Program & Experience", "medium"),
    task("Brief key family members", "Review roles, timing, protocol, gifts, and who handles decisions.", "Final Checks", "high"),
    task("Manage ceremony flow", "Coordinate arrivals, elders, food, rituals, announcements, and photos.", "Event Day", "high"),
    task("Thank families and elders", "Send appreciation messages and settle any remaining obligations.", "After Event", "medium"),
  ],
  gala: [
    task("Define gala purpose", "Clarify fundraising, awards, celebration, brand, or community objective.", "Foundation", "high"),
    task("Set gala budget", "Plan venue, production, catering, decor, entertainment, security, and VIP needs.", "Foundation", "high"),
    task("Book formal venue", "Confirm ballroom, banquet hall, stage, seating, access, and premium guest flow.", "Vendors & Venue", "high"),
    task("Secure production and AV", "Plan stage, lighting, sound, screens, cueing, and show caller support.", "Vendors & Venue", "high"),
    task("Confirm catering and bar", "Select formal menu, service style, drinks, dietary handling, and timing.", "Vendors & Venue", "high"),
    task("Build VIP and guest list", "Prepare sponsors, honorees, executives, donors, media, and table hosts.", "Guests & Communications", "high"),
    task("Send formal invitations", "Share invitation, RSVP process, dress code, arrival time, and table details.", "Guests & Communications", "high"),
    task("Build program script", "Schedule welcome, dinner, awards, performances, fundraising, speeches, and closing.", "Program & Experience", "high"),
    task("Confirm awards or donor moments", "Prepare names, trophies, citations, donation process, and stage movement.", "Program & Experience", "medium"),
    task("Run show rehearsal", "Test stage cues, speeches, media, lighting, music, and award handoffs.", "Final Checks", "high"),
    task("Manage VIP arrival", "Coordinate check-in, seating, media photos, program flow, and issue escalation.", "Event Day", "high"),
    task("Send post-gala report", "Share thanks, photos, fundraising results, sponsor mentions, and next steps.", "After Event", "medium"),
  ],
  private_party: [
    task("Choose party concept", "Define theme, guest size, tone, dress code, and host preferences.", "Foundation", "high"),
    task("Set budget", "Plan venue, food, drinks, entertainment, decor, transport, and contingency.", "Foundation", "medium"),
    task("Book venue or setup location", "Confirm space, capacity, seating, noise rules, parking, and cleanup.", "Vendors & Venue", "high"),
    task("Plan food and drinks", "Choose menu, bar, snacks, dessert, and dietary options.", "Vendors & Venue", "medium"),
    task("Book entertainment", "Confirm DJ, live music, games, performer, playlist, or activity host.", "Program & Experience", "medium"),
    task("Create guest list", "Prepare invitees, groups, plus-ones, access rules, and RSVP tracking.", "Guests & Communications", "high"),
    task("Send invitations", "Share date, time, location, RSVP deadline, and privacy expectations.", "Guests & Communications", "high"),
    task("Confirm decor and layout", "Plan entrance, seating, food station, dance area, and photo spot.", "Final Checks", "medium"),
    task("Confirm supplies", "Check ice, cups, plates, signage, chargers, first aid, and backup items.", "Final Checks", "medium"),
    task("Run party flow", "Track arrivals, food, activities, music, photos, and closeout.", "Event Day", "medium"),
    task("Share photos and thanks", "Send a short thank-you and share selected photos.", "After Event", "low"),
  ],
  community_event: [
    task("Define community goal", "Clarify audience, purpose, expected turnout, partners, and success measure.", "Foundation", "high"),
    task("Confirm permissions", "Check venue permission, local authority needs, safety requirements, and insurance.", "Foundation", "high"),
    task("Set event budget", "Plan venue, tents, sound, security, toilets, signage, food, and volunteer needs.", "Foundation", "high"),
    task("Book venue or public space", "Confirm layout, access, parking, power, sanitation, weather, and crowd flow.", "Vendors & Venue", "high"),
    task("Arrange safety and security", "Plan crowd control, first aid, security, emergency contacts, and lost child process.", "Vendors & Venue", "high"),
    task("Recruit volunteers", "Assign registration, ushering, setup, cleanup, information desk, and stage support.", "Guests & Communications", "medium"),
    task("Promote the event", "Share posters, social posts, community announcements, partner messages, and RSVP details.", "Guests & Communications", "high"),
    task("Plan program schedule", "Confirm speakers, activities, performances, breaks, and announcements.", "Program & Experience", "high"),
    task("Confirm vendor and partner booths", "Map stalls, power needs, setup times, signage, and contacts.", "Final Checks", "medium"),
    task("Run volunteer briefing", "Review assignments, timing, safety, communication, and escalation process.", "Final Checks", "high"),
    task("Manage event operations", "Track setup, arrivals, program, safety, waste, and teardown.", "Event Day", "high"),
    task("Share community recap", "Thank partners, volunteers, attendees, and publish outcomes or photos.", "After Event", "medium"),
  ],
  memorial: [
    task("Confirm family wishes", "Align on tone, guest list, cultural or faith needs, and decision makers.", "Foundation", "high"),
    task("Set service budget", "Plan venue, program printing, flowers, catering, transport, media, and support needs.", "Foundation", "medium"),
    task("Book service venue", "Confirm chapel, home, hall, graveside, or gathering space and timing.", "Vendors & Venue", "high"),
    task("Confirm officiant or speaker", "Secure faith leader, family elder, celebrant, or program host.", "Program & Experience", "high"),
    task("Plan refreshments", "Arrange food, tea, water, or reception meal with a sensitive service flow.", "Vendors & Venue", "medium"),
    task("Notify guests", "Share service details, location, dress guidance, and family contact instructions.", "Guests & Communications", "high"),
    task("Prepare program", "Collect order of service, readings, songs, tributes, and family acknowledgements.", "Program & Experience", "high"),
    task("Gather photos and memories", "Prepare a slideshow, memory table, printed photo, or tribute wall.", "Program & Experience", "medium"),
    task("Confirm seating and family support", "Reserve family seating and assign ushers or support contacts.", "Final Checks", "high"),
    task("Confirm vendor timing", "Review flowers, sound, program printing, catering, and transport arrivals.", "Final Checks", "medium"),
    task("Coordinate service flow", "Manage arrivals, seating, program, tributes, refreshments, and family needs.", "Event Day", "high"),
    task("Send appreciation notes", "Thank guests, helpers, speakers, and service providers after the memorial.", "After Event", "low"),
  ],
};

export const priorities = ["low", "medium", "high"];

export function getTaskSuggestions(eventType = DEFAULT_EVENT_TYPE_ID) {
  const normalizedType = normalizeEventType(eventType);
  return eventTaskSuggestions[normalizedType] || eventTaskSuggestions[DEFAULT_EVENT_TYPE_ID];
}

export function getTaskCategories(eventType = DEFAULT_EVENT_TYPE_ID) {
  const suggestions = getTaskSuggestions(eventType);
  const categorySet = new Set(BASE_CATEGORIES);
  suggestions.forEach((suggestion) => categorySet.add(suggestion.category));
  return Array.from(categorySet);
}

export const taskSuggestions = getTaskSuggestions(DEFAULT_EVENT_TYPE_ID);
export const categories = getTaskCategories(DEFAULT_EVENT_TYPE_ID);
