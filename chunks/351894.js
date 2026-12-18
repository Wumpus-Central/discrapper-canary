n.d(t, { X: () => eN });
var s = n(582128),
    i = n(477900),
    l = n(27232),
    r = n(165862),
    a = n(442433),
    u = n(265872),
    o = n(866665),
    c = n(939249),
    d = n(499373),
    h = n(646580),
    f = n(146587);
let m = s.lazy(() => Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671)));
var A = n(607399),
    x = n(855986),
    E = n(58736),
    _ = n(413599),
    j = n(396478),
    p = n(331322),
    g = n(251843),
    I = n(43990),
    G = n(793574),
    N = n(688810),
    R = n(17839),
    v = n(408561),
    M = n(988572);
function S(e) {
    let { theme: t } = e,
        { analyticsLocations: n } = (0, N.Ay)(G.A.FAVORITES_GUILD_HOME),
        l = s.useCallback(() => {
            (0, R.A)({ source: "favorites_empty_state" });
        }, []);
    return (0, i.jsx)(N.f5, {
        value: n,
        children: (0, i.jsx)(j.pp, {
            theme: t,
            children: (0, i.jsxs)(p.B, {
                direction: "vertical",
                align: "center",
                gap: "md",
                children: [
                    (0, i.jsx)(g._, { zoomable: !1, src: M.A, width: 197, height: 107 }),
                    (0, i.jsx)(j.SG, {
                        className: v.Y,
                        noteClassName: v.A,
                        note: f.intl.string(h.default["+SuGKb"]),
                        children: f.intl.string(h.default["wh+Rz1"]),
                    }),
                    (0, i.jsx)(I.$, { text: f.intl.string(h.default["6kk0gM"]), onClick: l, icon: d.PlusMediumIcon }),
                ],
            }),
        }),
    });
}
var b = n(268788),
    C = n(38021),
    y = n(273337),
    D = n(796637),
    U = n(117600);
n(321073);
var O = n(662090),
    L = n(280157),
    T = n(513520),
    w = n(134460),
    P = n(151054),
    F = n(404885),
    k = n(812020),
    B = n(734057),
    z = n(462617),
    V = n(507696);
function H(e) {
    return e.channelId;
}
function Y(e) {
    return B.A.getDMFromUserId(e.otherUserId);
}
function X() {
    let e = (function () {
        let e,
            t,
            n = (0, z.A)(),
            { results: i } = (0, P.R)({ channelFilter: n, includeFrecency: !1 }),
            l =
                (s.useEffect(() => {
                    (0, T.I)();
                }, []),
                (e = (0, x.bG)([w.A], () => w.A.getChannelAffinities())),
                s.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            r =
                (s.useEffect(() => {
                    (0, F.u)();
                }, []),
                (t = (0, x.bG)([k.A], () => k.A.getUserAffinitiesMap())),
                s.useMemo(() => {
                    let e = Array(t.size),
                        n = 0;
                    return (
                        t.forEach((t) => {
                            e[n++] = t;
                        }),
                        e.sort((e, t) => t.dmProbability - e.dmProbability)
                    );
                }, [t]));
        return s.useMemo(() => {
            let e = [],
                t = new Set(),
                s = { affinities: l, getChannelId: H, index: 0 },
                a = { affinities: r, getChannelId: Y, index: 0 },
                u = 0;
            function o(e) {
                for (; e.index < e.affinities.length;) {
                    let s = e.affinities[e.index];
                    if ((e.index++, null == s)) continue;
                    let i = e.getChannelId(s);
                    if (null == i) continue;
                    let l = (0, L.A)(i);
                    if (!(null == l || !(0, V.N)(l) || t.has(l.record.id)) && n(l, !1)) return l;
                }
                return null;
            }
            for (; e.length < 4;) {
                let n = e.length % 2 == 0,
                    l = o(n ? s : a);
                if (
                    (null == l && (l = o(n ? a : s)),
                    null == l &&
                        (l = (function () {
                            for (; u < i.length;) {
                                let e = i[u];
                                if ((u++, !(null == e || e.type === O.rD.HEADER || t.has(e.record.id)))) return e;
                            }
                            return null;
                        })()),
                    null == l)
                )
                    break;
                (t.add(l.record.id), e.push(l));
            }
            return e.length > 0 ? e : U.E9;
        }, [l, n, 4, i, r]);
    })();
    return (
        s.useLayoutEffect(() => {
            (0, U.CU)(e);
        }, [e]),
        null
    );
}
let K = s.memo(function () {
    let { isEligible: e, isSelected: t } = (0, U.lK)(),
        n = s.useRef(!1);
    return (s.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, U.CU)(U.E9));
    }, [e, t]),
    t)
        ? (0, i.jsx)(X, {})
        : null;
});
var W = n(448388),
    $ = n(309010),
    Q = n(181079),
    Z = n(794412),
    J = n(834730),
    q = n(276293),
    ee = n(646514),
    et = n(983851),
    en = n(534890),
    es = n(534514),
    ei = n(27948);
