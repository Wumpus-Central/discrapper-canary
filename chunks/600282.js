n.d(t, { r: () => em, G: () => eu });
var i = n(477900),
    l = n(582128),
    s = n(27232),
    r = n(165862),
    a = n(442433),
    o = n(265872),
    d = n(866665),
    c = n(939249),
    u = n(499373),
    h = n(714572),
    m = n(146587);
let g = l.lazy(() => Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671)));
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
            { results: i } = (0, _.R)({ channelFilter: n, includeFrecency: !1 }),
            s =
                (l.useEffect(() => {
                    (0, I.I)();
                }, []),
                (e = (0, x.bG)([S.A], () => S.A.getChannelAffinities())),
                l.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            r =
                (l.useEffect(() => {
                    (0, b.u)();
                }, []),
                (t = (0, x.bG)([j.A], () => j.A.getUserAffinitiesMap())),
                l.useMemo(() => {
                    let e = Array(t.size),
                        n = 0;
                    return (
                        t.forEach((t) => {
                            e[n++] = t;
                        }),
                        e.sort((e, t) => t.dmProbability - e.dmProbability)
                    );
                }, [t]));
        return l.useMemo(() => {
            let e = [],
                t = new Set(),
                l = { affinities: s, getChannelId: R, index: 0 },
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
                    s = d(n ? l : a);
                if (
                    (null == s && (s = d(n ? a : l)),
                    null == s &&
                        (s = (function () {
                            for (; o < i.length;) {
                                let e = i[o];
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
        }, [s, n, 4, i, r]);
    })();
    return (
        l.useLayoutEffect(() => {
            (0, C.CU)(e);
        }, [e]),
        null
    );
}
let L = l.memo(function () {
    let { isEligible: e, isSelected: t } = (0, C.lK)(),
        n = l.useRef(!1);
    return (l.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, C.CU)(C.E9));
    }, [e, t]),
    t)
        ? (0, i.jsx)(T, {})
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
    let e = l.useCallback(() => {
        (0, z.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, i.jsx)(w.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: m.intl.format(h.default.LyZZLX, { onClick: e }),
    });
}
function X() {
    return (0, i.jsxs)("div", {
        className: K.v0,
        "aria-hidden": "true",
        children: [
            (0, i.jsxs)("div", {
                className: K._f,
                children: [
                    (0, i.jsx)(V.TextIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: K.D_ }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: K._f,
                children: [
                    (0, i.jsx)(k.VoiceNormalIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: K.VG }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: K._f,
                children: [
                    (0, i.jsx)(B.ChatIcon, { size: "xs", color: H.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: K.D_ }),
                ],
            }),
        ],
    });
}
function q() {
    let e = (0, C.fj)();
    return (0, i.jsxs)(F.B, {
        gap: 8,
        children: [
            e ? (0, i.jsx)("div", { className: K.yF }) : null,
            (0, i.jsxs)(F.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, i.jsx)(W.D, { variant: "heading-sm/semibold", children: m.intl.string(h.default["1n0TGE"]) }),
                    (0, i.jsx)(Y, {}),
                ],
            }),
            e
                ? null
                : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("div", { className: K.yF }), (0, i.jsx)(X, {})] }),
        ],
    });
}
var $ = n(789645),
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
        l = (0, C.aj)();
    return 0 === n.length
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsxs)("div", {
                      className: es.kL,
                      children: [
                          (0, i.jsxs)("div", {
                              className: es.wx,
                              children: [
                                  (0, i.jsx)(Q.A, { className: es.TK, children: m.intl.string(h.default.QfMR3A) }),
                                  (0, i.jsx)(d.m, {
                                      text: m.intl.string(m.t.WAI6xu),
                                      children: (0, i.jsx)(c.D, {
                                          className: es.r,
                                          onClick: l,
                                          role: "button",
                                          "aria-label": m.intl.string(h.default.p0TXL5),
                                          children: (0, i.jsx)($.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: es.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, i.jsx)("div", {
                              className: es.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, i.jsx)(
                                      ee.N,
                                      {
                                          result: e,
                                          trailing: (0, i.jsx)(Z.$, {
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
                  t ? (0, i.jsx)("div", { className: K.yF }) : null,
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
                    return (0, i.jsx)(s.StarIcon, {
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
                        s = l.useRef(null),
                        r = l.useCallback((e) => {
                            let { closePopout: t } = e;
                            return (0, i.jsx)(l.Suspense, {
                                fallback: null,
                                children: (0, i.jsx)(g, {
                                    navId: "favorite-guild-header-add-context",
                                    onClose: t,
                                    onSelect: t,
                                }),
                            });
                        }, []);
                    return (0, i.jsx)(o.Y, {
                        targetElementRef: s,
                        position: "bottom",
                        align: "left",
                        spacing: 4,
                        renderPopout: r,
                        children: (e, l) => {
                            let { isShown: r } = l;
                            return (0, i.jsx)(d.m, {
                                text: n,
                                position: "bottom",
                                asContainer: !0,
                                shouldShow: !r,
                                children: (0, i.jsx)(c.D, {
                                    innerRef: s,
                                    className: t,
                                    "aria-label": n,
                                    ...e,
                                    children: (0, i.jsx)(u.PlusMediumIcon, {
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
                    return (0, i.jsx)(r.W, {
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
                        l.useEffect(() => {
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
                        (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(L, {}),
                                a
                                    ? (0, i.jsxs)("div", {
                                          className: ea.XG,
                                          children: [(0, i.jsx)(er, {}), (0, i.jsx)(q, {})],
                                      })
                                    : (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              (0, i.jsx)("div", {
                                                  className: es._I,
                                                  children: (0, i.jsx)(er, { withDivider: !o }),
                                              }),
                                              (0, i.jsx)(f.i, {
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
                        return (t) => (0, i.jsx)(e, { ...t, navId: "favorites-channel-list-context" });
                    });
                },
            },
        },
    ],
]);
function em(e) {
    let t = (0, ec.Qp)(e);
    if (null != t) return eh.get(t.identity.id);
}
