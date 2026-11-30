import { runCloudCostOptimizerDemo } from "../blueprints/cloud-cost-optimizer/demo";
import { runComplianceDeadlockSatDemo } from "../blueprints/compliance-deadlock-sat/demo";
import { runDeepWorkQueueDemo } from "../blueprints/deep-work-queue/demo";
import { runIncidentSwarmDemo } from "../blueprints/incident-swarm-memory/demo";
import { runPharmaClinicalDemo } from "../blueprints/pharma-clinical-intel/demo";
import { runPolicyFirewallDemo } from "../blueprints/policy-firewall/demo";
import { runPromoMarginSmtDemo } from "../blueprints/promo-margin-smt/demo";
import { runSatelliteHardwareDemo } from "../blueprints/satellite-hardware/demo";
import { runTreasuryConservationDemo } from "../blueprints/treasury-conservation/demo";
import { runVentureDealOsDemo } from "../blueprints/venture-deal-os/demo";

const results = {
  cloudCostOptimizer: await runCloudCostOptimizerDemo(),
  complianceDeadlockSat: await runComplianceDeadlockSatDemo(),
  deepWorkQueue: await runDeepWorkQueueDemo(),
  incidentSwarm: await runIncidentSwarmDemo(),
  pharmaClinical: await runPharmaClinicalDemo(),
  policyFirewall: await runPolicyFirewallDemo(),
  promoMarginSmt: await runPromoMarginSmtDemo(),
  satelliteHardware: await runSatelliteHardwareDemo(),
  treasuryConservation: await runTreasuryConservationDemo(),
  ventureDealOs: await runVentureDealOsDemo(),
};

console.log(JSON.stringify(results, null, 2));
