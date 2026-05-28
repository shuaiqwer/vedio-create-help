import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function GeneratePage() {
  return <WorkspacePage content={workspaceContent.generate} />;
}