import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function OutputPage() {
  return <WorkspacePage content={workspaceContent.output} />;
}