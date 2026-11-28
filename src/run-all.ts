import { runDeepWorkQueueDemo } from "../blueprints/deep-work-queue/demo";
import { runIncidentSwarmDemo } from "../blueprints/incident-swarm-memory/demo";
import { runPharmaClinicalDemo } from "../blueprints/pharma-clinical-intel/demo";
import { runPolicyFirewallDemo } from "../blueprints/policy-firewall/demo";
import { runSatelliteHardwareDemo } from "../blueprints/satellite-hardware/demo";
import { runVentureDealOsDemo } from "../blueprints/venture-deal-os/demo";

const results = {
  deepWorkQueue: await runDeepWorkQueueDemo(),
  incidentSwarm: await runIncidentSwarmDemo(),
  pharmaClinical: await runPharmaClinicalDemo(),
  policyFirewall: await runPolicyFirewallDemo(),
  satelliteHardware: await runSatelliteHardwareDemo(),
  ventureDealOs: await runVentureDealOsDemo(),
};

console.log(JSON.stringify(results, null, 2));
