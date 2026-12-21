var i = n(477900),
    l = n(582128),
    a = n(991690),
    s = n(855986),
    r = n(765671),
    o = n(628983),
    c = n(144399),
    d = n(240666),
    u = n(343030),
    p = n(11411),
    h = n(378859),
    A = n(269094),
    m = n(206600),
    g = n(130745),
    x = n(267102),
    C = n(51082),
    f = n(46653),
    I = n(488947),
    N = n(806931),
    E = n(970953),
    y = n(146587),
    j = n(649914);
function T(e) {
    let { applicationId: t, channelId: n, guildId: s, overlay: r } = e,
        o = l.useMemo(() => ({ type: a.U.VOICE_CHANNEL, channelId: n, guildId: s }), [n, s]),
        C = (0, I.w)((0, x.Us)()),
        f = (0, m.A)({ applicationId: t, surface: o, hostWindowKey: C });
    switch (((0, d.A)(t, null == C ? o : null), (0, g.A)(n), f.state)) {
        case m.n.Launched:
            if (null != C && f.frame.data.proxyTicketRefreshing) return (0, i.jsx)(h.j, {});
            return null != C
                ? (0, i.jsxs)("div", {
                      className: j.oI,
                      children: [
                          (0, i.jsx)(A.A, { frame: f.frame, application: f.application, className: j.Z7 }),
                          r,
                          (0, i.jsx)(c.A, { frameId: f.frame.id }),
                      ],
                  })
                : (0, i.jsx)(p.A, {
                      frameId: f.frame.id,
                      level: u.A.WithinCallContent,
                      className: j.Z7,
                      overlay: (0, i.jsxs)(i.Fragment, { children: [r, (0, i.jsx)(c.A, { frameId: f.frame.id })] }),
                  });
        case m.n.RenderingElsewhere:
            return (0, i.jsx)(h.A, { description: y.intl.string(y.t["2KIDX+"]) });
        case m.n.NoApplication:
            return (0, i.jsx)(h.A, { description: y.intl.string(E.default.TQptZV) });
        case m.n.DoesNotSupportSurface:
            return (0, i.jsx)(h.A, { description: y.intl.string(E.default["13FYwI"]) });
        case m.n.Error:
            return (0, i.jsx)(h.A, { heading: y.intl.string(y.t.VquUff), error: y.intl.string(y.t["Sd9D/R"]) });
        case m.n.AwaitingLaunch:
        case m.n.Loading:
            return (0, i.jsx)(h.j, {});
        default:
            return null;
    }
}
n.d(
    t,
    {},
    {
        A: function (e) {
            var t, n;
            let l,
                a,
                { applicationId: c, channelId: d, guildId: u, renderPipOverlay: p } = e,
                h =
                    ((t = (0, s.bG)([o.A], () => o.A.getParticipants(d), [d])),
                    (n = f.default.getId()),
                    null !=
                    (a =
                        (l = t.filter((e) => e.type !== N.lp.ACTIVITY && e.user?.id !== n && (0, C.Ay)(e))).find(
                            (e) => e.type === N.lp.STREAM,
                        ) ?? l[0])
                        ? [a]
                        : []),
                { ref: A, width: m, height: g } = (0, r.Ay)(),
                x = h.length > 0 && null != m && null != g ? p?.(h, { width: m, height: g }) : null;
            return (0, i.jsx)("div", {
                className: j.MT,
                children: (0, i.jsx)("div", {
                    ref: A,
                    className: j.dw,
                    children: (0, i.jsx)(T, { applicationId: c, channelId: d, guildId: u, overlay: x }),
                }),
            });
        },
    },
);
