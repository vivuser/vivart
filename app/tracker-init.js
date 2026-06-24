// tracker-init.js
import { initTracker } from "blocker-sdk";


if (typeof window !== "undefined") {

  console.log("SDK IMPORT", initTracker);


  initTracker({
    endpoint: "http://localhost:3001/sdk/blockers",
    apiKey: "proj_225d3846203db4ea",
    environment: "development"
  });
}






