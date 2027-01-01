/**
 * Game state boundary (ARCH-1).
 *
 * Fields in this interface come from the state inventory in spec 01 §2.
 * Fields owned by sections 03-07 that are not listed there are added with
 * those sections' batches, as required by the TDD scaffold phase.
 *
 * Unused, dead and presentation-only variables from the original are omitted
 * (01-D2, 05-D5, 08-P11). Initial values are set by the implementation, not
 * by this type.
 */
export interface QChipState {
  waveSeed: number;
  value: number;
  active: number;
}

export interface StockHolding {
  id: number;
  symbol: string;
  price: number;
  amount: number;
  total: number;
  profit: number;
  age: number;
}

export interface StrategyState {
  name: string;
  active: number;
  currentScore: number;
  currentPos: number;
}

export type RiskSelector = "low" | "med" | "hi";

export interface GameState {
  // Clips, wire and manufacturing (01 §2.1)
  clips: number;
  unusedClips: number;
  clipRate: number;
  clipRateTemp: number;
  prevClips: number;
  clipRateTracker: number;
  clipmakerLevel: number;
  clipperCost: number;
  unsoldClips: number;
  funds: number;
  margin: number;
  wire: number;
  wireCost: number;
  adCost: number;
  demand: number;
  clipsSold: number;
  avgRev: number;
  income: number;
  incomeTracker: number[];
  ticks: number;
  marketing: number;
  marketingLvl: number;
  processors: number;
  memory: number;
  operations: number;
  trust: number;
  nextTrust: number;
  transaction: number;
  clipperBoost: number;
  blinkCounter: number;
  creativity: number;
  creativityOn: boolean;
  boostLvl: number;
  wirePurchase: number;
  wireSupply: number;
  marketingEffectiveness: number;
  milestoneFlag: number;
  bankroll: number;
  fib1: number;
  fib2: number;
  strategyEngineFlag: number;
  investmentEngineFlag: number;
  revPerSecFlag: number;
  compFlag: number;
  projectsFlag: number;
  autoClipperFlag: number;
  megaClipperFlag: number;
  megaClipperCost: number;
  megaClipperLevel: number;
  megaClipperBoost: number;
  creativitySpeed: number;
  creativityCounter: number;
  wireBuyerFlag: number;
  demandBoost: number;
  humanFlag: number;
  wireProductionFlag: number;
  spaceFlag: number;
  factoryFlag: number;
  harvesterFlag: number;
  wireDroneFlag: number;
  factoryLevel: number;
  factoryBoost: number;
  droneBoost: number;
  availableMatter: number;
  acquiredMatter: number;
  harvesterLevel: number;
  wireDroneLevel: number;
  factoryCost: number;
  harvesterCost: number;
  wireDroneCost: number;
  factoryRate: number;
  harvesterRate: number;
  wireDroneRate: number;
  harvesterBill: number;
  wireDroneBill: number;
  factoryBill: number;
  probeCount: number;
  totalMatter: number;
  foundMatter: number;
  qFlag: number;
  qClock: number;
  qChipCost: number;
  nextQchip: number;
  bribe: number;
  battleFlag: number;
  prestigeU: number;
  prestigeS: number;
  autoTourneyFlag: number;
  tothFlag: number;
  wirePriceCounter: number;
  wireBasePrice: number;
  farmLevel: number;
  batteryLevel: number;
  farmCost: number;
  batteryCost: number;
  storedPower: number;
  powMod: number;
  farmBill: number;
  batteryBill: number;
  momentum: number;
  swarmFlag: number;
  swarmStatus: number;
  swarmGifts: number;
  nextGift: number;
  giftPeriod: number;
  giftCountdown: number;
  honor: number;
  maxTrust: number;
  maxTrustCost: number;
  disorgCounter: number;
  disorgFlag: number;
  synchCost: number;
  disorgMsg: number;
  threnodyCost: number;
  entertainCost: number;
  boredomLevel: number;
  boredomFlag: number;
  boredomMsg: number;
  wireBuyerStatus: number;
  wirePriceTimer: number;
  qFade: number;
  autoTourneyStatus: number;
  driftKingMessageCost: number;
  sliderPos: number;
  tempOps: number;
  standardOps: number;
  opFade: number;
  opFadeTimer: number;
  opFadeDelay: number;
  dismantle: number;
  endTimer1: number;
  endTimer2: number;
  endTimer3: number;
  endTimer4: number;
  endTimer5: number;
  endTimer6: number;
  finalClips: number;
  resetFlag: number;

