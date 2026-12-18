n.d(t, { X: () => eN });
var i = n(582128),
    l = n(477900),
    s = n(27232),
    r = n(165862),
    a = n(442433),
    o = n(265872),
    d = n(866665),
    c = n(939249),
    u = n(499373),
    h = n(646580),
    m = n(146587);
let g = i.lazy(() => Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671)));
var A = n(607399),
    p = n(855986),
    f = n(58736),
    C = n(413599),
    E = n(396478),
    _ = n(331322),
    I = n(251843),
    x = n(43990),
    S = n(793574),
    N = n(688810),
    b = n(17839),
    G = n(408561),
    y = n(988572);
function j(e) {
    let { theme: t } = e,
        { analyticsLocations: n } = (0, N.Ay)(S.A.FAVORITES_GUILD_HOME),
        s = i.useCallback(() => {
            (0, b.A)({ source: "favorites_empty_state" });
        }, []);
    return (0, l.jsx)(N.f5, {
        value: n,
        children: (0, l.jsx)(E.pp, {
            theme: t,
            children: (0, l.jsxs)(_.B, {
                direction: "vertical",
                align: "center",
                gap: "md",
                children: [
                    (0, l.jsx)(I._, { zoomable: !1, src: y.A, width: 197, height: 107 }),
                    (0, l.jsx)(E.SG, {
                        className: G.Y,
                        noteClassName: G.A,
                        note: m.intl.string(h.default["+SuGKb"]),
                        children: m.intl.string(h.default["wh+Rz1"]),
                    }),
                    (0, l.jsx)(x.$, { text: m.intl.string(h.default["6kk0gM"]), onClick: s, icon: u.PlusMediumIcon }),
                ],
            }),
        }),
    });
}
var v = n(268788),
    T = n(38021),
    R = n(213633),
    L = n(796637),
    U = n(117600);
n(321073);
var D = n(662090),
    M = n(280157),
    O = n(513520),
    P = n(134460),
    w = n(151054),
    V = n(404885),
    H = n(812020),
    B = n(734057),
    k = n(462617),
    F = n(507696);
function Y(e) {
    return e.channelId;
}
function z(e) {
    return B.A.getDMFromUserId(e.otherUserId);
}
function W() {
    let e = (function () {
        let e,
            t,
            n = (0, k.A)(),
            { results: l } = (0, w.R)({ channelFilter: n, includeFrecency: !1 }),
            s =
                (i.useEffect(() => {
                    (0, O.I)();
                }, []),
                (e = (0, p.bG)([P.A], () => P.A.getChannelAffinities())),
                i.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            r =
                (i.useEffect(() => {
                    (0, V.u)();
                }, []),
                (t = (0, p.bG)([H.A], () => H.A.getUserAffinitiesMap())),
                i.useMemo(() => {
                    let e = Array(t.size),
                        n = 0;
                    return (
                        t.forEach((t) => {
                            e[n++] = t;
                        }),
                        e.sort((e, t) => t.dmProbability - e.dmProbability)
                    );
                }, [t]));
        return i.useMemo(() => {
            let e = [],
                t = new Set(),
                i = { affinities: s, getChannelId: Y, index: 0 },
                a = { affinities: r, getChannelId: z, index: 0 },
                o = 0;
            function d(e) {
                for (; e.index < e.affinities.length;) {
                    let i = e.affinities[e.index];
                    if ((e.index++, null == i)) continue;
                    let l = e.getChannelId(i);
                    if (null == l) continue;
                    let s = (0, M.A)(l);
                    if (!(null == s || !(0, F.N)(s) || t.has(s.record.id)) && n(s, !1)) return s;
                }
                return null;
            }
            for (; e.length < 4;) {
                let n = e.length % 2 == 0,
                    s = d(n ? i : a);
                if (
                    (null == s && (s = d(n ? a : i)),
                    null == s &&
                        (s = (function () {
                            for (; o < l.length;) {
                                let e = l[o];
                                if ((o++, !(null == e || e.type === D.rD.HEADER || t.has(e.record.id)))) return e;
                            }
                            return null;
                        })()),
                    null == s)
                )
                    break;
                (t.add(s.record.id), e.push(s));
            }
            return e.length > 0 ? e : U.E9;
        }, [s, n, 4, l, r]);
    })();
    return (
        i.useLayoutEffect(() => {
            (0, U.CU)(e);
        }, [e]),
        null
    );
}
let K = i.memo(function () {
    let { isEligible: e, isSelected: t } = (0, U.lK)(),
        n = i.useRef(!1);
    return (i.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, U.CU)(U.E9));
    }, [e, t]),
    t)
        ? (0, l.jsx)(W, {})
        : null;
});
var X = n(448388),
    Z = n(309010),
    q = n(181079),
    J = n(794412),
    $ = n(834730),
    Q = n(276293),
    ee = n(646514),
    et = n(983851),
    en = n(534890),
    ei = n(534514),
    el = n(27948);
