import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function AnalyticsPage() {
  return <WorkspacePage content={workspaceContent.analytics} />;
}