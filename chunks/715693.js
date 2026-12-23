l.d(t, { default: () => Q });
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
    p = l(646514),
    h = l(902916),
    f = l(526767),
    j = l(215380),
    x = l(146587),
    A = l(491340);
function y(e) {
    let { onOpen: t } = e,
        l = (0, f.rH)("ConjureCustomWidgetAddOption"),
        s = n.useCallback(() => {
            (t?.(), (0, h.A)({ type: "profile" }));
        }, [t]);
    return l
        ? (0, i.jsxs)(m.D, {
              className: A.u,
              onClick: s,
              children: [
                  (0, i.jsx)(g.MagicWandIcon, { size: "md", color: p.A.colors.ICON_SUBTLE }),
                  (0, i.jsx)(r.E, {
                      variant: "body-md/medium",
                      color: "text-strong",
                      children: x.intl.string(j.default["5WHmVU"]),
                  }),
              ],
          })
        : null;
}
var b = l(623790),
    N = l(150981),
    P = l(287809),
    v = l(403362),
    S = l(131411);
l(321073);
var U = l(435558),
    I = l(179043),
    E = l(385113),
    k = l(587895),
    C = l(429913),
    w = l(233470),
    G = l(260498),
    H = l(253932),
    O = l(633075),
    K = l(885988),
    R = l(503698),
    W = l.n(R),
    q = l(683438),
    L = l(140735),
    V = l(661439),
    F = l(90165),
    Y = l(942742),
    B = l(976527);