function el() {
    let e = s.useCallback(() => {
        (0, R.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, i.jsx)(J.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: f.intl.format(h.default.LyZZLX, { onClick: e }),
    });
}
function er() {
    return (0, i.jsxs)("div", {
        className: ei.v0,
        "aria-hidden": "true",
        children: [
            (0, i.jsxs)("div", {
                className: ei._f,
                children: [
                    (0, i.jsx)(q.TextIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: ei.D_ }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: ei._f,
                children: [
                    (0, i.jsx)(et.VoiceNormalIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: ei.VG }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: ei._f,
                children: [
                    (0, i.jsx)(en.ChatIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: ei.D_ }),
                ],
            }),
        ],
    });
}
function ea() {
    let e = (0, U.fj)();
    return (0, i.jsxs)(p.B, {
        gap: 8,
        children: [
            e ? (0, i.jsx)("div", { className: ei.yF }) : null,
            (0, i.jsxs)(p.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, i.jsx)(es.D, { variant: "heading-sm/semibold", children: f.intl.string(h.default["1n0TGE"]) }),
                    (0, i.jsx)(el, {}),
                ],
            }),
            e
                ? null
                : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("div", { className: ei.yF }), (0, i.jsx)(er, {})] }),
        ],
    });
}
var eu = n(789645),
    eo = n(47167),
    ec = n(485947),
    ed = n(61916),
    eh = n(223863),
    ef = n(994500),
    em = n(287809),
    eA = n(427262),
    ex = n(487470);
