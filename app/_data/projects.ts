import type { StaticImageData } from "next/image";
import aeroRaceCar from "@/public/images/sunex/cad-aero-race-car.webp";
import bottleJack from "@/public/images/sunex/cad-bottle-jack.webp";
import coaxialHelicopter from "@/public/images/sunex/cad-coaxial-helicopter.webp";
import cylinderHead from "@/public/images/sunex/cad-cylinder-head-exploded.webp";
import jebena from "@/public/images/sunex/cad-jebena.webp";
import landingGear from "@/public/images/sunex/cad-landing-gear.webp";
import stepperMotorImage from "@/public/images/sunex/cad-stepper-motor.webp";
import vTwin from "@/public/images/sunex/cad-v-twin-powertrain.webp";
import handForkLiftRender from "@/public/images/sunex/hydraulic-lift.webp";
import injeraMachine from "@/public/images/sunex/injera-machine.webp";
import moldFourCavity from "@/public/images/sunex/mold-four-cavity-runner.webp";
import moldMultiCavity from "@/public/images/sunex/mold-multi-cavity-assembly.webp";
import moldSteeringWheel from "@/public/images/sunex/mold-steering-wheel.webp";
import airbusPoster from "@/public/images/projects/airbus-model.webp";
import airbusStill from "@/public/images/projects/airbus-model-catia.webp";
import a320neoPoster from "@/public/images/projects/airbus-a320neo.webp";
import landingGearPoster from "@/public/images/projects/aircraft-landing-gear.webp";
import injeraPoster from "@/public/images/projects/automatic-injera-baking-machine.webp";
import camPoster from "@/public/images/projects/cam-and-follower-mechanism.webp";
import carRimPoster from "@/public/images/projects/car-rim.webp";
import conveyorPoster from "@/public/images/projects/conveyor.webp";
import cranePoster from "@/public/images/projects/crane.webp";
import differentialPoster from "@/public/images/projects/differential-assembly.webp";
import excavatorPoster from "@/public/images/projects/excavator.webp";
import excavatorSolidworks from "@/public/images/projects/excavator-solidworks.webp";
import fourBarPoster from "@/public/images/projects/four-bar-link-mechanism.webp";
import gearPullerPoster from "@/public/images/projects/gear-puller.webp";
import genevaPoster from "@/public/images/projects/geneva-mechanism.webp";
import bottleJackExplodedPoster from "@/public/images/projects/hydraulic-bottle-jack-exploded.webp";
import handForkLiftPoster from "@/public/images/projects/hydraulic-hand-fork-lift.webp";
import handLiftPoster from "@/public/images/projects/hydraulic-hand-lift.webp";
import scissorJackPoster from "@/public/images/projects/hydraulic-scissor-jack.webp";
import scissorJackExplodedPoster from "@/public/images/projects/hydraulic-scissor-jack-exploded.webp";
import scissorLiftPoster from "@/public/images/projects/hydraulic-scissor-lift.webp";
import moldPoster from "@/public/images/projects/injection-mold-design.webp";
import injeraOven from "@/public/images/projects/injera-baking-oven-catia.webp";
import injeraAnnotated from "@/public/images/projects/injera-machine-annotated.webp";
import jebenaPoster from "@/public/images/projects/jebena-coffee-pot.webp";
import chairPoster from "@/public/images/projects/luxury-chair.webp";
import planetaryPoster from "@/public/images/projects/planetary-gear.webp";
import quadcopterPoster from "@/public/images/projects/quadcopter-drone.webp";
import reservoirPoster from "@/public/images/projects/reservoir-tank.webp";
import roboticArm from "@/public/images/projects/robotic-arm.webp";
import sackLoaderPoster from "@/public/images/projects/sack-loader.webp";
import simCfdWing from "@/public/images/projects/sim-cfd-wing.webp";
import simDisplacement from "@/public/images/projects/sim-displacement.webp";
import simDrumCompressor from "@/public/images/projects/sim-drum-compressor.webp";
import simFlowImpeller from "@/public/images/projects/sim-flow-impeller.webp";
import simStressBracket from "@/public/images/projects/sim-stress-bracket.webp";
import simStressLink from "@/public/images/projects/sim-stress-link.webp";
import simStressPillowBlock from "@/public/images/projects/sim-stress-pillow-block.webp";
import simThermalEnclosure from "@/public/images/projects/sim-thermal-enclosure.webp";
import simTorsional from "@/public/images/projects/sim-torsional-crankshaft.webp";
import simTorquePulley from "@/public/images/projects/sim-torque-pulley.webp";
import tabletMountPoster from "@/public/images/projects/anti-theft-tablet-security-mount.webp";
import deskLampPoster from "@/public/images/projects/desk-lamp-assembly.webp";
import simMountingBracket from "@/public/images/projects/sim-stress-mounting-bracket.webp";
import sofaPoster from "@/public/images/projects/sofa.webp";
import stepperMotorPoster from "@/public/images/projects/stepper-motor.webp";
import teslaPoster from "@/public/images/projects/tesla-car-surfacing.webp";
import wormGearPoster from "@/public/images/projects/worm-gear-assembly.webp";

// SUNEX LAB projects. Content rules:
// - Only record facts the owner has confirmed. Targets stay labelled as
//   targets; do not add measured results until they are documented.
// - A project is "Live" only when it is finished and visualized. Items the
//   owner still has to confirm stay "In progress".
// - Every listed project needs at least one image. Projects without one are
//   `hidden` until a picture is supplied.
// - No load capacity is published for the hydraulic hand lift.

/** Filter tags on /projects, in display order. */
export const projectTags = [
  "3D Modeling",
  "Assembly",
  "Animation",
  "Simulation",
  "Automation",
  "Hydraulics",
  "Client Work",
] as const;

export type Tag = (typeof projectTags)[number];

