import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./environment";

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: "abhishta",
  deployment: { appId: "y4najpway5izc724f1l2dj5b" },
});
