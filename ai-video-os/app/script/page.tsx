import { ModelGatewayPanel } from "@/components/ai/model-gateway-panel";
import { WorkspacePage } from "@/components/workspace/workspace-page";
import { workspaceContent } from "@/lib/content";

export default function ScriptPage() {
  return (
    <WorkspacePage content={workspaceContent.script}>
      <ModelGatewayPanel />
    </WorkspacePage>
  );
}