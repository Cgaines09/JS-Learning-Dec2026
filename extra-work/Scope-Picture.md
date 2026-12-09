
┌───────────────────────────────────────────────────────────┐
│ GLOBAL SCOPE (Accessible everywhere)                      │   // This is Brigade
│   const globalVar = "Everyone can see me";                │
│                                                           │
│   ┌───────────────────────────────────────────────────┐   │
│   │ FUNCTION SCOPE (Accessible only inside function)  │   │        // This is Battalion
│   │   function myFunc() {                             │   │
│   │     var funcVar = "Only inside myFunc";           │   │
│   │                                                   │   │
│   │     ┌─────────────────────────────────────────┐   │   │
│   │     │ BLOCK SCOPE (Accessible only inside {}) │   │   │             // This is Company
│   │     │   if (true) {                           │   │   │
│   │     │     let blockVar = "Only inside if";    │   │   │                 // Platoons
│   │     │     const alsoBlock = "Me too";         │   │   │
│   │     │   }     (Local Scope)                   │   │   │                    // Squads
│   │     └─────────────────────────────────────────┘   │   │
│   │   }                                               │   │
│   └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
