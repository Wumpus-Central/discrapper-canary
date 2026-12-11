var i = n(477900),
    l = n(582128),
    a = n(503698),
    r = n.n(a),
    o = n(91871),
    s = n.n(o),
    c = n(136722),
    d = n(855986),
    u = n(342952),
    g = n(404938),
    A = n(545442),
    E = n(858899),
    h = n(331322),
    m = n(683438),
    S = n(834730),
    x = n(95362),
    p = n(150934),
    f = n(140735),
    j = n(148149),
    N = n(775602),
    _ = n(149468),
    M = n(143133),
    R = n(266891),
    y = n(676608),
    B = n(46653),
    D = n(696451),
    b = n(317525),
    O = n(71393),
    C = n(576705),
    L = n(287809),
    T = n(129230),
    I = n(403362),
    k = n(427262),
    G = n(504049),
    v = n(543079),
    w = n(782513),
    P = n(652215),
    H = n(778712),
    K = n(146587),
    U = n(290782),
    q = n(911888);
let z = c.kg(
    P.xBc.KICK_MEMBERS,
    P.xBc.BAN_MEMBERS,
    P.xBc.ADMINISTRATOR,
    P.xBc.MANAGE_CHANNELS,
    P.xBc.MANAGE_GUILD,
    P.xBc.MANAGE_ROLES,
    P.xBc.MANAGE_MESSAGES,
    P.xBc.MANAGE_WEBHOOKS,
    P.xBc.MANAGE_EVENTS,
    P.xBc.MANAGE_THREADS,
    P.xBc.MODERATE_MEMBERS,
    P.xBc.MANAGE_OFFICIAL_MESSAGES,
);
function V(t) {
    let { action: e, hasRoles: n, autoFocusSearch: l, searchQuery: a, onSearchChange: r } = t;
    return (0, i.jsx)(h.B, {
        direction: "vertical",
        padding: { top: "md" },
        children: n
            ? (0, i.jsx)(m.I, {
                  autoFocus: l,
                  query: a,
                  onChange: r,
                  onClear: () => r(""),
                  placeholder: K.intl.string(K.t.Sojqsr),
                  "aria-label": K.intl.string(K.t.Sojqsr),
              })
            : (0, i.jsx)(S.E, {
                  variant: "body-md/normal",
                  color: "text-subtle",
                  children: K.intl.string(e === G.Nj.ADD_ROLE ? K.t.v65TBm : K.t["2U13qa"]),
              }),
    });
}
n.d(
    e,
    {},
    {
        default: function (t) {
            let { guildId: e, userIds: n, transitionState: a, onClose: o } = t,
                [m, X] = l.useState(G.Nj.ADD_ROLE),
                [J, F] = l.useState(""),
                [Q, W] = l.useState(!0),
                [Y, Z] = l.useState(() => ({ [G.Nj.ADD_ROLE]: new Set(), [G.Nj.REMOVE_ROLE]: new Set() })),
                $ = (0, d.cf)(
                    [D.Ay],
                    () => {
                        let t = {};
                        for (let i of n)
                            D.Ay.getMember(e, i)?.roles.forEach((e) => {
                                t[e] = (t[e] ?? 0) + 1;
                            });
                        return t;
                    },
                    [e, n],
                ),
                [tt, te] = l.useState(null),
                tn = l.useCallback((t) => tt?.openUserList(t.currentTarget), [tt]),
                ti = (0, d.yK)([L.default], () => [...n].map((t) => L.default.getUser(t)).filter(I.Vq), [n]),
                tl = (0, d.yK)([D.Ay], () => ti.slice(0, 3).map((t) => D.Ay.getNick(e, t.id) ?? k.Ay.getName(t)), [
                    e,
                    ti,
                ]),
                ta = (0, d.yK)(
                    [b.A, O.A, C.A],
                    () => {
                        let t = O.A.getGuild(e);
                        if (null == t) return [];
                        let n = C.A.getHighestRole(t),
                            i = C.A.can(P.xBc.MANAGE_GUILD, t);
                        return b.A.getSortedRoles(e).filter((e) => (0, R.m)(t, n, e) && (i || !c.X8(e.permissions, z)));
                    },
                    [e],
                ),
                tr = (0, d.bG)([N.Ay], () => N.Ay.roleStyle),
                to = (0, y.Ay)(e, null),
                ts = l.useMemo(
                    () =>
                        new Map(
                            ta.map((t) => {
                                var e;
                                let n, l;
                                return [
                                    t.id,
                                    ((e = "dot" === tr),
                                    (n = t.colorString ?? P.TpD),
                                    (l = to ? t.colorStrings : null),
                                    function (t) {
                                        let { className: a } = t;
                                        return (0, i.jsx)("span", {
                                            className: r()(a, q.SI),
                                            "aria-hidden": !0,
                                            children: e
                                                ? (0, i.jsx)(A.W, { color: n, colors: l, background: !1, tooltip: !1 })
                                                : (0, i.jsx)(A.R, { color: n, colors: l ?? null }),
                                        });
                                    }),
                                ];
                            }),
                        ),
                    [ta, tr, to],
                ),
                tc = l.useMemo(() => (m === G.Nj.ADD_ROLE ? ta : ta.filter((t) => ($[t.id] ?? 0) > 0)), [m, ta, $]),
                td = l.useMemo(
                    () => ("" === J ? tc : tc.filter((t) => s()(J.toLowerCase(), t.name.toLowerCase()))),
                    [tc, J],
                ),
                tu = l.useMemo(() => tc.filter((t) => Y[m].has(t.id)), [tc, Y, m]),
                tg = tu.length >= 10;
            function tA() {
                return (0, i.jsx)(V, {
                    action: m,
                    hasRoles: tc.length > 0,
                    autoFocusSearch: Q,
                    searchQuery: J,
                    onSearchChange: F,
                });
            }
            let tE = null;
            return (
                tc.length > 0 && 0 === td.length
                    ? (tE = K.intl.string((0, M.dU)(K.t["Xe+fJM"], U.default.lY16sT)))
                    : tc.length > 0 &&
                      (tE = (0, i.jsx)(x.Ip, {
                          className: q.r9,
                          children: (0, i.jsx)(h.B, {
                              direction: "vertical",
                              gap: 12,
                              role: "group",
                              "aria-label": K.intl.string(m === G.Nj.ADD_ROLE ? K.t["/LCz1j"] : K.t.xdpeXG),
                              children: td.map((t) =>
                                  (0, i.jsx)(
                                      p.S,
                                      {
                                          label:
                                              m === G.Nj.REMOVE_ROLE
                                                  ? K.intl.format(K.t["0Cbkgq"], {
                                                        roleName: t.name,
                                                        held: $[t.id] ?? 0,
                                                        total: n.size,
                                                        countHook: (t) =>
                                                            (0, i.jsx)(S.E, {
                                                                tag: "span",
                                                                variant: "body-md/normal",
                                                                color: "text-subtle",
                                                                "aria-hidden": !0,
                                                                children: t,
                                                            }),
                                                        accessibleCountHook: (t) => (0, i.jsx)(f.A, { children: t }),
                                                    })
                                                  : t.name,
                                          leadingIcon: ts.get(t.id),
                                          checked: Y[m].has(t.id),
                                          disabled: tg && !Y[m].has(t.id),
                                          onChange: (e) => {
                                              var n;
                                              return (
                                                  (n = t.id),
                                                  void Z((t) => {
                                                      let i = new Set(t[m]);
                                                      return (e ? i.add(n) : i.delete(n), { ...t, [m]: i });
                                                  })
                                              );
                                          },
                                      },
                                      t.id,
                                  ),
                              ),
                          }),
                      })),
                (0, i.jsx)(g.a, {
                    transitionState: a,
                    onClose: o,
                    title: K.intl.formatToPlainString(K.t.maeAjm, { count: n.size }),
                    notice: tg
                        ? { type: "info", role: "status", message: K.intl.formatToPlainString(K.t.ydcz2f, { max: 10 }) }
                        : void 0,
                    input: (0, i.jsxs)(h.B, {
                        direction: "vertical",
                        gap: 16,
                        children: [
                            (0, i.jsxs)(h.B, {
                                direction: "horizontal",
                                gap: 8,
                                align: "center",
                                children: [
                                    (0, i.jsx)(u.A, {
                                        ref: te,
                                        users: ti,
                                        maxUsers: 3,
                                        guildId: e,
                                        size: H._3.SIZE_20,
                                        "aria-label": K.intl.string(K.t.t6QKaP),
                                    }),
                                    (0, i.jsxs)(S.E, {
                                        variant: "body-sm/normal",
                                        color: "text-subtle",
                                        className: q.IV,
                                        lineClamp: 1,
                                        title: tl.join(", "),
                                        children: [
                                            (0, i.jsxs)(f.A, { children: [K.intl.string(K.t.sqCqvs), " "] }),
                                            (function (t, e, n) {
                                                let [i, l, a] = t;
                                                return e <= 3 && t.length === e
                                                    ? 1 === e
                                                        ? K.intl.formatToPlainString(K.t["J+Wpst"], { first: i })
                                                        : 2 === e
                                                          ? K.intl.formatToPlainString(K.t.gwRP0Y, {
                                                                first: i,
                                                                second: l,
                                                            })
                                                          : K.intl.formatToPlainString(K.t.QDB5et, {
                                                                first: i,
                                                                second: l,
                                                                third: a,
                                                            })
                                                    : K.intl.format(K.t.Xj4dhN, {
                                                          first: i,
                                                          second: l,
                                                          count: e - 2,
                                                          onOpen: n,
                                                      });
                                            })(tl, n.size, tn),
                                        ],
                                    }),
                                ],
                            }),
                            (0, i.jsx)(j.t, {
                                "aria-label": K.intl.string(K.t.HLUgs8),
                                selectedId: m,
                                onChange: (t) => {
                                    (W(!1), X(t));
                                },
                                items: [
                                    { id: G.Nj.ADD_ROLE, label: K.intl.string(K.t.OYkgVk), panel: tA },
                                    { id: G.Nj.REMOVE_ROLE, label: K.intl.string(K.t.N86XcP), panel: tA },
                                ],
                            }),
                        ],
                    }),
                    actions: [
                        { variant: "secondary", text: K.intl.string(K.t["ETE/oC"]), onClick: o },
                        {
                            variant: m === G.Nj.ADD_ROLE ? "primary" : "critical-primary",
                            text: K.intl.formatToPlainString(m === G.Nj.ADD_ROLE ? K.t["nHzh/X"] : K.t.K3ZhuJ, {
                                count: tu.length,
                            }),
                            disabled: 0 === tu.length,
                            onClick: function () {
                                let t = [...n];
                                (T.default.track(P.HAw.BULK_MODERATION_ACTION_STARTED, {
                                    ...(0, _.H$)(e),
                                    action_type: m,
                                    target_user_ids: t,
                                    mod_user_id: B.default.getId(),
                                    location: "MemberSafetyPageActionNotice",
                                }),
                                    (async function (t, e, n, i) {
                                        ((0, E.P0)({ text: K.intl.string(K.t["JZ0+/0"]) }),
                                            await (0, w.cd)((0, v.V)(t, e, n, i), (0, w.J9)()));
                                    })(
                                        e,
                                        tu.map((t) => t.id),
                                        m,
                                        t,
                                    ),
                                    o());
                            },
                        },
                    ],
                    children: tE,
                })
            );
        },
    },
);
