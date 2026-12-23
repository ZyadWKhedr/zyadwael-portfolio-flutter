-- Atomic global counters for interactive portfolio mini-apps
CREATE TABLE IF NOT EXISTS public.portfolio_stats (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  xo_user_wins bigint NOT NULL DEFAULT 0 CHECK (xo_user_wins >= 0),
  chess_user_wins bigint NOT NULL DEFAULT 0 CHECK (chess_user_wins >= 0),
  coin_heads bigint NOT NULL DEFAULT 0 CHECK (coin_heads >= 0),
  coin_tails bigint NOT NULL DEFAULT 0 CHECK (coin_tails >= 0),
  connect4_user_wins bigint NOT NULL DEFAULT 0 CHECK (connect4_user_wins >= 0),
  memory_match_clears bigint NOT NULL DEFAULT 0 CHECK (memory_match_clears >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.portfolio_stats
  ADD COLUMN IF NOT EXISTS connect4_user_wins bigint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS memory_match_clears bigint NOT NULL DEFAULT 0;

INSERT INTO public.portfolio_stats (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.portfolio_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read of portfolio_stats" ON public.portfolio_stats;
CREATE POLICY "Allow public read of portfolio_stats"
  ON public.portfolio_stats
  FOR SELECT
  TO anon, authenticated
  USING (true);

REVOKE INSERT, UPDATE, DELETE ON public.portfolio_stats FROM anon, authenticated;
GRANT SELECT ON public.portfolio_stats TO anon, authenticated;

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
    'chess_user_wins',
    'coin_heads',
    'coin_tails',
    'connect4_user_wins',
    'memory_match_clears'
  ) THEN
    RAISE EXCEPTION 'Invalid stat_key: %', stat_key USING ERRCODE = '22023';
  END IF;

  UPDATE public.portfolio_stats
  SET
    xo_user_wins = xo_user_wins + CASE WHEN stat_key = 'xo_user_wins' THEN 1 ELSE 0 END,
    chess_user_wins = chess_user_wins + CASE WHEN stat_key = 'chess_user_wins' THEN 1 ELSE 0 END,
    coin_heads = coin_heads + CASE WHEN stat_key = 'coin_heads' THEN 1 ELSE 0 END,
    coin_tails = coin_tails + CASE WHEN stat_key = 'coin_tails' THEN 1 ELSE 0 END,
    connect4_user_wins = connect4_user_wins + CASE WHEN stat_key = 'connect4_user_wins' THEN 1 ELSE 0 END,
    memory_match_clears = memory_match_clears + CASE WHEN stat_key = 'memory_match_clears' THEN 1 ELSE 0 END,
    updated_at = now()
  WHERE id = 1
  RETURNING * INTO updated_row;

  RETURN updated_row;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_stat(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_stat(text) TO anon, authenticated;
