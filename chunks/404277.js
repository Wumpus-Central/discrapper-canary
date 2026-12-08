var r = s(477900),
    t = s(582128),
    l = s(574211),
    o = s(31300),
    a = s(646270),
    c = s(687966),
    i = s(924895),
    h = s(140735),
    d = s(773669),
    u = s(418151),
    m = s(468039);
let p = {
    [l.Z.DESKTOP]: o.ScreenIcon,
    [l.Z.MOBILE]: a.MobilePhoneIcon,
    [l.Z.CONSOLE]: c.GameControllerIcon,
    [l.Z.ROBLOX]: i.RobloxNeutralIcon,
};
s.d(
    n,
    {},
    {
        A: function (e) {
            let { platforms: n } = e,
                s = t.useMemo(() => (0, u.RV)(n), [n]),
                l = t.useMemo(() => new Intl.ListFormat(d.default.locale).format(s.map(u.n7)), [s]);
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)("span", {
                        className: m.B,
                        "aria-hidden": !0,
                        children: s.map((e) => {
                            let n = p[e];
                            return (0, r.jsx)(
                                "span",
                                { className: m.t, children: (0, r.jsx)(n, { size: "xs", color: "currentColor" }) },
                                e,
                            );
                        }),
                    }),
                    s.length > 0 && (0, r.jsx)(h.A, { children: l }),
                ],
            });
        },
    },
);
