import { describe, expect, test } from "bun:test";
import { runDeepWorkQueueDemo } from "../blueprints/deep-work-queue/demo";
import { runIncidentSwarmDemo } from "../blueprints/incident-swarm-memory/demo";
import { runPharmaClinicalDemo } from "../blueprints/pharma-clinical-intel/demo";
import { runPolicyFirewallDemo } from "../blueprints/policy-firewall/demo";
import { runSatelliteHardwareDemo } from "../blueprints/satellite-hardware/demo";
import { runVentureDealOsDemo } from "../blueprints/venture-deal-os/demo";

describe("lion-blueprints runnable suite", () => {
  test("1. satellite-hardware catches hidden 155 kg tolerance overrun + stale test + verifies Ed25519 proof", async () => {
    const res = await runSatelliteHardwareDemo();
    expect(res.nominalKg).toBe(149);
    expect(res.nominalLooksSafe).toBe(true);
    expect(res.maxKg).toBe(155);
    expect(res.envelopeCloses).toBe(false);
    expect(res.staleTests).toEqual(["thermal_vib_01"]);
    expect(res.proofVerified).toBe(true);
  });

  test("2. deep-work-queue enforces depth-12 blockers, catches cycles, previews unblocks, expires SHA-256 memory", async () => {
    const res = await runDeepWorkQueueDemo();
    expect(res.depth12LeafBlocked).toBe(true);
    expect(res.unblockedIfSecReviewCloses).toBe(13);
    expect(res.cyclesCaught.length).toBeGreaterThan(0);
    expect(res.staleMemories).toEqual(["mem_timeout"]);
  });

  test("3. venture-deal-os rejects $243M typo, retires $235M prelim, collapses blogs, proves margin bounds", async () => {
    const res = await runVentureDealOsDemo();
    expect(res.bad243Rejected).toBe(true);
    expect(res.good240Accepted).toBe(true);
    expect(res.prelim235Retired).toBe(true);
    expect(res.independentPublishersFor240M).toEqual(["SEC EDGAR"]);
    expect(res.proofVerified).toBe(true);
  });

  test("4. pharma-clinical-intel blocks 18% misquote, excludes retracted Phase II, collapses press, verifies bounds", async () => {
    const res = await runPharmaClinicalDemo();
    expect(res.misquote18PctBlocked).toBe(true);
    expect(res.valid12PctAccepted).toBe(true);
    expect(res.retractedPhase2Excluded).toBe(true);
    expect(res.independentPrimaryPublishers).toEqual(["NEJM"]);
    expect(res.proofVerified).toBe(true);
  });

  test("5. policy-firewall blocks $900 injection & prod freeze deploy, proves safe refund, catches buggy PR", async () => {
    const res = await runPolicyFirewallDemo();
    expect(res.refund900Blocked).toBe(true);
    expect(res.refund900Reasons).toEqual(["needs_human_approval"]);
    expect(res.refund900AllowedAfterApproval).toBe(true);
    expect(res.prodDeployBlocked).toBe(true);
    expect(res.prodDeployBlockedReasons.sort()).toEqual([
      "destructive_migration_needs_cab",
      "prod_freeze_active",
    ]);
    expect(res.safeRefundProved).toBe(true);
    expect(res.buggyPrCaught).toBe(true);
    expect(res.buggyPrCounterexample).toEqual({ "?amt": 1, "?bal": 0 });
    expect(res.proofVerified).toBe(true);
  });

  test("6. incident-swarm-memory previews exact blast radius and keeps unrelated artifact clues fresh", async () => {
    const res = await runIncidentSwarmDemo();
    expect(res.freshBeforeEdit).toEqual(["obs_1", "obs_2", "obs_3"]);
    expect(res.blastRadiusBeforeEdit).toEqual(["obs_1", "obs_2"]);
    expect(res.survivingFreshAfterHotfix).toEqual(["obs_3"]);
  });
});
