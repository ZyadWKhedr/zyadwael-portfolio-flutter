-- Add fastest valid reaction time record (>= 100ms sanity floor) and Air Hockey columns
ALTER TABLE public.portfolio_stats
  ADD COLUMN IF NOT EXISTS airhockey_user_wins bigint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS airhockey_user_losses bigint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS reaction_fastest_ms integer DEFAULT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'portfolio_stats_reaction_ms_check'
  ) THEN
    ALTER TABLE public.portfolio_stats
      ADD CONSTRAINT portfolio_stats_reaction_ms_check
      CHECK (reaction_fastest_ms IS NULL OR (reaction_fastest_ms >= 100 AND reaction_fastest_ms <= 60000));
  END IF;
END $$;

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
    'memory_match_clears',
    'airhockey_user_wins',
    'airhockey_user_losses'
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
    airhockey_user_wins = airhockey_user_wins + CASE WHEN stat_key = 'airhockey_user_wins' THEN 1 ELSE 0 END,
    airhockey_user_losses = airhockey_user_losses + CASE WHEN stat_key = 'airhockey_user_losses' THEN 1 ELSE 0 END,
    updated_at = now()
  WHERE id = 1
  RETURNING * INTO updated_row;

  RETURN updated_row;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_reaction_fastest_ms(new_ms integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  fastest_ms integer;
BEGIN
  IF new_ms IS NULL OR new_ms < 100 OR new_ms > 60000 THEN
    RAISE EXCEPTION 'Invalid reaction time ms: %', new_ms USING ERRCODE = '22023';
  END IF;

  UPDATE public.portfolio_stats
  SET
    reaction_fastest_ms = CASE
      WHEN reaction_fastest_ms IS NULL OR new_ms < reaction_fastest_ms THEN new_ms
      ELSE reaction_fastest_ms
    END,
    updated_at = now()
  WHERE id = 1
  RETURNING reaction_fastest_ms INTO fastest_ms;

  RETURN fastest_ms;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_stat(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_stat(text) TO anon, authenticated;
REVOKE ALL ON FUNCTION public.update_reaction_fastest_ms(integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_reaction_fastest_ms(integer) TO anon, authenticated;
