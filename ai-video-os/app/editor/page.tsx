import { AppShell } from "@/components/chrome/app-shell";
import { EditorWorkspace } from "@/components/editor/editor-workspace";

export default function EditorPage() {
  return (
    <AppShell>
      <EditorWorkspace />
    </AppShell>
  );
}