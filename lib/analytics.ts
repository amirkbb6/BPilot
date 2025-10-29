export const analytics = {
  track(event: string, payload?: Record<string, unknown>) {
    if (process.env.JEST_WORKER_ID !== undefined) {
      return;
    }
    console.log(`[analytics] ${event}`, payload ?? {});
  }
};
