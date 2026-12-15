var r = n(477900),
    l = n(582128),
    i = n(130147),
    a = n(872200),
    s = n(309239);
let u = l.memo(function (e) {
    let { user: t, guildId: n, nameplate: l, isHighlighted: u, size: o = "default" } = e,
        c = "small" === o ? 62 : 94,
        d = "small" === o ? 72 : 110;
    return (0, r.jsx)("div", {
        className: s.Dz,
        children: (0, r.jsxs)("div", {
            className: s.ur,
            children: [
                (0, r.jsx)(i._, { showStatus: !0, width: c, opacity: 0.7, size: o }),
                (0, r.jsx)(i._, { showStatus: !0, width: d, opacity: 0.85, size: o }),
                (0, r.jsx)(a.A, {
                    user: t,
                    guildId: n,
                    nameplate: l,
                    className: s.tZ,
                    isHighlighted: u,
                    showPlaceholderUser: !u,
                    showStatus: !0,
                    nameplatePreviewSize: "small" === o ? "small" : "default",
                    hideDecorators: !0,
                }),
                (0, r.jsx)(i._, { showStatus: !0, width: d, opacity: 0.85, size: o }),
                (0, r.jsx)(i._, { showStatus: !0, width: c, opacity: 0.7, size: o }),
            ],
        }),
    });
});
n.d(t, {}, { A: u });
