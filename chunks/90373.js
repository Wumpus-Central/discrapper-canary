l.d(t, { default: () => $ });
var i = l(477900),
    n = l(582128);
l(270544);
var s = l(855986),
    r = l(834730),
    a = l(234103),
    c = l(20742),
    d = l(761508),
    o = l(805251),
    u = l(516521),
    m = l(939249),
    g = l(152367),
    h = l(646514),
    p = l(902916),
    f = l(945810),
    j = l(71393),
    x = l(246338),
    A = l(215380),
    y = l(146587),
    b = l(491340);
function N(e) {
    let { onOpen: t } = e,
        l = (function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return (0, s.bG)([j.A, f.Bt], () => t && (0, x.XF)(j.A.getGuildsArray(), e), [e, t]);
        })("ConjureCustomWidgetAddOption"),
        a = n.useCallback(() => {
            (t?.(), (0, p.A)({ surface: "profile_widget", guildId: null }));
        }, [t]);
    return l
        ? (0, i.jsxs)(m.D, {
              className: b.u,
              onClick: a,
              children: [
                  (0, i.jsx)(g.MagicWandIcon, { size: "md", color: h.A.colors.ICON_SUBTLE }),
                  (0, i.jsx)(r.E, {
                      variant: "body-md/medium",
                      color: "text-strong",
                      children: y.intl.string(A.default["5WHmVU"]),
                  }),
              ],
          })
        : null;
}
var v = l(623790),
    P = l(150981),
    S = l(287809),
    I = l(403362),
    U = l(131411);
l(321073);
var E = l(435558),
    k = l(179043),
    w = l(385113),
    C = l(587895),
    G = l(429913),
    O = l(233470),
    H = l(260498),
    K = l(253932),
    R = l(633075),
    W = l(885988),
    q = l(503698),
    L = l.n(q),
    F = l(683438),
    V = l(140735),
    B = l(661439),
    Y = l(90165),
    _ = l(942742),
    D = l(976527);
