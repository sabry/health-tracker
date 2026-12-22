// Small inline stick-figure pictograms, one per exercise. Plain SVG built
// from a few circles/lines/curves — no external image files, so they stay
// crisp at any size and keep working fully offline (no network fetch, no
// extra files for the service worker to cache). They're not meant to be
// anatomically precise, just a quick visual cue for exercises that can be
// hard to picture from the name and instructions alone (bird dog,
// superman, tandem stance, cat-cow, and a few others).
//
// Coordinate space is a fixed 0–64 box. `currentColor` is used for stroke
// so the icon's color follows whatever CSS sets on its container.

const STROKE = 4.5;

function wrap(inner) {
  return `<svg viewBox="0 0 64 64" class="ex-icon-svg" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}
function dot(x, y, r = 5) {
  return `<circle cx="${x}" cy="${y}" r="${r}" />`;
}
function bone(x1, y1, x2, y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
}
function curve(d) {
  return `<path d="${d}" />`;
}
function ground(y = 58, x1 = 4, x2 = 60) {
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-width="2" stroke-dasharray="2 4" stroke-opacity="0.4" />`;
}
function weight(x, y) {
  return `<circle cx="${x}" cy="${y}" r="3" fill="currentColor" stroke="none" />`;
}

export const EXERCISE_ICONS = {
  pushups: wrap(
    ground() +
      dot(10, 28) +
      bone(16, 30, 44, 34) + // near-horizontal body, shoulder to hip
      bone(44, 34, 58, 40) + // hip to feet
      bone(16, 30, 14, 42) + // upper arm
      bone(14, 42, 17, 52) // forearm to hand on the ground
  ),
  situps: wrap(
    ground() +
      dot(38, 28) +
      bone(40, 52, 24, 44) + // hip to bent knee
      bone(24, 44, 18, 52) + // knee to foot, flat on ground
      bone(40, 52, 36, 34) + // hip to shoulder, torso curling up
      bone(36, 34, 28, 36) // arm reaching toward the knees
  ),
  "chair-stand": wrap(
    ground() +
      `<line x1="10" y1="40" x2="20" y2="40" stroke-width="2" stroke-dasharray="2 3" stroke-opacity="0.5" />` + // implied seat edge, just behind the knee
      dot(30, 12) +
      bone(32, 18, 36, 36) + // shoulder to hip
      bone(36, 36, 22, 40) + // hip to knee, pushed back and bent
      bone(22, 40, 28, 58) + // knee to foot
      bone(32, 20, 38, 26) // arms crossed over chest
  ),
  "one-foot-balance": wrap(
    ground() +
      dot(32, 10) +
      bone(32, 16, 14, 16) + // arm out, for balance
      bone(32, 16, 50, 15) + // arm out, for balance
      bone(32, 16, 32, 34) + // torso
      bone(32, 34, 28, 58) + // standing leg
      bone(32, 34, 40, 46) + // lifted thigh
      bone(40, 46, 44, 40) // lifted shin, foot off the ground
  ),
  plank: wrap(
    ground() +
      dot(10, 28) +
      bone(16, 30, 44, 32) + // flat body
      bone(44, 32, 58, 36) + // hip to feet
      bone(16, 30, 16, 40) + // upper arm
      bone(16, 40, 16, 50) // forearm down to the ground (elbow support)
  ),
  "wall-sit": wrap(
    ground() +
      bone(50, 10, 50, 58) + // wall
      dot(46, 14) +
      bone(46, 19, 46, 38) + // back flat against the wall
      bone(46, 38, 28, 38) + // thigh, parallel to the ground
      bone(28, 38, 28, 58) + // shin straight down
      bone(46, 24, 38, 30) // arm resting on thigh
  ),
  "calf-raises": wrap(
    ground() +
      dot(32, 12) +
      bone(32, 17, 32, 34) + // torso
      bone(32, 34, 32, 50) + // leg straight down to the ankle
      bone(32, 50, 38, 58) + // foot angled down to the toe — heel lifted
      curve("M46,50 l4,-5 l4,5") + // "raise" chevrons, off to the side
      curve("M46,43 l4,-5 l4,5")
  ),
  "glute-bridge": wrap(
    ground() +
      dot(10, 50) +
      bone(14, 50, 32, 38) + // shoulder (on ground) up to lifted hip
      bone(32, 38, 46, 46) + // hip to knee
      bone(46, 46, 52, 56) // knee to foot, flat on the ground
  ),
  "bird-dog": wrap(
    ground() +
      dot(16, 30) +
      bone(22, 34, 40, 36) + // torso, on hands and knees
      bone(22, 34, 20, 50) + // support arm, down to the ground
      bone(40, 36, 42, 50) + // support leg, down to the ground
      bone(22, 34, 8, 26) + // opposite arm extended forward
      bone(40, 36, 58, 28) // opposite leg extended back
  ),
  "side-leg-raises": wrap(
    ground() +
      bone(14, 20, 14, 50) + // chair/wall for balance
      dot(32, 10) +
      bone(32, 16, 32, 34) +
      bone(32, 16, 18, 28) + // arm holding the support
      bone(32, 34, 28, 58) + // standing leg
      bone(32, 34, 50, 40) // raised leg, out to the side
  ),
  "step-test-2min": wrap(
    ground() +
      dot(28, 12) +
      bone(30, 17, 33, 34) +
      bone(33, 34, 30, 58) + // standing leg
      bone(33, 34, 44, 24) + // thigh driven up high
      bone(44, 24, 38, 20) + // shin folded back
      bone(30, 17, 20, 24) + // arm forward
      bone(30, 17, 44, 40) // arm back
  ),
  "tandem-stance": wrap(
    bone(16, 58, 26, 58) +
      bone(26, 58, 38, 58) + // heel-to-toe foot line
      bone(16, 55, 16, 58) + // back-heel tick
      bone(38, 55, 38, 58) + // front-toe tick
      dot(32, 12) +
      bone(32, 18, 32, 50) +
      bone(32, 20, 18, 26) + // arm out
      bone(32, 20, 46, 16) // arm out
  ),
  "hamstring-stretch": wrap(
    ground() +
      dot(32, 24) +
      bone(34, 30, 40, 46) + // torso hinged forward, seated
      bone(40, 46, 14, 50) + // extended leg, along the ground
      bone(34, 30, 20, 40) + // arm reaching toward the foot
      bone(40, 46, 50, 42) + // other leg, bent out of the way
      bone(50, 42, 54, 50)
  ),
  "calf-stretch": wrap(
    ground() +
      bone(54, 10, 54, 58) + // wall
      dot(38, 14) +
      bone(40, 20, 42, 34) +
      bone(42, 34, 34, 46) + // front leg, bent
      bone(34, 46, 30, 58) +
      bone(42, 34, 50, 58) + // back leg, straight, heel down
      bone(40, 20, 54, 18) // hands on the wall
  ),
  "hip-flexor-stretch": wrap(
    ground() +
      dot(30, 14) +
      bone(32, 20, 34, 40) +
      bone(34, 40, 22, 46) + // front leg, bent ~90°
      bone(22, 46, 22, 58) +
      bone(34, 40, 46, 50) + // back knee, down on the ground
      bone(46, 50, 54, 54) +
      bone(32, 20, 26, 32) // arm resting on the front knee
  ),
  "shoulder-stretch": wrap(
    ground() +
      dot(32, 12) +
      bone(32, 17, 32, 34) +
      bone(32, 34, 28, 58) +
      bone(32, 34, 36, 58) +
      bone(32, 18, 44, 20) + // arm pulled across the body
      bone(44, 20, 18, 22) +
      bone(32, 20, 40, 24) // other hand holding it in place
  ),
  "lower-back-stretch": wrap(
    ground() +
      dot(10, 50) +
      bone(14, 50, 20, 50) + // back flat on the ground
      bone(20, 50, 34, 30) + // thigh pulled toward the chest
      bone(34, 30, 38, 26) + // shin tucked
      bone(20, 50, 36, 32) // arms wrapped around the knees
  ),
  "towel-row": wrap(
    ground() +
      dot(20, 20) +
      bone(20, 26, 22, 48) + // upright spine, sitting tall
      bone(22, 48, 52, 48) + // legs straight along the ground
      bone(20, 26, 8, 30) + // elbow driven back
      bone(8, 30, 16, 34) + // hand near the ribs
      bone(16, 34, 52, 48) // towel line down to the feet
  ),
  "triceps-dips": wrap(
    ground() +
      bone(40, 38, 54, 38) + // chair seat edge
      dot(30, 24) +
      bone(34, 30, 38, 42) +
      bone(34, 30, 42, 36) + // arm bent back to the seat
      bone(42, 36, 44, 38) +
      bone(38, 42, 26, 46) + // legs out front, knees bent
      bone(26, 46, 22, 58)
  ),
  "shoulder-press": wrap(
    ground() +
      dot(32, 14) +
      bone(32, 20, 32, 36) +
      bone(32, 36, 28, 58) +
      bone(32, 36, 36, 58) +
      bone(32, 20, 20, 6) + // arm pressed overhead
      bone(32, 20, 44, 6) + // arm pressed overhead
      weight(20, 6) +
      weight(44, 6)
  ),
  "trunk-rotation": wrap(
    ground() +
      dot(34, 10) +
      bone(20, 19, 44, 21) + // shoulder line, rotated
      bone(32, 20, 32, 36) +
      bone(24, 36, 40, 36) + // hip line, facing forward
      bone(32, 36, 26, 58) +
      bone(32, 36, 38, 58) +
      bone(32, 19, 42, 16) // arms following the rotation
  ),
  superman: wrap(
    ground(40) +
      dot(8, 20) +
      bone(16, 30, 38, 34) + // torso, close to the ground
      bone(38, 34, 58, 22) + // legs lifted
      bone(16, 30, 6, 22) // arms extended forward, lifted
  ),
  "step-ups": wrap(
    bone(36, 48, 56, 48) +
      bone(36, 48, 36, 58) +
      bone(56, 48, 56, 58) +
      bone(36, 58, 56, 58) + // step block
      dot(28, 10) +
      bone(30, 16, 34, 30) +
      bone(34, 30, 40, 42) + // front leg, stepping onto the step
      bone(40, 42, 44, 48) +
      bone(34, 30, 24, 46) + // trailing leg
      bone(24, 46, 20, 58) +
      bone(30, 16, 20, 26) // swinging arm
  ),
  "cat-cow": wrap(
    ground(52) +
      dot(16, 34) +
      curve("M22,36 Q32,24 42,36") + // spine arched upward
      bone(22, 36, 20, 50) + // front support
      bone(42, 36, 44, 50) // back support
  ),
  "neck-stretch": wrap(
    ground() +
      dot(22, 14) +
      bone(24, 18, 32, 26) + // tilted neck line, head to shoulder
      bone(32, 26, 32, 36) + // spine
      bone(32, 36, 28, 58) +
      bone(32, 36, 36, 58) +
      bone(32, 28, 22, 20) // hand reaching up to assist the tilt
  ),
};
