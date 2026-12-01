n.d(t, { A: () => en });
var i = n(477900),
    l = n(582128),
    s = n(38021),
    r = n(338965),
    a = n(796637),
    o = n(117600);
n(321073);
var d = n(855986),
    c = n(662090),
    u = n(280157),
    h = n(513520),
    m = n(134460),
    g = n(151054),
    A = n(404885),
    f = n(812020),
    p = n(734057),
    C = n(462617),
    E = n(507696);
function x(e) {
    return e.channelId;
}
function N(e) {
    return p.A.getDMFromUserId(e.otherUserId);
}
function I() {
    let e = (function () {
        let e,
            t,
            n = (0, C.A)(),
            { results: i } = (0, g.R)({ channelFilter: n, includeFrecency: !1 }),
            s =
                (l.useEffect(() => {
                    (0, h.I)();
                }, []),
                (e = (0, d.bG)([m.A], () => m.A.getChannelAffinities())),
                l.useMemo(() => e.slice().sort((e, t) => t.score - e.score), [e])),
            r =
                (l.useEffect(() => {
                    (0, A.u)();
                }, []),
                (t = (0, d.bG)([f.A], () => f.A.getUserAffinitiesMap())),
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
                l = { affinities: s, getChannelId: x, index: 0 },
                a = { affinities: r, getChannelId: N, index: 0 },
                d = 0;
            function h(e) {
                for (; e.index < e.affinities.length;) {
                    let i = e.affinities[e.index];
                    if ((e.index++, null == i)) continue;
                    let l = e.getChannelId(i);
                    if (null == l) continue;
                    let s = (0, u.A)(l);
                    if (!(null == s || !(0, E.N)(s) || t.has(s.record.id)) && n(s, !1)) return s;
                }
                return null;
            }
            for (; e.length < 4;) {
                let n = e.length % 2 == 0,
                    s = h(n ? l : a);
                if (
                    (null == s && (s = h(n ? a : l)),
                    null == s &&
                        (s = (function () {
                            for (; d < i.length;) {
                                let e = i[d];
                                if ((d++, !(null == e || e.type === c.rD.HEADER || t.has(e.record.id)))) return e;
                            }
                            return null;
                        })()),
                    null == s)
                )
                    break;
                (t.add(s.record.id), e.push(s));
            }
            return e.length > 0 ? e : o.E9;
        }, [s, n, 4, i, r]);
    })();
    return (
        l.useLayoutEffect(() => {
            (0, o.CU)(e);
        }, [e]),
        null
    );
}
let S = l.memo(function () {
    let { isEligible: e, isSelected: t } = (0, o.lK)(),
        n = l.useRef(!1);
    return (l.useLayoutEffect(() => {
        if (t) {
            n.current = !0;
            return;
        }
        (n.current || !e) && ((n.current = !1), (0, o.CU)(o.E9));
    }, [e, t]),
    t)
        ? (0, i.jsx)(I, {})
        : null;
});
var _ = n(225123),
    b = n(309010),
    j = n(181079),
    v = n(794412),
    G = n(834730),
    y = n(276293),
    R = n(646514),
    M = n(983851),
    T = n(534890),
    L = n(331322),
    U = n(534514),
    D = n(17839),
    O = n(714572),
    P = n(792996),
    w = n(27948);
