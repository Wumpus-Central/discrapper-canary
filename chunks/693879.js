var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(834730),
    d = n(140735),
    c = n(773669),
    u = n(574520),
    _ = n(583846),
    E = n(809854),
    A = n(358509);
function f(e) {
    let {
            entry: t,
            inline: n = !1,
            textColor: a,
            textTabularNumbers: l = !0,
            hovered: c = !1,
            scaleFontToUserSetting: u = !1,
        } = e,
        { now: f } = (0, E.e)(c),
        { timestamp: h, a11yTimeStamp: I } = r.useMemo(
            () => ({ timestamp: (0, _.W6)(t, f), a11yTimeStamp: (0, _.U3)(t, f) }),
            [t, f],
        );
    return (0, i.jsxs)(o.E, {
        className: s()(A.$N, { [A.E1]: n }),
        variant: "body-xs/normal",
        tabularNumbers: l,
        color: a,
        scaleFontToUserSetting: u,
        children: [
            (0, i.jsx)(d.A, { tag: "span", role: "timer", children: I }),
            (0, i.jsx)("span", { "aria-hidden": "true", children: h }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { entry: t, textColor: n, hovered: r = !1, scaleFontToUserSetting: a = !1 } = e,
                s = (0, _.Hd)(t),
                E = (0, l.bG)([c.default], () => c.default.locale),
                A = (0, l.bG)([u.A], () => u.A.getMatchingActivity(t)),
                h = A?.timestamps?.start ?? A?.created_at;
            if (null != h)
                return (0, i.jsx)(f, { entry: { start: h }, textColor: n, hovered: r, scaleFontToUserSetting: a });
            if (s) return (0, i.jsx)(f, { entry: t, textColor: n, hovered: r, scaleFontToUserSetting: a });
            let I = (0, _.aJ)(t, E),
                p = (0, _.aJ)(t, E, void 0, { formatSet: _.sg });
            return (0, i.jsxs)(o.E, {
                variant: "body-xs/normal",
                color: n,
                lineClamp: 1,
                scaleFontToUserSetting: a,
                children: [
                    (0, i.jsx)(d.A, { tag: "span", children: p }),
                    (0, i.jsx)("span", { "aria-hidden": "true", children: I }),
                ],
            });
        },
        z: f,
    },
);
