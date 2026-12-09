import type { Guide } from "./types";

export const guide = {
  slug: "class-10-light-ray-diagrams",
  title: "Class 10 Light Ray Diagrams and Numericals",
  seoTitle: "Class 10 Light Ray Diagrams",
  summary:
    "Practise ray diagrams, image descriptions and sign checks for Class 10 mirrors and lenses with original worked examples.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A ray diagram shows how light travels before and after meeting a mirror or lens. A numerical answer adds a distance or size, but it should agree with the picture. These original exercises use the usual school sign convention with light entering from the left. Use the convention your course specifies and write it down before substituting values.",
  sections: [
    {
      id: "set-up-the-picture-before-drawing-rays",
      heading: "Set up the picture before drawing rays",
      paragraphs: [
        "Draw the principal axis and mark the mirror pole or the optical centre of the lens. For a spherical mirror, mark its principal focus and centre of curvature on the side appropriate to the mirror. For a thin lens, mark focal positions on either side of the centre. Put the object in the position specified and show its top with an arrow. This makes later statements about a taller, smaller or inverted image easier to check.",
        "Give your incoming rays a direction. For a mirror, a ray reflects back into the same side of the space that the incoming ray came from. For a lens, the ray is refracted as it travels through. Draw a clear point where the ray meets the mirror or lens and continue it in the correct direction. Avoid extending a real ray through a surface when the rule you are using calls for reflection.",
      ],
    },
    {
      id: "follow-two-rays-for-a-concave-mirror",
      heading: "Follow two rays for a concave mirror",
      paragraphs: [
        "Take a concave mirror with the object beyond the centre of curvature. Draw one incident ray parallel to the axis. After reflection it passes through the focus. A second ray directed through the centre of curvature returns along the same path because it meets the mirror along a normal. Start both rays at the top of the object. Their reflected paths meet between the focus and centre of curvature.",
        "The intersection gives the image of the top of the arrow. In this arrangement, the image is real, inverted and smaller. Check that the reflected paths themselves meet. If you found the intersection by extending the rays backwards, you have drawn a different situation. Redraw the centre and focus before correcting the image arrow.",
      ],
    },
    {
      id: "work-through-a-mirror-numerical",
      heading: "Work through a mirror numerical",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: object beyond the centre of curvature",
          paragraphs: [
            "Use a concave mirror with focal length f = −10 cm and object distance u = −30 cm. In the stated convention, the object and focus lie to the left of the pole. The mirror equation is 1/f = 1/v + 1/u. Rearranging gives 1/v = −1/10 + 1/30 = −1/15, so v = −15 cm. The image is on the left, between the focus 10 cm away and the centre of curvature 20 cm away.",
            "For this mirror, magnification is −v/u. Substituting gives −(−15)/(−30) = −0.5. The negative sign describes the inverted image. The magnitude tells you its height is half the object's height. If the object is 4 cm tall, the image height is −2 cm in the chosen vertical convention. State the physical description in words as well as the signed number if asked.",
          ],
        },
      ],
    },
    {
      id: "compare-the-same-idea-for-a-convex-lens",
      heading: "Compare the same idea for a convex lens",
      paragraphs: [
        "For a convex lens, a ray parallel to the axis goes through the far focus after passing through the lens. In the thin-lens diagram, a ray through the optical centre is drawn straight. Mark the far focus on the side opposite the object before choosing the first ray. If the object is beyond twice the focal length, those rays meet between the far focus and twice that distance.",
        "Try an ideal convex lens with f = +10 cm and u = −30 cm. The lens equation in this convention is 1/f = 1/v − 1/u. This gives 1/v = 1/10 − 1/30 = 1/15, so v = +15 cm. The thin-lens magnification is v/u, which is −0.5. The image is inverted and smaller, and it forms on the opposite side of the lens from the object.",
      ],
    },
    {
      id: "recognise-a-virtual-image-in-your-diagram",
      heading: "Recognise a virtual image in your diagram",
      paragraphs: [
        "Move the object inside the focal length of the convex lens. The emerging rays spread out on the far side. Draw their backward extensions as dashed lines. The extensions meet on the object's side and show where the image appears to be. In this case it is virtual, erect and magnified. Use solid lines for the paths and dashed lines for extensions so the distinction is visible.",
        "A similar check helps with a concave mirror when the object is between its pole and focus. The real reflected rays spread out, and their backward extensions appear to meet behind the mirror. If you see an answer claiming a real image, look for an actual meeting of the outgoing rays. The extension lines represent the apparent position in this diagram.",
      ],
    },
    {
      id: "use-the-diagram-to-check-working",
      heading: "Use the diagram to check working",
      paragraphs: [
        "Choose a relevant problem in the Science archive or the Light notes. Sketch a rough diagram before doing the arithmetic, then predict the side and orientation of the image. After computing, compare that prediction with the distance and magnification signs. If one disagrees, check whether you used the mirror formula for a lens or applied a distance sign from a different convention.",
        "Make a separate line for the physical answer. A negative image height tells you the image is inverted in the stated system, while the size is a positive length. An image distance such as +15 cm needs its reference point and side explained. Review those details before starting a second question with a different object position.",
      ],
    },
    {
      id: "check-what-happens-when-the-object-moves",
      heading: "Check what happens when the object moves",
      paragraphs: [
        "With the same convex lens, place the object 20 cm away instead of 30 cm. For f = +10 cm and u = −20 cm, 1/v = 1/10 − 1/20 = 1/20, so v = +20 cm and the magnification is −1. The image is the same size as the object and inverted. Put both positions into your sketch and see how the result differs from the earlier image, which was smaller.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 10 Science paper collection",
      href: "/rajasthanboard/class-10/science",
    },
    {
      label: "Science (S-07) - RBSE Class 10, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-science-s-07-2026",
    },
    {
      label: "Science 07 - RBSE Class 10 Model Paper, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-model-paper-science-07-2027",
    },
  ],
  notes: [
    {
      label: "Light – Reflection and Refraction chapter notes",
      href: "/notes/cbse-class-10-science-chapter-9",
    },
  ],
  relatedSlugs: ["class-10-electricity-numericals"],
} satisfies Guide;