function es() {
    let e = i.useCallback(() => {
        (0, b.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, l.jsx)($.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: m.intl.format(h.default.LyZZLX, { onClick: e }),
    });
}
function er() {
    return (0, l.jsxs)("div", {
        className: el.v0,
        "aria-hidden": "true",
        children: [
            (0, l.jsxs)("div", {
                className: el._f,
                children: [
                    (0, l.jsx)(Q.TextIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: el.D_ }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: el._f,
                children: [
                    (0, l.jsx)(et.VoiceNormalIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: el.VG }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: el._f,
                children: [
                    (0, l.jsx)(en.ChatIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: el.D_ }),
                ],
            }),
        ],
    });
}
function ea() {
    let e = (0, U.fj)();
    return (0, l.jsxs)(_.B, {
        gap: 8,
        children: [
            e ? (0, l.jsx)("div", { className: el.yF }) : null,
            (0, l.jsxs)(_.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, l.jsx)(ei.D, { variant: "heading-sm/semibold", children: m.intl.string(h.default["1n0TGE"]) }),
                    (0, l.jsx)(es, {}),
                ],
            }),
            e
                ? null
                : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { className: el.yF }), (0, l.jsx)(er, {})] }),
        ],
    });
}
var eo = n(789645),
    ed = n(47167),
    ec = n(485947),
    eu = n(61916),
    eh = n(223863),
    em = n(994500),
    eg = n(287809),
    eA = n(427262),
    ep = n(487470);
function ef(e) {
    let { withDivider: t = !1 } = e,
        n = (0, U.Z0)(),
        i = (0, U.aj)();
    return 0 === n.length
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsxs)("div", {
                      className: ep.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: ep.wx,
                              children: [
                                  (0, l.jsx)(ec.A, { className: ep.TK, children: m.intl.string(h.default.QfMR3A) }),
                                  (0, l.jsx)(d.m, {
                                      text: m.intl.string(m.t.WAI6xu),
                                      children: (0, l.jsx)(c.D, {
                                          className: ep.r,
                                          onClick: i,
                                          role: "button",
                                          "aria-label": m.intl.string(h.default.p0TXL5),
                                          children: (0, l.jsx)(eo.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: ep.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)("div", {
                              className: ep.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, l.jsx)(
                                      eu.N,
                                      {
                                          result: e,
                                          trailing: (0, l.jsx)(x.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: m.intl.string(m.t.OYkgVk),
                                              "aria-label": m.intl.formatToPlainString(h.default.Hevebj, {
                                                  name:
                                                      e.type === D.rD.USER
                                                          ? eA.Ay.getName(e.record)
                                                          : (0, ed.m1)(e.record, eg.default, em.A),
                                              }),
                                              onClick: () =>
                                                  (async function (e) {
                                                      let t = await (0, eh.pk)(e);
                                                      null != t &&
                                                          (await (0, J.nR)({
                                                              channelIds: [t],
                                                              categoryName: m.intl.string(m.t.OGiMXJ),
                                                              source: "suggestions",
                                                          }));
                                                  })((0, eh.hY)(e)),
                                          }),
                                          "aria-posinset": t + 1,
                                          "aria-setsize": n.length,
                                      },
                                      `${e.type}-${e.record.id}`,
                                  ),
                              ),
                          }),
                      ],
                  }),
                  t ? (0, l.jsx)("div", { className: el.yF }) : null,
              ],
          });
}
var eC = n(906659),
    eE = n(425912),
    e_ = n(428784),
    eI = n(648787),
    ex = n(520524);
