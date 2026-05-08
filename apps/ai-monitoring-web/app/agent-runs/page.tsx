import { AppLayout, Card, DataTable, StatusBadge } from "../../components/ui";
import { monitoringApi } from "../../lib/api";

/**
 * Agent runs page
 *
 * **Page Description:**
 * Lists repair-related agent executions and their latest outcomes.
 *
 * **Access Control:** Internal team only in future phases. No auth guard implemented yet.
 *
 * **Features:**
 * - Agent run list
 * - Status visibility
 * - Output summaries
 */
export default async function AgentRunsPage() {
  const agentRuns = await monitoringApi.getAgentRuns();

  return (
    <AppLayout>
      <Card title="Agent Runs" description="Execution history for future AI-assisted repair workflows.">
        <DataTable
          headers={["Agent", "Status", "Bug Task", "Summary"]}
          rows={agentRuns.map((run) => [
            run.agentName,
            <StatusBadge key={`${run.id}-status`} status={run.status} />,
            run.bugTaskId ?? "N/A",
            run.outputSummary ?? "No output summary yet"
          ])}
        />
      </Card>
    </AppLayout>
  );
}
