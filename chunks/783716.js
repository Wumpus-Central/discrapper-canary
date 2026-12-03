i.r(s);
var a = i(307332),
    c = i(456032),
    e = i(298232),
    n = i(301621),
    h = i(474731),
    r = i(28549),
    d = i(892485),
    l = i(145006),
    u = i(669360),
    o = ({ onFinish: t }) => {
        let { t: s } = (0, a.n)(),
            [i, n] = (0, e.u)(() => (0, u.createWatchlistManager)());
        return ((0, c._)(() => {
            n.load();
        }, [n]),
        (0, e.c)({ status: "finished" === i.status ? "finished" : "loading", onFinish: t }),
        "success" === i.status)
            ? (0, c.v)(l.t, { variant: "success", icon: (0, c.v)(r.t, { size: 64 }), title: s("watchList.complete") })
            : (0, c.v)(l.t, {
                  variant: "loading",
                  icon: (0, c.v)(h.t, { size: 64 }),
                  title: s("watchList.processing"),
                  subtitle: s("watchList.wontTake"),
              });
    },
    p = ({ onFinish: t }) => (0, c.v)(n.t, { children: (0, c.v)(o, { onFinish: t }) });
((0, d.t)(p, "incode-watchlist"), i.d(s, {}, { Watchlist: p }));
