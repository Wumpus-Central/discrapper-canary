a.d(i, { default: () => j });
var n = a(477900),
    l = a(582128),
    e = a(404938),
    o = a(834730),
    s = a(192308),
    r = a(47167),
    d = a(769015),
    c = a(514810),
    m = a(855986),
    u = a(826603),
    b = a(551401),
    p = a(71393),
    x = a(576705),
    h = a(652215),
    g = a(146587),
    y = a(48096),
    f = a(96749);
function k(t, i) {
    return (0, n.jsx)(o.E, { tag: "span", variant: "body-md/semibold", color: "text-subtle", children: t }, i);
}
let j = function (t) {
    let i,
        j,
        { channel: v, application: A, onClose: N, transitionState: E } = t,
        _ = (0, c.N)(v),
        C = l.useCallback(
            () => (
                N(),
                (0, s.mM)(async () => {
                    let { default: t } = await Promise.all([a.e(421060), a.e(193154)]).then(a.bind(a, 428185));
                    return (i) => (0, n.jsx)(t, { ...i, channelId: v.id, application: A });
                })
            ),
            [A, v.id, N],
        ),
        S = (0, r.Ay)(v, !0),
        T = v.linkedLobby?.lobby_name,
        w =
            ((i = (0, m.bG)(
                [p.A, x.A],
                () =>
                    v.linkedLobby?.game_organization_id != null &&
                    x.A.can(h.xBc.ADMINISTRATOR, p.A.getGuild(v.guild_id)),
                [v],
            )),
            (0, u.c)(i ? v.guild_id : null),
            (j = (0, b.A)(v.guild_id)),
            i
                ? g.intl.formatToPlainString(y.default.TExcy7, {
                      displayNoun: j,
                      settingsSectionName: g.intl.string(y.default.SwOlOR),
                  })
                : g.intl.string(g.t.PX425m)),
        G = g.intl.string(g.t["W+b0pu"]);
    return (0, n.jsxs)(e.a, {
        transitionState: E,
        "aria-label": G,
        onClose: N,
        title: G,
        actions: [
            { text: g.intl.string(g.t["ETE/oC"]), onClick: N, variant: "secondary" },
            { text: g.intl.string(g.t["W+b0pu"]), onClick: C, variant: "critical-primary" },
        ],
        children: [
            (0, n.jsxs)("div", {
                className: f.Qs,
                children: [
                    (0, n.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: S }),
                    (0, n.jsxs)("div", {
                        className: f.nf,
                        children: [
                            (0, n.jsx)(d.A, { game: A, size: d.M.LARGE }),
                            (0, n.jsxs)("div", {
                                className: f.yu,
                                children: [
                                    (0, n.jsx)(o.E, {
                                        variant: "body-md/normal",
                                        color: "text-subtle",
                                        children:
                                            null != T
                                                ? g.intl.format(g.t.oG5Hfx, {
                                                      chatName: T,
                                                      applicationName: A.name,
                                                      chatHook: k,
                                                      applicationHook: k,
                                                  })
                                                : g.intl.format(g.t.qXNIMd, {
                                                      applicationName: A.name,
                                                      applicationHook: k,
                                                  }),
                                    }),
                                    null != _ &&
                                        (0, n.jsx)(o.E, {
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            children: _,
                                        }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(o.E, { className: f.rf, variant: "body-md/medium", color: "text-subtle", children: w }),
        ],
    });
};
