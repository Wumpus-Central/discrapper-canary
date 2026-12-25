i.r(s);
var a = i(760695),
    c = i(463133),
    e = i(940733),
    n = i(889852),
    u = i(729070),
    o = i(37488),
    h = i(532962),
    d = i(773489),
    l = i(776820),
    r = ({ onFinish: t }) => {
        let { t: s } = (0, a.n)(),
            [i, n] = (0, e.u)(() => (0, l.createCustomWatchlistManager)());
        return ((0, c._)(() => {
            n.load();
        }, [n]),
        (0, e.c)({ status: "finished" === i.status ? "finished" : "loading", onFinish: t }),
        "success" === i.status)
            ? (0, c.v)(d.t, { variant: "success", icon: (0, c.v)(o.t, { size: 64 }), title: s("customWatchlist.done") })
            : (0, c.v)(d.t, {
                  variant: "loading",
                  icon: (0, c.v)(u.t, { size: 64 }),
                  title: s("watchList.processing"),
                  subtitle: s("customWatchlist.wontTake"),
              });
    },
    v = ({ onFinish: t }) => (0, c.v)(n.t, { children: (0, c.v)(r, { onFinish: t }) });
((0, h.t)(v, "incode-custom-watchlist"), i.d(s, {}, { CustomWatchlist: v }));