/** "Client Work" -> "client-work", used for the /projects URL hash. */
export function tagSlug(tag: string) {
  return tag.toLowerCase().replace(/\s+/g, "-");
}

export type GalleryItem = {
  title: string;
  /** The image, or the poster frame when `video` is set. */
  src: StaticImageData;
  alt: string;
  /** Path to a short MP4 in /public/videos. */
  video?: string;
};

export type Project = {
  slug: string;
  title: string;
  status: "Live" | "In progress";
  tags: Tag[];
  /** Honest label for what kind of project this is. */
  type: string;
  /** One line, shown on the card. */
  summary: string;
  /** Software, shown once on the project page. */
  tools: string[];
  /** The first item is the card cover. Empty only for card-only projects. */
  gallery: GalleryItem[];
  /** Card only, no detail page (and no "View Project" button). */
  cardOnly?: boolean;
  /** Key facts, shown on cards that have no image yet. */
  specs?: { label: string; value: string }[];
  /** Not listed anywhere until the owner supplies an image. */
  hidden?: boolean;

  // Detail page sections; each is shown only when filled in.
  role?: string;
  institution?: string;
  period?: string;
  highlight?: string;
  overview?: string[];
  problem?: string;
  contributions?: string[];
  contributionsLabel?: string;
  process?: string[];
  details?: { title: string; text: string }[];
  finalDesign?: string;
  results?: { value: string; label: string }[];
  outcome?: string[];
};

const video = (
  slug: string,
  title: string,
  src: StaticImageData,
  alt: string,
): GalleryItem => ({ title, src, alt, video: `/videos/${slug}.mp4` });

