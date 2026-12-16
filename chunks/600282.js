n.d(t, { GJ: () => eu, CR: () => eA });
var i = n(582128),
    l = n(477900),
    s = n(27232),
    r = n(165862),
    a = n(442433),
    o = n(265872),
    d = n(866665),
    c = n(939249),
    u = n(499373),
    h = n(714572),
    m = n(146587);
let g = i.lazy(() => Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671)));
var A = n(38021),
    f = n(888263),
    p = n(796637),
    C = n(117600);
n(321073);
var x = n(855986),
    E = n(662090),
    N = n(280157),
    I = n(513520),
    S = n(134460),
    _ = n(151054),
    b = n(404885),
    j = n(812020),
    v = n(734057),
    G = n(462617),
    y = n(507696);
function R(e) {
    return e.channelId;
}
function M(e) {
    return v.A.getDMFromUserId(e.otherUserId);
}
function T() {
    let e = (function () {
        let e,
            t,
            n = (0, G.A)(),
            { results: l } = (0, _.R)({ channelFilter: n, includeFrecency: !1 }),
            s =
                (i.useEffect(() => {
                    (0, I.I)();
                }, []),
                (e = (0, x.bG)([S.A], () => S.A.getChannelAffinities())),
                i.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            r =
                (i.useEffect(() => {
                    (0, b.u)();
                }, []),
                (t = (0, x.bG)([j.A], () => j.A.getUserAffinitiesMap())),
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
                i = { affinities: s, getChannelId: R, index: 0 },
                a = { affinities: r, getChannelId: M, index: 0 },
                o = 0;
            function d(e) {
                for (; e.index < e.affinities.length;) {
                    let i = e.affinities[e.index];
                    if ((e.index++, null == i)) continue;
                    let l = e.getChannelId(i);
                    if (null == l) continue;
                    let s = (0, N.A)(l);
                    if (!(null == s || !(0, y.N)(s) || t.has(s.record.id)) && n(s, !1)) return s;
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
                                if ((o++, !(null == e || e.type === E.rD.HEADER || t.has(e.record.id)))) return e;
                            }
                            return null;
                        })()),
                    null == s)
                )
                    break;
                (t.add(s.record.id), e.push(s));
            }
            return e.length > 0 ? e : C.E9;
        }, [s, n, 4, l, r]);
    })();
    return (
        i.useLayoutEffect(() => {
            (0, C.CU)(e);
        }, [e]),
        null
    );
}
let L = i.memo(function () {
    let { isEligible: e, isSelected: t } = (0, C.lK)(),
        n = i.useRef(!1);
    return (i.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, C.CU)(C.E9));
    }, [e, t]),
    t)
        ? (0, l.jsx)(T, {})
        : null;
});
var U = n(448388),
    D = n(309010),
    O = n(181079),
    P = n(794412),
    w = n(834730),
    V = n(276293),
    H = n(646514),
    k = n(983851),
    B = n(534890),
    F = n(331322),
    W = n(534514),
    z = n(17839),
    K = n(27948);
function Y() {
    let e = i.useCallback(() => {
        (0, z.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, l.jsx)(w.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: m.intl.format(h.default.LyZZLX, { onClick: e }),
    });
}
function X() {
    return (0, l.jsxs)("div", {
        className: K.v0,
        "aria-hidden": "true",
        children: [
            (0, l.jsxs)("div", {
                className: K._f,
                children: [
                    (0, l.jsx)(V.TextIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: K.D_ }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: K._f,
                children: [
                    (0, l.jsx)(k.VoiceNormalIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: K.VG }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: K._f,
                children: [
                    (0, l.jsx)(B.ChatIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, l.jsx)("div", { className: K.D_ }),
                ],
            }),
        ],
    });
}
function $() {
    let e = (0, C.fj)();
    return (0, l.jsxs)(F.B, {
        gap: 8,
        children: [
            e ? (0, l.jsx)("div", { className: K.yF }) : null,
            (0, l.jsxs)(F.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, l.jsx)(W.D, { variant: "heading-sm/semibold", children: m.intl.string(h.default["1n0TGE"]) }),
                    (0, l.jsx)(Y, {}),
                ],
            }),
            e
                ? null
                : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { className: K.yF }), (0, l.jsx)(X, {})] }),
        ],
    });
}
var q = n(789645),
    Z = n(43990),
    J = n(47167),
    Q = n(485947),
    ee = n(61916),
    et = n(223863),
    en = n(994500),
    ei = n(287809),
    el = n(427262),
    es = n(487470);