let eS = new Map([
    [
        n(901123).YY,
        {
            sidebar: {
                header: {
                    Icon: function (e) {
                        let { className: t } = e;
                        return (0, l.jsx)(s.StarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: t,
                            height: 20,
                            width: 20,
                        });
                    },
                    ActionButton: function (e) {
                        let { className: t } = e,
                            n = m.intl.string(h.default.G9fGlP),
                            s = i.useRef(null),
                            r = i.useCallback((e) => {
                                let { closePopout: t } = e;
                                return (0, l.jsx)(i.Suspense, {
                                    fallback: null,
                                    children: (0, l.jsx)(g, {
                                        navId: "favorite-guild-header-add-context",
                                        onClose: t,
                                        onSelect: t,
                                    }),
                                });
                            }, []);
                        return (0, l.jsx)(o.Y, {
                            targetElementRef: s,
                            position: "bottom",
                            align: "left",
                            spacing: 4,
                            renderPopout: r,
                            children: (e, i) => {
                                let { isShown: r } = i;
                                return (0, l.jsx)(d.m, {
                                    text: n,
                                    position: "bottom",
                                    asContainer: !0,
                                    shouldShow: !r,
                                    children: (0, l.jsx)(c.D, {
                                        innerRef: s,
                                        className: t,
                                        "aria-label": n,
                                        ...e,
                                        children: (0, l.jsx)(u.PlusMediumIcon, {
                                            color: "currentColor",
                                            size: "refresh_sm",
                                        }),
                                    }),
                                });
                            },
                        });
                    },
                    PopoutMenu: function (e) {
                        let { onClose: t } = e,
                            n = (0, eE.A)();
                        return (0, l.jsx)(r.W, {
                            "data-menu-migrated-auto": !0,
                            onSelect: void 0,
                            navId: "favorites-header-popout",
                            variant: "fixed",
                            onClose: t,
                            "aria-label": m.intl.string(m.t.HpQykc),
                            children: n,
                        });
                    },
                    openContextMenu: (e) => (0, e_.i)(e, "favorite-guild-header-context"),
                },
                channelList: {
                    Component: function (e) {
                        let t,
                            n,
                            s,
                            { guildChannels: r, shouldShowEmptyState: a, hasNoChannels: o } = (0, L.D)(),
                            { density: d } = (0, T.wR)();
                        return (
                            (t = (0, p.bG)([X.A], () => X.A.isConnected())),
                            (n = (0, p.bG)([q.A], () => q.A.pruneInactiveThreads)),
                            (s = (0, p.bG)([Z.Ay], () => Z.Ay.getChannelId())),
                            i.useEffect(() => {
                                t &&
                                    n &&
                                    (async function () {
                                        try {
                                            await (0, J.Nz)();
                                        } catch {
                                            return;
                                        }
                                    })();
                            }, [t, n, s]),
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(K, {}),
                                    a
                                        ? (0, l.jsxs)("div", {
                                              className: eC.XG,
                                              children: [(0, l.jsx)(ef, {}), (0, l.jsx)(ea, {})],
                                          })
                                        : (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: ep._I,
                                                      children: (0, l.jsx)(ef, { withDivider: !o }),
                                                  }),
                                                  (0, l.jsx)(R.i$, {
                                                      ...e,
                                                      guildChannels: r,
                                                      guildChannelsVersion: 0,
                                                      withGuildIcon: !1,
                                                      density: d,
                                                  }),
                                              ],
                                          }),
                                ],
                            })
                        );
                    },
                    openContextMenu: function (e) {
                        (0, a.L3)(e, async () => {
                            let { default: e } = await Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671));
                            return (t) => (0, l.jsx)(e, { ...t, navId: "favorites-channel-list-context" });
                        });
                    },
                },
            },
            content: {
                EmptyState: function () {
                    let e = (0, p.bG)([C.A], () => C.A.theme);
                    return (0, l.jsxs)("div", {
                        className: v.k,
                        children: [
                            A.Fr && (0, l.jsx)(f.Ay, { keepToastsBelow: !0, children: null }),
                            (0, l.jsx)(j, { theme: e }),
                        ],
                    });
                },
                Header: null,
                SidePanel: null,
            },
        },
    ],
]);
function eN(e) {
    return (0, i.useSyncExternalStore)(ex.c_, () =>
        (function (e) {
            let t = (0, eI.Qp)(e);
            if (null == t) return;
            let n = t.identity.id;
            return eS.get(n) ?? (0, ex._p)(n);
        })(e),
    );
}
