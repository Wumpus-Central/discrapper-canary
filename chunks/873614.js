var t = l(477900),
    i = l(582128),
    a = l(503698),
    r = l.n(a),
    s = l(855986),
    c = l(331322),
    o = l(646514),
    u = l(192308),
    d = l(834730),
    h = l(939249),
    g = l(516521),
    A = l(778858),
    m = l(171576),
    p = l(47167),
    x = l(713654),
    j = l(46054),
    f = l(506164),
    N = l(734057),
    C = l(146587),
    b = l(596490),
    I = l(814316);
function E(e) {
    let { guild: n, channelId: a } = e,
        r = (0, s.bG)([N.A], () => N.A.getChannel(a)),
        [g, I] = i.useState(!1),
        E = i.useCallback(() => {
            A.A.nsfwReturnToSafety(n?.id);
        }, [n]),
        y = i.useCallback(() => {
            A.A.spoilerAgree(a);
        }, [a]),
        T = (0, p.Ay)(r),
        _ = null != r ? (0, x.gU)(r) : null,
        v =
            null != r
                ? (0, t.jsxs)(c.B, {
                      direction: "horizontal",
                      align: "center",
                      gap: 4,
                      className: b.$,
                      children: [
                          null != _ &&
                              (0, t.jsx)("span", {
                                  className: b.P0,
                                  children: (0, t.jsx)(_, { size: "md", color: o.A.colors.TEXT_DEFAULT }),
                              }),
                          (0, t.jsx)("span", { className: b.HA, children: T }),
                      ],
                  })
                : C.intl.string(C.t["q38/ae"]),
        S = i.useCallback((e) => {
            null != e && I(e.scrollHeight - e.clientHeight > 1);
        }, []),
        k = i.useCallback(() => {
            null != r &&
                null != n &&
                (0, u.mM)(async () => {
                    let { default: e } = await Promise.all([l.e(921903), l.e(608939)]).then(l.bind(l, 181094));
                    return (l) => (0, t.jsx)(e, { ...l, channel: r, guild: n });
                });
        }, [r, n]),
        R =
            r?.topic != null && "" !== r.topic.trim()
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(d.E, {
                              ref: S,
                              variant: "body-md/medium",
                              color: "text-muted",
                              className: b.VA,
                              lineClamp: 3,
                              children: j.A.parseTruncatedTopic(r.topic, !0, { channelId: a }),
                          }),
                          g &&
                              (0, t.jsx)(h.D, {
                                  className: b.zT,
                                  onClick: k,
                                  children: (0, t.jsx)(d.E, {
                                      variant: "body-md/medium",
                                      color: "text-brand",
                                      className: b.ql,
                                      children: C.intl.string(C.t["/QvRak"]),
                                  }),
                              }),
                          (0, t.jsx)("div", { className: b.yF }),
                      ],
                  })
                : null;
    return (0, t.jsx)(f.A, {
        onAgree: y,
        onDisagree: E,
        modalType: m.A5.SPOILER_CHANNEL,
        title: v,
        subtitle: R,
        description: C.intl.string(C.t["08bm2Z"]),
        agreement: C.intl.string(C.t.KmRwcW),
        disagreement: C.intl.string(C.t["/g10LC"]),
        guildId: n?.id,
        channelId: a,
    });
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { guild: n, channelId: l, className: a } = e,
                s = i.useRef(null);
            return (
                i.useEffect(() => {
                    let { current: e } = s;
                    e?.scrollToBottom();
                }, []),
                (0, t.jsx)(g.Ch, {
                    ref: s,
                    className: I.X,
                    children: (0, t.jsx)("div", {
                        className: r()(a, I.i),
                        children: (0, t.jsx)(E, { guild: n, channelId: l }, l),
                    }),
                })
            );
        },
    },
);
