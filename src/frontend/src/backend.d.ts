import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Subscription {
    startTime: Time;
    plan: Plan;
    user: Principal;
    isActive: boolean;
}
export interface Plan {
    name: string;
    description: string;
    monthlyPrice: bigint;
    entitlements: Array<string>;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    askAvatarQuestion(_question: string): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelSubscription(): Promise<void>;
    getActivePlanEntitlements(): Promise<Array<string>>;
    getAllSubscriptions(): Promise<Array<Subscription>>;
    getAvailablePlans(): Promise<Array<{
        name: string;
        description: string;
        monthlyPrice: bigint;
    }>>;
    getCallerSubscriptionStatus(): Promise<{
        plan: string;
        isActive: boolean;
    } | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getSubscriptionsCount(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    startSubscription(planName: string): Promise<void>;
}
