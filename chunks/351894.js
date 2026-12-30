n.d(t, { X: () => eR });
var s = n(582128),
    l = n(477900),
    r = n(27232),
    i = n(165862),
    u = n(442433),
    a = n(954040),
    o = n(866665),
    c = n(939249),
    d = n(499373),
    f = n(673512),
    h = n(146587);
let A = s.lazy(() => Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671)));
var m = n(607399),
    E = n(855986),
    x = n(58736),
    _ = n(413599),
    j = n(396478),
    p = n(331322),
    g = n(251843),
    I = n(43990),
    N = n(793574),
    R = n(688810),
    S = n(17839),
    b = n(408561),
    G = n(988572);
function v(e) {
    let { theme: t } = e,
        { analyticsLocations: n } = (0, R.Ay)(N.A.FAVORITES_GUILD_HOME),
        r = s.useCallback(() => {
            (0, S.A)({ source: "favorites_empty_state" });
        }, []);
    return (0, l.jsx)(R.f5, {
        value: n,
        children: (0, l.jsx)(j.pp, {
            theme: t,
            children: (0, l.jsxs)(p.B, {
                direction: "vertical",
                align: "center",
                gap: "md",
                children: [
                    (0, l.jsx)(g._, { zoomable: !1, src: G.A, width: 197, height: 107 }),
                    (0, l.jsx)(j.SG, {
                        className: b.Y,
                        noteClassName: b.A,
                        note: h.intl.string(f.default["+SuGKb"]),
                        children: h.intl.string(f.default["wh+Rz1"]),
                    }),
                    (0, l.jsx)(I.$, { text: h.intl.string(f.default["6kk0gM"]), onClick: r, icon: d.PlusMediumIcon }),
                ],
            }),
        }),
    });
}
var M = n(268788),
    y = n(38021),
    C = n(273337),
    D = n(796637),
    O = n(117600);
n(321073);
var U = n(662090),
    T = n(280157),
    L = n(513520),
    w = n(134460),
    P = n(151054),
    F = n(404885),
    k = n(812020),
    B = n(734057),
    V = n(462617),
    z = n(507696);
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
            n = (0, V.A)(),
            { results: l } = (0, P.R)({ channelFilter: n, includeFrecency: !1 }),
            r =
                (s.useEffect(() => {
                    (0, L.I)();
                }, []),
                (e = (0, E.bG)([w.A], () => w.A.getChannelAffinities())),
                s.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            i =
                (s.useEffect(() => {
                    (0, F.u)();
                }, []),
                (t = (0, E.bG)([k.A], () => k.A.getUserAffinitiesMap())),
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
                s = { affinities: r, getChannelId: H, index: 0 },
                u = { affinities: i, getChannelId: Y, index: 0 },
                a = 0;
            function o(e) {
                for (; e.index < e.affinities.length;) {
                    let s = e.affinities[e.index];
                    if ((e.index++, null == s)) continue;
                    let l = e.getChannelId(s);
                    if (null == l) continue;
                    let r = (0, T.A)(l);
                    if (!(null == r || !(0, z.N)(r) || t.has(r.record.id)) && n(r, !1)) return r;
                }
                return null;
            }
            for (; e.length < 4;) {
                let n = e.length % 2 == 0,
                    r = o(n ? s : u);
                if (
                    (null == r && (r = o(n ? u : s)),
                    null == r &&
                        (r = (function () {
                            for (; a < l.length;) {
                                let e = l[a];
                                if ((a++, !(null == e || e.type === U.rD.HEADER || t.has(e.record.id)))) return e;
                            }
                            return null;
                        })()),
                    null == r)
                )
                    break;
                (t.add(r.record.id), e.push(r));
            }
            return e.length > 0 ? e : O.E9;
        }, [r, n, 4, l, i]);
    })();
    return (
        s.useLayoutEffect(() => {
            (0, O.CU)(e);
        }, [e]),
        null
    );
}
let K = s.memo(function () {
    let { isEligible: e, isSelected: t } = (0, O.lK)(),
        n = s.useRef(!1);
    return (s.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, O.CU)(O.E9));
    }, [e, t]),
    t)
        ? (0, l.jsx)(X, {})
        : null;
});
var W = n(448388),
    $ = n(309010),
    J = n(181079),
    Q = n(794412),
    Z = n(834730),
    q = n(276293),
    ee = n(646514),
    et = n(983851),
    en = n(534890),
    es = n(534514),
    el = n(27948);
