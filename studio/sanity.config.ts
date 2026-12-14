import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./environment";
import { post } from "./schemaTypes/post";

export default defineConfig({
  name: "farm-blog",
  title: "Abhishta Farm Blog",
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: [post] },
});
