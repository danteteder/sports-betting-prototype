# Sports Betting Prototype — Database Schema

## Tables

### odds
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| sport | text | e.g. NBA, NFL, UFC, Soccer |
| event | text | Matchup name (e.g. "Lakers vs Celtics") |
| market | text | Bet type (moneyline, spread, over/under) |
| line | numeric | The line/spread |
| odds | numeric | Decimal odds |
| bookmaker | text | Source (e.g. Pinnacle, Bet365) |
| created_at | timestamptz | When fetched |
| starts_at | timestamptz | Event start time |

### parlays
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| legs | jsonb | Array of {event, market, odds} |
| total_odds | numeric | Combined decimal odds |
| stake | numeric | Suggested wager ($) |
| expected_value | numeric | EV calculation |
| confidence | numeric | 0-1 model confidence |
| created_at | timestamptz | |

### signals
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| type | text | arbitrage, value_bet, steam_move, line_movement |
| event | text | |
| market | text | |
| old_odds | numeric | |
| new_odds | numeric | |
| edge_percent | numeric | Calculated edge |
| bookmaker | text | |
| created_at | timestamptz | |

## Row-Level Security (RLS)

All tables initially allow public read. Lock down when user auth is added.
