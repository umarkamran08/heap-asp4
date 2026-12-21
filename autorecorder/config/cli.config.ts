/**
 * CLI recordings: none for Agent Spec + React Native. The LangGraph and WayFlow pages give
 * `npx copilotkit@latest create` for a web UI; its picker has no Agent Spec row (CLI 5.1.0, 2026-12-21). The flow
 * that shows it is in agent-spec/react, vue and angular.
 * The exports stay because cli-capture.ts, cli-render.ts and core/doctor.ts import them.
 */
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { type DistributionConfig } from '../core/cli/distribute';
import { defineCliFlows, defineCliVideos } from '../core/cli/flow';

/** Unused: no flow here scaffolds an app to copy. */
export const CLI_DISTRIBUTION: DistributionConfig = {
  source: join(tmpdir(), 'agentspec-cli-unused'),
  targets: [],
  exclude: ['node_modules', '.next', '.git', '.turbo'],
  envFiles: [],
};

export const CLI_FLOWS = defineCliFlows([]);

export const REMEDIATED_FLOWS = new Set<string>([]);

export const PROVES_BROKEN = new Set<string>([]);

export const CLI_VIDEOS = defineCliVideos([]);