function er(e) {
    let { withDivider: t = !1 } = e,
        n = (0, C.Z0)(),
        i = (0, C.aj)();
    return 0 === n.length
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsxs)("div", {
                      className: es.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: es.wx,
                              children: [
                                  (0, l.jsx)(Q.A, { className: es.TK, children: m.intl.string(h.default.QfMR3A) }),
                                  (0, l.jsx)(d.m, {
                                      text: m.intl.string(m.t.WAI6xu),
                                      children: (0, l.jsx)(c.D, {
                                          className: es.r,
                                          onClick: i,
                                          role: "button",
                                          "aria-label": m.intl.string(h.default.p0TXL5),
                                          children: (0, l.jsx)(q.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: es.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)("div", {
                              className: es.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, l.jsx)(
                                      ee.N,
                                      {
                                          result: e,
                                          trailing: (0, l.jsx)(Z.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: m.intl.string(m.t.OYkgVk),
                                              "aria-label": m.intl.formatToPlainString(h.default.Hevebj, {
                                                  name:
                                                      e.type === E.rD.USER
                                                          ? el.Ay.getName(e.record)
                                                          : (0, J.m1)(e.record, ei.default, en.A),
                                              }),
                                              onClick: () =>
                                                  (async function (e) {
                                                      let t = await (0, et.pk)(e);
                                                      null != t &&
                                                          (await (0, P.nR)({
                                                              channelIds: [t],
                                                              categoryName: m.intl.string(m.t.OGiMXJ),
                                                              source: "suggestions",
                                                          }));
                                                  })((0, et.hY)(e)),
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
                  t ? (0, l.jsx)("div", { className: K.yF }) : null,
              ],
          });
}
var ea = n(906659),
    eo = n(425912),
    ed = n(428784),
    ec = n(648787);
function eu(e, t) {
    null != t ? t(e) : (e.preventDefault(), e.stopPropagation());
}
let eh = new Map([
        [
            n(901123).YY,
            {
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
                            n = (0, eo.A)();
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
                    openContextMenu: (e) => (0, ed.i)(e, "favorite-guild-header-context"),
                    showsNotices: !0,
                    showsSubheader: !0,
                },
                channelList: {
                    Component: function (e) {
                        let t,
                            n,
                            s,
                            { guildChannels: r, shouldShowEmptyState: a, hasNoChannels: o } = (0, p.D)(),
                            { density: d } = (0, A.wR)();
                        return (
                            (t = (0, x.bG)([U.A], () => U.A.isConnected())),
                            (n = (0, x.bG)([O.A], () => O.A.pruneInactiveThreads)),
                            (s = (0, x.bG)([D.Ay], () => D.Ay.getChannelId())),
                            i.useEffect(() => {
                                t &&
                                    n &&
                                    (async function () {
                                        try {
                                            await (0, P.Nz)();
                                        } catch {
                                            return;
                                        }
                                    })();
                            }, [t, n, s]),
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(L, {}),
                                    a
                                        ? (0, l.jsxs)("div", {
                                              className: ea.XG,
                                              children: [(0, l.jsx)(er, {}), (0, l.jsx)($, {})],
                                          })
                                        : (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: es._I,
                                                      children: (0, l.jsx)(er, { withDivider: !o }),
                                                  }),
                                                  (0, l.jsx)(f.i$, {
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
        ],
    ]),
    em = new Set();
function eg(e) {
    return (
        em.add(e),
        () => {
            em.delete(e);
        }
    );
}
function eA(e) {
    return (0, i.useSyncExternalStore)(eg, () =>
        (function (e) {
            let t = (0, ec.Qp)(e);
            if (null != t) return eh.get(t.identity.id);
        })(e),
    );
}
