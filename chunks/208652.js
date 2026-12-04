e.d(s, { default: () => g });
var i = e(477900);
e(582128);
var n = e(613412),
    l = e(512750),
    a = e(139286),
    r = e(855986),
    o = e(404938),
    c = e(939249),
    d = e(834730),
    u = e(866665),
    m = e(885574),
    x = e(95362),
    p = e(498642),
    h = e(682163),
    j = e(792996),
    b = e(599127);
function f(t) {
    let { guild: s, onClick: e } = t,
        n = (0, r.bG)([p.A], () => p.A.getMemberCount(s.id));
    return (0, i.jsxs)(c.D, {
        className: b._S,
        onClick: e,
        children: [
            (0, i.jsx)(h.Ay, { className: b.$f, guild: s, size: h.Ay.Sizes.MEDIUM, active: !0 }),
            (0, i.jsxs)("div", {
                className: b.OA,
                children: [
                    (0, i.jsx)(d.E, {
                        className: b.J5,
                        variant: "body-md/medium",
                        color: "text-subtle",
                        children: s.name,
                    }),
                    null != n &&
                        (0, i.jsx)(d.E, {
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: j.intl.formatToPlainString(j.t.zRl6XR, { count: n }),
                        }),
                ],
            }),
        ],
    });
}
function A(t) {
    let {
        title: s,
        subtitle: e,
        listLabel: n,
        listLabelTooltip: l,
        guilds: a,
        onSelectGuild: r,
        onClose: c,
        transitionState: p,
        returnRef: h,
    } = t;
    return (0, i.jsxs)(o.a, {
        transitionState: p,
        onClose: async function () {
            await c();
        },
        title: s,
        subtitle: e,
        actions: [],
        returnRef: h,
        children: [
            null != n &&
                (0, i.jsxs)("div", {
                    className: b.RO,
                    children: [
                        (0, i.jsx)(d.E, { variant: "body-sm/semibold", children: n }),
                        null != l &&
                            (0, i.jsx)(u.m, {
                                position: "top",
                                text: l,
                                children: (0, i.jsx)(m.CircleInformationIcon, { size: "xs", className: b.G }),
                            }),
                    ],
                }),
            (0, i.jsx)(x.Ip, {
                className: b.OW,
                children: a.map((t) => (0, i.jsx)(f, { guild: t, onClick: () => r(t) }, t.id)),
            }),
        ],
    });
}
var C = e(828162);
function g(t) {
    let { guilds: s, analyticsLocation: e, onClose: r, transitionState: o, returnRef: c } = t;
    return (
        (0, a.A)({
            type: n.ImpressionTypes.MODAL,
            name: n.ImpressionNames.GUILD_TAG_CREATE_GUILD_SELECT,
            properties: { guild_count: s.length, location_stack: [e] },
        }),
        (0, i.jsx)(A, {
            transitionState: o,
            onClose: r,
            returnRef: c,
            title: j.intl.string(j.t.xO5QzM),
            subtitle: j.intl.string(j.t["h+7Yx3"]),
            guilds: s,
            onSelectGuild: async (t) => {
                (await r(), (0, C.A)(t.id, e, l.SL));
            },
        })
    );
}
