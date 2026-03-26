import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  type CountyName = Text;

  type CountyRiskLevel = {
    #low;
    #medium;
    #high;
    #critical;
  };

  type CountyData = {
    name : CountyName;
    riskLevel : CountyRiskLevel;
    contributingFactors : [Text];
    conservationTips : [Text];
    lastUpdated : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  module CountyData {
    public func compareByName(a : CountyData, b : CountyData) : Order.Order {
      Text.compare(a.name, b.name);
    };

    public func compare(a : CountyData, b : CountyData) : Order.Order {
      switch (Text.compare(a.name, b.name)) {
        case (#equal) { compareRisk(a.riskLevel, b.riskLevel) };
        case (order) { order };
      };
    };

    func compareRisk(a : CountyRiskLevel, b : CountyRiskLevel) : Order.Order {
      func riskOrder(risk : CountyRiskLevel) : Nat {
        switch (risk) {
          case (#low) { 0 };
          case (#medium) { 1 };
          case (#high) { 2 };
          case (#critical) { 3 };
        };
      };
      Nat.compare(riskOrder(a), riskOrder(b));
    };
  };

  // Initialize state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let counties = Map.empty<CountyName, CountyData>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Seed data for 47 Kenyan counties

  let countyNames : [Text] = [
    "Nairobi",
    "Mombasa",
    "Kisumu",
    "Nakuru",
    "Eldoret",
    "Turkana",
    "Mandera",
    "Wajir",
    "Marsabit",
    "Garissa",
    "Isiolo",
    "Kitui",
    "Nyeri",
    "Murang'a",
    "Kisii",
    "Migori",
    "Siaya",
    "Bungoma",
    "Trans Nzoia",
    "Nandi",
    "Kericho",
    "Bomet",
    "Narok",
    "Kajiado",
    "Machakos",
    "Makueni",
    "Taita Taveta",
    "Kwale",
    "Kilifi",
    "Lamu",
    "Tana River",
    "Embu",
    "Tharaka Nithi",
    "Meru",
    "Laikipia",
    "Samburu",
    "West Pokot",
    "Baringo",
    "Elgeyo Marakwet",
    "Busia",
    "Vihiga",
    "Kakamega",
    "Homa Bay",
    "Nyamira",
    "Uasin Gishu",
    "Nyandarua",
    "Kiambu",
  ];

  let riskLevels : [CountyRiskLevel] = [
    #medium, #medium, #medium, // Urban areas
    #medium, #medium,
    #critical, #critical, #critical, #critical, // ASAL regions
    #high, #high, #high,
    #low, #low, #low, // Highlands
    #medium, #medium, #medium,
    #medium, #medium, #medium,
    #medium, #medium, #medium, #medium, #medium,
    #medium, #medium, #medium, #high, #high,
    #medium, #medium, #medium, #high, #high,
    #medium, #medium, #medium,
    #medium, #medium, #medium, #medium, #medium,
    #medium, #medium, #medium,
  ];

  let defaultContributingFactors : [Text] = [
    "Unreliable rainfall patterns",
    "Inadequate water management infrastructure",
    "Population growth & urban expansion",
    "Overgrazing & deforestation",
    "Groundwater depletion",
    "Pollution of water sources",
    "Climate change impacts",
    "Harvesting and leakage losses",
  ];

  let defaultConservationTips : [Text] = [
    "Use drought-resistant crops & water-efficient irrigation",
    "Harvest rainwater during rainy seasons",
    "Protect rivers, lakes and wetlands",
    "Rehabilitate boreholes & wells with proper maintenance",
    "Implement water-saving technologies in homes and businesses",
    "Educate communities on water conservation practices",
    "Promote sustainable land management practices",
  ];

  func seedCountyData() {
    let currentTime = Time.now();
    for (i in Nat.range(0, countyNames.size())) {
      let name = countyNames[i];
      let countyData : CountyData = {
        name;
        riskLevel = riskLevels[i % riskLevels.size()];
        contributingFactors = defaultContributingFactors;
        conservationTips = defaultConservationTips;
        lastUpdated = currentTime;
      };
      counties.add(name, countyData);
    };
  };

  // Seed data on first deployment
  seedCountyData();

  // User profile functions

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  // Public query functions

  public query ({ caller }) func getAllCounties() : async [CountyData] {
    counties.values().toArray().sort(CountyData.compareByName);
  };

  public query ({ caller }) func getCountyByName(name : CountyName) : async CountyData {
    switch (counties.get(name)) {
      case (null) { Runtime.trap("County not found: " # name) };
      case (?data) { data };
    };
  };

  public query ({ caller }) func getCountiesByRiskLevel(riskLevel : CountyRiskLevel) : async [CountyData] {
    counties.values().toArray().filter(func(county) { county.riskLevel == riskLevel }).sort(CountyData.compareByName);
  };

  // Admin functions (authorization required)

  public shared ({ caller }) func updateCountyRiskLevel(name : CountyName, riskLevel : CountyRiskLevel) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update counties");
    };
    let currentTime = Time.now();
    let countyData = switch (counties.get(name)) {
      case (null) { Runtime.trap("County not found: " # name) };
      case (?data) { data };
    };
    let updated : CountyData = {
      name;
      riskLevel;
      contributingFactors = countyData.contributingFactors;
      conservationTips = countyData.conservationTips;
      lastUpdated = currentTime;
    };
    counties.add(name, updated);
  };

  public shared ({ caller }) func updateContributingFactors(name : CountyName, factors : [Text]) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update counties");
    };
    let currentTime = Time.now();
    let countyData = switch (counties.get(name)) {
      case (null) { Runtime.trap("County not found: " # name) };
      case (?data) { data };
    };
    let updated : CountyData = {
      name;
      riskLevel = countyData.riskLevel;
      contributingFactors = factors;
      conservationTips = countyData.conservationTips;
      lastUpdated = currentTime;
    };
    counties.add(name, updated);
  };

  public shared ({ caller }) func updateConservationTips(name : CountyName, tips : [Text]) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update counties");
    };
    let currentTime = Time.now();
    let countyData = switch (counties.get(name)) {
      case (null) { Runtime.trap("County not found: " # name) };
      case (?data) { data };
    };
    let updated : CountyData = {
      name;
      riskLevel = countyData.riskLevel;
      contributingFactors = countyData.contributingFactors;
      conservationTips = tips;
      lastUpdated = currentTime;
    };
    counties.add(name, updated);
  };

  public shared ({ caller }) func updateAllFields(updatedData : CountyData) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update counties");
    };
    let currentTime = Time.now();
    let countyData = switch (counties.get(updatedData.name)) {
      case (null) { Runtime.trap("County not found: " # updatedData.name) };
      case (?data) { data };
    };
    let newData : CountyData = {
      name = updatedData.name;
      riskLevel = updatedData.riskLevel;
      contributingFactors = updatedData.contributingFactors;
      conservationTips = updatedData.conservationTips;
      lastUpdated = currentTime;
    };
    counties.add(updatedData.name, newData);
  };
};
