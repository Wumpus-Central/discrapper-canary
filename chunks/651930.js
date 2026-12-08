a(321073);
var n = a(477900),
    l = a(582128),
    i = a(613412),
    s = a(651188),
    r = a(855986),
    o = a(404938),
    u = a(890497),
    d = a(834730),
    m = a(771871),
    c = a(103557),
    g = a(587895),
    p = a(429913),
    h = a(787763),
    b = a(769015),
    v = a(409626),
    x = a(778747),
    _ = a(518805),
    f = a(454908),
    A = a(106191),
    C = a(404277),
    j = a(379078),
    k = a(704554),
    y = a(129230),
    E = a(21241),
    w = a(652215),
    I = a(792996),
    N = a(614958);
let S = l.memo(function (e) {
        let { game: t } = e,
            a = (0, r.bG)([g.A], () => g.A.getApplicationByName(t.name) ?? g.A.getApplication(t.id), [t.id, t.name]),
            l = (0, r.bG)(
                [h.Ay],
                () => {
                    let e = h.Ay.getVisibleGame(),
                        a = null != e ? h.Ay.getGameOrTransformedSubgameForPID(e.pid) : null;
                    return a?.name?.toLowerCase() === t.name.toLowerCase() ? a : h.Ay.getGameForName(t.name);
                },
                [t],
            ),
            [i] = (0, p.A)([
                (function () {
                    if (null != t.id) return t.id;
                    if (null != t.name) {
                        let e = g.A.getApplicationByName(t.name);
                        if (null != e) return e.id;
                    }
                    if (null != l) return l.id;
                })(),
            ]),
            s = i ?? a,
            { data: o } = (0, f.I)(null == s ? t.id : void 0);
        return (0, n.jsx)(b.A, { pid: l?.pid, game: s ?? o, size: b.M.XSMALL, className: N.Gt });
    }),
    G = {
        searchType: j.n.FUZZY,
        sortType: j.r.JARO_WINKLER,
        searchStringGenerator: (e) => {
            let { game: t, label: a } = e,
                n = [t.name, a, t.id.toString()];
            return (t.aliases.length > 0 && n.push(...t.aliases), n);
        },
        throttleMs: 100,
        maxSearchResults: 20,
    },
    M = [],
    T = l.memo(function (e) {
        let { games: t, selectedGame: a, onGameSelected: i, onGameSearchQueryChange: s, placeholder: r } = e,
            [o, d] = l.useState(""),
            m = l.useCallback(
                (e) => {
                    (d(e), s?.(e));
                },
                [s],
            ),
            c = l.useMemo(() => {
                let e = [];
                for (let l of (null != a &&
                    e.push({ id: a.id, value: a.id, label: a.name, game: a, leading: (0, n.jsx)(S, { game: a }) }),
                t))
                    (null == a || (a.id !== l.id && a.name.toLowerCase() !== l.name.toLowerCase())) &&
                        e.push({ id: l.id, value: l.id, label: l.name, game: l, leading: (0, n.jsx)(S, { game: l }) });
                return e;
            }, [t, a]),
            g = l.useMemo(() => c.reduce((e, t) => (null != e[t.value] || (e[t.value] = t), e), {}), [c]),
            [p, h] = l.useState(c),
            b = l.useCallback((e) => {
                h(e);
            }, []),
            v = l.useCallback(
                (e) => {
                    let t = g[e];
                    if (null == t) return;
                    let a = t.game;
                    (i(a ?? null), m(a?.name ?? ""));
                },
                [g, i, m],
            ),
            x = l.useCallback(
                (e) => {
                    let t = e.target.value;
                    (m(t), null != a && t !== a.name && i(null));
                },
                [a, i, m],
            );
        return (
            (0, k.RT)(o, c, b, G),
            (0, n.jsx)(u.Z, {
                options: p,
                selectionMode: "single",
                value: a?.id ?? void 0,
                onSelectionChange: v,
                onQueryChange: x,
                placeholder: r,
                clearable: !0,
                maxOptionsVisible: 5,
            })
        );
    });
