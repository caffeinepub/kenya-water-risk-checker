import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CountyData {
    name: CountyName;
    lastUpdated: bigint;
    conservationTips: Array<string>;
    contributingFactors: Array<string>;
    riskLevel: CountyRiskLevel;
}
export type CountyName = string;
export interface UserProfile {
    name: string;
}
export enum CountyRiskLevel {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllCounties(): Promise<Array<CountyData>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCountiesByRiskLevel(riskLevel: CountyRiskLevel): Promise<Array<CountyData>>;
    getCountyByName(name: CountyName): Promise<CountyData>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAllFields(updatedData: CountyData): Promise<void>;
    updateConservationTips(name: CountyName, tips: Array<string>): Promise<void>;
    updateContributingFactors(name: CountyName, factors: Array<string>): Promise<void>;
    updateCountyRiskLevel(name: CountyName, riskLevel: CountyRiskLevel): Promise<void>;
}
