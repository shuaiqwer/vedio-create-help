import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function AudioPage() {
  return <WorkspacePage content={workspaceContent.audio} />;
}