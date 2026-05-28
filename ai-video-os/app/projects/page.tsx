import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function ProjectsPage() {
  return <WorkspacePage content={workspaceContent.projects} />;
}