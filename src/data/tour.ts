import { PlatformId } from "./catalog";

export type MachineSlug = "fdu" | "mts-1500" | "smartt" | "thermatest";

export interface TourStopSpec {
  id: string;
  labelName: string;
  stopNumber: number;
  slug: MachineSlug;
  platformId: PlatformId;
  shortName: string;
  eyebrow: string;
  title: string;
  painOutcome: string;
  tourDescription: string;
  proofChips: string[];
  partsLine: string;
  heroStill: string;
  heroAlt: string;
  detailStill: string;
  detailAlt: string;
  workingStill: string;
  workingAlt: string;
  poster: string;
  clipMp4: string;
  clipLabel: string;
  // Standalone machine page unique full-record fields
  fullRecordHeadline: string;
  fullRecordOverview: string;
  architectureHighlights: string[];
  partFamiliesDetailed: Array<{
    name: string;
    partImage: string;
    notes: string;
  }>;
  supportedServices: string[];
  typicalSerialPrefix: string;
  copyCaveat?: string;
}

export const TOUR_PROOF_CHIPS = [
  "Estimate within 24 hours",
  "100% serial-number verified",
  "6+ years — formerly the U.S. single point of contact for SMARTT, MTS 1500 & ThermaTest support",
];

export const TOUR_STOPS: TourStopSpec[] = [
  {
    id: "stop-fdu",
    labelName: "stop-fdu",
    stopNumber: 1,
    slug: "fdu",
    platformId: "FDU",
    shortName: "FDU",
    eyebrow: "STOP 01 — FOUNDRY DEGASSING",
    title: "FDU (Foundry Degassing Unit)",
    painOutcome:
      "Stop hydrogen porosity and unplanned rotor downtime with serial-verified shaft, seal, and gas-control service.",
    tourDescription:
      "Rotary inert-gas degassing units for molten aluminum hydrogen removal and inclusion flotation, backed by full support for XSR, FDR, XDR, and FDDR rotor/shaft geometries and DIAMANT wear assemblies.",
    proofChips: TOUR_PROOF_CHIPS,
    partsLine:
      "Graphite Rotors & Shafts (XSR / FDR / XDR / FDDR) · DIAMANT Ceramic Wear Parts & Baffle Plates · Gas Control Valves & Mass Flow Controllers · Drive Seals & Spindle Bearings",
    heroStill: "/tour/stop1-fdu-hero.webp",
    heroAlt:
      "FDU Foundry Degassing Unit positioned inside the 3J aluminum foundry bay",
    detailStill: "/tour/stop1-fdu-detail.webp",
    detailAlt: "FDU rotary shaft and graphite rotor assembly detail",
    workingStill: "/tour/stop1-fdu-working.webp",
    workingAlt: "FDU degassing station operating above the melt treatment ladle",
    poster: "/tour/stop1-fdu-poster.webp",
    clipMp4: "/tour/stop1-fdu-clip.mp4",
    clipLabel: "FDU Rotary Degassing Station",
    fullRecordHeadline:
      "FDU Rotary Degassing — Complete Parts, Spindle Rebuild & Field Service Record",
    fullRecordOverview:
      "The FDU (Foundry Degassing Unit) platform removes dissolved hydrogen and non-metallic inclusions from molten aluminum through controlled inert-gas shear. 3J Industrial Parts supplies serial-verified replacement parts and nationwide on-site mechanical, pneumatic, and PLC/HMI field diagnostics.",
    architectureHighlights: [
      "Supports XSR, FDR, XDR, and FDDR graphite rotor and shaft geometries matched by unit serial number.",
      "DIAMANT ceramic wear parts and baffle plates engineered to maintain vortex stability.",
      "Pneumatic lift, spindle bearings, drive seals, and inert-gas flow regulation hardware.",
      "PLC/HMI fault diagnostics and operator preventative maintenance training.",
    ],
    partFamiliesDetailed: [
      {
        name: "Graphite Rotors & Shafts (XSR / FDR / XDR / FDDR)",
        partImage: "/parts/rotor-shaft-set.webp",
        notes: "Serial-matched shaft lengths, threads, and rotor heads.",
      },
      {
        name: "DIAMANT Ceramic Wear Parts & Baffle Plates",
        partImage: "/parts/baffle-plate.webp",
        notes: "High-wear vortex baffles and protective ceramic sleeves.",
      },
      {
        name: "Drive Seals, Spindle Bearings & Gas Valves",
        partImage: "/parts/wear-assembly.webp",
        notes: "Spindle rebuild kits, rotary seals, and mass flow valves.",
      },
    ],
    supportedServices: [
      "SVC-01 Melt Treatment Consultation",
      "SVC-02 Degassing Machine Repair",
      "SVC-03 Support & Operator Training",
      "SVC-04 Serial-Verified Spare Parts",
      "SVC-05 Equipment Health Checks",
    ],
    typicalSerialPrefix: "FDU-",
  },
  {
    id: "stop-mts-1500",
    labelName: "stop-mts-1500",
    stopNumber: 2,
    slug: "mts-1500",
    platformId: "MTS 1500",
    shortName: "MTS 1500",
    eyebrow: "STOP 02 — AUTOMATED TREATMENT",
    title: "MTS 1500 (Metal Treatment Station)",
    painOutcome:
      "Eliminate inconsistent flux dosing and auger jams with calibrated injection hardware and field tune-ups.",
    tourDescription:
      "Automated rotary degassing and precision flux injection station delivering repeatable melt cleanliness with complete auger assemblies, COVERAL / SIMODAL / NUCLEANT dosing hardware, and field calibration.",
    proofChips: TOUR_PROOF_CHIPS,
    partsLine:
      "Flux Feeders & Precision Auger Assemblies · Graphite Rotors & Shafts (FDR / XDR / FDDR) · COVERAL / SIMODAL / NUCLEANT Treatment Hardware · Gas Control Manifolds & PLC / HMI Modules",
    heroStill: "/tour/stop2-mts-1500-hero.webp",
    heroAlt:
      "MTS 1500 Metal Treatment Station showing automated flux hopper and rotary mast",
    detailStill: "/tour/stop2-mts-1500-detail.webp",
    detailAlt: "MTS 1500 flux feeder and auger metering assembly detail",
    workingStill: "/tour/stop2-mts-1500-working.webp",
    workingAlt: "MTS 1500 station in automated degas and flux injection cycle",
    poster: "/tour/stop2-mts-1500-poster.webp",
    clipMp4: "/tour/stop2-mts-1500-clip.mp4",
    clipLabel: "MTS 1500 Automated Treatment Station",
    fullRecordHeadline:
      "MTS 1500 Metal Treatment Station — Flux Injection, Auger & Manifold Support",
    fullRecordOverview:
      "The MTS 1500 combines rotary inert-gas degassing with automated granular flux injection in one repeatable cycle. 3J Industrial Parts keeps hoppers, augers, gas manifolds, and control modules calibrated across shifts so every heat hits target density.",
    architectureHighlights: [
      "Precision auger assemblies and flux feeder drives calibrated for COVERAL, SIMODAL, and NUCLEANT dosing.",
      "FDR, XDR, and FDDR graphite rotor/shaft assemblies verified against serial number.",
      "Inert-gas manifold proportional control and moisture-free carrier gas seals.",
      "Full 6-beat cycle inspection and shift-to-shift process consistency audits.",
    ],
    partFamiliesDetailed: [
      {
        name: "Flux Feeders & Precision Auger Assemblies",
        partImage: "/parts/wear-assembly.webp",
        notes: "Hopper seals, metering augers, and carrier-gas injectors.",
      },
      {
        name: "Graphite Rotors & Shafts (FDR / XDR / FDDR)",
        partImage: "/parts/rotor-shaft-set.webp",
        notes: "Hollow-shaft injection rotors matched to MTS 1500 heads.",
      },
      {
        name: "Gas Control Manifolds & PLC / HMI Modules",
        partImage: "/parts/touchscreen.webp",
        notes: "Proportional gas valves, pressure transducers, and HMI panels.",
      },
    ],
    supportedServices: [
      "SVC-01 Melt Treatment Consultation",
      "SVC-02 Degassing Machine Repair",
      "SVC-03 Support & Operator Training",
      "SVC-04 Serial-Verified Spare Parts",
      "SVC-05 Equipment Health Checks",
    ],
    typicalSerialPrefix: "MTS1500-",
  },
  {
    id: "stop-smartt",
    labelName: "stop-smartt",
    stopNumber: 3,
    slug: "smartt",
    platformId: "SMARTT",
    shortName: "SMARTT",
    eyebrow: "STOP 03 — CONTROL STATION · THE BRAIN OF THE MELT SHOP",
    title: "SMARTT (Melt Treatment Unit)",
    painOutcome:
      "The brain of the melt shop — stabilize hydrogen prediction and cycle repeatability across every degassing shift.",
    tourDescription:
      "Software-controlled melt treatment control station (touchscreen + PLC) that predicts hydrogen levels and optimizes rotary degassing cycles, supported with mass flow controllers, sensors, and cycle calibration.",
    proofChips: TOUR_PROOF_CHIPS,
    partsLine:
      "PLC / HMI Touch Panels & Cycle Sensors · Mass Flow Controllers & Proportional Gas Valves · Graphite Rotors & Shafts (XSR / FDR / XDR) · Thermocouple Assemblies & Spindle Drive Seals",
    heroStill: "/tour/stop3-smartt-hero.webp",
    heroAlt:
      "SMARTT touchscreen control station and PLC cabinet governing melt treatment cycles",
    detailStill: "/tour/stop3-smartt-detail.webp",
    detailAlt: "SMARTT HMI operator interface and mass flow controller detail",
    workingStill: "/tour/stop3-smartt-working.webp",
    workingAlt: "SMARTT control station monitoring active degassing cycle parameters",
    poster: "/tour/stop3-smartt-poster.webp",
    clipMp4: "/tour/stop3-smartt-clip.mp4",
    clipLabel: "SMARTT Control Station",
    fullRecordHeadline:
      "SMARTT Melt Treatment Control Station — Touchscreen, PLC & Mass Flow Support",
    fullRecordOverview:
      "SMARTT is the software and control brain that governs rotary degassing cycles—calculating treatment time and gas flow from melt temperature, alloy, and ambient humidity. 3J Industrial Parts supports the touchscreen HMI, PLC logic, mass flow controllers, and sensor inputs that keep SMARTT predictions accurate.",
    architectureHighlights: [
      "Software-driven hydrogen prediction and cycle-time optimization across variable shop conditions.",
      "PLC / HMI touch panel replacement, sensor calibration, and control cabinet diagnostics.",
      "Mass flow controllers and proportional gas valves for closed-loop inert gas delivery.",
      "Serial-matched XSR, FDR, and XDR rotors, thermocouple assemblies, and spindle seals.",
    ],
    partFamiliesDetailed: [
      {
        name: "PLC / HMI Touch Panels & Cycle Sensors",
        partImage: "/parts/touchscreen.webp",
        notes: "Operator touchscreens, PLC I/O modules, and ambient/melt sensors.",
      },
      {
        name: "Mass Flow Controllers & Proportional Gas Valves",
        partImage: "/parts/wear-assembly.webp",
        notes: "Precision inert-gas flow regulation and feedback valves.",
      },
      {
        name: "Graphite Rotors & Shafts (XSR / FDR / XDR)",
        partImage: "/parts/rotor-shaft-set.webp",
        notes: "Serial-verified rotary consumables for SMARTT-controlled units.",
      },
    ],
    supportedServices: [
      "SVC-01 Melt Treatment Consultation",
      "SVC-02 Degassing Machine Repair",
      "SVC-03 Support & Operator Training",
      "SVC-04 Serial-Verified Spare Parts",
      "SVC-05 Equipment Health Checks",
    ],
    typicalSerialPrefix: "SMARTT-",
  },
  {
    id: "stop-thermatest",
    labelName: "stop-thermatest",
    stopNumber: 4,
    slug: "thermatest",
    platformId: "ThermaTest NGIII 5000",
    shortName: "ThermaTest",
    eyebrow: "STOP 04 — THERMAL ANALYSIS",
    title: "ThermaTest NGIII 5000 (Thermal Analysis)",
    painOutcome:
      "Catch grain-refinement and modification drift before pouring with calibrated cups, leads, and thermocouples.",
    tourDescription:
      "Precision aluminum solidification thermal analysis system verifying grain refinement and eutectic modification prior to casting, backed by sampling cups, holder leads, thermocouples, and calibration.",
    proofChips: TOUR_PROOF_CHIPS,
    partsLine:
      "Sampling Cups & Holder Leads · Type-K Immersion Thermocouple Assemblies · Compensation Cables & Cold-Junction Connectors · Calibration & Preventative Verification Kits",
    heroStill: "/tour/stop4-thermatest-hero.webp",
    heroAlt:
      "ThermaTest NGIII 5000 thermal analysis station with sampling cup stand in foundry bay",
    detailStill: "/tour/stop4-thermatest-detail.webp",
    detailAlt: "ThermaTest sampling cups, holder leads, and thermocouple assembly detail",
    workingStill: "/tour/stop4-thermatest-working.webp",
    workingAlt: "ThermaTest NGIII 5000 solidification curve verification station",
    poster: "/tour/stop4-thermatest-poster.webp",
    clipMp4: "/tour/stop4-thermatest-clip.mp4",
    clipLabel: "ThermaTest NGIII 5000 Thermal Analysis",
    fullRecordHeadline:
      "ThermaTest NGIII 5000 — Sampling Cups, Leads, Thermocouples & Calibration",
    fullRecordOverview:
      "The ThermaTest NGIII 5000 verifies aluminum grain refinement and eutectic modification prior to casting through precision solidification thermal analysis. 3J Industrial Parts supplies sampling cups, holder leads, Type-K thermocouples, compensation cables, and cold-junction calibration service.",
    architectureHighlights: [
      "Pre-cast verification of grain refinement and eutectic modification curves.",
      "Sampling cups and holder leads matched to NGIII 5000 stand geometry.",
      "Type-K immersion thermocouple assemblies, compensation cables, and cold-junction connectors.",
      "SVC-06 Thermal Analysis & Instrumentation Calibration prior to casting.",
    ],
    partFamiliesDetailed: [
      {
        name: "Sampling Cups & Holder Leads",
        partImage: "/parts/sample-cups.webp",
        notes: "Thermal analysis sample cups and high-temp holder contact leads.",
      },
      {
        name: "Type-K Immersion Thermocouples & Compensation Cables",
        partImage: "/parts/wear-assembly.webp",
        notes: "Calibrated Type-K probes and cold-junction connectors.",
      },
    ],
    supportedServices: [
      "SVC-04 Serial-Verified Spare Parts",
      "SVC-05 Equipment Health Checks",
      "SVC-06 Thermal Analysis & Instrumentation Calibration",
    ],
    typicalSerialPrefix: "TT5000-",
    copyCaveat:
      "Specifications reflect confirmed 3J Industrial Parts support scope; extended manufacturer datasheet parameters pending Jason confirmation.",
  },
];

export function getTourStopBySlug(slug: string): TourStopSpec | undefined {
  return TOUR_STOPS.find((s) => s.slug === slug);
}
