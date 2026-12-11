var i = n(477900),
    l = n(192308),
    s = n(129230),
    r = n(80569),
    o = n(143945),
    a = n(652215);
n.d(
    t,
    {},
    {
        f: async function (e) {
            let { analyticsLocation: t = null, ...c } = e;
            (s.default.track(a.HAw.OPEN_MODAL, { type: "Emoji Studio", source: t }),
                await (0, l.mM)(
                    async () => {
                        let { EmojiStudioModal: e } = await Promise.all([
                            n.e(19631),
                            n.e(508702),
                            n.e(324761),
                            n.e(507406),
                            n.e(50342),
                            n.e(545006),
                            n.e(419360),
                            n.e(455524),
                            n.e(324633),
                            n.e(884063),
                            n.e(999132),
                            n.e(922810),
                            n.e(452550),
                        ]).then(n.bind(n, 894399));
                        return (t) => (0, i.jsx)(e, { ...t, ...c });
                    },
                    {
                        modalKey: r.y,
                        onCloseRequest: () => {
                            (0, o.p)();
                        },
                    },
                ));
        },
    },
);
