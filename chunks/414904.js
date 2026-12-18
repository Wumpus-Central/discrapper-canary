l.d(t, { default: () => M });
var i = l(477900),
    n = l(582128);
l(270544);
var r = l(855986),
    a = l(834730),
    s = l(234103),
    d = l(20742),
    c = l(761508),
    o = l(805251),
    u = l(516521),
    m = l(192308),
    h = l(939249),
    g = l(152367),
    f = l(646514),
    x = l(526767),
    p = l(817784),
    j = l(146587),
    b = l(491340);
function A(e) {
    let { onOpen: t } = e,
        r = (0, x.r)("ConjureCustomWidgetAddOption"),
        s = n.useCallback(() => {
            (t?.(),
                (0, m.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            l.e(929792),
                            l.e(763096),
                            l.e(916758),
                            l.e(356664),
                            l.e(295175),
                            l.e(741111),
                            l.e(414712),
                            l.e(94376),
                            l.e(443643),
                            l.e(381821),
                            l.e(967874),
                            l.e(899202),
                            l.e(736621),
                            l.e(117928),
                            l.e(462994),
                            l.e(426126),
                        ]).then(l.bind(l, 457565));
                        return (t) => (0, i.jsx)(e, { ...t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [t]);
    return r
        ? (0, i.jsxs)(h.D, {
              className: b.u,
              onClick: s,
              children: [
                  (0, i.jsx)(g.MagicWandIcon, { size: "md", color: f.A.colors.ICON_SUBTLE }),
                  (0, i.jsx)(a.E, {
                      variant: "body-md/medium",
                      color: "text-strong",
                      children: j.intl.string(p.default["5WHmVU"]),
                  }),
              ],
          })
        : null;
}
var y = l(387580),
    v = l(150981),
    N = l(287809),
    U = l(403362);
l(321073);
var S = l(633075),
    w = l(131411),
    P = l(885988),
    k = l(503698),
    C = l.n(k),
    E = l(683438),
    I = l(140735),
    G = l(661439),
    O = l(429913),
    K = l(90165),
    q = l(942742),
    H = l(976527);
function R(e) {
    let {
            applicationWidgets: t,
            dense: l,
            handleAddWidget: s,
            isSubmitting: d,
            trackUserProfileEditAction: c,
            highlightedApplicationIds: o,
        } = e,
        [u, m] = n.useState(""),
        [h] = n.useState(() => Date.now());
    n.useEffect(() => {
        (0, G.X)();
    }, []);
    let g = (0, O.A)(t.map((e) => e.applicationId)),
        f = (0, r.yK)([K.A], () =>
            g.map((e) => {
                let t = e?.getCanonicalGameId();
                return null != t ? K.A.getLastPlayedDateTime(t) : null;
            }),
        ),
        x = n.useMemo(() => {
            let e = new Set(o ?? []),
                l = h - 7776e6;
            return t
                .map((t, i) => {
                    let n = f[i] ?? null;
                    return {
                        widget: t,
                        searchName: (g[i]?.name ?? "").toLowerCase(),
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
        }, [t, g, o, f, h]),
        p = n.useMemo(() => {
            let e = u.trim().toLowerCase();
            return "" === e
                ? x
                : x.filter((t) => {
                      let { searchName: l } = t;
                      return l.includes(e);
                  });
        }, [x, u]);
    return (0, i.jsxs)("div", {
        className: H.kL,
        children: [
            l &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(E.I, {
                            query: u,
                            onChange: m,
                            onClear: () => m(""),
                            placeholder: j.intl.string(j.t.fBRUk1),
                            "aria-label": j.intl.string(j.t.fBRUk1),
                        }),
                        (0, i.jsx)(I.A, {
                            "aria-live": "polite",
                            role: "region",
                            children: j.intl.format(j.t["r/EUap"], { count: p.length }),
                        }),
                    ],
                }),
            p.length > 0
                ? (0, i.jsx)("ul", {
                      "aria-label": j.intl.string(j.t.mW75GT),
                      className: C()(H.Vg, { [H.i0]: l }),
                      children: p.map((e) => {
                          let { widget: t, isHighlighted: n } = e;
                          return (0, i.jsx)(
                              "li",
                              {
                                  children: (0, i.jsx)(q.A, {
                                      widget: t,
                                      onAddWidget: s,
                                      loading: d,
                                      size: l ? "small" : "default",
                                      trackUserProfileEditAction: c,
                                      isHighlighted: n,
                                  }),
                              },
                              t.getUniqueKey(),
                          );
                      }),
                  })
                : (0, i.jsx)("div", {
                      className: H.wV,
                      children: (0, i.jsx)(a.E, {
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: j.intl.string(j.t["+p0UgM"]),
                      }),
                  }),
        ],
    });
}
var W = l(901366);
function L(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", {
        className: W.HY,
        children: (0, i.jsx)(a.E, { variant: "body-md/medium", color: "text-subtle", children: t }),
    });
}
function V(e) {
    let { widgets: t, onAddWidget: l, isSubmitting: n, trackUserProfileEditAction: r } = e;
    return (0, i.jsxs)("ul", {
        "aria-label": j.intl.string(j.t["+EIBSA"]),
        className: W.Gm,
        children: [
            t.map((e) =>
                (0, i.jsx)(
                    "li",
                    {
                        children: (0, i.jsx)(q.A, {
                            widget: e,
                            onAddWidget: l,
                            loading: n,
                            trackUserProfileEditAction: r,
                        }),
                    },
                    e.getUniqueKey(),
                ),
            ),
            (0, i.jsx)("li", { children: (0, i.jsx)(A, { onOpen: l }) }),
        ],
    });
}
function B(e) {
    let { offers: t, onClose: l, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("div", {
        className: W.Gm,
        children: t.map((e) => {
            let { guildId: t, guildName: r, widgets: s } = e;
            return (0, i.jsxs)(
                "section",
                {
                    className: W.Gm,
                    children: [
                        (0, i.jsx)(a.E, { variant: "body-sm/semibold", color: "text-subtle", children: r }),
                        (0, i.jsx)("ul", {
                            "aria-label": r,
                            className: W.Gm,
                            children: s.map((e) =>
                                (0, i.jsx)(
                                    "li",
                                    {
                                        children: (0, i.jsx)(q.A, {
                                            widget: e,
                                            trackUserProfileEditAction: n,
                                            onSelect: () => {
                                                (l(), (0, v.A)(e.applicationId));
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
function M(e) {
    let t,
        { onClose: l, trackUserProfileEditAction: a, highlightedApplicationIds: m, initialCategory: h, ...g } = e,
        f = (0, r.bG)([N.default], () => N.default.getCurrentUser()),
        x = (function () {
            let e = (0, P.A)(),
                [t, l] = n.useState(e),
                i = new Set(t.map((e) => e.getUniqueKey())),
                r = e.filter((e) => !i.has(e.getUniqueKey()));
            return (r.length > 0 && l([...t, ...r]), n.useMemo(() => t, [t, void 0]));
        })(),
        { applicationWidgets: b, interestsWidgets: A } = n.useMemo(
            () =>
                (function (e) {
                    let t = [],
                        l = [];
                    for (let i of e) i instanceof S.R ? t.push(i) : l.push(i);
                    return { applicationWidgets: t, interestsWidgets: l };
                })(x),
            [x],
        ),
        v = (0, y.A)(),
        k = (0, w.A)(),
        C = b.length > 0,
        E = A.length > 0,
        I = v.length > 0,
        [G, O] = n.useState(null),
        K =
            null != G && ("fromYourServers" !== G || I)
                ? G
                : (function (e) {
                      let {
                          initialCategory: t,
                          hasInterests: l,
                          hasGameStats: i,
                          hasServerWidgets: n,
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
                                  ? "fromYourServers"
                                  : "interests";
                  })({
                      initialCategory: h,
                      hasInterests: E,
                      hasGameStats: C,
                      hasServerWidgets: I,
                      highlightedApplicationIds: m,
                  }),
        [q, H] = n.useState(!1),
        M = n.useCallback(() => {
            (H(!0), l());
        }, [l]);
    if (null == f) return null;
    let Y = j.intl.string(j.t["grUgR+"]),
        D = (function (e) {
            switch (e) {
                case "interests":
                    return j.t.NpchGq;
                case "gameStats":
                    return j.t.EKR8Ps;
                case "createYourOwn":
                    return j.t.eGAirq;
                case "fromYourServers":
                    return p.default.OUrOHL;
                default:
                    (0, U.xb)(e);
            }
        })(K),
        F = (m?.length ?? 0) > 0;
    return (
        (t = k
            ? (0, i.jsx)(L, { children: j.intl.formatToPlainString(j.t.PnKwcR, { maxWidgets: 10 }) })
            : C || E || I
              ? "fromYourServers" === K
                  ? I
                      ? (0, i.jsx)("div", {
                            className: W.lU,
                            children: (0, i.jsx)(B, { offers: v, onClose: l, trackUserProfileEditAction: a }),
                        })
                      : (0, i.jsx)(L, { children: j.intl.format(j.t.mcdIFp, { tabName: j.intl.string(D) }) })
                  : "gameStats" === K
                    ? C
                        ? (0, i.jsx)("div", {
                              className: W.lU,
                              children: (0, i.jsx)(R, {
                                  applicationWidgets: b,
                                  dense: b.length >= 20,
                                  handleAddWidget: M,
                                  isSubmitting: q,
                                  trackUserProfileEditAction: a,
                                  highlightedApplicationIds: m,
                              }),
                          })
                        : (0, i.jsx)(L, { children: j.intl.format(j.t.mcdIFp, { tabName: j.intl.string(D) }) })
                    : E
                      ? (0, i.jsx)("div", {
                            className: W.lU,
                            children: (0, i.jsx)(V, {
                                widgets: A,
                                onAddWidget: M,
                                isSubmitting: q,
                                trackUserProfileEditAction: a,
                            }),
                        })
                      : (0, i.jsx)(L, { children: j.intl.format(j.t.mcdIFp, { tabName: j.intl.string(D) }) })
              : (0, i.jsx)(L, { children: j.intl.string(j.t["1nkDOs"]) })),
        (0, i.jsxs)(s.d, {
            size: "lg",
            onClose: l,
            "aria-label": Y,
            ...g,
            children: [
                (0, i.jsx)(d.rQ, { title: Y }),
                (0, i.jsxs)("div", {
                    className: W.rf,
                    children: [
                        (0, i.jsxs)(c.V, {
                            className: W.C$,
                            type: "side",
                            orientation: "vertical",
                            selectedItem: K,
                            onItemSelect: (e) => {
                                null != e && O(e);
                            },
                            "aria-label": j.intl.string(j.t.bKOzux),
                            children: [
                                (0, i.jsx)(c.V.Item, {
                                    className: W.pc,
                                    id: "interests",
                                    "aria-label": j.intl.string(j.t.NpchGq),
                                    children: j.intl.string(j.t.NpchGq),
                                }),
                                (0, i.jsxs)(c.V.Item, {
                                    className: W.pc,
                                    id: "gameStats",
                                    "aria-label": j.intl.string(j.t.EKR8Ps),
                                    children: [
                                        j.intl.string(j.t.EKR8Ps),
                                        F && (0, i.jsx)(o.E, { type: "new", variant: "primary" }),
                                    ],
                                }),
                                I
                                    ? (0, i.jsx)(c.V.Item, {
                                          className: W.pc,
                                          id: "fromYourServers",
                                          "aria-label": j.intl.string(p.default.OUrOHL),
                                          children: j.intl.string(p.default.OUrOHL),
                                      })
                                    : null,
                            ],
                        }),
                        (0, i.jsx)(c.V.Panel, {
                            id: K,
                            "aria-label": j.intl.string(D),
                            className: W.Qs,
                            children: (0, i.jsx)(u.Gt, { className: W.XG, fade: !0, children: t }),
                        }),
                    ],
                }),
            ],
        })
    );
}
