var l = n(858899),
    r = n(869146),
    i = n(146587);
n.d(
    t,
    {},
    {
        A: async function (e) {
            let { windowKey: t, openWindow: n, onWindowOpened: a, refreshProxyTicket: s, onRefreshFailed: o } = e;
            (n(), r.A.getWindowOpen(t))
                ? (a?.(), (await s()) || o?.())
                : (0, l.P0)({ text: i.intl.string(i.t["2DP8cR"]), variant: "critical" });
        },
    },
);
