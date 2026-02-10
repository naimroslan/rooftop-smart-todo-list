import type { API_STATE } from "~/utils/constants";

export type ApiState = (typeof API_STATE)[number];

export type TaskOutRaw = {
    id: number;
    title: string;
    state: string;
    blockers?: number[];
  };