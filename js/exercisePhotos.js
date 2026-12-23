// One reference photo per exercise, keyed by the exercise's id in
// exercises.js. The files are images/exercises/<id>.webp. Several show the
// start and finish of the movement side by side in one image.
//
// `w`/`h` are the file's pixel size, so the page can reserve the right
// space and cards don't jump around while photos load. `caption` is the one
// thing to notice in the photo, or how it differs from the instructions.
//
// To swap a photo, replace the .webp, update its w/h here, and bump
// CACHE_VERSION in sw.js. Sources and photographers are listed in the
// README under "Photo credits".
export const EXERCISE_PHOTOS = {
  "pushups": {
    w: 956, h: 398,
    alt: "Two older men doing push-ups: one with straight arms at the top, one lowered near the floor.",
    caption: "Left: top, arms straight. Right: bottom, chest near the floor.",
  },
  "situps": {
    w: 949, h: 632,
    alt: "Woman doing a crunch on a mat, knees bent, shoulders lifted off the floor.",
    caption: "Knees bent, shoulders curl up, lower back stays down.",
  },
  "chair-stand": {
    w: 472, h: 380,
    alt: "Man rising from a chair in three steps: seated, leaning forward with arms out, then standing up.",
    caption: "Sit, lean forward, then stand all the way up.",
  },
  "one-foot-balance": {
    w: 472, h: 380,
    alt: "Man standing on one foot with one hand on the back of a chair.",
    caption: "Keep a chair within reach in case you wobble.",
  },
  "plank": {
    w: 949, h: 632,
    alt: "Woman holding a forearm plank, body straight from shoulders to ankles.",
    caption: "Forearms down, one straight line from shoulders to ankles.",
  },
  "wall-sit": {
    w: 577, h: 721,
    alt: "Woman in a wall sit, back against the wall, knees bent, holding a medicine ball.",
    caption: "Back flat on the wall. Slide lower until your thighs are level. You don't need the ball.",
  },
  "calf-raises": {
    w: 472, h: 380,
    alt: "Woman standing on tiptoe behind a chair, hands on the chair back.",
    caption: "Heels up, weight on the balls of your feet, chair for balance.",
  },
  "glute-bridge": {
    w: 913, h: 608,
    alt: "Woman lying on her back with knees bent and hips lifted.",
    caption: "Feet flat, hips up. Your arms can just lie flat at your sides.",
  },
  "bird-dog": {
    w: 949, h: 632,
    alt: "Woman on one hand and one knee, opposite arm reaching forward and opposite leg reaching back.",
    caption: "Opposite arm and leg. Lifting the leg to hip height is enough.",
  },
  "side-leg-raises": {
    w: 472, h: 380,
    alt: "Woman holding a chair and lifting one straight leg out to the side.",
    caption: "Leg straight out to the side, body upright, hands on a chair.",
  },
  "step-test-2min": {
    w: 949, h: 632,
    alt: "Man marching in place in a living room with one knee raised.",
    caption: "March in place. Your knee only has to reach halfway between kneecap and hip.",
  },
  "tandem-stance": {
    w: 472, h: 380,
    alt: "Woman standing with one foot directly in front of the other, arms out for balance.",
    caption: "Front heel touching back toes, in one straight line.",
  },
  "hamstring-stretch": {
    w: 472, h: 380,
    alt: "Woman sitting sideways on a bench with one leg stretched out along it, leaning forward from the hips.",
    caption: "Leg straight on a bench or sofa, back straight, lean from the hips.",
  },
  "calf-stretch": {
    w: 472, h: 380,
    alt: "Woman with hands on a wall, one leg stepped back, shown in two positions.",
    caption: "Back leg straight, heel down, then lean into the wall.",
  },
  "hip-flexor-stretch": {
    w: 913, h: 684,
    alt: "Older man kneeling on one knee, hips shifted forward, hands resting on a foam block.",
    caption: "Back knee down, hips shift forward. A block or chair helps with balance.",
  },
  "shoulder-stretch": {
    w: 866, h: 649,
    alt: "Older man pulling one arm across his chest with the other arm.",
    caption: "One arm straight across your chest, the other pulls it in.",
  },
  "lower-back-stretch": {
    w: 949, h: 632,
    alt: "Woman lying on her back hugging both knees toward her chest.",
    caption: "Hug both knees in and let your lower back relax into the floor.",
  },
  "towel-row": {
    w: 472, h: 380,
    alt: "Woman sitting in a chair with a resistance band under her feet, elbows pulled back.",
    caption: "Band under both feet, elbows pulled back until hands reach your hips.",
  },
  "triceps-dips": {
    w: 956, h: 474,
    alt: "Man doing dips on a low wall: arms straight, then elbows bent with hips lowered.",
    caption: "Left: arms straight. Right: elbows bent, hips lower. Bend your knees to make it easier.",
  },
  "shoulder-press": {
    w: 472, h: 380,
    alt: "Woman in a chair with hand weights at shoulder height, then pressed overhead.",
    caption: "From shoulder height, press straight up. Shown sitting; standing is the same.",
  },
  "trunk-rotation": {
    w: 632, h: 790,
    alt: "Man standing with feet apart, chest and arms turned to one side.",
    caption: "Chest and arms turn, hips keep facing forward. Then the other side.",
  },
  "superman": {
    w: 949, h: 632,
    alt: "Man lying face down with chest and legs lifted off the floor, arms back along his sides.",
    caption: "Chest and legs lift a little. Arms back, as here, is easier than arms in front.",
  },
  "step-ups": {
    w: 956, h: 630,
    alt: "Woman stepping onto a low platform with one foot, then standing on it with both.",
    caption: "One foot up, then bring the other up to join it.",
  },
  "cat-cow": {
    w: 956, h: 398,
    alt: "Woman on hands and knees: belly dropped and chest lifted, then back rounded.",
    caption: "Left: cow, belly down, chest up. Right: cat, back rounded, chin tucked.",
  },
  "neck-stretch": {
    w: 949, h: 632,
    alt: "Woman tilting her head to one side with her hand resting on top of her head.",
    caption: "Ear toward shoulder. The hand just rests there, no pulling.",
  },
};