  // Economy module-level variables (01 §2.2)
  incomeThen: number;
  incomeNow: number;
  incomeLastSecond: number;
  trueAvgRev: number;
  avgSales: number;
  secTimer: number;
  saveTimer: number;
  maxFactoryLevel: number;
  maxDroneLevel: number;
  stockReportCounter: number;

  // Quantum Computing (03 §1.1)
  qChips: QChipState[];

  // Investment Engine (03 §2.1)
  stocks: StockHolding[];
  portfolioSize: number;
  maxPort: number;
  stockID: number;
  secTotal: number;
  portTotal: number;
  sellDelay: number;
  riskiness: number;
  riskSelector: RiskSelector;
  investLevel: number;
  investUpgradeCost: number;
  stockGainThreshold: number;
  ledger: number;

  // Strategic Modeling (03 §3.1)
  yomi: number;
  yomiBoost: number;
  tourneyCost: number;
  tourneyLvl: number;
  allStrats: StrategyState[];
  strats: StrategyState[];
  roster: StrategyState[];
  hStrat: StrategyState | null;
  vStrat: StrategyState | null;
  aa: number;
  ab: number;
  ba: number;
  bb: number;
  moveLabelA: string;
  moveLabelB: string;
  hMove: number;
  vMove: number;
  hMovePrev: number;
  vMovePrev: number;
  stratCounter: number;
  rounds: number;
  currentRound: number;
  rCounter: number;
  tourneyInProg: number;
  winnerPtr: number;
  high: number;
  placeScore: number;
  showScore: number;
  results: StrategyState[];
  resultsFlag: number;
  resultsTimer: number;
  pick: number;
}

/**
 * Fresh state for a new game (spec 01 §2.1–2.2, 01-D5).
 * Returns a new object with its own arrays; no state is shared between games.
 */
