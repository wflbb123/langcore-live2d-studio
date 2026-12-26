import worker from '../../server/presence.ts';

type Env = Parameters<typeof worker.fetch>[1];

export function onRequest(context: { request: Request; env: Env }): Promise<Response> {
  return worker.fetch(context.request, context.env);
}
