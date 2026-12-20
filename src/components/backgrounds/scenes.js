// Composition order: light, linework, small details, strength (%).
function scene(light, shape, detail, strength = 52) {
  return { light, shape, detail, strength };
}

export const landing = {
  hero: scene("iris", "silk", "dust", 68),
  "executive-applications": scene("dawn", "prism", "dust", 58),
  about: scene("bloom", "contours", "crosses", 66),
  join: scene("horizon", "eclipse", "dust", 66),
  events: scene("pulse", "signal", "matrix", 62),
  partners: scene("twin", "links", "dust", 66),
  contact: scene("dusk", "ridge", "dust", 68),
};

// The first composition frames the title; subsequent ones sit behind the
// content and closing call to action, independent of the amount of live data.
const pages = {
  "/about": [scene("dawn", "ridge", "dust"), scene("twin", "links", "crosses"), scene("iris", "silk", "dust")],
  "/insights": [scene("pulse", "signal", "crosses"), scene("dusk", "prism", "matrix")],
  "/articles": [scene("iris", "prism", "dust"), scene("twin", "signal", "crosses")],
  "/events": [scene("twin", "silk", "dust"), scene("pulse", "echo", "matrix")],
  "/events/detail": [scene("dusk", "echo", "dust"), scene("bloom", "signal", "dust")],
  "/events/register": [scene("dawn", "silk", "crosses"), scene("pulse", "eclipse", "dust", 32)],
  "/events/success": [scene("horizon", "eclipse", "dust", 58)],
  "/community": [scene("bloom", "links", "dust"), scene("iris", "contours", "matrix")],
  "/community/post": [scene("dawn", "links", "crosses"), scene("dusk", "silk", "dust")],
  "/executives": [scene("dusk", "prism", "dust"), scene("horizon", "links", "matrix")],
  "/executive-application": [scene("pulse", "prism", "dust"), scene("iris", "contours", "dust", 32), scene("twin", "ridge", "crosses")],
  "/partners": [scene("iris", "links", "matrix"), scene("bloom", "silk", "dust")],
  "/partner-signup": [scene("twin", "contours", "crosses"), scene("dawn", "prism", "dust", 36)],
  "/contact": [scene("dusk", "links", "dust"), scene("pulse", "ridge", "dust")],
  "/join": [scene("horizon", "echo", "dust"), scene("twin", "silk", "dust", 36)],
  "/login": [scene("twin", "eclipse", "dust")],
  "/privacy": [scene("bloom", "echo", "matrix", 28), scene("pulse", "contours", "dust", 25)],
  "/terms": [scene("iris", "contours", "crosses", 28), scene("dusk", "echo", "matrix", 25)],
  "/404": [scene("dusk", "eclipse", "crosses")],
};

// Keep the workspaces quieter than the marketing pages.
const workspaces = {
  "/partner-dashboard": scene("iris", "links", "dust", 30),
  "/info": scene("twin", "ridge", "dust", 28),
  "/events/registrations": scene("iris", "signal", "matrix", 25),
  "/dashboard": scene("horizon", "silk", "dust", 32),
  "/dashboard/community": scene("pulse", "links", "dust", 25),
  "/dashboard/contracts": scene("iris", "prism", "matrix", 25),
  "/dashboard/documentation": scene("dusk", "ridge", "crosses", 25),
  "/dashboard/events": scene("twin", "signal", "matrix", 25),
  "/dashboard/executives": scene("iris", "echo", "dust", 25),
  "/dashboard/executive-applications": scene("dawn", "prism", "dust", 25),
  "/dashboard/executive-applications/detail": scene("dusk", "prism", "dust", 25),
  "/dashboard/marketing-approvals": scene("bloom", "silk", "matrix", 25),
  "/dashboard/marketing-submissions": scene("pulse", "silk", "dust", 25),
  "/dashboard/members": scene("twin", "links", "crosses", 25),
  "/dashboard/partners": scene("bloom", "links", "matrix", 25),
  "/dashboard/partner-applications": scene("dawn", "contours", "dust", 25),
  "/dashboard/users": scene("dusk", "echo", "crosses", 25),
};

export function pageKey(path) {
  if (path.startsWith("/events/register/")) {
    return path.endsWith("/success") ? "/events/success" : "/events/register";
  }
  if (path.startsWith("/events/")) {
    return path.endsWith("/registrations") ? "/events/registrations" : "/events/detail";
  }
  if (path.startsWith("/community/")) return "/community/post";
  if (path.startsWith("/dashboard/executive-applications/")) {
    return "/dashboard/executive-applications/detail";
  }
  return path;
}

export function pageScenes(key) {
  if (workspaces[key]) return [workspaces[key]];
  return pages[key] ?? [];
}