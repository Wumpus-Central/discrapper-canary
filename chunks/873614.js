var t = l(477900),
    i = l(582128),
    a = l(503698),
    s = l.n(a),
    r = l(855986),
    c = l(331322),
    d = l(646514),
    u = l(192308),
    o = l(834730),
    h = l(939249),
    m = l(516521),
    A = l(778858),
    g = l(171576),
    x = l(47167),
    p = l(713654),
    j = l(46054),
    N = l(506164),
    f = l(734057),
    I = l(146587),
    C = l(596490),
    b = l(814316);
function y(e) {
    let { guild: n, channelId: a } = e,
        s = (0, r.bG)([f.A], () => f.A.getChannel(a)),
        [m, b] = i.useState(!1),
        y = i.useCallback(() => {
            A.A.nsfwReturnToSafety(n?.id);
        }, [n]),
        E = i.useCallback(() => {
            A.A.spoilerAgree(a);
        }, [a]),
        _ = (0, x.Ay)(s),
        S = null != s ? (0, p.gU)(s) : null,
        v =
            null != s
                ? (0, t.jsxs)(c.B, {
                      direction: "horizontal",
                      align: "center",
                      gap: 4,
                      className: C.$,
                      children: [
                          null != S &&
                              (0, t.jsx)("span", {
                                  className: C.P0,
                                  children: (0, t.jsx)(S, { size: "md", color: d.A.colors.TEXT_DEFAULT }),
                              }),
                          (0, t.jsx)("span", { className: C.HA, children: _ }),
                      ],
                  })
                : I.intl.string(I.t["q38/ae"]),
        T = i.useCallback((e) => {
            null != e && b(e.scrollHeight - e.clientHeight > 1);
        }, []),
        k = i.useCallback(() => {
            null != s &&
                null != n &&
                (0, u.mM)(async () => {
                    let { default: e } = await Promise.all([l.e(921903), l.e(608939)]).then(l.bind(l, 181094));
                    return (l) => (0, t.jsx)(e, { ...l, channel: s, guild: n });
                });
        }, [s, n]),
        G =
            s?.topic != null && "" !== s.topic.trim()
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(o.E, {
                              ref: T,
                              variant: "body-md/medium",
                              color: "text-muted",
                              className: C.VA,
                              lineClamp: 3,
                              children: j.A.parseTruncatedTopic(s.topic, !0, { channelId: a }),
                          }),
                          m &&
                              (0, t.jsx)(h.D, {
                                  className: C.zT,
                                  onClick: k,
                                  children: (0, t.jsx)(o.E, {
                                      variant: "body-md/medium",
                                      color: "text-brand",
                                      className: C.ql,
                                      children: I.intl.string(I.t["/QvRak"]),
                                  }),
                              }),
                          (0, t.jsx)("div", { className: C.yF }),
                      ],
                  })
                : null;
    return (0, t.jsx)(N.A, {
        onAgree: E,
        onDisagree: y,
        modalType: g.A5.SPOILER_CHANNEL,
        title: v,
        subtitle: G,
        description: I.intl.string(I.t["08bm2Z"]),
        agreement: I.intl.string(I.t.KmRwcW),
        disagreement: I.intl.string(I.t["/g10LC"]),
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
                r = i.useRef(null);
            return (
                i.useEffect(() => {
                    let { current: e } = r;
                    e?.scrollToBottom();
                }, []),
                (0, t.jsx)(m.Ch, {
                    ref: r,
                    className: b.X,
                    children: (0, t.jsx)("div", {
                        className: s()(a, b.i),
                        children: (0, t.jsx)(y, { guild: n, channelId: l }, l),
                    }),
                })
            );
        },
    },
);