function D(e) {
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
        (0, V.X)();
    }, []);
    let p = (0, C.A)(t.map((e) => e.applicationId)),
        h = (0, s.yK)([F.A], () =>
            p.map((e) => {
                let t = e?.getCanonicalGameId();
                return null != t ? F.A.getLastPlayedDateTime(t) : null;
            }),
        ),
        f = n.useMemo(() => {
            let e = new Set(o ?? []),
                l = g - 7776e6;
            return t
                .map((t, i) => {
                    let n = h[i] ?? null;
                    return {
                        widget: t,
                        searchName: (p[i]?.name ?? "").toLowerCase(),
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
        }, [t, p, o, h, g]),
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
        className: B.kL,
        children: [
            l &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(q.I, {
                            query: u,
                            onChange: m,
                            onClear: () => m(""),
                            placeholder: x.intl.string(x.t.fBRUk1),
                            "aria-label": x.intl.string(x.t.fBRUk1),
                        }),
                        (0, i.jsx)(L.A, {
                            "aria-live": "polite",
                            role: "region",
                            children: x.intl.format(x.t["r/EUap"], { count: j.length }),
                        }),
                    ],
                }),
            j.length > 0
                ? (0, i.jsx)("ul", {
                      "aria-label": x.intl.string(x.t.mW75GT),
                      className: W()(B.Vg, { [B.i0]: l }),
                      children: j.map((e) => {
                          let { widget: t, isHighlighted: n } = e;
                          return (0, i.jsx)(
                              "li",
                              {
                                  children: (0, i.jsx)(Y.A, {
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
                      className: B.wV,
                      children: (0, i.jsx)(r.E, {
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: x.intl.string(x.t["+p0UgM"]),
                      }),
                  }),
        ],
    });
}
var M = l(901366);
function _(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", {
        className: M.HY,
        children: (0, i.jsx)(r.E, { variant: "body-md/medium", color: "text-subtle", children: t }),
    });
}
function z(e) {
    let { widgets: t, isApps: l, onAddWidget: n, isSubmitting: s, trackUserProfileEditAction: r } = e;
    return (0, i.jsxs)("ul", {
        "aria-label": x.intl.string(x.t["+EIBSA"]),
        className: M.Gm,
        children: [
            t.map((e) =>
                (0, i.jsx)(
                    "li",
                    {
                        children: (0, i.jsx)(Y.A, {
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
            !l && (0, i.jsx)("li", { children: (0, i.jsx)(y, { onOpen: n }) }),
        ],
    });
}
function T(e) {
    let { offers: t, onClose: l, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("div", {
        className: M.Gm,
        children: t.map((e) => {
            let { guildId: t, guildName: s, widgets: a } = e;
            return (0, i.jsxs)(
                "section",
                {
                    className: M.Gm,
                    children: [
                        (0, i.jsx)(r.E, { variant: "body-sm/semibold", color: "text-subtle", children: s }),
                        (0, i.jsx)("ul", {
                            "aria-label": s,
                            className: M.Gm,
                            children: a.map((e) =>
                                (0, i.jsx)(
                                    "li",
                                    {
                                        children: (0, i.jsx)(Y.A, {
                                            widget: e,
                                            trackUserProfileEditAction: n,
                                            useGenericFooter: !0,
                                            onSelect: () => {
                                                (l(), (0, N.A)(e.applicationId));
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
        { onClose: l, trackUserProfileEditAction: r, highlightedApplicationIds: m, initialCategory: g, ...p } = e,
        h = (0, s.bG)([P.default], () => P.default.getCurrentUser()),
        {
            gameStatsWidgets: f,
            appWidgets: A,
            interestsWidgets: y,
        } = (function () {
            let [e, t] = (0, U.partition)(
                    (function () {
                        let e = (0, K.A)({ includeDeveloperApps: !0 }),
                            [t, l] = n.useState(e),
                            i = new Set(t.map((e) => e.getUniqueKey())),
                            s = e.filter((e) => !i.has(e.getUniqueKey()));
                        return (s.length > 0 && l([...t, ...s]), n.useMemo(() => t, [t, void 0]));
                    })(),
                    (e) => e instanceof O.R,
                ),
                l = e.map((e) => e.applicationId);
            (0, C.A)(l);
            let i = (0, s.cf)([k.A], () =>
                    Object.fromEntries(l.filter((e) => k.A.isHydrated(e)).map((e) => [e, k.A.getApplication(e)])),
                ),
                r = H.Q_.useSetting(),
                { featuredIds: a, configs: c } = (0, s.cf)([E.A], () => ({
                    featuredIds: E.A.getFeaturedApplicationIds(),
                    configs: E.A.getAllConfigsByApplication(),
                })),
                d = (0, s.yK)([G.Ay], () => G.Ay.getOwnedProjects()),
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
                        (!(r && !t) && c[e.id]?.[0]?.status !== I.h.PUBLISHED) ||
                            (t && !d.some((t) => "user" === t.install_scope && t.application_id === e.id)))
                    )
                        continue;
                }
                (e.hasOfficialGameLink ? o : u).push(t);
            }
            return (
                n.useEffect(() => {
                    m && !G.Ay.hasFetchedOwnedProjects() && (0, w.listMyProjects)();
                }, [m]),
                { gameStatsWidgets: o, appWidgets: u, interestsWidgets: t }
            );
        })(),
        N = (0, b.A)(),
        R = (0, S.A)(),
        W = f.length > 0,
        q = y.length > 0,
        L = A.length > 0,
        V = N.length > 0,
        [F, Y] = n.useState(null),
        B =
            null != F && ("apps" !== F || L) && ("fromYourServers" !== F || V)
                ? F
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
                      hasGameStats: W,
                      hasApps: L,
                      hasServerWidgets: V,
                      highlightedApplicationIds: m,
                  }),
        [Q, X] = n.useState(!1),
        $ = n.useCallback(() => {
            (X(!0), l());
        }, [l]);
    if (null == h) return null;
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
                    (0, v.xb)(e);
            }
        })(B),
        ee = (m?.length ?? 0) > 0;
    if (R) t = (0, i.jsx)(_, { children: x.intl.formatToPlainString(x.t.PnKwcR, { maxWidgets: 10 }) });
    else if (W || q || L || V)
        if ("fromYourServers" === B)
            t = V
                ? (0, i.jsx)("div", {
                      className: M.lU,
                      children: (0, i.jsx)(T, { offers: N, onClose: l, trackUserProfileEditAction: r }),
                  })
                : (0, i.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        else if ("gameStats" === B)
            t = W
                ? (0, i.jsx)("div", {
                      className: M.lU,
                      children: (0, i.jsx)(D, {
                          applicationWidgets: f,
                          dense: f.length >= 20,
                          handleAddWidget: $,
                          isSubmitting: Q,
                          trackUserProfileEditAction: r,
                          highlightedApplicationIds: m,
                      }),
                  })
                : (0, i.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        else {
            let e = "apps" === B ? A : y;
            t =
                e.length > 0
                    ? (0, i.jsx)("div", {
                          className: M.lU,
                          children: (0, i.jsx)(z, {
                              widgets: e,
                              isApps: "apps" === B,
                              onAddWidget: $,
                              isSubmitting: Q,
                              trackUserProfileEditAction: r,
                          }),
                      })
                    : (0, i.jsx)(_, { children: x.intl.format(x.t.mcdIFp, { tabName: x.intl.string(Z) }) });
        }
    else t = (0, i.jsx)(_, { children: x.intl.string(x.t["1nkDOs"]) });
    return (0, i.jsxs)(a.d, {
        size: "lg",
        onClose: l,
        "aria-label": J,
        ...p,
        children: [
            (0, i.jsx)(c.rQ, { title: J }),
            (0, i.jsxs)("div", {
                className: M.rf,
                children: [
                    (0, i.jsxs)(d.V, {
                        className: M.C$,
                        type: "side",
                        orientation: "vertical",
                        selectedItem: B,
                        onItemSelect: (e) => {
                            null != e && Y(e);
                        },
                        "aria-label": x.intl.string(x.t.bKOzux),
                        children: [
                            (0, i.jsx)(d.V.Item, {
                                className: M.pc,
                                id: "interests",
                                "aria-label": x.intl.string(x.t.NpchGq),
                                children: x.intl.string(x.t.NpchGq),
                            }),
                            (0, i.jsxs)(d.V.Item, {
                                className: M.pc,
                                id: "gameStats",
                                "aria-label": x.intl.string(x.t.EKR8Ps),
                                children: [
                                    x.intl.string(x.t.EKR8Ps),
                                    ee && (0, i.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                            L
                                ? (0, i.jsx)(d.V.Item, {
                                      className: M.pc,
                                      id: "apps",
                                      "aria-label": x.intl.string(x.t.PHjkRE),
                                      children: x.intl.string(x.t.PHjkRE),
                                  })
                                : null,
                            V
                                ? (0, i.jsx)(d.V.Item, {
                                      className: M.pc,
                                      id: "fromYourServers",
                                      "aria-label": x.intl.string(j.default.OUrOHL),
                                      children: x.intl.string(j.default.OUrOHL),
                                  })
                                : null,
                        ],
                    }),
                    (0, i.jsx)(d.V.Panel, {
                        id: B,
                        "aria-label": x.intl.string(Z),
                        className: M.Qs,
                        children: (0, i.jsx)(u.Gt, { className: M.XG, fade: !0, children: t }),
                    }),
                ],
            }),
        ],
    });
}