function V() {
    let e = l.useCallback(() => {
        (0, D.A)({ source: "favorites_empty_sidebar" });
    }, []);
    return (0, i.jsx)(G.E, {
        variant: "body-sm/medium",
        color: "text-muted",
        children: P.intl.format(O.default.LyZZLX, { onClick: e }),
    });
}
function H() {
    return (0, i.jsxs)("div", {
        className: w.v0,
        "aria-hidden": "true",
        children: [
            (0, i.jsxs)("div", {
                className: w._f,
                children: [
                    (0, i.jsx)(y.TextIcon, { size: "xs", color: R.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: w.D_ }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: w._f,
                children: [
                    (0, i.jsx)(M.VoiceNormalIcon, { size: "xs", color: R.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: w.VG }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: w._f,
                children: [
                    (0, i.jsx)(T.ChatIcon, { size: "xs", color: R.A.colors.ICON_MUTED }),
                    (0, i.jsx)("div", { className: w.D_ }),
                ],
            }),
        ],
    });
}
function k() {
    let e = (0, o.fj)();
    return (0, i.jsxs)(L.B, {
        gap: 8,
        children: [
            e ? (0, i.jsx)("div", { className: w.yF }) : null,
            (0, i.jsxs)(L.B, {
                gap: 8,
                padding: { top: 16, right: 16, bottom: 0, left: 16 },
                fullWidth: !1,
                children: [
                    (0, i.jsx)(U.D, { variant: "heading-sm/semibold", children: P.intl.string(O.default["1n0TGE"]) }),
                    (0, i.jsx)(V, {}),
                ],
            }),
            e
                ? null
                : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("div", { className: w.yF }), (0, i.jsx)(H, {})] }),
        ],
    });
}
var B = n(866665),
    F = n(939249),
    W = n(789645),
    z = n(821609),
    K = n(47167),
    Y = n(485947),
    X = n(61916),
    q = n(223863),
    J = n(994500),
    $ = n(287809),
    Z = n(427262),
    Q = n(487470);
function ee(e) {
    let { withDivider: t = !1 } = e,
        n = (0, o.Z0)(),
        l = (0, o.aj)();
    return 0 === n.length
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsxs)("div", {
                      className: Q.kL,
                      children: [
                          (0, i.jsxs)("div", {
                              className: Q.wx,
                              children: [
                                  (0, i.jsx)(Y.A, { className: Q.TK, children: P.intl.string(O.default.oHWnLy) }),
                                  (0, i.jsx)(B.m, {
                                      text: P.intl.string(P.t.WAI6xu),
                                      children: (0, i.jsx)(F.D, {
                                          className: Q.r,
                                          onClick: l,
                                          role: "button",
                                          "aria-label": P.intl.string(O.default.F3dWTe),
                                          children: (0, i.jsx)(W.XSmallIcon, {
                                              size: "xs",
                                              color: "currentColor",
                                              className: Q.CB,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                          (0, i.jsx)("div", {
                              className: Q.p_,
                              role: "list",
                              children: n.map((e, t) =>
                                  (0, i.jsx)(
                                      X.N,
                                      {
                                          result: e,
                                          trailing: (0, i.jsx)(z.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: P.intl.string(P.t.OYkgVk),
                                              "aria-label": P.intl.formatToPlainString(O.default.Hevebj, {
                                                  name:
                                                      e.type === c.rD.USER
                                                          ? Z.Ay.getName(e.record)
                                                          : (0, K.m1)(e.record, $.default, J.A),
                                              }),
                                              onClick: () =>
                                                  (async function (e) {
                                                      let t = await (0, q.pk)(e);
                                                      null != t &&
                                                          (await (0, v.nR)({
                                                              channelIds: [t],
                                                              categoryName: P.intl.string(P.t.OGiMXJ),
                                                              source: "suggestions",
                                                          }));
                                                  })((0, q.hY)(e)),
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
                  t ? (0, i.jsx)("div", { className: w.yF }) : null,
              ],
          });
}
var et = n(906659);
function en(e) {
    let t,
        n,
        o,
        { guildChannels: c, shouldShowEmptyState: u, hasNoChannels: h } = (0, a.D)(),
        { density: m } = (0, s.wR)();
    return (
        (t = (0, d.bG)([_.A], () => _.A.isConnected())),
        (n = (0, d.bG)([j.A], () => j.A.pruneInactiveThreads)),
        (o = (0, d.bG)([b.Ay], () => b.Ay.getChannelId())),
        l.useEffect(() => {
            t &&
                n &&
                (async function () {
                    try {
                        await (0, v.Nz)();
                    } catch {
                        return;
                    }
                })();
        }, [t, n, o]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(S, {}),
                u
                    ? (0, i.jsxs)("div", { className: et.XG, children: [(0, i.jsx)(ee, {}), (0, i.jsx)(k, {})] })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", { className: Q._I, children: (0, i.jsx)(ee, { withDivider: !h }) }),
                              (0, i.jsx)(r.i, {
                                  ...e,
                                  guildChannels: c,
                                  guildChannelsVersion: 0,
                                  withGuildIcon: !1,
                                  density: m,
                              }),
                          ],
                      }),
            ],
        })
    );
}
