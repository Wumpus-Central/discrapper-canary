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
    h = a(143133),
    b = a(787763),
    f = a(769015),
    v = a(409626),
    x = a(778747),
    _ = a(518805),
    A = a(454908),
    j = a(106191),
    C = a(404277),
    k = a(379078),
    y = a(704554),
    E = a(129230),
    w = a(21241),
    I = a(652215),
    N = a(146587),
    S = a(290782),
    G = a(614958);
let M = l.memo(function (e) {
        let { game: t } = e,
            a = (0, r.bG)([g.A], () => g.A.getApplicationByName(t.name) ?? g.A.getApplication(t.id), [t.id, t.name]),
            l = (0, r.bG)(
                [b.Ay],
                () => {
                    let e = b.Ay.getVisibleGame(),
                        a = null != e ? b.Ay.getGameOrTransformedSubgameForPID(e.pid) : null;
                    return a?.name?.toLowerCase() === t.name.toLowerCase() ? a : b.Ay.getGameForName(t.name);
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
            { data: o } = (0, A.I)(null == s ? t.id : void 0);
        return (0, n.jsx)(f.A, { pid: l?.pid, game: s ?? o, size: f.M.XSMALL, className: G.Gt });
    }),
    T = {
        searchType: k.n.FUZZY,
        sortType: k.r.JARO_WINKLER,
        searchStringGenerator: (e) => {
            let { game: t, label: a } = e,
                n = [t.name, a, t.id.toString()];
            return (t.aliases.length > 0 && n.push(...t.aliases), n);
        },
        throttleMs: 100,
        maxSearchResults: 20,
    },
    D = [],
    O = l.memo(function (e) {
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
                    e.push({ id: a.id, value: a.id, label: a.name, game: a, leading: (0, n.jsx)(M, { game: a }) }),
                t))
                    (null == a || (a.id !== l.id && a.name.toLowerCase() !== l.name.toLowerCase())) &&
                        e.push({ id: l.id, value: l.id, label: l.name, game: l, leading: (0, n.jsx)(M, { game: l }) });
                return e;
            }, [t, a]),
            g = l.useMemo(() => c.reduce((e, t) => (null != e[t.value] || (e[t.value] = t), e), {}), [c]),
            [p, h] = l.useState(c),
            b = l.useCallback((e) => {
                h(e);
            }, []),
            f = l.useCallback(
                (e) => {
                    let t = g[e];
                    if (null == t) return;
                    let a = t.game;
                    (i(a ?? null), m(a?.name ?? ""));
                },
                [g, i, m],
            ),
            v = l.useCallback(
                (e) => {
                    let t = e.target.value;
                    (m(t), null != a && t !== a.name && i(null));
                },
                [a, i, m],
            );
        return (
            (0, y.RT)(o, c, b, T),
            (0, n.jsx)(u.Z, {
                options: p,
                selectionMode: "single",
                value: a?.id ?? void 0,
                onSelectionChange: f,
                onQueryChange: v,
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
            let { onClose: t, transitionState: a, onSubmitted: p, detected: b, defaultStep: k = "issue_selection" } = e,
                [y, M] = l.useState(k),
                [T, O] = l.useState(null),
                [L, R] = l.useState(""),
                [Z, U] = l.useState(null),
                [K, V] = l.useState(""),
                F = l.useMemo(() => (0, v.u9)(), []),
                { results: Q, onSelect: Y } = (0, _.J)(L, { surface: x.K.DETECTION_REPORT, filterGroup: s.m.DEFAULT }),
                B = Q ?? D,
                J = l.useMemo(
                    () =>
                        B.map((e) => ({
                            id: e.id,
                            value: e.id,
                            label: e.name,
                            leading: (0, n.jsx)(j.A, { game: e, iconClassName: G.Gt, withBackground: !0 }),
                            trailing: (0, n.jsx)(C.A, { platforms: e.platformAvailability }),
                        })),
                    [B],
                ),
                P = l.useCallback(
                    (e) => {
                        let t = B.find((t) => {
                            let { id: a } = t;
                            return a === e;
                        });
                        (null != t && Y(t.id), U(t ?? null), R(t?.name ?? ""));
                    },
                    [B, Y],
                ),
                H = l.useCallback(
                    (e) => {
                        let t = e.target.value;
                        (R(t), null != Z && t !== Z.name && U(null));
                    },
                    [Z],
                ),
                z = l.useCallback((e) => e, []),
                X = (function (e) {
                    let t = e?.applicationId,
                        a = (0, r.bG)([g.A], () => g.A.getApplication(t), [t]),
                        { data: n } = (0, A.I)(e?.gameId);
                    return null == e
                        ? null
                        : {
                              name: ("" === e.name ? void 0 : e.name) ?? n?.name ?? a?.name ?? "",
                              icon: n ?? a,
                              analyticsId: e.applicationId ?? e.gameId ?? "",
                          };
                })(b),
                q = null != X;
            function W() {
                ((0, v.K6)({
                    viewId: F,
                    applicationId: X?.analyticsId ?? "",
                    suggestedGameName: "" !== L.trim() ? L.trim() : void 0,
                    suggestedGameApplicationId: Z?.id ?? null,
                    feedback: "" !== K.trim() ? K.trim() : void 0,
                    submitted: !0,
                }),
                    p?.(Z ?? null),
                    t());
            }
            let $ = (function () {
                switch (y) {
                    case "issue_selection":
                        return { title: N.intl.string(N.t["6tnjbD"]), actions: [] };
                    case "game_search":
                        return {
                            title: q ? N.intl.string(N.t.TZgkxY) : N.intl.string(N.t["+ie+wX"]),
                            actions: [
                                {
                                    text: N.intl.string(N.t.geKm7t),
                                    onClick: W,
                                    variant: "primary",
                                    disabled: "" === L.trim(),
                                },
                            ],
                        };
                    case "other_feedback":
                        return {
                            title: N.intl.string(N.t.tdDpJj),
                            actions: [
                                {
                                    text: N.intl.string(N.t.geKm7t),
                                    onClick: W,
                                    variant: "primary",
                                    disabled: "" === K.trim(),
                                },
                            ],
                        };
                    default:
                        return { title: "", actions: [] };
                }
            })();
            return (0, n.jsx)(o.a, {
                ...$,
                transitionState: a,
                onClose: t,
                trackingProps: { impression: { impressionName: i.ImpressionNames.GAME_DETECTION_REPORT_MODAL } },
                children: (function () {
                    switch (y) {
                        case "issue_selection":
                            return (0, n.jsxs)("div", {
                                className: G.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: N.intl.string(N.t.IQHicr),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: G.R$,
                                        children: (0, n.jsx)(m.z, {
                                            value: T ?? void 0,
                                            onChange: (e) => {
                                                (O(e),
                                                    E.default.track(I.HAw.GAME_DETECTION_FEEDBACK_MODAL, {
                                                        selected_option: e,
                                                        application_id: X?.analyticsId ?? null,
                                                    }),
                                                    setTimeout(() => {
                                                        "game_not_detected" === e || "wrong_game_shown" === e
                                                            ? M("game_search")
                                                            : M("other_feedback");
                                                    }, 100));
                                            },
                                            options: q
                                                ? [
                                                      {
                                                          name: N.intl.string((0, h.dU)(N.t.TZgkxY, S.default.mlVZZu)),
                                                          value: "wrong_game_shown",
                                                      },
                                                      {
                                                          name: N.intl.string((0, h.dU)(N.t.tdDpJj, S.default.mU1YVO)),
                                                          value: "other_feedback",
                                                      },
                                                  ]
                                                : [
                                                      {
                                                          name: N.intl.string(
                                                              (0, h.dU)(N.t["+ie+wX"], S.default.jyHHtf),
                                                          ),
                                                          value: "game_not_detected",
                                                      },
                                                      {
                                                          name: N.intl.string((0, h.dU)(N.t.tdDpJj, S.default.mU1YVO)),
                                                          value: "other_feedback",
                                                      },
                                                  ],
                                        }),
                                    }),
                                ],
                            });
                        case "game_search":
                            return (0, n.jsxs)("div", {
                                className: G.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: q ? N.intl.string(N.t["79o/iq"]) : N.intl.string(N.t["r/2pZy"]),
                                    }),
                                    q &&
                                        (0, n.jsxs)(n.Fragment, {
                                            children: [
                                                (0, n.jsxs)("div", {
                                                    className: G.Gr,
                                                    children: [
                                                        (0, n.jsx)(f.A, {
                                                            game: X?.icon,
                                                            size: f.M.MEDIUM_LARGE,
                                                            className: G.q_,
                                                            withBackground: !0,
                                                        }),
                                                        (0, n.jsx)(d.E, {
                                                            variant: "body-md/semibold",
                                                            color: "text-strong",
                                                            children: X?.name,
                                                        }),
                                                    ],
                                                }),
                                                (0, n.jsx)(w.A, {}),
                                            ],
                                        }),
                                    (0, n.jsx)(u.Z, {
                                        options: J,
                                        selectionMode: "single",
                                        value: Z?.id,
                                        onSelectionChange: P,
                                        onQueryChange: H,
                                        customMatchSorter: z,
                                        clearable: !0,
                                        maxOptionsVisible: 5,
                                        placeholder: q ? N.intl.string(N.t["/SGi7v"]) : N.intl.string(N.t.ss9Zwa),
                                    }),
                                ],
                            });
                        case "other_feedback":
                            return (0, n.jsxs)("div", {
                                className: G.Qs,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: N.intl.string(N.t.IblYEw),
                                    }),
                                    (0, n.jsx)(c.f, {
                                        value: K,
                                        onChange: V,
                                        placeholder: N.intl.string(N.t.aiPKV4),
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
        i: O,
    },
);