function eE(e) {
    let { withDivider: t = !1 } = e,
        n = (0, U.Z0)(),
        s = (0, U.aj)();
    return 0 === n.length
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsxs)("div", {
                      className: ex.kL,
                      children: [
                          (0, i.jsxs)("div", {
                              className: ex.wx,
                              children: [
                                  (0, i.jsx)(ec.A, { className: ex.TK, children: f.intl.string(h.default.QfMR3A) }),
                                  (0, i.jsx)(o.m, {
                                      text: f.intl.string(f.t.WAI6xu),
                                      children: (0, i.jsx)(c.D, {
                                          className: ex.r,
                                          onClick: s,
                                          role: "button",
                                          "aria-label": f.intl.string(h.default.p0TXL5),
                                          children: (0, i.jsx)(eu.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: ex.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, i.jsx)("div", {
                              className: ex.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, i.jsx)(
                                      ed.N,
                                      {
                                          result: e,
                                          trailing: (0, i.jsx)(I.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: f.intl.string(f.t.OYkgVk),
                                              "aria-label": f.intl.formatToPlainString(h.default.Hevebj, {
                                                  name:
                                                      e.type === O.rD.USER
                                                          ? eA.Ay.getName(e.record)
                                                          : (0, eo.m1)(e.record, em.default, ef.A),
                                              }),
                                              onClick: () =>
                                                  (async function (e) {
                                                      let t = await (0, eh.pk)(e);
                                                      null != t &&
                                                          (await (0, Z.nR)({
                                                              channelIds: [t],
                                                              categoryName: f.intl.string(f.t.OGiMXJ),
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
                  t ? (0, i.jsx)("div", { className: ei.yF }) : null,
              ],
          });
}
var e_ = n(906659),
    ej = n(425912),
    ep = n(428784),
    eg = n(648787),
    eI = n(520524);
let eG = new Map([
    [
        n(901123).YY,
        {
            sidebar: {
                header: {
                    Icon: function (e) {
                        let { className: t } = e;
                        return (0, i.jsx)(l.StarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: t,
                            height: 20,
                            width: 20,
                        });
                    },
                    ActionButton: function (e) {
                        let { className: t } = e,
                            n = f.intl.string(h.default.G9fGlP),
                            l = s.useRef(null),
                            r = s.useCallback((e) => {
                                let { closePopout: t } = e;
                                return (0, i.jsx)(s.Suspense, {
                                    fallback: null,
                                    children: (0, i.jsx)(m, {
                                        navId: "favorite-guild-header-add-context",
                                        onClose: t,
                                        onSelect: t,
                                    }),
                                });
                            }, []);
                        return (0, i.jsx)(u.Y, {
                            targetElementRef: l,
                            position: "bottom",
                            align: "left",
                            spacing: 4,
                            renderPopout: r,
                            children: (e, s) => {
                                let { isShown: r } = s;
                                return (0, i.jsx)(o.m, {
                                    text: n,
                                    position: "bottom",
                                    asContainer: !0,
                                    shouldShow: !r,
                                    children: (0, i.jsx)(c.D, {
                                        innerRef: l,
                                        className: t,
                                        "aria-label": n,
                                        ...e,
                                        children: (0, i.jsx)(d.PlusMediumIcon, {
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
                            n = (0, ej.A)();
                        return (0, i.jsx)(r.W, {
                            "data-menu-migrated-auto": !0,
                            onSelect: void 0,
                            navId: "favorites-header-popout",
                            variant: "fixed",
                            onClose: t,
                            "aria-label": f.intl.string(f.t.HpQykc),
                            children: n,
                        });
                    },
                    openContextMenu: (e) => (0, ep.i)(e, "favorite-guild-header-context"),
                },
                channelList: {
                    Component: function (e) {
                        let t,
                            n,
                            l,
                            { guildChannels: r, shouldShowEmptyState: a, hasNoChannels: u } = (0, D.D)(),
                            { density: o } = (0, C.wR)();
                        return (
                            (t = (0, x.bG)([W.A], () => W.A.isConnected())),
                            (n = (0, x.bG)([Q.A], () => Q.A.pruneInactiveThreads)),
                            (l = (0, x.bG)([$.Ay], () => $.Ay.getChannelId())),
                            s.useEffect(() => {
                                t &&
                                    n &&
                                    (async function () {
                                        try {
                                            await (0, Z.Nz)();
                                        } catch {
                                            return;
                                        }
                                    })();
                            }, [t, n, l]),
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(K, {}),
                                    a
                                        ? (0, i.jsxs)("div", {
                                              className: e_.XG,
                                              children: [(0, i.jsx)(eE, {}), (0, i.jsx)(ea, {})],
                                          })
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", {
                                                      className: ex._I,
                                                      children: (0, i.jsx)(eE, { withDivider: !u }),
                                                  }),
                                                  (0, i.jsx)(y.i$, {
                                                      ...e,
                                                      guildChannels: r,
                                                      guildChannelsVersion: 0,
                                                      withGuildIcon: !1,
                                                      density: o,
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
                            return (t) => (0, i.jsx)(e, { ...t, navId: "favorites-channel-list-context" });
                        });
                    },
                },
            },
            content: {
                EmptyState: function () {
                    let e = (0, x.bG)([_.A], () => _.A.theme);
                    return (0, i.jsxs)("div", {
                        className: b.k,
                        children: [
                            A.Fr && (0, i.jsx)(E.Ay, { keepToastsBelow: !0, children: null }),
                            (0, i.jsx)(S, { theme: e }),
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
    return (0, s.useSyncExternalStore)(eI.c_, () =>
        (function (e) {
            let t = (0, eg.Qp)(e);
            if (null == t) return;
            let n = t.identity.id;
            return eG.get(n) ?? (0, eI._p)(n);
        })(e),
    );
}
