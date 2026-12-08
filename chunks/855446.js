var i,
    l = t(477900),
    s = t(582128),
    a = t(503698),
    r = t.n(a),
    o = t(156150),
    c = t(696292),
    u = t(834730),
    d = t(939249),
    A = t(805901),
    h = t(821609),
    m = t(932413),
    g = t(849269),
    C = t(881343),
    x = t(697675),
    f = t(652215),
    p = t(792996),
    E = t(441386);
let I = ["embedded_cover"],
    j = { tension: 800, friction: 24 };
var v =
    (((i = v || {})[(i.THIRTEEN_BY_ELEVEN = 0)] = "THIRTEEN_BY_ELEVEN"),
    (i[(i.SIXTEEN_BY_NINE = 1)] = "SIXTEEN_BY_NINE"),
    i);
function N(e) {
    let { context: n, activityItem: t, onClick: i, aspectRatio: a = 0, animatedDivClass: v, commandOrigin: N } = e,
        {
            onActivityItemSelected: _,
            imageBackground: T,
            activityAction: S,
            labelType: b,
        } = (0, g.Ay)({
            context: n,
            activityItem: t,
            guildId: n.channel.getGuildId() ?? void 0,
            locationObject: {},
            onActivityItemSelected: i,
            assetNames: I,
            commandOrigin: N,
        }),
        [y, O] = s.useState(!1),
        R = s.useCallback(() => {
            O(!0);
        }, [O]),
        D = s.useCallback(() => {
            O(!1);
        }, [O]),
        M = s.useMemo(
            () =>
                (0, l.jsx)("div", {
                    className: E.Gz,
                    children: (0, l.jsx)("div", { className: E.fC, children: (0, l.jsx)(x.A, { labelType: b }) }),
                }),
            [b],
        ),
        P = s.useMemo(() => {
            switch (S) {
                case g.o6.JOIN:
                    return (0, l.jsx)("div", {
                        className: E.m9,
                        children: (0, l.jsx)("div", {
                            className: E.aF,
                            children: (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                color: "text-overlay-light",
                                children: p.intl.string(p.t.VJlc0S),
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
                                children: p.intl.string(p.t["wH/wDO"]),
                            }),
                        }),
                    });
                case g.o6.START:
                default:
                    return null;
            }
        }, [S]);
    return (0, l.jsx)(d.D, {
        onClick: _,
        onFocus: R,
        onBlur: D,
        onMouseEnter: R,
        onMouseLeave: D,
        className: E.XA,
        children: (0, l.jsx)(A.c, {
            config: j,
            from: { value: 0 },
            to: { value: +!!y },
            children: (e) => {
                let { value: n } = e;
                return (0, l.jsx)(h.N, {
                    theme: f.NJ8.DARK,
                    children: (e) =>
                        (0, l.jsx)(m.A, {
                            applicationId: t.application.id,
                            questContent: c.u.ACTIVITY_SUGGESTION,
                            children: (i) =>
                                (0, l.jsxs)(o.animated.div, {
                                    ref: i,
                                    className: r()(e, E.LM, v, { [E.$g]: 0 === a, [E.J3]: 1 === a }),
                                    style: { transform: n.to([0, 1], [1, 1.05]).to((e) => `scale(${e})`) },
                                    children: [
                                        (0, l.jsx)(C.A, {
                                            imageBackground: T,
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
((N.AspectRatio = v), t.d(n, {}, { C: N }));
