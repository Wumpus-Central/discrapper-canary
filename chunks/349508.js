t.r(n);
var a = t(477900),
    i = t(582128),
    d = t(837381),
    o = t(855986),
    s = t(866665),
    r = t(862328),
    u = t(67811),
    l = t(442433),
    c = t(941971),
    p = t(900848),
    x = t(771640),
    g = t(366811),
    A = t(385703),
    b = t(582242),
    f = t(206645),
    h = t(930351),
    j = t(655130),
    m = t(452275);
(t(886707),
    t.d(
        n,
        {},
        {
            default: function (e) {
                let { onVisibilityChange: n } = e,
                    C = (0, d.Vd)("cap"),
                    $ = (0, b.A)(),
                    v = (0, o.bG)(f.Hw, f.WO),
                    { needsYou: w, unread: G, running: N } = (0, o.bG)([j.A], () => j.A.getAttention()),
                    { count: S } = (0, h.Rp)(),
                    k = (0, g.A)((e) => "@cap" === e.guildId),
                    [L, y] = i.useState(!1),
                    M = (0, o.bG)([A.A], () => "outdated" === A.A.getConfigState()),
                    W = (0, o.bG)([A.A], () => A.A.isPinned()),
                    _ = $ && (W || k);
                return (i.useEffect(() => (n?.(_), () => n?.(!1)), [n, _]), _)
                    ? (0, a.jsxs)(p.c, {
                          children: [
                              (0, a.jsx)(c.A, { overlay: !0, selected: k, hovered: L, unread: G > 0 }),
                              (0, a.jsx)(s.m, {
                                  text: M
                                      ? "Cap config update needed"
                                      : `Cap \u00B7 ${S} mentions \u00B7 Your turn in ${w} \u00B7 ${N} running`,
                                  position: "right",
                                  children: (0, a.jsx)(r.Q, {
                                      selected: !0,
                                      upperBadge: M ? (0, x.em)() : null,
                                      lowerBadge: S > 0 ? (0, x.wN)(S) : null,
                                      children: (0, a.jsx)("div", {
                                          "data-cap-tour-target": "entry",
                                          children: (0, a.jsx)(u.j, {
                                              ...C,
                                              ariaLabel: M
                                                  ? "Cap config update needed"
                                                  : (function (e) {
                                                        let { guildName: n, mentions: t } = e;
                                                        return 0 === t
                                                            ? ` ${n}`
                                                            : 1 === Math.abs(t)
                                                              ? `${t.toLocaleString("en-US")} mention, ${n}`
                                                              : `${t.toLocaleString("en-US")} mentions, ${n}`;
                                                    })({ guildName: "Cap", mentions: S }),
                                              "aria-selected": k,
                                              to: v,
                                              selected: k || L,
                                              onContextMenu: (e) =>
                                                  (0, l.L3)(e, async () => {
                                                      let { default: e } = await t.e(737144).then(t.bind(t, 663915));
                                                      return () => (0, a.jsx)(e, {});
                                                  }),
                                              onMouseEnter: () => y(!0),
                                              onMouseLeave: () => y(!1),
                                              children: (0, a.jsx)(m.A, { size: "guild" }),
                                          }),
                                      }),
                                  }),
                              }),
                          ],
                      })
                    : null;
            },
        },
    ));
