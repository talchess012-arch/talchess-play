// Online play: every move is checked here with full chess rules before it reaches the database.
// The server (not the player's browser) decides legality, checkmate, stalemate and draws.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { Chess } from 'npm:chess.js@1.4.0';
import { applyMove } from './logic.ts';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const token = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  const { data: u, error: ue } = await admin.auth.getUser(token);
  if (ue || !u?.user) return json({ error: 'not signed in' }, 401);
  const me = u.user.id;
  let body: any = {};
  try { body = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const game = String(body.game || ''), ply = Number(body.ply), uci = String(body.uci || '');
  if (!/^[0-9a-f-]{36}$/.test(game) || !Number.isInteger(ply) || ply < 0) return json({ error: 'bad request' }, 400);
  const { data: g } = await admin.from('online_games').select('id,status,moves,ply,white,black').eq('id', game).maybeSingle();
  if (!g) return json({ error: 'no game' }, 404);
  if (g.white !== me && g.black !== me) return json({ error: 'not your game' }, 403);
  if (g.status !== 'active') return json({ error: 'game over' }, 409);
  if (g.ply !== ply) return json({ error: 'out of sync' }, 409);
  const r = applyMove(Chess, g.moves, uci);
  if (r.error) return json({ error: r.error }, 400);
  if ((r.turn === 'w' ? g.white : g.black) !== me) return json({ error: 'not your turn' }, 403);
  const { error } = await admin.rpc('online_move_srv', { p_user: me, p_game: game, p_ply: ply, p_uci: r.uci, p_fen: r.fen, p_end: r.end });
  if (error) return json({ error: error.message }, /game over|out of sync|not your/.test(error.message) ? 409 : 500);
  return json({ ok: true, uci: r.uci, fen: r.fen, end: r.end });
});