function er() {
    let e = s.useCallback(() => {
        (0, S.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, l.jsx)(Z.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: h.intl.format(f.default.LyZZLX, { onClick: e }),
    });
}
function ei() {
    return (0, l.jsxs)("div", {
        className: el.v0,
        "aria-hidden": "true",
        children: [
            (0, l.jsxs)("div", {
                className: el._f,
                children: [
                    (0, l.jsx)(q.TextIcon, { size: "xs", color: ee.A.colors.ICON_MUTED }),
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
function eu() {
    let e = (0, O.fj)();
    return (0, l.jsxs)(p.B, {
        gap: 8,
        children: [
            e ? (0, l.jsx)("div", { className: el.yF }) : null,
            (0, l.jsxs)(p.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, l.jsx)(es.D, { variant: "heading-sm/semibold", children: h.intl.string(f.default["1n0TGE"]) }),
                    (0, l.jsx)(er, {}),
                ],
            }),
            e
                ? null
                : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { className: el.yF }), (0, l.jsx)(ei, {})] }),
        ],
    });
}
var ea = n(789645),
    eo = n(47167),
    ec = n(485947),
    ed = n(61916),
    ef = n(223863),
    eh = n(994500),
    eA = n(287809),
    em = n(427262),
    eE = n(487470);
function ex(e) {
    let { withDivider: t = !1 } = e,
        n = (0, O.Z0)(),
        s = (0, O.aj)();
    return 0 === n.length
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsxs)("div", {
                      className: eE.kL,
                      children: [
                          (0, l.jsxs)("div", {
                              className: eE.wx,
                              children: [
                                  (0, l.jsx)(ec.A, { className: eE.TK, children: h.intl.string(f.default.QfMR3A) }),
                                  (0, l.jsx)(o.m, {
                                      text: h.intl.string(h.t.WAI6xu),
                                      children: (0, l.jsx)(c.D, {
                                          className: eE.r,
                                          onClick: s,
                                          role: "button",
                                          "aria-label": h.intl.string(f.default.p0TXL5),
                                          children: (0, l.jsx)(ea.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: eE.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, l.jsx)("div", {
                              className: eE.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, l.jsx)(
                                      ed.N,
                                      {
                                          result: e,
                                          trailing: (0, l.jsx)(I.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: h.intl.string(h.t.OYkgVk),
                                              "aria-label": h.intl.formatToPlainString(f.default.Hevebj, {
                                                  name:
                                                      e.type === U.rD.USER
                                                          ? em.Ay.getName(e.record)
                                                          : (0, eo.m1)(e.record, eA.default, eh.A),
                                              }),
                                              onClick: () =>
                                                  (async function (e) {
                                                      let t = await (0, ef.pk)(e);
                                                      null != t &&
                                                          (await (0, Q.nR)({
                                                              channelIds: [t],
                                                              categoryName: h.intl.string(h.t.OGiMXJ),
                                                              source: "suggestions",
                                                          }));
                                                  })((0, ef.hY)(e)),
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
var e_ = n(906659),
    ej = n(425912),
    ep = n(428784),
    eg = n(648787),
    eI = n(520524);
let eN = new Map([
    [
        n(901123).YY,
        {
            sidebar: {
                header: {
                    Icon: function (e) {
                        let { className: t } = e;
                        return (0, l.jsx)(r.StarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: t,
                            height: 20,
                            width: 20,
                        });
                    },
                    ActionButton: function (e) {
                        let { className: t } = e,
                            n = h.intl.string(f.default.G9fGlP),
                            r = s.useRef(null),
                            i = s.useCallback((e) => {
                                let { closePopout: t } = e;
                                return (0, l.jsx)(s.Suspense, {
                                    fallback: null,
                                    children: (0, l.jsx)(A, {
                                        navId: "favorite-guild-header-add-context",
                                        onClose: t,
                                        onSelect: t,
                                    }),
                                });
                            }, []);
                        return (0, l.jsx)(a.Y, {
                            targetElementRef: r,
                            position: "bottom",
                            align: "left",
                            spacing: 4,
                            renderPopout: i,
                            children: (e, s) => {
                                let { isShown: i } = s;
                                return (0, l.jsx)(o.m, {
                                    text: n,
                                    position: "bottom",
                                    asContainer: !0,
                                    shouldShow: !i,
                                    children: (0, l.jsx)(c.D, {
                                        innerRef: r,
                                        className: t,
                                        "aria-label": n,
                                        ...e,
                                        children: (0, l.jsx)(d.PlusMediumIcon, {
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
                        return (0, l.jsx)(i.W, {
                            "data-menu-migrated-auto": !0,
                            onSelect: void 0,
                            navId: "favorites-header-popout",
                            variant: "fixed",
                            onClose: t,
                            "aria-label": h.intl.string(h.t.HpQykc),
                            children: n,
                        });
                    },
                    openContextMenu: (e) => (0, ep.i)(e, "favorite-guild-header-context"),
                },
                channelList: {
                    Component: function (e) {
                        let t,
                            n,
                            r,
                            { guildChannels: i, shouldShowEmptyState: u, hasNoChannels: a } = (0, D.D)(),
                            { density: o } = (0, y.wR)();
                        return (
                            (t = (0, E.bG)([W.A], () => W.A.isConnected())),
                            (n = (0, E.bG)([J.A], () => J.A.pruneInactiveThreads)),
                            (r = (0, E.bG)([$.Ay], () => $.Ay.getChannelId())),
                            s.useEffect(() => {
                                t &&
                                    n &&
                                    (async function () {
                                        try {
                                            await (0, Q.Nz)();
                                        } catch {
                                            return;
                                        }
                                    })();
                            }, [t, n, r]),
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(K, {}),
                                    u
                                        ? (0, l.jsxs)("div", {
                                              className: e_.XG,
                                              children: [(0, l.jsx)(ex, {}), (0, l.jsx)(eu, {})],
                                          })
                                        : (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: eE._I,
                                                      children: (0, l.jsx)(ex, { withDivider: !a }),
                                                  }),
                                                  (0, l.jsx)(C.i$, {
                                                      ...e,
                                                      guildChannels: i,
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
                        (0, u.L3)(e, async () => {
                            let { default: e } = await Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671));
                            return (t) => (0, l.jsx)(e, { ...t, navId: "favorites-channel-list-context" });
                        });
                    },
                },
            },
            content: {
                EmptyState: function () {
                    let e = (0, E.bG)([_.A], () => _.A.theme);
                    return (0, l.jsxs)("div", {
                        className: M.k,
                        children: [
                            m.Fr && (0, l.jsx)(x.Ay, { keepToastsBelow: !0, children: null }),
                            (0, l.jsx)(v, { theme: e }),
                        ],
                    });
                },
                Header: null,
                SidePanel: null,
            },
        },
    ],
]);
function eR(e) {
    return (0, s.useSyncExternalStore)(eI.c_, () =>
        (function (e) {
            let t = (0, eg.Qp)(e);
            if (null == t) return;
            let n = t.identity.id;
            return eN.get(n) ?? (0, eI._p)(n);
        })(e),
    );
}
