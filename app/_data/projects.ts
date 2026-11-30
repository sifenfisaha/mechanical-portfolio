import type { StaticImageData } from "next/image";
import aeroRaceCar from "@/public/images/sunex/cad-aero-race-car.webp";
import bottleJack from "@/public/images/sunex/cad-bottle-jack.webp";
import excavatorCad from "@/public/images/sunex/cad-excavator.webp";
import jebena from "@/public/images/sunex/cad-jebena.webp";
import stepperMotor from "@/public/images/sunex/cad-stepper-motor.webp";
import moldFourCavity from "@/public/images/sunex/mold-four-cavity-runner.webp";
import moldMultiCavity from "@/public/images/sunex/mold-multi-cavity-assembly.webp";
import moldSteeringWheel from "@/public/images/sunex/mold-steering-wheel.webp";
import coaxialHelicopter from "@/public/images/sunex/cad-coaxial-helicopter.webp";
import cylinderHead from "@/public/images/sunex/cad-cylinder-head-exploded.webp";
import landingGear from "@/public/images/sunex/cad-landing-gear.webp";
import vTwin from "@/public/images/sunex/cad-v-twin-powertrain.webp";
import hydraulicLift from "@/public/images/sunex/hydraulic-lift.webp";
import injeraMachine from "@/public/images/sunex/injera-machine.webp";

// Real SUNEX LAB projects. A gallery item without `src` is a titled slot that
// renders a placeholder; add `src` (an imported image from /public/images/...)
// and `alt` to show the picture instead. The first gallery item is used as
// the project cover.
//
// Only record facts the owner has confirmed. Targets stay labelled as
// targets; do not add measured results until they are documented.

export type GalleryItem = {
  title: string;
  src?: StaticImageData;
  alt?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Short tag used for filtering, e.g. "Automation". */
  category: string;
  /** Full category line from the brief. */
  categories: string[];
  /** Honest label for what kind of project this is. */
  type: string;
  role: string;
  institution?: string;
  period?: string;
  summary: string;
  overview: string[];
  objective: string;
  contributions: string[];
  /** Heading for the contributions list; defaults to "My contributions". */
  contributionsLabel?: string;
  methodology: string[];
  tools: string[];
  details: { title: string; text: string }[];
  finalDesign: string;
  highlight: string;
  results: { value: string; label: string }[];
  limitations: string[];
  gallery: GalleryItem[];
};

