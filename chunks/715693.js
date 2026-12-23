i.d(t, { default: () => Q });
var l = i(477900),
    n = i(582128);
i(270544);
var r = i(855986),
    s = i(834730),
    a = i(234103),
    c = i(20742),
    d = i(761508),
    o = i(805251),
    u = i(516521),
    m = i(192308),
    g = i(939249),
    h = i(152367),
    p = i(646514),
    f = i(526767),
    j = i(215380),
    x = i(146587),
    A = i(491340);
function b(e) {
    let { onOpen: t } = e,
        r = (0, f.r)("ConjureCustomWidgetAddOption"),
        a = n.useCallback(() => {
            (t?.(),
                (0, m.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            i.e(763096),
                            i.e(916758),
                            i.e(356664),
                            i.e(295175),
                            i.e(741111),
                            i.e(241232),
                            i.e(414712),
                            i.e(443643),
                            i.e(381821),
                            i.e(967874),
                            i.e(899202),
                            i.e(736621),
                            i.e(117928),
                            i.e(426126),
                        ]).then(i.bind(i, 457565));
                        return (t) => (0, l.jsx)(e, { ...t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [t]);
    return r
        ? (0, l.jsxs)(g.D, {
              className: A.u,
              onClick: a,
              children: [
                  (0, l.jsx)(h.MagicWandIcon, { size: "md", color: p.A.colors.ICON_SUBTLE }),
                  (0, l.jsx)(s.E, {
                      variant: "body-md/medium",
                      color: "text-strong",
                      children: x.intl.string(j.default["5WHmVU"]),
                  }),
              ],
          })
        : null;
}
var y = i(623790),
    v = i(150981),
    N = i(287809),
    P = i(403362),
    S = i(131411);
i(321073);
var U = i(435558),
    I = i(179043),
    k = i(385113),
    w = i(587895),
    E = i(429913),
    C = i(233470),
    G = i(260498),
    O = i(253932),
    H = i(633075),
    R = i(885988),
    K = i(503698),
    W = i.n(K),
    q = i(683438),
    L = i(140735),
    B = i(661439),
    F = i(90165),
    V = i(942742),
    D = i(976527);
function M(e) {
    let {
            applicationWidgets: t,
            dense: i,
            handleAddWidget: a,
            isSubmitting: c,
            trackUserProfileEditAction: d,
            highlightedApplicationIds: o,
        } = e,
        [u, m] = n.useState(""),
        [g] = n.useState(() => Date.now());
    n.useEffect(() => {
        (0, B.X)();
    }, []);
    let h = (0, E.A)(t.map((e) => e.applicationId)),
        p = (0, r.yK)([F.A], () =>
            h.map((e) => {
                let t = e?.getCanonicalGameId();
                return null != t ? F.A.getLastPlayedDateTime(t) : null;
            }),
        ),
        f = n.useMemo(() => {
            let e = new Set(o ?? []),
                i = g - 7776e6;
            return t
                .map((t, l) => {
                    let n = p[l] ?? null;
                    return {
                        widget: t,
                        searchName: (h[l]?.name ?? "").toLowerCase(),
                        isHighlighted: e.has(t.applicationId),
                        recentlyPlayedAt: null != n && n > i ? n : null,
                    };
                })
                .sort((e, t) =>
                    e.isHighlighted !== t.isHighlighted
                        ? e.isHighlighted
                            ? -1
                            : 1
                        : e.recentlyPlayedAt !== t.recentlyPlayedAt
                          ? null == e.recentlyPlayedAt
                              ? 1
                              : null == t.recentlyPlayedAt
                                ? -1
                                : t.recentlyPlayedAt - e.recentlyPlayedAt
                          : e.searchName.localeCompare(t.searchName),
                );
        }, [t, h, o, p, g]),
        j = n.useMemo(() => {
            let e = u.trim().toLowerCase();
            return "" === e
                ? f
                : f.filter((t) => {
                      let { searchName: i } = t;
                      return i.includes(e);
                  });
        }, [f, u]);
    return (0, l.jsxs)("div", {
        className: D.kL,
        children: [
            i &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(q.I, {
                            query: u,
                            onChange: m,
                            onClear: () => m(""),
                            placeholder: x.intl.string(x.t.fBRUk1),
                            "aria-label": x.intl.string(x.t.fBRUk1),
                        }),
                        (0, l.jsx)(L.A, {
                            "aria-live": "polite",
                            role: "region",
                            children: x.intl.format(x.t["r/EUap"], { count: j.length }),
                        }),
                    ],
                }),
            j.length > 0
                ? (0, l.jsx)("ul", {
                      "aria-label": x.intl.string(x.t.mW75GT),
                      className: W()(D.Vg, { [D.i0]: i }),
                      children: j.map((e) => {
                          let { widget: t, isHighlighted: n } = e;
                          return (0, l.jsx)(
                              "li",
                              {
                                  children: (0, l.jsx)(V.A, {
                                      widget: t,
                                      onAddWidget: a,
                                      loading: c,
                                      size: i ? "small" : "default",
                                      trackUserProfileEditAction: d,
                                      isHighlighted: n,
                                  }),
                              },
                              t.getUniqueKey(),
                          );
                      }),
                  })
                : (0, l.jsx)("div", {
                      className: D.wV,
                      children: (0, l.jsx)(s.E, {
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: x.intl.string(x.t["+p0UgM"]),
                      }),
                  }),
        ],
    });
}
var Y = i(901366);
function _(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", {
        className: Y.HY,
        children: (0, l.jsx)(s.E, { variant: "body-md/medium", color: "text-subtle", children: t }),
    });
}
function z(e) {
    let { widgets: t, isApps: i, onAddWidget: n, isSubmitting: r, trackUserProfileEditAction: s } = e;
    return (0, l.jsxs)("ul", {
        "aria-label": x.intl.string(x.t["+EIBSA"]),
        className: Y.Gm,
        children: [
            t.map((e) =>
                (0, l.jsx)(
                    "li",
                    {
                        children: (0, l.jsx)(V.A, {
                            widget: e,
                            useGenericFooter: i,
                            onAddWidget: n,
                            loading: r,
                            trackUserProfileEditAction: s,
                        }),
                    },
                    e.getUniqueKey(),
                ),
            ),
            !i && (0, l.jsx)("li", { children: (0, l.jsx)(b, { onOpen: n }) }),
        ],
    });
}
function T(e) {
    let { offers: t, onClose: i, trackUserProfileEditAction: n } = e;
    return (0, l.jsx)("div", {
        className: Y.Gm,
        children: t.map((e) => {
            let { guildId: t, guildName: r, widgets: a } = e;
            return (0, l.jsxs)(
                "section",
                {
                    className: Y.Gm,
                    children: [
                        (0, l.jsx)(s.E, { variant: "body-sm/semibold", color: "text-subtle", children: r }),
                        (0, l.jsx)("ul", {
                            "aria-label": r,
                            className: Y.Gm,
                            children: a.map((e) =>
                                (0, l.jsx)(
                                    "li",
                                    {
                                        children: (0, l.jsx)(V.A, {
                                            widget: e,
                                            trackUserProfileEditAction: n,
                                            useGenericFooter: !0,
                                            onSelect: () => {
                                                (i(), (0, v.A)(e.applicationId));
                                            },
                                        }),
                                    },
                                    e.getUniqueKey(),
                                ),
                            ),
                        }),
                    ],
                },
                t,
            );
        }),
    });
}
function Q(e) {
    let t,
        { onClose: i, trackUserProfileEditAction: s, highlightedApplicationIds: m, initialCategory: g, ...h } = e,
        p = (0, r.bG)([N.default], () => N.default.getCurrentUser()),
        {
            gameStatsWidgets: f,
            appWidgets: A,
            interestsWidgets: b,
        } = (function () {
            let [e, t] = (0, U.partition)(
                    (function () {
                        let e = (0, R.A)({ includeDeveloperApps: !0 }),
                            [t, i] = n.useState(e),
                            l = new Set(t.map((e) => e.getUniqueKey())),
                            r = e.filter((e) => !l.has(e.getUniqueKey()));
                        return (r.length > 0 && i([...t, ...r]), n.useMemo(() => t, [t, void 0]));
                    })(),
                    (e) => e instanceof H.R,
                ),
                i = e.map((e) => e.applicationId);
            (0, E.A)(i);
            let l = (0, r.cf)([w.A], () =>
                    Object.fromEntries(i.filter((e) => w.A.isHydrated(e)).map((e) => [e, w.A.getApplication(e)])),
                ),
                s = O.Q_.useSetting(),
                { featuredIds: a, configs: c } = (0, r.cf)([k.A], () => ({
                    featuredIds: k.A.getFeaturedApplicationIds(),
                    configs: k.A.getAllConfigsByApplication(),
                })),
                d = (0, r.yK)([G.Ay], () => G.Ay.getOwnedProjects()),
                o = [],
                u = [],
                m = !1;
            for (let t of e) {
                let e = l[t.applicationId],
                    i = a.includes(t.applicationId);
                if (null == e) {
                    i && o.push(t);
                    continue;
                }
                if (!i) {
                    let t = null != e.conjureProjectId;
                    if (
                        ((m ||= t),
                        (!(s && !t) && c[e.id]?.[0]?.status !== I.h.PUBLISHED) ||
                            (t && !d.some((t) => "user" === t.install_scope && t.application_id === e.id)))
                    )
                        continue;
                }
                (e.hasOfficialGameLink ? o : u).push(t);
            }
            return (
                n.useEffect(() => {
                    m && !G.Ay.hasFetchedOwnedProjects() && (0, C.listMyProjects)();
                }, [m]),
                { gameStatsWidgets: o, appWidgets: u, interestsWidgets: t }
            );
        })(),
        v = (0, y.A)(),
        K = (0, S.A)(),
        W = f.length > 0,
        q = b.length > 0,
        L = A.length > 0,
        B = v.length > 0,
        [F, V] = n.useState(null),
        D =
            null != F && ("apps" !== F || L) && ("fromYourServers" !== F || B)
                ? F
                : (function (e) {
                      let {
                          initialCategory: t,
                          hasInterests: i,
                          hasGameStats: l,
                          hasApps: n,
                          hasServerWidgets: r,
                          highlightedApplicationIds: s,
                      } = e;
                      return (s?.length ?? 0) > 0
                          ? "gameStats"
                          : null != t
                            ? t
                            : i
                              ? "interests"
                              : l
                                ? "gameStats"
                                : n
                                  ? "apps"
                                  : r
                                    ? "fromYourServers"
                                    : "interests";
                  })({
                      initialCategory: g,
                      hasInterests: q,
                      hasGameStats: W,
                      hasApps: L,
                      hasServerWidgets: B,
                      highlightedApplicationIds: m,
                  }),
        [Q, X] = n.useState(!1),
        $ = n.useCallback(() => {
            (X(!0), i());
        }, [i]);
    if (null == p) return null;
    let J = x.intl.string(x.t["grUgR+"]),
        Z = (function (e) {
            switch (e) {
                case "interests":
                    return x.t.NpchGq;
                case "gameStats":
                    return x.t.EKR8Ps;
                case "apps":
                    return x.t.PHjkRE;
                case "createYourOwn":
                    return x.t.eGAirq;
                case "fromYourServers":
                    return j.default.OUrOHL;
                default:
                    (0, P.xb)(e);
            }
        })(D),
        ee = (m?.length ?? 0) > 0;
    if (K) t = (0, l.jsx)(_, { children: x.intl.formatToPlainString(x.t.PnKwcR, { maxWidgets: 10 }) });
    else if (W || q || L || B)
        if ("fromYourServers" === D)
            t = B
                ? (0, l.jsx)("div", {
                      className: Y.lU,
                      children: (0, l.jsx)(T, { offers: v, onClose: i, trackUserProfileEditAction: s }),
                  })
                : (0, l.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        else if ("gameStats" === D)
            t = W
                ? (0, l.jsx)("div", {
                      className: Y.lU,
                      children: (0, l.jsx)(M, {
                          applicationWidgets: f,
                          dense: f.length >= 20,
                          handleAddWidget: $,
                          isSubmitting: Q,
                          trackUserProfileEditAction: s,
                          highlightedApplicationIds: m,
                      }),
                  })
                : (0, l.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        else {
            let e = "apps" === D ? A : b;
            t =
                e.length > 0
                    ? (0, l.jsx)("div", {
                          className: Y.lU,
                          children: (0, l.jsx)(z, {
                              widgets: e,
                              isApps: "apps" === D,
                              onAddWidget: $,
                              isSubmitting: Q,
                              trackUserProfileEditAction: s,
                          }),
                      })
                    : (0, l.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        }
    else t = (0, l.jsx)(_, { children: x.intl.string(x.t["1nkDOs"]) });
    return (0, l.jsxs)(a.d, {
        size: "lg",
        onClose: i,
        "aria-label": J,
        ...h,
        children: [
            (0, l.jsx)(c.rQ, { title: J }),
            (0, l.jsxs)("div", {
                className: Y.rf,
                children: [
                    (0, l.jsxs)(d.V, {
                        className: Y.C$,
                        type: "side",
                        orientation: "vertical",
                        selectedItem: D,
                        onItemSelect: (e) => {
                            null != e && V(e);
                        },
                        "aria-label": x.intl.string(x.t.bKOzux),
                        children: [
                            (0, l.jsx)(d.V.Item, {
                                className: Y.pc,
                                id: "interests",
                                "aria-label": x.intl.string(x.t.NpchGq),
                                children: x.intl.string(x.t.NpchGq),
                            }),
                            (0, l.jsxs)(d.V.Item, {
                                className: Y.pc,
                                id: "gameStats",
                                "aria-label": x.intl.string(x.t.EKR8Ps),
                                children: [
                                    x.intl.string(x.t.EKR8Ps),
                                    ee && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                            L
                                ? (0, l.jsx)(d.V.Item, {
                                      className: Y.pc,
                                      id: "apps",
                                      "aria-label": x.intl.string(x.t.PHjkRE),
                                      children: x.intl.string(x.t.PHjkRE),
                                  })
                                : null,
                            B
                                ? (0, l.jsx)(d.V.Item, {
                                      className: Y.pc,
                                      id: "fromYourServers",
                                      "aria-label": x.intl.string(j.default.OUrOHL),
                                      children: x.intl.string(j.default.OUrOHL),
                                  })
                                : null,
                        ],
                    }),
                    (0, l.jsx)(d.V.Panel, {
                        id: D,
                        "aria-label": x.intl.string(Z),
                        className: Y.Qs,
                        children: (0, l.jsx)(u.Gt, { className: Y.XG, fade: !0, children: t }),
                    }),
                ],
            }),
        ],
    });
}