export function createInitialState(): GameState {
  const randomStrategy: StrategyState = {
    name: "RANDOM",
    active: 1,
    currentScore: 0,
    currentPos: 0,
  };
  const allStrats: StrategyState[] = [
    randomStrategy,
    { name: "A100", active: 0, currentScore: 0, currentPos: 0 },
    { name: "B100", active: 0, currentScore: 0, currentPos: 0 },
    { name: "GREEDY", active: 0, currentScore: 0, currentPos: 0 },
    { name: "GENEROUS", active: 0, currentScore: 0, currentPos: 0 },
    { name: "MINIMAX", active: 0, currentScore: 0, currentPos: 0 },
    { name: "TIT FOR TAT", active: 0, currentScore: 0, currentPos: 0 },
    { name: "BEAT LAST", active: 0, currentScore: 0, currentPos: 0 },
  ];
  return {
    // Clips, wire and manufacturing (01 §2.1)
    clips: 0,
    unusedClips: 0,
    clipRate: 0,
    clipRateTemp: 0,
    prevClips: 0,
    clipRateTracker: 0,
    clipmakerLevel: 0,
    clipperCost: 5,
    unsoldClips: 0,
    funds: 0,
    margin: 0.25,
    wire: 1000,
    wireCost: 20,
    adCost: 100,
    demand: 5,
    clipsSold: 0,
    avgRev: 0,
    income: 0,
    incomeTracker: [0],
    ticks: 0,
    marketing: 1,
    marketingLvl: 1,
    processors: 1,
    memory: 1,
    operations: 0,
    trust: 2,
    nextTrust: 3000,
    transaction: 1,
    clipperBoost: 1,
    blinkCounter: 0,
    creativity: 0,
    creativityOn: false,
    boostLvl: 0,
    wirePurchase: 0,
    wireSupply: 1000,
    marketingEffectiveness: 1,
    milestoneFlag: 0,
    bankroll: 0,
    fib1: 2,
    fib2: 3,
    strategyEngineFlag: 0,
    investmentEngineFlag: 0,
    revPerSecFlag: 0,
    compFlag: 0,
    projectsFlag: 0,
    autoClipperFlag: 0,
    megaClipperFlag: 0,
    megaClipperCost: 500,
    megaClipperLevel: 0,
    megaClipperBoost: 1,
    creativitySpeed: 1,
    creativityCounter: 0,
    wireBuyerFlag: 0,
    demandBoost: 1,
    humanFlag: 1,
    wireProductionFlag: 0,
    spaceFlag: 0,
    factoryFlag: 0,
    harvesterFlag: 0,
    wireDroneFlag: 0,
    factoryLevel: 0,
    factoryBoost: 1,
    droneBoost: 1,
    availableMatter: 6e27,
    acquiredMatter: 0,
    harvesterLevel: 0,
    wireDroneLevel: 0,
    factoryCost: 1e8,
    harvesterCost: 1e6,
    wireDroneCost: 1e6,
    factoryRate: 1e9,
    harvesterRate: 26180337,
    wireDroneRate: 16180339,
    harvesterBill: 0,
    wireDroneBill: 0,
    factoryBill: 0,
    probeCount: 0,
    totalMatter: 3e55,
    foundMatter: 6e27,
    qFlag: 0,
    qClock: 0,
    qChipCost: 10000,
    nextQchip: 0,
    bribe: 1000000,
    battleFlag: 0,
    prestigeU: 0,
    prestigeS: 0,
    autoTourneyFlag: 0,
    tothFlag: 0,
    wirePriceCounter: 0,
    wireBasePrice: 20,
    farmLevel: 0,
    batteryLevel: 0,
    farmCost: 1e7,
    batteryCost: 1e6,
    storedPower: 0,
    powMod: 0,
    farmBill: 0,
    batteryBill: 0,
    momentum: 0,
    swarmFlag: 0,
    swarmStatus: 7,
    swarmGifts: 0,
    nextGift: 0,
    giftPeriod: 125000,
    giftCountdown: 125000,
    honor: 0,
    maxTrust: 20,
    maxTrustCost: 91117.99,
    disorgCounter: 0,
    disorgFlag: 0,
    synchCost: 5000,
    disorgMsg: 0,
    threnodyCost: 50000,
    entertainCost: 10000,
    boredomLevel: 0,
    boredomFlag: 0,
    boredomMsg: 0,
    wireBuyerStatus: 1,
    wirePriceTimer: 0,
    qFade: 1,
    autoTourneyStatus: 1,
    driftKingMessageCost: 1,
    sliderPos: 0,
    tempOps: 0,
    standardOps: 0,
    opFade: 0,
    opFadeTimer: 0,
    opFadeDelay: 800,
    dismantle: 0,
    endTimer1: 0,
    endTimer2: 0,
    endTimer3: 0,
    endTimer4: 0,
    endTimer5: 0,
    endTimer6: 0,
    finalClips: 0,
    resetFlag: 2,

    // Economy module-level variables (01 §2.2). The values marked "—" or
    // "see D5" are not specified; 0 is overwritten before use (GAPS.md G-001).
    incomeThen: 0,
    incomeNow: 0,
    incomeLastSecond: 0,
    trueAvgRev: 0,
    avgSales: 0,
    secTimer: 0,
    saveTimer: 0,
    maxFactoryLevel: 0,
    maxDroneLevel: 0,
    stockReportCounter: 0,

    // Quantum Computing (03 §1.1)
    qChips: [
      { waveSeed: 0.1, value: 0, active: 0 },
      { waveSeed: 0.2, value: 0, active: 0 },
      { waveSeed: 0.3, value: 0, active: 0 },
      { waveSeed: 0.4, value: 0, active: 0 },
      { waveSeed: 0.5, value: 0, active: 0 },
      { waveSeed: 0.6, value: 0, active: 0 },
      { waveSeed: 0.7, value: 0, active: 0 },
      { waveSeed: 0.8, value: 0, active: 0 },
      { waveSeed: 0.9, value: 0, active: 0 },
      { waveSeed: 1.0, value: 0, active: 0 },
    ],

    // Investment Engine (03 §2.1)
    stocks: [],
    portfolioSize: 0,
    maxPort: 5,
    stockID: 0,
    secTotal: 0,
    portTotal: 0,
    sellDelay: 0,
    riskiness: 5,
    riskSelector: "low",
    investLevel: 0,
    investUpgradeCost: 100,
    stockGainThreshold: 0.5,
    ledger: 0,

    // Strategic Modeling (03 §3.1)
    yomi: 0,
    yomiBoost: 1,
    tourneyCost: 1000,
    tourneyLvl: 1,
    allStrats,
    strats: [randomStrategy],
    roster: [],
    hStrat: null,
    vStrat: null,
    aa: 0,
    ab: 0,
    ba: 0,
    bb: 0,
    moveLabelA: "Move A",
    moveLabelB: "Move B",
    hMove: 1,
    vMove: 1,
    hMovePrev: 1,
    vMovePrev: 1,
    stratCounter: 0,
    rounds: 0,
    currentRound: 0,
    rCounter: 0,
    tourneyInProg: 0,
    winnerPtr: 0,
    high: 0,
    placeScore: 0,
    showScore: 0,
    results: [],
    resultsFlag: 0,
    resultsTimer: 0,
    pick: 10,
  };
}