a.d(
    t,
    {},
    {
        default: function (e) {
            let { onClose: t, transitionState: a, onSubmitted: p, detected: h, defaultStep: j = "issue_selection" } = e,
                [k, S] = l.useState(j),
                [G, T] = l.useState(null),
                [D, L] = l.useState(""),
                [O, R] = l.useState(null),
                [Z, K] = l.useState(""),
                F = l.useMemo(() => (0, v.u9)(), []),
                { results: Q, onSelect: B } = (0, _.J)(D, { surface: x.K.DETECTION_REPORT, filterGroup: s.m.DEFAULT }),
                J = Q ?? M,
                P = l.useMemo(
                    () =>
                        J.map((e) => ({
                            id: e.id,
                            value: e.id,
                            label: e.name,
                            leading: (0, n.jsx)(A.A, { game: e, iconClassName: N.Gt, withBackground: !0 }),
                            trailing: (0, n.jsx)(C.A, { platforms: e.platformAvailability }),
                        })),
                    [J],
                ),
                V = l.useCallback(
                    (e) => {
                        let t = J.find((t) => {
                            let { id: a } = t;
                            return a === e;
                        });
                        (null != t && B(t.id), R(t ?? null), L(t?.name ?? ""));
                    },
                    [J, B],
                ),
                Y = l.useCallback(
                    (e) => {
                        let t = e.target.value;
                        (L(t), null != O && t !== O.name && R(null));
                    },
                    [O],
                ),
                z = l.useCallback((e) => e, []),
                U = (function (e) {
                    let t = e?.applicationId,
                        a = (0, r.bG)([g.A], () => g.A.getApplication(t), [t]),
                        { data: n } = (0, f.I)(e?.gameId);
                    return null == e
                        ? null
                        : {
                              name: ("" === e.name ? void 0 : e.name) ?? n?.name ?? a?.name ?? "",
                              icon: n ?? a,
                              analyticsId: e.applicationId ?? e.gameId ?? "",
                          };
                })(h),
                X = null != U;
            function q() {
                ((0, v.K6)({
                    viewId: F,
                    applicationId: U?.analyticsId ?? "",
                    suggestedGameName: "" !== D.trim() ? D.trim() : void 0,
                    suggestedGameApplicationId: O?.id ?? null,
                    feedback: "" !== Z.trim() ? Z.trim() : void 0,
                    submitted: !0,
                }),
                    p?.(O ?? null),
                    t());
            }
            let H = (function () {
                switch (k) {
                    case "issue_selection":
                        return { title: I.intl.string(I.t["6tnjbD"]), actions: [] };
                    case "game_search":
                        return {
                            title: X ? I.intl.string(I.t.TZgkxY) : I.intl.string(I.t["+ie+wX"]),
                            actions: [
                                {
                                    text: I.intl.string(I.t.geKm7t),
                                    onClick: q,
                                    variant: "primary",
                                    disabled: "" === D.trim(),
                                },
                            ],
                        };
                    case "other_feedback":
                        return {
                            title: I.intl.string(I.t.tdDpJj),
                            actions: [
                                {
                                    text: I.intl.string(I.t.geKm7t),
                                    onClick: q,
                                    variant: "primary",
                                    disabled: "" === Z.trim(),
                                },
                            ],
                        };
                    default:
                        return { title: "", actions: [] };
                }
            })();
            return (0, n.jsx)(o.a, {
                ...H,
                transitionState: a,
                onClose: t,
                trackingProps: { impression: { impressionName: i.ImpressionNames.GAME_DETECTION_REPORT_MODAL } },
                children: (function () {
                    switch (k) {
                        case "issue_selection":
                            return (0, n.jsxs)("div", {
                                className: N.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: I.intl.string(I.t.IQHicr),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: N.R$,
                                        children: (0, n.jsx)(m.z, {
                                            value: G ?? void 0,
                                            onChange: (e) => {
                                                (T(e),
                                                    y.default.track(w.HAw.GAME_DETECTION_FEEDBACK_MODAL, {
                                                        selected_option: e,
                                                        application_id: U?.analyticsId ?? null,
                                                    }),
                                                    setTimeout(() => {
                                                        "game_not_detected" === e || "wrong_game_shown" === e
                                                            ? S("game_search")
                                                            : S("other_feedback");
                                                    }, 100));
                                            },
                                            options: X
                                                ? [
                                                      { name: I.intl.string(I.t.TZgkxY), value: "wrong_game_shown" },
                                                      { name: I.intl.string(I.t.tdDpJj), value: "other_feedback" },
                                                  ]
                                                : [
                                                      {
                                                          name: I.intl.string(I.t["+ie+wX"]),
                                                          value: "game_not_detected",
                                                      },
                                                      { name: I.intl.string(I.t.tdDpJj), value: "other_feedback" },
                                                  ],
                                        }),
                                    }),
                                ],
                            });
                        case "game_search":
                            return (0, n.jsxs)("div", {
                                className: N.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: X ? I.intl.string(I.t["79o/iq"]) : I.intl.string(I.t["r/2pZy"]),
                                    }),
                                    X &&
                                        (0, n.jsxs)(n.Fragment, {
                                            children: [
                                                (0, n.jsxs)("div", {
                                                    className: N.Gr,
                                                    children: [
                                                        (0, n.jsx)(b.A, {
                                                            game: U?.icon,
                                                            size: b.M.MEDIUM_LARGE,
                                                            className: N.q_,
                                                            withBackground: !0,
                                                        }),
                                                        (0, n.jsx)(d.E, {
                                                            variant: "body-md/semibold",
                                                            color: "text-strong",
                                                            children: U?.name,
                                                        }),
                                                    ],
                                                }),
                                                (0, n.jsx)(E.A, {}),
                                            ],
                                        }),
                                    (0, n.jsx)(u.Z, {
                                        options: P,
                                        selectionMode: "single",
                                        value: O?.id,
                                        onSelectionChange: V,
                                        onQueryChange: Y,
                                        customMatchSorter: z,
                                        clearable: !0,
                                        maxOptionsVisible: 5,
                                        placeholder: X ? I.intl.string(I.t["/SGi7v"]) : I.intl.string(I.t.ss9Zwa),
                                    }),
                                ],
                            });
                        case "other_feedback":
                            return (0, n.jsxs)("div", {
                                className: N.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: I.intl.string(I.t.IblYEw),
                                    }),
                                    (0, n.jsx)(c.f, {
                                        value: Z,
                                        onChange: K,
                                        placeholder: I.intl.string(I.t.aiPKV4),
                                        maxLength: 300,
                                        rows: 4,
                                    }),
                                ],
                            });
                        default:
                            return null;
                    }
                })(),
            });
        },
        i: T,
    },
);
