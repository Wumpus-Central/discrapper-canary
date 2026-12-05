var t = l(477900),
    i = l(582128),
    a = l(503698),
    s = l.n(a),
    r = l(855986),
    c = l(331322),
    o = l(646514),
    u = l(192308),
    d = l(834730),
    h = l(939249),
    g = l(516521),
    m = l(778858),
    A = l(171576),
    p = l(47167),
    j = l(713654),
    f = l(46054),
    x = l(506164),
    N = l(734057),
    b = l(792996),
    C = l(596490),
    I = l(814316);
function E(e) {
    let { guild: n, channelId: a } = e,
        s = (0, r.bG)([N.A], () => N.A.getChannel(a)),
        [g, I] = i.useState(!1),
        E = i.useCallback(() => {
            m.A.nsfwReturnToSafety(n?.id);
        }, [n]),
        _ = i.useCallback(() => {
            m.A.spoilerAgree(a);
        }, [a]),
        y = (0, p.Ay)(s),
        T = null != s ? (0, j.gU)(s) : null,
        S =
            null != s
                ? (0, t.jsxs)(c.B, {
                      direction: "horizontal",
                      align: "center",
                      gap: 4,
                      className: C.$,
                      children: [
                          null != T &&
                              (0, t.jsx)("span", {
                                  className: C.P0,
                                  children: (0, t.jsx)(T, { size: "md", color: o.A.colors.TEXT_DEFAULT }),
                              }),
                          (0, t.jsx)("span", { className: C.HA, children: y }),
                      ],
                  })
                : b.intl.string(b.t["q38/ae"]),
        v = i.useCallback((e) => {
            null != e && I(e.scrollHeight - e.clientHeight > 1);
        }, []),
        k = i.useCallback(() => {
            null != s &&
                null != n &&
                (0, u.mM)(async () => {
                    let { default: e } = await Promise.all([l.e(921903), l.e(608939)]).then(l.bind(l, 181094));
                    return (l) => (0, t.jsx)(e, { ...l, channel: s, guild: n });
                });
        }, [s, n]),
        R =
            s?.topic != null && "" !== s.topic.trim()
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(d.E, {
                              ref: v,
                              variant: "body-md/medium",
                              color: "text-muted",
                              className: C.VA,
                              lineClamp: 3,
                              children: f.A.parseTruncatedTopic(s.topic, !0, { channelId: a }),
                          }),
                          g &&
                              (0, t.jsx)(h.D, {
                                  className: C.zT,
                                  onClick: k,
                                  children: (0, t.jsx)(d.E, {
                                      variant: "body-md/medium",
                                      color: "text-brand",
                                      className: C.ql,
                                      children: b.intl.string(b.t["/QvRak"]),
                                  }),
                              }),
                          (0, t.jsx)("div", { className: C.yF }),
                      ],
                  })
                : null;
    return (0, t.jsx)(x.A, {
        onAgree: _,
        onDisagree: E,
        modalType: A.A5.SPOILER_CHANNEL,
        title: S,
        subtitle: R,
        description: b.intl.string(b.t["08bm2Z"]),
        agreement: b.intl.string(b.t.KmRwcW),
        disagreement: b.intl.string(b.t["/g10LC"]),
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
                (0, t.jsx)(g.Ch, {
                    ref: r,
                    className: I.X,
                    children: (0, t.jsx)("div", {
                        className: s()(a, I.i),
                        children: (0, t.jsx)(E, { guild: n, channelId: l }, l),
                    }),
                })
            );
        },
    },
);