function M(e) {
    let {
            applicationWidgets: t,
            dense: l,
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
    let h = (0, G.A)(t.map((e) => e.applicationId)),
        p = (0, s.yK)([Y.A], () =>
            h.map((e) => {
                let t = e?.getCanonicalGameId();
                return null != t ? Y.A.getLastPlayedDateTime(t) : null;
            }),
        ),
        f = n.useMemo(() => {
            let e = new Set(o ?? []),
                l = g - 7776e6;
            return t
                .map((t, i) => {
                    let n = p[i] ?? null;
                    return {
                        widget: t,
                        searchName: (h[i]?.name ?? "").toLowerCase(),
                        isHighlighted: e.has(t.applicationId),
                        recentlyPlayedAt: null != n && n > l ? n : null,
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
                      let { searchName: l } = t;
                      return l.includes(e);
                  });
        }, [f, u]);
    return (0, i.jsxs)("div", {
        className: D.kL,
        children: [
            l &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(F.I, {
                            query: u,
                            onChange: m,
                            onClear: () => m(""),
                            placeholder: y.intl.string(y.t.fBRUk1),
                            "aria-label": y.intl.string(y.t.fBRUk1),
                        }),
                        (0, i.jsx)(V.A, {
                            "aria-live": "polite",
                            role: "region",
                            children: y.intl.format(y.t["r/EUap"], { count: j.length }),
                        }),
                    ],
                }),
            j.length > 0
                ? (0, i.jsx)("ul", {
                      "aria-label": y.intl.string(y.t.mW75GT),
                      className: L()(D.Vg, { [D.i0]: l }),
                      children: j.map((e) => {
                          let { widget: t, isHighlighted: n } = e;
                          return (0, i.jsx)(
                              "li",
                              {
                                  children: (0, i.jsx)(_.A, {
                                      widget: t,
                                      onAddWidget: a,
                                      loading: c,
                                      size: l ? "small" : "default",
                                      trackUserProfileEditAction: d,
                                      isHighlighted: n,
                                  }),
                              },
                              t.getUniqueKey(),
                          );
                      }),
                  })
                : (0, i.jsx)("div", {
                      className: D.wV,
                      children: (0, i.jsx)(r.E, {
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: y.intl.string(y.t["+p0UgM"]),
                      }),
                  }),
        ],
    });
}
var z = l(901366);
function T(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", {
        className: z.HY,
        children: (0, i.jsx)(r.E, { variant: "body-md/medium", color: "text-subtle", children: t }),
    });
}
function Q(e) {
    let { widgets: t, isApps: l, onAddWidget: n, isSubmitting: s, trackUserProfileEditAction: r } = e;
    return (0, i.jsxs)("ul", {
        "aria-label": y.intl.string(y.t["+EIBSA"]),
        className: z.Gm,
        children: [
            t.map((e) =>
                (0, i.jsx)(
                    "li",
                    {
                        children: (0, i.jsx)(_.A, {
                            widget: e,
                            useGenericFooter: l,
                            onAddWidget: n,
                            loading: s,
                            trackUserProfileEditAction: r,
                        }),
                    },
                    e.getUniqueKey(),
                ),
            ),
            !l && (0, i.jsx)("li", { children: (0, i.jsx)(N, { onOpen: n }) }),
        ],
    });
}
function X(e) {
    let { offers: t, onClose: l, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("div", {
        className: z.Gm,
        children: t.map((e) => {
            let { guildId: t, guildName: s, widgets: a } = e;
            return (0, i.jsxs)(
                "section",
                {
                    className: z.Gm,
                    children: [
                        (0, i.jsx)(r.E, { variant: "body-sm/semibold", color: "text-subtle", children: s }),
                        (0, i.jsx)("ul", {
                            "aria-label": s,
                            className: z.Gm,
                            children: a.map((e) =>
                                (0, i.jsx)(
                                    "li",
                                    {
                                        children: (0, i.jsx)(_.A, {
                                            widget: e,
                                            trackUserProfileEditAction: n,
                                            useGenericFooter: !0,
                                            onSelect: () => {
                                                (l(), (0, P.A)(e.applicationId));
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
function $(e) {
    let t,
        { onClose: l, trackUserProfileEditAction: r, highlightedApplicationIds: m, initialCategory: g, ...h } = e,
        p = (0, s.bG)([S.default], () => S.default.getCurrentUser()),
        {
            gameStatsWidgets: f,
            appWidgets: j,
            interestsWidgets: x,
        } = (function () {
            let [e, t] = (0, E.partition)(
                    (function () {
                        let e = (0, W.A)({ includeDeveloperApps: !0 }),
                            [t, l] = n.useState(e),
                            i = new Set(t.map((e) => e.getUniqueKey())),
                            s = e.filter((e) => !i.has(e.getUniqueKey()));
                        return (s.length > 0 && l([...t, ...s]), n.useMemo(() => t, [t, void 0]));
                    })(),
                    (e) => e instanceof R.R,
                ),
                l = e.map((e) => e.applicationId);
            (0, G.A)(l);
            let i = (0, s.cf)([C.A], () =>
                    Object.fromEntries(l.filter((e) => C.A.isHydrated(e)).map((e) => [e, C.A.getApplication(e)])),
                ),
                r = K.Q_.useSetting(),
                { featuredIds: a, configs: c } = (0, s.cf)([w.A], () => ({
                    featuredIds: w.A.getFeaturedApplicationIds(),
                    configs: w.A.getAllConfigsByApplication(),
                })),
                d = (0, s.yK)([H.Ay], () => H.Ay.getOwnedProjects()),
                o = [],
                u = [],
                m = !1;
            for (let t of e) {
                let e = i[t.applicationId],
                    l = a.includes(t.applicationId);
                if (null == e) {
                    l && o.push(t);
                    continue;
                }
                if (!l) {
                    let t = null != e.conjureProjectId;
                    if (
                        ((m ||= t),
                        (!(r && !t) && c[e.id]?.[0]?.status !== k.h.PUBLISHED) ||
                            (t && !d.some((t) => "user" === t.install_scope && t.application_id === e.id)))
                    )
                        continue;
                }
                (e.hasOfficialGameLink ? o : u).push(t);
            }
            return (
                n.useEffect(() => {
                    m && !H.Ay.hasFetchedOwnedProjects() && (0, O.listMyProjects)();
                }, [m]),
                { gameStatsWidgets: o, appWidgets: u, interestsWidgets: t }
            );
        })(),
        b = (0, v.A)(),
        N = (0, U.A)(),
        P = f.length > 0,
        q = x.length > 0,
        L = j.length > 0,
        F = b.length > 0,
        [V, B] = n.useState(null),
        Y =
            null != V && ("apps" !== V || L) && ("fromYourServers" !== V || F)
                ? V
                : (function (e) {
                      let {
                          initialCategory: t,
                          hasInterests: l,
                          hasGameStats: i,
                          hasApps: n,
                          hasServerWidgets: s,
                          highlightedApplicationIds: r,
                      } = e;
                      return (r?.length ?? 0) > 0
                          ? "gameStats"
                          : null != t
                            ? t
                            : l
                              ? "interests"
                              : i
                                ? "gameStats"
                                : n
                                  ? "apps"
                                  : s
                                    ? "fromYourServers"
                                    : "interests";
                  })({
                      initialCategory: g,
                      hasInterests: q,
                      hasGameStats: P,
                      hasApps: L,
                      hasServerWidgets: F,
                      highlightedApplicationIds: m,
                  }),
        [_, D] = n.useState(!1),
        $ = n.useCallback(() => {
            (D(!0), l());
        }, [l]);
    if (null == p) return null;
    let J = y.intl.string(y.t["grUgR+"]),
        Z = (function (e) {
            switch (e) {
                case "interests":
                    return y.t.NpchGq;
                case "gameStats":
                    return y.t.EKR8Ps;
                case "apps":
                    return y.t.PHjkRE;
                case "createYourOwn":
                    return y.t.eGAirq;
                case "fromYourServers":
                    return A.default.OUrOHL;
                default:
                    (0, I.xb)(e);
            }
        })(Y),
        ee = (m?.length ?? 0) > 0;
    if (N) t = (0, i.jsx)(T, { children: y.intl.formatToPlainString(y.t.PnKwcR, { maxWidgets: 10 }) });
    else if (P || q || L || F)
        if ("fromYourServers" === Y)
            t = F
                ? (0, i.jsx)("div", {
                      className: z.lU,
                      children: (0, i.jsx)(X, { offers: b, onClose: l, trackUserProfileEditAction: r }),
                  })
                : (0, i.jsx)(T, { children: y.intl.format(y.t.mcdIFp, { tabName: y.intl.string(Z) }) });
        else if ("gameStats" === Y)
            t = P
                ? (0, i.jsx)("div", {
                      className: z.lU,
                      children: (0, i.jsx)(M, {
                          applicationWidgets: f,
                          dense: f.length >= 20,
                          handleAddWidget: $,
                          isSubmitting: _,
                          trackUserProfileEditAction: r,
                          highlightedApplicationIds: m,
                      }),
                  })
                : (0, i.jsx)(T, { children: y.intl.format(y.t.mcdIFp, { tabName: y.intl.string(Z) }) });
        else {
            let e = "apps" === Y ? j : x;
            t =
                e.length > 0
                    ? (0, i.jsx)("div", {
                          className: z.lU,
                          children: (0, i.jsx)(Q, {
                              widgets: e,
                              isApps: "apps" === Y,
                              onAddWidget: $,
                              isSubmitting: _,
                              trackUserProfileEditAction: r,
                          }),
                      })
                    : (0, i.jsx)(T, { children: y.intl.format(y.t.mcdIFp, { tabName: y.intl.string(Z) }) });
        }
    else t = (0, i.jsx)(T, { children: y.intl.string(y.t["1nkDOs"]) });
    return (0, i.jsxs)(a.d, {
        size: "lg",
        onClose: l,
        "aria-label": J,
        ...h,
        children: [
            (0, i.jsx)(c.rQ, { title: J }),
            (0, i.jsxs)("div", {
                className: z.rf,
                children: [
                    (0, i.jsxs)(d.V, {
                        className: z.C$,
                        type: "side",
                        orientation: "vertical",
                        selectedItem: Y,
                        onItemSelect: (e) => {
                            null != e && B(e);
                        },
                        "aria-label": y.intl.string(y.t.bKOzux),
                        children: [
                            (0, i.jsx)(d.V.Item, {
                                className: z.pc,
                                id: "interests",
                                "aria-label": y.intl.string(y.t.NpchGq),
                                children: y.intl.string(y.t.NpchGq),
                            }),
                            (0, i.jsxs)(d.V.Item, {
                                className: z.pc,
                                id: "gameStats",
                                "aria-label": y.intl.string(y.t.EKR8Ps),
                                children: [
                                    y.intl.string(y.t.EKR8Ps),
                                    ee && (0, i.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                            L
                                ? (0, i.jsx)(d.V.Item, {
                                      className: z.pc,
                                      id: "apps",
                                      "aria-label": y.intl.string(y.t.PHjkRE),
                                      children: y.intl.string(y.t.PHjkRE),
                                  })
                                : null,
                            F
                                ? (0, i.jsx)(d.V.Item, {
                                      className: z.pc,
                                      id: "fromYourServers",
                                      "aria-label": y.intl.string(A.default.OUrOHL),
                                      children: y.intl.string(A.default.OUrOHL),
                                  })
                                : null,
                        ],
                    }),
                    (0, i.jsx)(d.V.Panel, {
                        id: Y,
                        "aria-label": y.intl.string(Z),
                        className: z.Qs,
                        children: (0, i.jsx)(u.Gt, { className: z.XG, fade: !0, children: t }),
                    }),
                ],
            }),
        ],
    });
}
