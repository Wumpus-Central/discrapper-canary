var n,
    a = r(477900),
    i = r(582128),
    o = r(311283),
    l = r(855986),
    s = r(442433),
    c = r(378570),
    d = r(396055),
    u = r(385703),
    p = r(522847),
    _ = r(665043),
    h = r(269082),
    m = r(986188),
    g = r(401137),
    f = r(137193),
    v = r(149432);
let x = [],
    y = i.createContext(null);
r.d(
    t,
    {},
    {
        Ok: y,
        Rr: function (e) {
            return "ContextMenu" === e.key || ("F10" === e.key && e.shiftKey);
        },
        Z9: function () {
            return (n || (n = r.t(i, 2))).useContext(y)?.threadId;
        },
        df: function (e) {
            let { threadId: t, links: r, getLinks: n, children: s } = e,
                c = (0, o.A)(),
                m = (0, l.bG)([u.A], () => (null == n ? (r ?? u.A.getThreadDetails(t)?.links) : void 0), [t, r, n]),
                g = (0, l.bG)([u.A], () => u.A.getThreadDetails(t)?.trackedPullRequests, [t]),
                f = i.useMemo(
                    () => ({
                        threadId: t,
                        get links() {
                            return n?.() ?? m;
                        },
                        trackedPullRequests: g,
                        shift: c,
                        remove: (e, a) => {
                            let i = (0, p.qy)(n?.() ?? r ?? u.A.getThreadDetails(t)?.links ?? [], e, a).map(h.SB);
                            for (let r of 0 === i.length ? [a ?? (0, _.Jr)(e)] : i) (0, d.SV)(t, r, !0);
                        },
                    }),
                    [t, r, n, m, g, c],
                );
            return (0, a.jsx)(y.Provider, { value: f, children: s });
        },
        rv: function (e, t) {
            let r = i.useContext(y);
            return null == r
                ? void 0
                : (n) => {
                      (n.preventDefault(),
                          n.stopPropagation(),
                          (0, s.L3)(n, () =>
                              Promise.resolve(() => (0, a.jsx)(f.E, { ...r, url: e, linkKey: t, onClose: s.Z_ })),
                          ));
                  };
        },
        sM: function (e, t) {
            let r = i.useContext(y),
                n = r?.links ?? x;
            (0, v.c)(n);
            let a = (0, m.Zb)(n, e, t),
                o = (0, g.mg)(a, r?.threadId, r?.trackedPullRequests, m.sU),
                l = o?.channelId ?? r?.threadId;
            if (null != r)
                return o?.messageId == null || null == l
                    ? {
                          href: void 0,
                          onClick(e) {
                              (e.preventDefault(), e.stopPropagation());
                          },
                      }
                    : {
                          href: `/channels/@cap/${l}/${o.messageId}`,
                          onClick(e) {
                              (e.stopPropagation(),
                                  0 !== e.button ||
                                      e.metaKey ||
                                      e.ctrlKey ||
                                      e.shiftKey ||
                                      e.altKey ||
                                      (e.preventDefault(), (0, c.ci)(l, o.messageId)));
                          },
                      };
        },
    },
);
