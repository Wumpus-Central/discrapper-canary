var n = e(477900);
e(582128);
var s = e(646514),
    r = e(834730),
    l = e(283973),
    d = e(664121),
    a = e(56059),
    c = e(289020),
    o = e(360669),
    u = e(597770),
    g = e(138134),
    f = e(406810),
    x = e(695458),
    h = e(625903),
    m = e(789645),
    p = e(294433),
    y = e(989947),
    j = e(564382),
    v = e(146587),
    k = e(121788);
let I = { size: "custom", width: 20, height: 20, color: s.A.colors.TEXT_STRONG.css },
    N = { ...I, color: s.A.colors.TEXT_FEEDBACK_CRITICAL.css };
function C(t) {
    let { header: i, description: e, icon: s } = t;
    return (0, n.jsxs)("div", {
        className: k.nM,
        children: [
            (0, n.jsx)("div", { className: k.zc, children: s }),
            (0, n.jsxs)("div", {
                children: [
                    (0, n.jsx)(r.E, { className: k.wx, variant: "body-sm/medium", color: "text-strong", children: i }),
                    (0, n.jsx)(r.E, { className: k.h_, variant: "body-xs/medium", color: "text-muted", children: e }),
                ],
            }),
        ],
    });
}
function E(t) {
    let { title: i, description: e, prominentTitle: s = !1, rows: l } = t;
    return (0, n.jsxs)("div", {
        className: k.uW,
        children: [
            (0, n.jsxs)("div", {
                className: k.bV,
                children: [
                    (0, n.jsx)(r.E, {
                        className: k.SZ,
                        variant: s ? "body-sm/medium" : "body-xs/medium",
                        color: s ? "text-strong" : "text-muted",
                        children: i,
                    }),
                    null != e && (0, n.jsx)(r.E, { variant: "body-xs/medium", color: "text-muted", children: e }),
                ],
            }),
            (0, n.jsx)("div", {
                className: k.Os,
                children: l.map((t) => {
                    let { key: i, header: e, description: s, icon: r } = t;
                    return (0, n.jsx)(C, { header: e, description: s, icon: r }, i);
                }),
            }),
        ],
    });
}
e.d(
    i,
    {},
    {
        A: function (t) {
            let { showSectionDescriptions: i = !1 } = t,
                e = (0, y.A)(),
                s = v.intl.string(j.default.CI1Env),
                r = v.intl.string(j.default["n73g+V"]),
                C = v.intl.string(j.default["/zMYZX"]),
                T = (0, p.y)(v.intl.string(j.default["5x3taM"]), v.intl.string(j.default.WZwGFX)),
                A = v.intl.string(j.default["44NEx6"]),
                b = (0, p.y)(v.intl.string(j.default.FcKkcr), v.intl.string(j.default.PQtDFk)),
                w = v.intl.string(j.default["Z3G+8h"]),
                F = v.intl.string(j.default.KBgArX),
                X = v.intl.string(j.default.GNs2ZH),
                G = v.intl.string(j.default.Ief2xc),
                Z = v.intl.string(j.default.PjM3r5),
                z = (0, p.y)(v.intl.string(j.default["dES/2r"]), v.intl.string(j.default.ep6mdN)),
                M = (0, p.y)(v.intl.string(j.default["30+sih"]), v.intl.string(j.default["0cuLn1"])),
                P = (0, p.y)(v.intl.string(j.default.tHTyRh), v.intl.string(j.default.TeNlMb)),
                S = (0, p.y)(v.intl.string(j.default.wZejZr), v.intl.string(j.default.tdgcf1)),
                H = (0, p.y)(
                    v.intl.string(e ? j.default.kV1E48 : j.default.GWPcQg),
                    v.intl.string(e ? j.default["2JzvO4"] : j.default.yFnKIg),
                ),
                V = (0, p.y)(v.intl.string(j.default.PfveQ6), v.intl.string(j.default["f7ofm/"])),
                _ = (0, p.y)(v.intl.string(j.default.MKeCj3), v.intl.string(j.default.HdcGGl)),
                K = (0, p.y)(v.intl.string(j.default.ASf7XN), v.intl.string(j.default["82y87X"])),
                Q = (0, p.y)(v.intl.string(j.default["0QDVFN"]), v.intl.string(j.default["1xBHHV"])),
                B = (0, p.y)(v.intl.string(j.default.zzgr9Q), v.intl.string(j.default["4C8u97"])),
                O = [
                    { key: "friend-add", header: C, description: T, icon: (0, n.jsx)(l.UserPlusIcon, { ...I }) },
                    { key: "guild-participation", header: A, description: b, icon: (0, n.jsx)(d.ServerIcon, { ...I }) },
                    { key: "users-messaged", header: w, description: F, icon: (0, n.jsx)(a.ForumIcon, { ...I }) },
                    { key: "voice-minutes", header: X, description: G, icon: (0, n.jsx)(c.PhoneIcon, { ...I }) },
                    { key: "purchases", header: Z, description: z, icon: (0, n.jsx)(o.CreditCardIcon, { ...I }) },
                    {
                        key: "gifts",
                        header: v.intl.string(j.default.Fv3n8L),
                        description: H,
                        icon: (0, n.jsx)(u.GiftIcon, { ...I }),
                    },
                    { key: "reports", header: M, description: P, icon: (0, n.jsx)(g.FlagIcon, { ...I }) },
                ],
                R = [
                    {
                        key: "screen-time",
                        header: v.intl.string(j.default.kyT6pZ),
                        description: V,
                        icon: (0, n.jsx)(f.ClockIcon, { ...I }),
                    },
                    {
                        key: "spending-cap",
                        header: v.intl.string(j.default["52ld7c"]),
                        description: _,
                        icon: (0, n.jsx)(x.PiggyBankIcon, { ...I }),
                    },
                    {
                        key: "settings",
                        header: v.intl.string(j.default.UCuHM8),
                        description: S,
                        icon: (0, n.jsx)(h.SettingsIcon, { ...I }),
                    },
                ],
                D = [{ key: "excluded-content", header: K, description: Q, icon: (0, n.jsx)(m.XSmallIcon, { ...N }) }];
            return (0, n.jsxs)("div", {
                className: k.V0,
                children: [
                    (0, n.jsx)(E, { title: s, description: i ? B : void 0, prominentTitle: i, rows: O }),
                    (0, n.jsx)(E, {
                        title: v.intl.string(j.default["ksze+o"]),
                        description: i ? v.intl.string(j.default["8m2ROd"]) : void 0,
                        prominentTitle: i,
                        rows: R,
                    }),
                    (0, n.jsx)(E, { title: r, prominentTitle: i, rows: D }),
                ],
            });
        },
    },
);
