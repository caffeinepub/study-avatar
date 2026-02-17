import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  public type Plan = {
    name : Text;
    monthlyPrice : Nat;
    description : Text;
    entitlements : [Text];
  };

  public type Subscription = {
    user : Principal;
    plan : Plan;
    startTime : Time.Time;
    isActive : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  // Plans
  let plans : [Plan] = [
    {
      name = "Pro";
      monthlyPrice = 30_00; // cents
      description = "Enhanced study features and more avatar answers";
      entitlements = ["study_avatar", "premium_cards"];
    },
    {
      name = "Hack";
      monthlyPrice = 40_00;
      description = "Advanced study tools and study avatar cap increase";
      entitlements = ["study_avatar", "premium_cards", "extra_notes"];
    },
    {
      name = "Insano";
      monthlyPrice = 140_00;
      description = "All features, max avatar answers, and priority support";
      entitlements = ["study_avatar", "premium_cards", "extra_notes", "priority_support"];
    },
  ];

  // State
  let subscriptions = Map.empty<Principal, Subscription>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Subscription queries
  public query ({ caller }) func getActivePlanEntitlements() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view entitlements");
    };
    switch (subscriptions.get(caller)) {
      case (?sub) { if (sub.isActive) { sub.plan.entitlements } else { [] } };
      case (null) { [] };
    };
  };

  public query ({ caller }) func getCallerSubscriptionStatus() : async ?{ isActive : Bool; plan : Text } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view subscription status");
    };
    switch (subscriptions.get(caller)) {
      case (?sub) {
        ?{
          isActive = sub.isActive;
          plan = sub.plan.name;
        };
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAvailablePlans() : async [{ name : Text; monthlyPrice : Nat; description : Text }] {
    // Public endpoint - anyone can view available plans
    plans.map(
      func(plan) {
        {
          name = plan.name;
          monthlyPrice = plan.monthlyPrice;
          description = plan.description;
        };
      }
    );
  };

  // Subscription management
  public shared ({ caller }) func startSubscription(planName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can start subscriptions");
    };

    switch (plans.find(func(p) { p.name == planName })) {
      case (?plan) {
        let newSub : Subscription = {
          user = caller;
          plan;
          startTime = Time.now();
          isActive = true;
        };
        subscriptions.add(caller, newSub);
      };
      case (null) { Runtime.trap("Plan does not exist") };
    };
  };

  public shared ({ caller }) func cancelSubscription() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can cancel subscriptions");
    };

    switch (subscriptions.get(caller)) {
      case (?sub) {
        let canceled = { sub with isActive = false };
        subscriptions.add(caller, canceled);
      };
      case (null) { Runtime.trap("No active subscription to cancel") };
    };
  };

  // Admin functions
  public query ({ caller }) func getSubscriptionsCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view subscription metrics");
    };
    subscriptions.size();
  };

  public query ({ caller }) func getAllSubscriptions() : async [Subscription] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can fetch all subscriptions");
    };
    subscriptions.values().toArray();
  };

  // Study avatar Q&A
  public shared ({ caller }) func askAvatarQuestion(_question : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can ask the study avatar");
    };

    // Verify active subscription with study_avatar entitlement
    switch (subscriptions.get(caller)) {
      case (?sub) {
        if (not sub.isActive) {
          Runtime.trap("You must have an active plan to use the study avatar");
        };
        let hasEntitlement = sub.plan.entitlements.find(func(e) { e == "study_avatar" });
        switch (hasEntitlement) {
          case (?_) {
            // Stub response - actual implementation would use study notes
            "This is a placeholder response from the study avatar.";
          };
          case (null) {
            Runtime.trap("Your plan does not include study avatar access");
          };
        };
      };
      case (null) {
        Runtime.trap("You must have an active plan to use the study avatar");
      };
    };
  };
};
