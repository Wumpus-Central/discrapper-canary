e(321073);
var n = e(477900),
    i = e(582128),
    a = e(503698),
    r = e.n(a),
    s = e(855986),
    u = e(404938),
    o = e(150934),
    d = e(331322),
    c = e(683071),
    g = e(771871),
    h = e(103557),
    v = e(691885),
    p = e(778858),
    b = e(143133),
    f = e(504049),
    m = e(734057),
    S = e(927813),
    A = e(562153),
    C = e(226698);
e(652215);
var k = e(964079),
    x = e(146587),
    j = e(290782),
    y = e(949057);
function M() {
    return [
        { id: "none", value: 0, label: x.intl.string(x.t["4obaMS"]) },
        { id: "1hour", value: +S.A.Seconds.HOUR, label: x.intl.string(x.t.RKpitY) },
        { id: "6hours", value: 6 * S.A.Seconds.HOUR, label: x.intl.string(x.t["8WfJZ8"]) },
        { id: "12hours", value: 12 * S.A.Seconds.HOUR, label: x.intl.string(x.t.p1up7u) },
        { id: "1day", value: +S.A.Seconds.DAY, label: x.intl.string(x.t.XuVkkD) },
        { id: "3days", value: 3 * S.A.Seconds.DAY, label: x.intl.string(x.t["gMcDS+"]) },
        { id: "7days", value: 7 * S.A.Seconds.DAY, label: x.intl.string(x.t.FA7IUk) },
    ];
}
let R = M()[1].value,
    U = M()[0].value;
e.d(
    l,
    {},
    {
        default: function (t) {
            let l,
                {
                    guildId: e,
                    user: a,
                    location: S,
                    userIds: I,
                    onBanMultiple: T,
                    transitionState: Y,
                    onClose: B,
                    canBulkBan: D = !1,
                    modReportId: K,
                } = t,
                [w, E] = i.useState(null != K ? U : R),
                [H, X] = i.useState(""),
                [L, N] = i.useState(null),
                { isModReportClosed: W, isModReport: q } = (0, s.cf)([m.A], () => {
                    let t = m.A.getChannel(K);
                    return { isModReportClosed: t?.isArchivedThread(), isModReport: t?.isModeratorReportChannel() };
                }),
                [z, F] = i.useState(!1),
                [J, O] = i.useState(!1),
                V = (0, f.$9)(e, { location: S, targetUserId: a?.id, targets: I }),
                P = i.useCallback(() => {
                    let t = L ?? H;
                    if (null != T) {
                        if (!(null != I && I?.size > 0 && D) || z) return;
                        if ("" === H.trim()) return void F(!0);
                        T(e, [...I], w, t);
                    } else {
                        if (null == a) return;
                        p.A.banUser(e, a?.id, w, t, K).then(() => {
                            J && null != K && C.A.resolveFlag(K);
                        });
                    }
                    (V(f.Nj.BAN), B());
                }, [L, H, T, V, B, I, D, z, e, w, a, K, J]),
                Z = i.useCallback((t) => {
                    E(t);
                }, []),
                $ = i.useCallback((t) => {
                    (X(t), F(!1), N(null));
                }, []),
                _ = i.useCallback(
                    (t) => {
                        (N(t), z && F(!1));
                    },
                    [z],
                ),
                Q = q && !W && null != K,
                G = [
                    { name: x.intl.string(x.t.tamLhT), value: x.intl.string(x.t.tamLhT) },
                    { name: x.intl.string(x.t.UmxjMg), value: x.intl.string(x.t.UmxjMg) },
                    { name: x.intl.string(x.t.EXY1d8), value: x.intl.string(x.t.EXY1d8) },
                    { name: x.intl.string(x.t.BcZTKu), value: "other" },
                ],
                tt = (function () {
                    if (null != T && null != I) return x.intl.formatToPlainString(x.t.HVJexf, { count: I?.size });
                    if (null == a) return "";
                    let t = A.Ay.getName(e, null, a);
                    return x.intl.formatToPlainString(null != K ? x.t.WDR8Xd : x.t.jeKpok, { username: `@${t}` });
                })(),
                tl = null == K ? null : x.intl.string(x.t.pQjhIK);
            return (0, n.jsx)(u.a, {
                onClose: B,
                transitionState: Y,
                title: tt,
                subtitle: tl ?? void 0,
                actions:
                    ((l = []),
                    q || l.push({ variant: "secondary", text: x.intl.string(x.t["ETE/oC"]), onClick: B }),
                    l.push({ variant: "critical-primary", text: x.intl.string(x.t["5MBJ5M"]), onClick: P }),
                    l),
                actionBarInput: Q
                    ? (0, n.jsx)(o.S, {
                          checked: J,
                          onChange: (t) => O(t),
                          label: x.intl.string((0, b.dU)(k.default["8yIKem"], j.default["1q35pq"])),
                      })
                    : void 0,
                children: (0, n.jsxs)(d.B, {
                    direction: "vertical",
                    gap: 24,
                    children: [
                        (0, n.jsxs)(d.B, {
                            direction: "vertical",
                            gap: 8,
                            children: [
                                z &&
                                    (0, n.jsx)(c.w, {
                                        type: "critical",
                                        message: x.intl.string(x.t.IrYX1y),
                                        role: "alert",
                                    }),
                                (0, n.jsx)(g.z, {
                                    required: !0,
                                    label: x.intl.string(null != K ? x.t["+KCLVp"] : x.t.w4Ivys),
                                    value: "" === H ? void 0 : H,
                                    options: G.map((t) => ({ ...t })),
                                    onChange: $,
                                }),
                                (0, n.jsx)("div", {
                                    className: r()(y.Ar, { [y.R]: "other" !== H }),
                                    children: (0, n.jsx)(h.f, {
                                        maxLength: 512,
                                        onChange: _,
                                        value: L ?? "",
                                        rows: 5,
                                        autoFocus: !0,
                                    }),
                                }),
                            ],
                        }),
                        (0, n.jsx)(v.l, {
                            label: x.intl.string(null != K ? x.t.ERSM8H : x.t["8l3W0y"]),
                            options: M(),
                            value: w,
                            onSelectionChange: Z,
                            selectionMode: "single",
                            fullWidth: !0,
                        }),
                    ],
                }),
            });
        },
    },
);
