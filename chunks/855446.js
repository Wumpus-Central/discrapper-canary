var i,
    l = t(477900),
    s = t(582128),
    a = t(503698),
    r = t.n(a),
    o = t(575675),
    c = t(696292),
    u = t(834730),
    d = t(939249),
    A = t(805901),
    h = t(821609),
    m = t(932413),
    g = t(849269),
    C = t(881343),
    x = t(697675),
    p = t(652215),
    f = t(146587),
    E = t(441386);
let I = ["embedded_cover"],
    N = { tension: 800, friction: 24 };
var j =
    (((i = j || {})[(i.THIRTEEN_BY_ELEVEN = 0)] = "THIRTEEN_BY_ELEVEN"),
    (i[(i.SIXTEEN_BY_NINE = 1)] = "SIXTEEN_BY_NINE"),
    i);
function v(e) {
    let { context: n, activityItem: t, onClick: i, aspectRatio: a = 0, animatedDivClass: j, commandOrigin: v } = e,
        {
            onActivityItemSelected: _,
            imageBackground: S,
            activityAction: T,
            labelType: O,
        } = (0, g.Ay)({
            context: n,
            activityItem: t,
            guildId: n.channel.getGuildId() ?? void 0,
            locationObject: {},
            onActivityItemSelected: i,
            assetNames: I,
            commandOrigin: v,
        }),
        [b, y] = s.useState(!1),
        R = s.useCallback(() => {
            y(!0);
        }, [y]),
        D = s.useCallback(() => {
            y(!1);
        }, [y]),
        M = s.useMemo(
            () =>
                (0, l.jsx)("div", {
                    className: E.Gz,
                    children: (0, l.jsx)("div", { className: E.fC, children: (0, l.jsx)(x.A, { labelType: O }) }),
                }),
            [O],
        ),
        P = s.useMemo(() => {
            switch (T) {
                case g.o6.JOIN:
                    return (0, l.jsx)("div", {
                        className: E.m9,
                        children: (0, l.jsx)("div", {
                            className: E.aF,
                            children: (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                color: "text-overlay-light",
                                children: f.intl.string(f.t.VJlc0S),
                            }),
                        }),
                    });
                case g.o6.LEAVE:
                    return (0, l.jsx)("div", {
                        className: E.m9,
                        children: (0, l.jsx)("div", {
                            className: r()(E.aF, E.pS),
                            children: (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                color: "text-overlay-light",
                                children: f.intl.string(f.t["wH/wDO"]),
                            }),
                        }),
                    });
                case g.o6.START:
                default:
                    return null;
            }
        }, [T]);
    return (0, l.jsx)(d.D, {
        onClick: _,
        onFocus: R,
        onBlur: D,
        onMouseEnter: R,
        onMouseLeave: D,
        className: E.XA,
        children: (0, l.jsx)(A.c, {
            config: N,
            from: { value: 0 },
            to: { value: +!!b },
            children: (e) => {
                let { value: n } = e;
                return (0, l.jsx)(h.N, {
                    theme: p.NJ8.DARK,
                    children: (e) =>
                        (0, l.jsx)(m.A, {
                            applicationId: t.application.id,
                            questContent: c.u.ACTIVITY_SUGGESTION,
                            children: (i) =>
                                (0, l.jsxs)(o.animated.div, {
                                    ref: i,
                                    className: r()(e, E.LM, j, { [E.$g]: 0 === a, [E.J3]: 1 === a }),
                                    style: { transform: n.to([0, 1], [1, 1.05]).to((e) => `scale(${e})`) },
                                    children: [
                                        (0, l.jsx)(C.A, {
                                            imageBackground: S,
                                            applicationName: t.application.name,
                                            imageClassName: E.jj,
                                            imageNotFoundClassName: E.v_,
                                        }),
                                        M,
                                        P,
                                    ],
                                }),
                        }),
                });
            },
        }),
    });
}
((v.AspectRatio = j), t.d(n, {}, { C: v }));
