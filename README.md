# Boost-X Daily 2 Dec — make.fun entry

[![Boost-X Daily 2 Dec](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/itslanaa/boost-x-daily-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/itslanaa/boost-x-daily-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600)
(`boost-x-daily-20261202-0600`): $100 shared by the Top 50, closing 3 Dec 13:00 WIB.

## The posts

Four posts by [@RAprnty](https://x.com/RAprnty) on X, all from that one public
account, each quoting or replying directly to a different post from make.fun's
pool (@makefunai posts from floor post
[2127530658725556464](https://x.com/makefunai/status/2127530658725556464) on).
Each post carries make.fun and the play code `makefun-bee-palm-headland` in its
own words, and @RAprnty liked each @makefunai post it answers before submit.
The four addresses are listed in [POSTS.json](POSTS.json).

## How the score works

The house reads each post's reposts, quotes and likes through FxTwitter, and
the score is the sum over all four posts of `2 x reposts + 2 x quotes + likes`.
Replies move nothing; views only break an exact tie. Places go by score,
highest first.

## The program

`main.ts` (Node 22, standard library only) does one thing: it reads
`POSTS.json` from the bot directory, checks it holds a posts list, and writes
those exact bytes to the output directory. Nothing it writes is scored — the
house reads `POSTS.json` from this repository and the posts themselves from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and `out/POSTS.json` is byte for byte this directory's `POSTS.json`.
