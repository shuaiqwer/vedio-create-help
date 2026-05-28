import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function PackagingPage() {
  return <WorkspacePage content={workspaceContent.packaging} />;
}