export const projects: Project[] = [
  {
    slug: "automatic-injera-baking-machine",
    title: "Fully Automatic Injera Baking Machine",
    category: "Automation",
    categories: ["Mechanical Design", "Automation", "Product Development"],
    type: "University engineering project",
    role: "Lead Mechanical Designer & Automation Programmer",
    institution: "Adama Science and Technology University",
    period: "July–September 2025",
    summary:
      "An automated solution for traditional injera production, designed to improve efficiency and reduce manual operations.",
    overview: [
      "The Fully Automatic Injera Baking Machine is an engineering project focused on developing an automated solution for traditional injera production.",
      "As the lead mechanical designer and automation programmer, I contributed to the development of the machine's mechanical structure, component layout, batter tank, spreading mechanism, and automation concept.",
    ],
    objective:
      "Improve production efficiency, reduce manual operations, and develop a more systematic baking process, with a design target of approximately 80 injera per hour.",
    contributions: [
      "Mechanical design and 3D modeling using SolidWorks",
      "Development of the batter tank",
      "Design of the batter spreading mechanism",
      "Machine frame and component arrangement",
      "Automation programming and control-system integration",
      "Engineering design documentation and presentation",
    ],
    methodology: [
      "Defined the design objective around production efficiency, reduced manual handling and a target output of about 80 injera per hour.",
      "Modeled the machine's mechanical structure and components in SolidWorks.",
      "Developed the batter tank and the batter spreading mechanism as the core process subsystems.",
      "Arranged the machine frame and component layout around those subsystems.",
      "Developed the automation concept, programmed the control logic and integrated the control system.",
      "Documented the engineering design and presented it.",
    ],
    tools: ["SolidWorks", "Mechanical Design", "Automation", "Control Systems"],
    details: [
      {
        title: "Batter tank",
        text: "Batter storage for the automated baking process, developed as part of the machine's mechanical design.",
      },
      {
        title: "Spreading mechanism",
        text: "The mechanism that spreads batter for baking, replacing a step that is traditionally done by hand.",
      },
      {
        title: "Frame & component layout",
        text: "The machine frame and the arrangement of components that carries the process subsystems.",
      },
      {
        title: "Automation & control",
        text: "The automation concept, control programming and control-system integration that coordinate the baking process.",
      },
    ],
    finalDesign:
      "A complete machine assembly combining the frame, batter tank, spreading mechanism and automation system into a single production unit.",
    highlight:
      "A multidisciplinary engineering project combining mechanical design, automation, and practical product development.",
    results: [
      { value: "≈80", label: "Injera per hour (design target)" },
      { value: "3", label: "Disciplines: mechanical, automation, product" },
    ],
    limitations: [
      "The production rate shown is the design target, not a measured result.",
      "Test data and performance measurements will be added here once documented.",
    ],
    gallery: [
      {
        title: "Fully automatic injera baking machine",
        src: injeraMachine,
        alt: "The SUNEX injera baking machine with its batter dispenser over the baking plate and a touchscreen control panel",
      },
      { title: "Exploded assembly view" },
      { title: "Batter tank design" },
      { title: "Spreading mechanism" },
      { title: "Machine frame" },
      { title: "Technical drawings" },
      { title: "Machine photographs" },
      { title: "Motion study / design animation" },
    ],
  },
  {
    slug: "hydraulic-hand-lift",
    title: "Hydraulic Hand Lift Design",
    category: "Hydraulic Systems",
    categories: ["Mechanical Design", "Hydraulic Systems", "Engineering Analysis"],
    type: "Design project",
    role: "Mechanical Design & Engineering Analysis",
    summary:
      "A hydraulic lifting concept intended to reduce manual lifting effort and improve material-handling practices.",
    overview: [
      "This project focused on developing a hydraulic lifting solution intended to reduce manual lifting effort and improve material-handling practices.",
      "The design explored the application of hydraulic mechanisms, structural components, and mechanical principles to develop a practical lifting concept.",
      "My contribution focused on the SolidWorks design, component arrangement, engineering calculations, and technical presentation.",
    ],
    objective:
      "Develop a practical lifting concept that reduces manual lifting effort and improves material-handling practices, with ergonomic and workplace safety in mind.",
    contributions: [
      "3D mechanical modeling using SolidWorks",
      "Assembly development",
      "Hydraulic component arrangement",
      "Engineering calculations",
      "Design evaluation",
      "Ergonomic and workplace safety considerations",
      "Technical presentation",
    ],
    methodology: [
      "Framed the problem around manual lifting effort and material-handling practices.",
      "Modeled the lift components and developed the assembly in SolidWorks.",
      "Arranged the hydraulic components within the structure.",
      "Carried out engineering calculations and evaluated the design.",
      "Reviewed the design for ergonomics and workplace safety.",
      "Prepared the technical presentation.",
    ],
    tools: ["SolidWorks", "Hydraulic Systems", "Engineering Mechanics"],
    details: [
      {
        title: "Hydraulic cylinder",
        text: "The hydraulic actuator that provides the lifting force.",
      },
      {
        title: "Lifting mechanism",
        text: "The mechanism that transfers the hydraulic force to the load.",
      },
      {
        title: "Structural frame",
        text: "The frame that supports the load and carries the hydraulic components.",
      },
      {
        title: "Ergonomics & safety",
        text: "Design considerations for safer, lower-effort lifting in the workplace.",
      },
    ],
    finalDesign:
      "A complete hydraulic lift assembly with its cylinder, lifting mechanism and structural frame modeled in SolidWorks.",
    highlight:
      "Applying mechanical engineering principles to develop a solution for practical material-handling challenges.",
    results: [],
    limitations: [
      "This is a design concept developed through CAD modeling and engineering calculations.",
      "Calculation results and dimensioned drawings will be added here once published.",
    ],
    gallery: [
      {
        title: "Hydraulic hand lift",
        src: hydraulicLift,
        alt: "A yellow and black hydraulic hand lift with forks, mast, lifting cylinder and steering handle",
      },
      { title: "Hydraulic cylinder" },
      { title: "Lifting mechanism" },
      { title: "Structural frame" },
      { title: "Exploded view" },
      { title: "Dimensioned technical drawings" },
      { title: "Engineering calculations" },
      { title: "Design presentation" },
    ],
  },
  {
    slug: "selected-mechanical-cad-designs",
    title: "Selected Mechanical CAD Designs",
    category: "CAD",
    categories: ["Mechanical Design", "CAD", "3D Modeling"],
    type: "Design exercises & learning projects",
    role: "Designer",
    contributionsLabel: "Design categories",
    summary:
      "A collection of mechanical models and design exercises showing my CAD workflow, from components to full assemblies.",
    overview: [
      "A collection of mechanical models and engineering design exercises demonstrating my interest in mechanical components, 3D modeling, assemblies, and product development.",
      "The collection showcases my CAD workflow and ability to develop mechanical concepts using professional design software.",
    ],
    objective:
      "Build and demonstrate CAD skill across a range of mechanical components, assemblies and drawings.",
    contributions: [
      "Mechanical Components",
      "Gear Systems",
      "Shafts and Couplings",
      "Bearings and Housings",
      "Mechanical Assemblies",
      "Brackets and Supports",
      "Product Concepts",
      "Technical Drawings",
    ],
    methodology: [
      "Model individual mechanical components as parametric parts.",
      "Combine parts into mechanical assemblies.",
      "Produce exploded views and renders to explain each design.",
      "Document designs with engineering drawings.",
    ],
    tools: ["SolidWorks", "CATIA V5", "Autodesk Fusion 360"],
    details: [
      {
        title: "Components",
        text: "Gears, shafts, couplings, bearings, housings, brackets and supports.",
      },
      {
        title: "Assemblies",
        text: "Mechanical assemblies that bring components together into working arrangements.",
      },
      {
        title: "Product concepts",
        text: "Early-stage product ideas developed as 3D models.",
      },
      {
        title: "Drawings",
        text: "Technical drawings that document individual parts and assemblies.",
      },
    ],
    finalDesign:
      "An ongoing collection of individual models, assembly renders, exploded views and engineering drawings.",
    highlight:
      "A working record of my CAD practice across SolidWorks, CATIA V5 and Fusion 360.",
    results: [],
    limitations: [
      "These are design exercises and learning projects, not commissioned work.",
    ],
    gallery: [
      {
        title: "Aero race car concept assembly (SolidWorks)",
        src: aeroRaceCar,
        alt: "Open-wheel race car concept assembly with front wing, bargeboards, suspension links and rear diffuser in SolidWorks",
      },
      {
        title: "Coaxial-rotor compound helicopter airframe (CATIA V5)",
        src: coaxialHelicopter,
        alt: "Coaxial-rotor compound helicopter airframe with pusher propeller and wings modeled in CATIA V5",
      },
      {
        title: "Aircraft main landing gear with kinematics (CATIA V5)",
        src: landingGear,
        alt: "Aircraft main landing gear assembly with oleo strut, torque links and retraction links in CATIA V5",
      },
      {
        title: "V-twin powertrain assembly (CATIA V5)",
        src: vTwin,
        alt: "V-twin engine assembly with crankcase, front and rear cylinders and transmission case in CATIA V5",
      },
      {
        title: "DOHC cylinder head exploded view (SolidWorks)",
        src: cylinderHead,
        alt: "Exploded view of a DOHC cylinder head showing camshafts, valve springs, valves, spark plugs and gasket in SolidWorks",
      },
      {
        title: "Hydraulic excavator assembly with motion studies (SolidWorks)",
        src: excavatorCad,
        alt: "Yellow tracked hydraulic excavator assembly with boom, arm, bucket teeth and hydraulic cylinders in SolidWorks",
      },
      {
        title: "Stepper motor with timing pulley (SolidWorks)",
        src: stepperMotor,
        alt: "Stepper motor assembly with body, back plate, axial rod, timing pulley, ball bearings and fasteners in SolidWorks",
      },
      {
        title: "Jebena coffee pot assembly (SolidWorks)",
        src: jebena,
        alt: "Traditional Ethiopian jebena coffee pot with lid and a colourful base modeled as an assembly in SolidWorks",
      },
    ],
  },
  {
    slug: "hydraulic-bottle-jack",
    title: "Hydraulic Bottle Jack",
    category: "Hydraulic Systems",
    categories: ["Mechanical Design", "Hydraulic Systems", "3D Modeling"],
    type: "Design project",
    role: "Mechanical Designer",
    summary:
      "A hand-operated hydraulic bottle jack modeled in SolidWorks, with its pump, ram, release valve and base.",
    overview: [
      "A hydraulic bottle jack designed and modeled as a complete assembly in SolidWorks.",
      "The model covers the main working parts of a bottle jack: the cylinder body, the pump handle and plunger, the release valve, the ram with its threaded extension screw, and the base.",
    ],
    objective:
      "Model a complete hand-operated hydraulic jack and the components that make it work.",
    contributions: [
      "3D modeling of the jack components in SolidWorks",
      "Assembly of the pump, ram and body",
      "Pump handle and plunger linkage",
      "Release valve and base",
    ],
    methodology: [
      "Modeled the cylinder body, ram and threaded extension screw.",
      "Modeled the pump plunger, handle socket and linkage that drive it.",
      "Added the release valve, carry handle and base.",
      "Assembled the components into the complete jack.",
    ],
    tools: ["SolidWorks"],
    details: [
      {
        title: "Cylinder body & ram",
        text: "The main cylinder and the ram it pushes up, topped by a threaded extension screw and saddle.",
      },
      {
        title: "Pump & handle",
        text: "A hand pump driven by a long lever handle through a pivoting linkage.",
      },
      {
        title: "Release valve",
        text: "The valve used to release pressure and lower the load.",
      },
      {
        title: "Base",
        text: "The base plate that carries the cylinder and pump.",
      },
    ],
    finalDesign:
      "A complete hydraulic bottle jack assembly with body, ram, pump, handle, release valve and base.",
    highlight:
      "A complete hand-operated hydraulic lifting device, modeled part by part in SolidWorks.",
    results: [],
    limitations: [
      "This is a design model; no load testing or calculation results are published here.",
    ],
    gallery: [
      {
        title: "Hydraulic bottle jack assembly (SolidWorks)",
        src: bottleJack,
        alt: "Hydraulic bottle jack model with pump handle, plunger, release valve and threaded ram",
      },
    ],
  },
  {
    slug: "injection-mold-design",
    title: "Injection Mold Design",
    category: "Mold Design",
    categories: ["Mold Design", "CAD", "Manufacturing"],
    type: "Design exercises & learning projects",
    role: "Mold Designer",
    summary:
      "Injection mold tooling modeled in SolidWorks, from core and cavity splits to complete multi-plate mold assemblies.",
    overview: [
      "A set of plastic injection mold designs developed in SolidWorks, covering the tooling that turns a plastic part into a manufacturable product.",
      "The work includes a multi-plate mold assembly, a core and cavity mold for a steering wheel, and a four-cavity part layout with its runner system.",
    ],
    objective:
      "Practise designing injection mold tooling, from preparing the molded part through to a complete mold assembly.",
    contributions: [
      "Core and cavity design",
      "Parting line and draft analysis",
      "Multi-cavity layout and runner design",
      "Mold plates and mold base assembly",
      "Ejector system components",
      "Sprue and feed system",
    ],
    contributionsLabel: "Design areas",
    methodology: [
      "Model the plastic part and check it for moldability with draft and parting line analysis.",
      "Split the part into core and cavity using SolidWorks mold tools.",
      "Lay out the cavities and connect them with a runner and sprue.",
      "Build the mold plates, guide components and ejector system into a full mold assembly.",
    ],
    tools: ["SolidWorks", "SolidWorks Mold Tools"],
    details: [
      {
        title: "Multi-plate mold assembly",
        text: "A complete mold with clamping and cavity plates, guide pillars, ejector plates and a sprue bushing.",
      },
      {
        title: "Steering wheel mold",
        text: "Core and cavity tooling for a steering wheel, set into a mold frame with locating and cooling features.",
      },
      {
        title: "Four-cavity layout",
        text: "Four ABS parts molded in one shot, joined by a cross-shaped runner system to a central sprue.",
      },
      {
        title: "Moldability checks",
        text: "Draft analysis and parting line analysis used to confirm each part can be released from the mold.",
      },
    ],
    finalDesign:
      "Three mold designs: a multi-plate mold assembly, a steering wheel core and cavity mold, and a four-cavity part layout with runners.",
    highlight:
      "Designing the tooling behind plastic parts, from core and cavity to full mold assembly.",
    results: [],
    limitations: [
      "These are design exercises and learning projects, not commissioned tooling.",
    ],
    gallery: [
      {
        title: "Multi-plate injection mold assembly (SolidWorks)",
        src: moldMultiCavity,
        alt: "Isometric view of a multi-plate injection mold assembly with transparent plates showing cavities, guide pillars and ejector pins",
      },
      {
        title: "Steering wheel core and cavity mold (SolidWorks)",
        src: moldSteeringWheel,
        alt: "Injection mold half for a steering wheel showing the cavity set into a mold frame with locating features",
      },
      {
        title: "Four-cavity layout with runner system (SolidWorks)",
        src: moldFourCavity,
        alt: "Four molded ABS parts connected by a cross-shaped runner system to a central sprue",
      },
    ],
  },
  {
    slug: "gravity-water-imbalance-generator",
    title: "Gravity-Driven Water-Imbalance Generator",
    category: "Energy Systems",
    categories: ["Mechanical Design", "Energy Systems", "Power Transmission"],
    type: "Independent project",
    role: "Designer",
    summary:
      "A mechanical-to-electrical generation concept in which an unbalanced, water-filled wheel drives a multi-stage gear train to power a generator.",
    overview: [
      "An independent design project exploring how gravity acting on an unbalanced, water-filled wheel can be converted into electrical power.",
      "The wheel drives a multi-stage gear train that steps up its speed to run a generator. I modeled the full assembly in SolidWorks, including the gear train and housing components.",
    ],
    objective:
      "Design a mechanical-to-electrical generation system driven by a gravity-imbalanced, water-filled wheel.",
    contributions: [
      "System concept and layout",
      "Full assembly modeled in SolidWorks",
      "Multi-stage gear train design",
      "Housing components",
    ],
    methodology: [
      "Defined the concept: an unbalanced, water-filled wheel as the driving source.",
      "Designed a multi-stage gear train to transmit the wheel's motion to a generator.",
      "Modeled the full assembly in SolidWorks, including the gear train and housing components.",
    ],
    tools: ["SolidWorks"],
    details: [
      {
        title: "Water-imbalance wheel",
        text: "An unbalanced, water-filled wheel that turns under gravity and drives the system.",
      },
      {
        title: "Multi-stage gear train",
        text: "A gear train that transmits the wheel's motion to the generator.",
      },
      {
        title: "Generator",
        text: "Converts the mechanical rotation into electrical power.",
      },
      {
        title: "Housing",
        text: "Housing components that support and enclose the gear train.",
      },
    ],
    finalDesign:
      "A complete SolidWorks assembly of the wheel, multi-stage gear train, generator and housing.",
    highlight:
      "Exploring mechanical-to-electrical energy conversion through gear train and assembly design.",
    results: [],
    limitations: [
      "This is a design concept modeled in CAD; no performance figures have been measured.",
      "Model images will be added here once published.",
    ],
    gallery: [
      { title: "Complete generator assembly" },
      { title: "Multi-stage gear train" },
      { title: "Housing components" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