export const projects: Project[] = [
  /* ------------------------------------------------ Main projects */
  {
    slug: "automatic-injera-baking-machine",
    title: "Fully Automatic Injera Baking Machine",
    status: "Live",
    tags: ["Automation", "3D Modeling"],
    type: "University project",
    summary:
      "Automated injera production that reduces manual work and improves consistency.",
    tools: ["SolidWorks"],
    role: "Lead Mechanical Designer & Automation Programmer",
    institution: "Adama Science and Technology University",
    period: "Jul – Sep 2025",
    highlight:
      "A multidisciplinary engineering project combining mechanical design, automation, and practical product development.",
    overview: [
      "The Fully Automatic Injera Baking Machine is an engineering project focused on developing an automated solution for traditional injera production.",
      "As the lead mechanical designer and automation programmer, I contributed to the development of the machine's mechanical structure, component layout, batter tank, spreading mechanism, and automation concept.",
    ],
    problem:
      "Traditional injera baking is manual and slow. The goal was to improve production efficiency, reduce manual operations, and develop a more systematic baking process, with a design target of approximately 80 injera per hour.",
    contributions: [
      "Mechanical design and 3D modeling",
      "Development of the batter tank",
      "Design of the batter spreading mechanism",
      "Machine frame and component arrangement",
      "Automation programming and control-system integration",
      "Engineering design documentation and presentation",
    ],
    process: [
      "Defined the design objective around production efficiency, reduced manual handling and a target output of about 80 injera per hour.",
      "Modeled the machine's mechanical structure and components.",
      "Developed the batter tank and the batter spreading mechanism as the core process subsystems.",
      "Arranged the machine frame and component layout around those subsystems.",
      "Developed the automation concept, programmed the control logic and integrated the control system.",
      "Documented the engineering design and presented it.",
    ],
    details: [
      {
        title: "Batter tank",
        text: "Batter storage for the automated baking process, developed as part of the machine's mechanical design.",
      },
      {
        title: "Spreading mechanism",
        text: "A motor-driven rotating mechanism that spreads batter over the baking surface, replacing a step that is traditionally done by hand.",
      },
      {
        title: "Frame & component layout",
        text: "The machine frame and the arrangement of components that carries the process subsystems.",
      },
      {
        title: "Automation & control",
        text: "The automation concept, control programming and control-system integration that coordinate the baking process, with adjustable batter volume, spreading speed and temperature.",
      },
    ],
    finalDesign:
      "A complete machine assembly combining the frame, batter tank, spreading mechanism and automation system into a single production unit.",
    results: [
      { value: "≈80", label: "Injera per hour (design target)" },
      { value: "3", label: "Disciplines: mechanical, automation, product" },
    ],
    outcome: [
      "The production rate shown is the design target, not a measured result.",
      "Test data and performance measurements will be added here once documented.",
    ],
    gallery: [
      {
        title: "Fully automatic injera baking machine",
        src: injeraMachine,
        alt: "The SUNEX injera baking machine with its batter dispenser over the baking plate and a touchscreen control panel",
      },
      video(
        "automatic-injera-baking-machine",
        "Machine walkthrough: batter preparation and spreading",
        injeraPoster,
        "Animation of the injera machine model showing the frame, conveyor and rotating batter spreader over the baking plate",
      ),
      {
        title: "Spreading mechanism with adjustable settings",
        src: injeraAnnotated,
        alt: "Annotated model of the spreading mechanism showing the dough transport pipe, motor, rotating spreader and baking surface with adjustable batter volume, spreading speed and temperature",
      },
    ],
  },
  {
    slug: "hydraulic-hand-lift",
    title: "Hydraulic Hand Lift",
    status: "Live",
    tags: ["Hydraulics", "Client Work"],
    type: "Design project",
    summary: "Hydraulic lifting concept that reduces manual lifting effort.",
    tools: ["SolidWorks"],
    role: "Mechanical Design & Engineering Analysis",
    highlight:
      "Applying mechanical engineering principles to develop a solution for practical material-handling challenges.",
    overview: [
      "This project focused on developing a hydraulic lifting solution intended to reduce manual lifting effort and improve material-handling practices.",
      "The design explored the application of hydraulic mechanisms, structural components, and mechanical principles to develop a practical lifting concept.",
      "My contribution focused on the design, component arrangement, engineering calculations, and technical presentation.",
    ],
    problem:
      "Manual lifting is slow and puts workers at risk. The aim was a practical lifting concept that reduces lifting effort and improves material-handling practices, with ergonomics and workplace safety in mind.",
    contributions: [
      "3D mechanical modeling",
      "Assembly development",
      "Hydraulic component arrangement",
      "Engineering calculations",
      "Design evaluation",
      "Ergonomic and workplace safety considerations",
      "Technical presentation",
    ],
    process: [
      "Framed the problem around manual lifting effort and material-handling practices.",
      "Modeled the lift components and developed the assembly.",
      "Arranged the hydraulic components within the structure.",
      "Carried out engineering calculations and evaluated the design.",
      "Reviewed the design for ergonomics and workplace safety.",
      "Prepared the technical presentation.",
    ],
    details: [
      {
        title: "Hydraulic cylinder",
        text: "The hydraulic actuator that provides the lifting force.",
      },
      {
        title: "Lifting mechanism",
        text: "The boom and fork carriage that transfer the hydraulic force to the load.",
      },
      {
        title: "Structural frame",
        text: "The wheeled base frame that supports the load and carries the hydraulic components.",
      },
      {
        title: "Ergonomics & safety",
        text: "Design considerations for safer, lower-effort lifting in the workplace.",
      },
    ],
    finalDesign:
      "A complete hydraulic lift assembly with its cylinder, lifting mechanism and structural frame.",
    outcome: [
      "This is a design concept developed through CAD modeling and engineering calculations.",
      "Calculation results and dimensioned drawings will be added here once published.",
    ],
    gallery: [
      video(
        "hydraulic-hand-lift",
        "Hydraulic hand lift motion study",
        handLiftPoster,
        "Yellow hydraulic hand lift with wheeled base, lifting boom, hydraulic cylinder and fork carriage, animated through its lifting motion",
      ),
    ],
  },
  {
    slug: "anti-theft-tablet-security-mount",
    title: "Anti-Theft Tablet Security Mount",
    status: "Live",
    tags: ["Client Work", "Assembly"],
    type: "Client project",
    summary:
      "Wall mount for a Samsung Galaxy Tab A11+ menu display, designed in SolidWorks and 3D printed in PETG.",
    tools: ["SolidWorks"],
    specs: [
      { label: "Device", value: "Samsung Galaxy Tab A11+" },
      { label: "Use", value: "Wall-mounted menu display" },
      { label: "Design", value: "SolidWorks" },
      { label: "Manufacture", value: "3D printed in PETG" },
    ],
    overview: [
      "A wall mount that holds a Samsung Galaxy Tab A11+ as a menu display and keeps it from being taken.",
      "The tablet slides into a base tray and a locking front frame closes over it, leaving the screen open to use. The mount was designed in SolidWorks and 3D printed in PETG.",
    ],
    gallery: [
      video(
        "anti-theft-tablet-security-mount",
        "Mount assembly animation",
        tabletMountPoster,
        "Tablet security mount in SolidWorks: a black locking frame sliding over a tablet held in a teal base tray",
      ),
    ],
  },
  {
    slug: "preform-sack-loading-solution",
    title: "Preform Sack-Loading Solution",
    status: "Live",
    tags: ["Client Work", "Assembly"],
    type: "Client project · Top Water Ethiopia",
    summary:
      "Ergonomic sack-loading design for a preform tipper/dumper at Top Water Ethiopia.",
    tools: ["SolidWorks"],
    overview: [
      "An ergonomic sack-loading design for a preform tipper/dumper at Top Water Ethiopia, developed during my mechanical design internship.",
      "The steel frame carries a hoist and trolley that lift and position sacks of preforms over the tipper, so they no longer have to be raised by hand.",
    ],
    gallery: [
      video(
        "sack-loader",
        "Sack-loading frame with hoist and trolley",
        sackLoaderPoster,
        "Steel sack-loading frame with an overhead trolley and hoist lifting a sack above the tipper",
      ),
    ],
  },
  {
    slug: "hydraulic-bottle-jack",
    title: "Hydraulic Bottle Jack",
    status: "Live",
    tags: ["Hydraulics", "3D Modeling"],
    type: "Design project",
    summary:
      "Hand-operated bottle jack modeled in full: pump, ram, release valve, and base.",
    tools: ["SolidWorks"],
    role: "Mechanical Designer",
    highlight:
      "A complete hand-operated hydraulic lifting device, modeled part by part.",
    overview: [
      "A hydraulic bottle jack designed and modeled as a complete assembly.",
      "The model covers the main working parts of a bottle jack: the cylinder body, the pump handle and plunger, the release valve, the ram with its threaded extension screw, and the base.",
    ],
    problem:
      "Model a complete hand-operated hydraulic jack and the components that make it work.",
    contributions: [
      "3D modeling of the jack components",
      "Assembly of the pump, ram and body",
      "Pump handle and plunger linkage",
      "Release valve and base",
    ],
    process: [
      "Modeled the cylinder body, ram and threaded extension screw.",
      "Modeled the pump plunger, handle socket and linkage that drive it.",
      "Added the release valve, carry handle and base.",
      "Assembled the components into the complete jack and produced an exploded view.",
    ],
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
    outcome: [
      "This is a design model; no load testing or calculation results are published here.",
    ],
    gallery: [
      {
        title: "Hydraulic bottle jack assembly",
        src: bottleJack,
        alt: "Hydraulic bottle jack model with pump handle, plunger, release valve and threaded ram",
      },
      video(
        "hydraulic-bottle-jack-exploded",
        "Exploded view animation",
        bottleJackExplodedPoster,
        "Exploded view of the bottle jack showing the body, ram, seals, release valve and pump handle separated",
      ),
    ],
  },
  {
    slug: "injection-mold-design",
    title: "Injection Mold Design",
    status: "Live",
    tags: ["Assembly", "3D Modeling"],
    type: "Learning project",
    summary:
      "Injection mold tooling from core and cavity splits to multi-plate assemblies.",
    tools: ["SolidWorks", "SolidWorks Mold Tools"],
    role: "Mold Designer",
    highlight:
      "Designing the tooling behind plastic parts, from core and cavity to full mold assembly.",
    overview: [
      "A set of plastic injection mold designs covering the tooling that turns a plastic part into a manufacturable product.",
      "The work includes a multi-plate mold assembly, a core and cavity mold for a steering wheel, and a four-cavity part layout with its runner system.",
    ],
    problem:
      "Practise designing injection mold tooling, from preparing the molded part through to a complete mold assembly.",
    contributionsLabel: "Design areas",
    contributions: [
      "Core and cavity design",
      "Parting line and draft analysis",
      "Multi-cavity layout and runner design",
      "Mold plates and mold base assembly",
      "Ejector system components",
      "Sprue and feed system",
    ],
    process: [
      "Model the plastic part and check it for moldability with draft and parting line analysis.",
      "Split the part into core and cavity using mold tools.",
      "Lay out the cavities and connect them with a runner and sprue.",
      "Build the mold plates, guide components and ejector system into a full mold assembly.",
    ],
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
    outcome: [
      "These are design exercises and learning projects, not commissioned tooling.",
    ],
    gallery: [
      {
        title: "Multi-plate injection mold assembly",
        src: moldMultiCavity,
        alt: "Isometric view of a multi-plate injection mold assembly with transparent plates showing cavities, guide pillars and ejector pins",
      },
      video(
        "injection-mold-design",
        "Mold assembly opening sequence",
        moldPoster,
        "Animation of the injection mold plates separating to show the cavities, guide pillars and ejector pins",
      ),
      {
        title: "Steering wheel core and cavity mold",
        src: moldSteeringWheel,
        alt: "Injection mold half for a steering wheel showing the cavity set into a mold frame with locating features",
      },
      {
        title: "Four-cavity layout with runner system",
        src: moldFourCavity,
        alt: "Four molded ABS parts connected by a cross-shaped runner system to a central sprue",
      },
    ],
  },
  {
    slug: "gravity-water-imbalance-generator",
    title: "Gravity-Driven Water-Imbalance Generator",
    status: "Live",
    tags: ["Assembly", "Simulation"],
    type: "Independent project",
    summary:
      "Water-filled wheel driving a multi-stage gear train to power a generator.",
    tools: ["SolidWorks"],
    // Hidden until the owner supplies a model image.
    hidden: true,
    gallery: [],
  },
  {
    slug: "selected-mechanical-cad-designs",
    title: "Selected Mechanical CAD Designs",
    status: "Live",
    tags: ["3D Modeling", "Assembly"],
    type: "Learning projects",
    summary:
      "Collection of models from components to full assemblies.",
    tools: ["SolidWorks", "CATIA V5"],
    role: "Designer",
    highlight:
      "A working record of my CAD practice, from single parts to full vehicle and aircraft assemblies.",
    overview: [
      "A collection of mechanical models and engineering design exercises demonstrating my interest in mechanical components, 3D modeling, assemblies, and product development.",
      "Larger designs from this collection, such as the excavator, stepper motor, landing gear and jebena, now have their own project pages.",
    ],
    finalDesign:
      "An ongoing collection of individual models, assembly renders, exploded views and engineering drawings.",
    outcome: [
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
        title: "V-twin powertrain assembly (CATIA V5)",
        src: vTwin,
        alt: "V-twin engine assembly with crankcase, front and rear cylinders and transmission case in CATIA V5",
      },
      {
        title: "DOHC cylinder head exploded view (SolidWorks)",
        src: cylinderHead,
        alt: "Exploded view of a DOHC cylinder head showing camshafts, valve springs, valves, spark plugs and gasket in SolidWorks",
      },
    ],
  },

  /* ------------------------------------- Mechanisms and animation */
  {
    slug: "four-bar-link-mechanism",
    title: "Four-Bar Link Mechanism",
    status: "Live",
    tags: ["Animation", "Assembly"],
    type: "Mechanism study",
    summary:
      "A four-bar linkage driven through a full cycle in a motion study.",
    tools: ["SolidWorks"],
    overview: [
      "A four-bar linkage built as an assembly, with the links joined by pin joints to a fixed frame.",
      "A motion study drives the input crank through a full turn so the motion of each link can be followed.",
    ],
    gallery: [
      video(
        "four-bar-link-mechanism",
        "Four-bar linkage motion study",
        fourBarPoster,
        "Four-bar linkage with two rotating cranks joined by a long coupler link, shown in motion",
      ),
    ],
  },
  {
    slug: "cam-and-follower-mechanism",
    title: "Cam and Follower Mechanism",
    status: "Live",
    tags: ["Animation", "Assembly"],
    type: "Mechanism study",
    summary:
      "A rotating cam driving a spring-returned follower, animated in motion.",
    tools: ["SolidWorks"],
    overview: [
      "A cam and follower assembly mounted on a base. As the cam turns, its profile pushes the follower out and the spring returns it.",
      "The animation shows how the cam profile sets the follower's rise, dwell and return.",
    ],
    gallery: [
      video(
        "cam-and-follower-mechanism",
        "Cam and follower motion study",
        camPoster,
        "Yellow cam on a shaft pushing a spring-loaded follower along its guide, mounted on a black base",
      ),
    ],
  },
  {
    slug: "geneva-mechanism",
    title: "Geneva Mechanism",
    status: "Live",
    tags: ["Animation", "Assembly"],
    type: "Mechanism study",
    summary:
      "A Geneva drive turning continuous rotation into indexed, intermittent motion.",
    tools: ["SolidWorks"],
    overview: [
      "The drive wheel carries a pin that enters the slots of the Geneva wheel, turns it one step, then locks it in place until the next cycle.",
      "Modeled as an assembly on a base plate and animated to show the indexing motion.",
    ],
    gallery: [
      video(
        "geneva-mechanism",
        "Geneva drive indexing motion",
        genevaPoster,
        "Geneva mechanism with a gold drive wheel and a blue slotted Geneva wheel on a base plate",
      ),
    ],
  },
  {
    slug: "planetary-gear",
    title: "Planetary Gear (Automatic Transmission)",
    status: "Live",
    tags: ["Animation", "Assembly"],
    type: "Mechanism study",
    summary:
      "A planetary gear set of the kind used in automatic car transmissions.",
    tools: ["SolidWorks"],
    overview: [
      "A planetary gear set with sun, planet and ring gears, the arrangement automatic transmissions use to change gear ratio.",
      "The animation shows how the gears mesh and turn together.",
    ],
    gallery: [
      video(
        "planetary-gear",
        "Planetary gear set in motion",
        planetaryPoster,
        "Planetary gear set with helical gears and a ring gear on a common shaft",
      ),
    ],
  },
  {
    slug: "worm-gear-assembly",
    title: "Worm Gear Assembly",
    status: "Live",
    tags: ["Animation", "Assembly"],
    type: "Mechanism study",
    summary:
      "A worm and worm wheel giving a large speed reduction at a right angle.",
    tools: ["SolidWorks"],
    overview: [
      "A worm driving a bronze worm wheel on bearing-supported shafts, turning the drive through 90 degrees with a large speed reduction.",
    ],
    gallery: [
      video(
        "worm-gear-assembly",
        "Worm gear assembly rendering",
        wormGearPoster,
        "Steel worm meshing with a bronze worm wheel, with shafts and ball bearings",
      ),
    ],
  },
  {
    slug: "differential-assembly",
    title: "Differential Assembly",
    status: "Live",
    tags: ["Assembly", "Animation"],
    type: "Design project",
    summary:
      "A bevel-gear differential that lets two axle shafts turn at different speeds.",
    tools: ["SolidWorks"],
    overview: [
      "A differential with ring gear, spider gears and side gears driving two axle shafts, the mechanism that lets a car's wheels turn at different speeds in a corner.",
    ],
    gallery: [
      video(
        "differential-assembly",
        "Differential assembly animation",
        differentialPoster,
        "Bevel gear differential with a large ring gear, carrier and two axle shafts",
      ),
    ],
  },

  /* ------------------------------------------------- Hydraulics */
  {
    slug: "hydraulic-scissor-lift",
    title: "Hydraulic Scissor Lift",
    status: "Live",
    tags: ["Hydraulics", "Animation"],
    type: "Design project",
    summary:
      "A scissor lift table raised by a hydraulic cylinder, animated in a motion study.",
    tools: ["SolidWorks"],
    overview: [
      "A scissor lift table with a hydraulic cylinder between the scissor arms and a hand-operated pump lever.",
      "A motion study shows the table rising and lowering as the scissor arms open and close.",
    ],
    gallery: [
      video(
        "hydraulic-scissor-lift",
        "Scissor lift motion study",
        scissorLiftPoster,
        "Scissor lift table with crossed arms, a mesh platform and a pump lever, shown in a SolidWorks motion study",
      ),
    ],
  },
  {
    slug: "hydraulic-scissor-jack",
    title: "Hydraulic Scissor Jack",
    status: "Live",
    tags: ["Hydraulics", "Assembly"],
    type: "Design project",
    summary:
      "A scissor jack driven by a hydraulic cylinder, shown working and exploded.",
    tools: ["SolidWorks"],
    overview: [
      "A scissor jack whose linked arms are pushed open by a central hydraulic cylinder, combining the reach of a scissor frame with hydraulic lifting.",
      "The exploded view separates the arms, pins, saddle, cylinder and base.",
    ],
    gallery: [
      video(
        "hydraulic-scissor-jack",
        "Scissor jack lifting motion",
        scissorJackPoster,
        "Yellow scissor jack frame with a hydraulic cylinder at its centre",
      ),
      video(
        "hydraulic-scissor-jack-exploded",
        "Exploded view animation",
        scissorJackExplodedPoster,
        "Exploded view of the scissor jack showing arms, pins, saddle, cylinder and base",
      ),
    ],
  },
  {
    slug: "hydraulic-hand-fork-lift",
    title: "Hydraulic Hand Fork Lift",
    status: "Live",
    tags: ["Hydraulics", "Assembly"],
    type: "Design project",
    summary:
      "A walk-behind fork stacker with mast, forks and hand-pumped hydraulics.",
    tools: ["SolidWorks"],
    overview: [
      "A manual fork stacker: a hand-pumped hydraulic cylinder raises the fork carriage up the mast, and the wheeled base is steered by its handle.",
    ],
    gallery: [
      video(
        "hydraulic-hand-fork-lift",
        "Hand fork lift assembly animation",
        handForkLiftPoster,
        "Yellow hydraulic hand fork lift with mast, mesh guard, forks and steering handle",
      ),
      {
        title: "Rendered hand fork lift",
        src: handForkLiftRender,
        alt: "A yellow and black hydraulic hand fork lift with forks, mast, lifting cylinder and steering handle",
      },
    ],
  },

  /* ------------------------------------------------- Assemblies */
  {
    slug: "excavator",
    title: "Excavator",
    status: "In progress",
    tags: ["Assembly", "Hydraulics", "Animation"],
    type: "Design project",
    summary:
      "Tracked hydraulic excavators with boom, arm and bucket, animated through a digging cycle.",
    tools: ["SolidWorks"],
    overview: [
      "Tracked hydraulic excavator assemblies with the upper structure, boom, arm, bucket and the hydraulic cylinders that drive them.",
      "Motion studies move the boom, arm and bucket through a digging cycle.",
    ],
    gallery: [
      video(
        "excavator",
        "Excavator digging motion",
        excavatorPoster,
        "Red tracked hydraulic excavator with boom, arm and bucket cylinders",
      ),
      {
        title: "Excavator assembly with motion studies",
        src: excavatorSolidworks,
        alt: "Yellow tracked hydraulic excavator assembly with boom, arm, bucket teeth and hydraulic cylinders in SolidWorks",
      },
    ],
  },
  {
    slug: "stepper-motor",
    title: "Stepper Motor",
    status: "Live",
    tags: ["Assembly"],
    type: "Design project",
    summary:
      "A stepper motor with timing pulley, bearings and fasteners.",
    tools: ["SolidWorks"],
    overview: [
      "A stepper motor assembly with body, back plate, shaft, timing pulley, ball bearings and fasteners.",
    ],
    gallery: [
      {
        title: "Stepper motor with timing pulley",
        src: stepperMotorImage,
        alt: "Stepper motor assembly with body, back plate, axial rod, timing pulley, ball bearings and fasteners in SolidWorks",
      },
      video(
        "stepper-motor",
        "Stepper motor assembly animation",
        stepperMotorPoster,
        "Stepper motor with timing pulley shown in a SolidWorks motion study",
      ),
    ],
  },
  {
    slug: "conveyor",
    title: "Conveyor",
    status: "Live",
    tags: ["Assembly", "Animation"],
    type: "Design project",
    summary: "A belt conveyor on a steel frame, driven by a geared motor.",
    tools: ["SolidWorks"],
    overview: [
      "A belt conveyor on an adjustable steel frame, driven by a geared motor at one end, carrying a load along the belt.",
    ],
    gallery: [
      video(
        "conveyor",
        "Belt conveyor in motion",
        conveyorPoster,
        "Belt conveyor with a yellow belt on a steel frame and a geared drive motor at one end",
      ),
    ],
  },
  {
    slug: "crane",
    title: "Crane",
    status: "Live",
    tags: ["Assembly", "Animation"],
    type: "Design project",
    summary:
      "A trolley hoist running along an overhead beam with its hook block.",
    tools: ["SolidWorks"],
    overview: [
      "An overhead crane beam with a trolley that travels along it and a hook block that raises and lowers the load.",
    ],
    gallery: [
      video(
        "crane",
        "Crane trolley and hook motion",
        cranePoster,
        "Overhead crane beam with a yellow trolley and hook block",
      ),
    ],
  },
  {
    slug: "gear-puller",
    title: "Three-Jaw Gear Puller",
    status: "Live",
    tags: ["Assembly", "Animation"],
    type: "Design project",
    summary:
      "A three-jaw puller with forcing screw, shown assembling in a motion study.",
    tools: ["SolidWorks"],
    overview: [
      "A three-jaw gear and bearing puller: the jaws grip behind the part while the central forcing screw pushes against the shaft to draw it off.",
      "The animation assembles the jaws, yoke and forcing screw.",
    ],
    gallery: [
      video(
        "gear-puller",
        "Gear puller assembly animation",
        gearPullerPoster,
        "Three-jaw gear puller with a red yoke and central forcing screw in SolidWorks",
      ),
    ],
  },

  /* -------------------------------------- 3D and product design */
  {
    slug: "car-rim",
    title: "Car Rim",
    status: "Live",
    tags: ["3D Modeling"],
    type: "Product design",
    summary: "A multi-spoke alloy wheel rim, modeled and rendered.",
    tools: ["SolidWorks"],
    overview: [
      "A multi-spoke alloy car wheel with a polished outer lip, modeled as a single part and rendered.",
    ],
    gallery: [
      video(
        "car-rim",
        "Car rim rendering",
        carRimPoster,
        "Multi-spoke alloy car wheel rim with a polished lip",
      ),
    ],
  },
  {
    slug: "tesla-car-surfacing",
    title: "Tesla Car Surfacing",
    status: "In progress",
    tags: ["3D Modeling"],
    type: "Surfacing study",
    summary: "Surface model of a Tesla car body built with surfacing tools.",
    tools: ["SolidWorks"],
    overview: [
      "A car body modeled from surfaces rather than solids, following the form of a Tesla.",
    ],
    gallery: [
      video(
        "tesla-car-surfacing",
        "Car body surface model",
        teslaPoster,
        "Yellow surface model of a sports car body",
      ),
    ],
  },
  {
    slug: "luxury-chair",
    title: "Luxury Chair",
    status: "Live",
    tags: ["3D Modeling"],
    type: "Product design",
    summary: "A sculpted lounge chair with wooden armrests, modeled and rendered.",
    tools: ["SolidWorks"],
    overview: [
      "A lounge chair combining a sculpted white shell with wooden legs and armrests, modeled and rendered.",
    ],
    gallery: [
      video(
        "luxury-chair",
        "Chair rendering",
        chairPoster,
        "Modern chair with a white sculpted shell and wooden armrests",
      ),
    ],
  },
  {
    slug: "desk-lamp-assembly",
    title: "Desk Lamp Assembly",
    status: "Live",
    tags: ["Assembly", "Animation"],
    type: "Product design",
    summary: "An adjustable desk lamp with a two-part arm, exploded and reassembled.",
    tools: ["SolidWorks"],
    overview: [
      "An adjustable desk lamp with a weighted base, a two-part arm, a pivot block and a reflector shade, modeled in SolidWorks.",
      "The animation explodes the assembly into its arms, pivot and fasteners, then puts it back together.",
    ],
    gallery: [
      video(
        "desk-lamp-assembly",
        "Desk lamp exploded view animation",
        deskLampPoster,
        "Adjustable black desk lamp with a yellow reflector shade on a round base",
      ),
    ],
  },
  {
    slug: "sofa",
    title: "Sofa",
    status: "Live",
    tags: ["3D Modeling"],
    type: "Product design",
    summary: "A sofa designed and modeled from frame to upholstered form.",
    tools: ["SolidWorks"],
    overview: ["A sofa modeled in SolidWorks, from its base form to the finished upholstered shape."],
    gallery: [
      video(
        "sofa",
        "Sofa modeling in SolidWorks",
        sofaPoster,
        "Sofa model in the SolidWorks interface",
      ),
    ],
  },
  {
    slug: "reservoir-tank",
    title: "Reservoir Tank",
    status: "Live",
    tags: ["3D Modeling"],
    type: "Product design",
    summary: "A cylindrical reservoir tank with a ribbed end cover.",
    tools: ["SolidWorks"],
    overview: ["A cylindrical reservoir tank with a ribbed end cover, modeled and rendered."],
    gallery: [
      video(
        "reservoir-tank",
        "Reservoir tank rendering",
        reservoirPoster,
        "Black cylindrical reservoir tank with a ribbed end cover",
      ),
    ],
  },
  {
    slug: "quadcopter-drone",
    title: "Quadcopter Drone",
    status: "Live",
    tags: ["3D Modeling", "Assembly"],
    type: "Design project",
    summary:
      "A quadcopter with frame, arms, motors, propellers and landing gear.",
    tools: ["SolidWorks"],
    overview: [
      "A quadcopter drone assembly with central body, four arms with motors and propellers, and landing skids.",
    ],
    gallery: [
      video(
        "quadcopter-drone",
        "Quadcopter drone animation",
        quadcopterPoster,
        "Yellow quadcopter drone with four propellers and landing skids",
      ),
    ],
  },
  {
    slug: "jebena-coffee-pot",
    title: "Jebena Coffee Pot",
    status: "Live",
    tags: ["3D Modeling"],
    type: "Product design",
    summary: "A traditional Ethiopian jebena with lid and base, modeled as an assembly.",
    tools: ["SolidWorks"],
    overview: [
      "A traditional Ethiopian jebena coffee pot with its lid and a colourful base, modeled as an assembly and rendered.",
    ],
    gallery: [
      {
        title: "Jebena coffee pot assembly",
        src: jebena,
        alt: "Traditional Ethiopian jebena coffee pot with lid and a colourful base modeled as an assembly in SolidWorks",
      },
      video(
        "jebena-coffee-pot",
        "Jebena rendering",
        jebenaPoster,
        "Black jebena coffee pot on a colourful base",
      ),
    ],
  },

  /* ------------------------- Robotics, automotive and aerospace */
  {
    slug: "robotic-arm",
    title: "Robotic Arm",
    status: "Live",
    tags: ["3D Modeling", "Automation"],
    type: "Design project",
    summary: "An articulated robotic arm with a two-finger gripper.",
    tools: [],
    overview: [
      "An articulated robotic arm with a rotating base, shoulder, elbow and wrist joints, and a two-finger gripper.",
    ],
    gallery: [
      {
        title: "Robotic arm render",
        src: roboticArm,
        alt: "Orange and silver articulated robotic arm with a two-finger gripper on a round base",
      },
    ],
  },
  {
    slug: "aircraft-landing-gear",
    title: "Aircraft Landing Gear",
    status: "Live",
    tags: ["Assembly", "Simulation", "Animation"],
    type: "Design project",
    summary:
      "Main landing gear with oleo strut and torque links, with a kinematics simulation.",
    tools: ["CATIA V5"],
    overview: [
      "An aircraft main landing gear with oleo strut, torque links, retraction links and twin wheels.",
      "A kinematics simulation in CATIA V5 moves the gear through its retraction so the linkage can be checked.",
    ],
    gallery: [
      video(
        "aircraft-landing-gear",
        "Landing gear kinematics simulation",
        landingGearPoster,
        "Aircraft landing gear with twin wheels moving through a kinematics simulation in CATIA V5",
      ),
      {
        title: "Main landing gear assembly",
        src: landingGear,
        alt: "Aircraft main landing gear assembly with oleo strut, torque links and retraction links in CATIA V5",
      },
    ],
  },
  {
    slug: "airbus-model",
    title: "Airbus Model",
    status: "In progress",
    tags: ["3D Modeling"],
    type: "Design project",
    summary: "A double-deck, four-engine Airbus airliner modeled in CATIA V5.",
    tools: ["CATIA V5"],
    overview: [
      "A double-deck, four-engine Airbus airliner model with fuselage, wings, engines and tail, built in CATIA V5.",
    ],
    gallery: [
      video(
        "airbus-model",
        "Airbus model walk-around",
        airbusPoster,
        "Double-deck four-engine Airbus airliner model in CATIA V5",
      ),
      {
        title: "Airbus model in CATIA V5",
        src: airbusStill,
        alt: "Airbus airliner model with fuselage, wings and engines in the CATIA V5 interface",
      },
    ],
  },
  {
    slug: "airbus-a320neo",
    title: "Airbus A320neo",
    status: "In progress",
    tags: ["3D Modeling", "Animation"],
    type: "Design project",
    summary: "A twin-engine Airbus A320neo modeled and animated in a custom Ethiopia livery.",
    tools: ["CATIA V5"],
    overview: [
      "A twin-engine Airbus A320neo airliner with a custom Ethiopia livery, rendered and animated through a take-off sequence and on the apron.",
    ],
    gallery: [
      video(
        "airbus-a320neo",
        "A320neo take-off animation",
        a320neoPoster,
        "Airbus A320neo model in a white, green and red Ethiopia livery parked on an apron",
      ),
    ],
  },
  {
    slug: "injera-baking-oven",
    title: "Injera Baking Oven (CATIA)",
    status: "In progress",
    tags: ["3D Modeling"],
    type: "Design project",
    summary: "An injera baking oven concept modeled in CATIA V5.",
    tools: ["CATIA V5"],
    overview: [
      "An injera baking oven concept on a stand with a batter hopper above the baking plate, shown here in four views in CATIA V5.",
    ],
    gallery: [
      {
        title: "Injera baking oven in CATIA V5",
        src: injeraOven,
        alt: "Injera baking oven on a stand with a batter hopper above the baking plate, shown in four views in CATIA V5",
      },
    ],
  },

  /* ------------------------------------------------- Simulation */
  {
    slug: "drum-compressor-analysis",
    title: "Drum Compressor Analysis",
    status: "In progress",
    tags: ["Simulation"],
    type: "Simulation study",
    summary: "Finite element study of a compressor drum and its blades.",
    tools: [],
    overview: [
      "A finite element study of a compressor drum and blade assembly, with the deformation results plotted across the blades.",
    ],
    gallery: [
      {
        title: "Compressor drum deformation results",
        src: simDrumCompressor,
        alt: "Compressor drum with blades coloured by simulated deformation",
      },
    ],
  },
  {
    slug: "wind-and-cfd-simulation",
    title: "Wind and CFD Simulation",
    status: "In progress",
    tags: ["Simulation"],
    type: "Simulation study",
    summary:
      "Flow studies over a wing, through a volute housing and across an electronics enclosure.",
    tools: ["SOLIDWORKS Flow Simulation"],
    overview: [
      "Computational fluid dynamics studies: airflow over a wing and engine nacelle, flow through a spiral volute housing, and cooling air through an electronics enclosure.",
    ],
    gallery: [
      {
        title: "Airflow over a wing and engine nacelle",
        src: simCfdWing,
        alt: "Flow lines streaming over an aircraft wing and engine nacelle",
      },
      {
        title: "Flow through a volute housing",
        src: simFlowImpeller,
        alt: "Flow trajectories through a spiral volute housing in SOLIDWORKS Flow Simulation",
      },
      {
        title: "Cooling flow through an electronics enclosure",
        src: simThermalEnclosure,
        alt: "Electronics enclosure with heat sink fins coloured by temperature and airflow arrows in SOLIDWORKS Flow Simulation",
      },
    ],
  },
  {
    slug: "solidworks-stress-analysis",
    title: "SOLIDWORKS Simulation (Stress)",
    status: "In progress",
    tags: ["Simulation"],
    type: "Simulation study",
    summary: "Static stress studies of a link, a pillow block and an aluminium mounting bracket.",
    tools: ["SOLIDWORKS Simulation"],
    overview: [
      "Static finite element studies in SOLIDWORKS Simulation, plotting von Mises stress on a link, a pillow block and an aluminium mounting bracket under load.",
    ],
    gallery: [
      {
        title: "Stress study of a link",
        src: simStressLink,
        alt: "Link part coloured by von Mises stress in SOLIDWORKS Simulation",
      },
      {
        title: "Stress study of a pillow block",
        src: simStressPillowBlock,
        alt: "Pillow block coloured by von Mises stress in SOLIDWORKS Simulation",
      },
      {
        title: "Stress study of an aluminium mounting bracket",
        src: simMountingBracket,
        alt: "Aluminium corner mounting bracket coloured by von Mises stress, highest at the inside corner, in SOLIDWORKS Simulation",
      },
    ],
  },
  {
    slug: "solidworks-displacement-study",
    title: "SOLIDWORKS Displacement Study",
    status: "In progress",
    tags: ["Simulation"],
    type: "Simulation study",
    summary: "Static studies plotting displacement across a loaded block and a suspension arm.",
    tools: ["SOLIDWORKS Simulation"],
    overview: [
      "Static studies in SOLIDWORKS Simulation plotting how far each region of a loaded block and a curved suspension arm moves.",
    ],
    gallery: [
      {
        title: "Displacement results",
        src: simDisplacement,
        alt: "Block-shaped part coloured by displacement in SOLIDWORKS Simulation",
      },
      {
        title: "Displacement of a suspension arm",
        src: simStressBracket,
        alt: "Curved suspension arm with load arrows, coloured by resultant displacement in SOLIDWORKS Simulation",
      },
    ],
  },
  {
    slug: "torsional-and-torque-analysis",
    title: "Torsional and Torque Analysis",
    status: "In progress",
    tags: ["Simulation"],
    type: "Simulation study",
    summary: "Torque analysis of an output pulley and a crankshaft and piston assembly.",
    tools: ["SOLIDWORKS Simulation"],
    overview: [
      "A static study of a carbon steel output pulley under a 5,000 N·m torque, fixed at the bore, plotting resultant displacement out to the teeth.",
      "A torsional and torque analysis of a four-cylinder crankshaft, connecting rods and pistons, with results plotted across the assembly.",
    ],
    gallery: [
      {
        title: "Output pulley under 5,000 N·m torque",
        src: simTorquePulley,
        alt: "Toothed output pulley coloured by displacement in SOLIDWORKS Simulation, lowest at the bore and highest at the teeth",
      },
      {
        title: "Crankshaft and piston results",
        src: simTorsional,
        alt: "Four pistons, connecting rods and crankshaft coloured by simulation results",
      },
    ],
  },
];

/** Projects shown on the site. */
export const listedProjects = projects.filter((project) => !project.hidden);

/** Projects with their own page at /projects/<slug>. */
export const projectPages = listedProjects.filter((project) => !project.cardOnly);

export function getProject(slug: string) {
  return projectPages.find((project) => project.slug === slug);
}

/** Homepage featured projects, in order. */
export const featuredProjects = [
  "automatic-injera-baking-machine",
  "hydraulic-hand-lift",
  "anti-theft-tablet-security-mount",
  "selected-mechanical-cad-designs",
].map((slug) => listedProjects.find((project) => project.slug === slug)!);
