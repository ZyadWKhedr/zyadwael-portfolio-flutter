-- Add player loss counters for AI mini-games and update atomic increment RPC
ALTER TABLE public.portfolio_stats
  ADD COLUMN IF NOT EXISTS xo_user_losses bigint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS chess_user_losses bigint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS connect4_user_losses bigint NOT NULL DEFAULT 0;

CREATE OR REPLACE FUNCTION public.increment_stat(stat_key text)
RETURNS public.portfolio_stats
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  updated_row public.portfolio_stats;
BEGIN
  IF stat_key NOT IN (
    'xo_user_wins',
    'xo_user_losses',
    'chess_user_wins',
    'chess_user_losses',
    'coin_heads',
    'coin_tails',
    'connect4_user_wins',
    'connect4_user_losses',
    'memory_match_clears'
  ) THEN
    RAISE EXCEPTION 'Invalid stat_key: %', stat_key USING ERRCODE = '22023';
  END IF;

  UPDATE public.portfolio_stats
  SET
    xo_user_wins = xo_user_wins + CASE WHEN stat_key = 'xo_user_wins' THEN 1 ELSE 0 END,
    xo_user_losses = xo_user_losses + CASE WHEN stat_key = 'xo_user_losses' THEN 1 ELSE 0 END,
    chess_user_wins = chess_user_wins + CASE WHEN stat_key = 'chess_user_wins' THEN 1 ELSE 0 END,
    chess_user_losses = chess_user_losses + CASE WHEN stat_key = 'chess_user_losses' THEN 1 ELSE 0 END,
    coin_heads = coin_heads + CASE WHEN stat_key = 'coin_heads' THEN 1 ELSE 0 END,
    coin_tails = coin_tails + CASE WHEN stat_key = 'coin_tails' THEN 1 ELSE 0 END,
    connect4_user_wins = connect4_user_wins + CASE WHEN stat_key = 'connect4_user_wins' THEN 1 ELSE 0 END,
    connect4_user_losses = connect4_user_losses + CASE WHEN stat_key = 'connect4_user_losses' THEN 1 ELSE 0 END,
    memory_match_clears = memory_match_clears + CASE WHEN stat_key = 'memory_match_clears' THEN 1 ELSE 0 END,
    updated_at = now()
  WHERE id = 1
  RETURNING * INTO updated_row;

  RETURN updated_row;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_stat(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_stat(text) TO anon, authenticated;
