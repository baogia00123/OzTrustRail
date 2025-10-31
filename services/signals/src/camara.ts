export type NVResp = { verified: boolean; timestamp: string };
export type SimSwapResp = { swapped: boolean; lastSwapAt?: string };
export type LocVerifyResp = { inArea: boolean; measuredAt: string; ageSeconds: number };
export type RoamResp = { roaming: boolean; countryIso2?: string; observedAt: string };

// Stub implementations — wire to operator backends
export async function numberVerify(msisdn: string): Promise<NVResp> {
  return { verified: true, timestamp: new Date().toISOString() };
}
export async function simSwap(msisdn: string, maxAgeHours: number): Promise<SimSwapResp> {
  return { swapped: false };
}
export async function locationVerify(msisdn: string): Promise<LocVerifyResp> {
  return { inArea: true, measuredAt: new Date().toISOString(), ageSeconds: 8 };
}
export async function roamingStatus(msisdn: string): Promise<RoamResp> {
  return { roaming: false, observedAt: new Date().toISOString() };
}
