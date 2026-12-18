var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(265872),
    l = r(165862),
    s = r(477782),
    c = r(866665),
    d = r(43990),
    u = r(955475),
    p = r(47167),
    _ = r(734057),
    h = r(576705),
    m = r(994500),
    g = r(287809),
    f = r(385703),
    v = r(539233),
    x = r(457978),
    y = r(586335);
function b() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _.A,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : h.A,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : f.A.getChannels();
    return r.flatMap((r) => {
        let { channelId: n } = r,
            a = e.getChannel(n);
        return null != a && (0, x.W)(a, t) ? [a] : [];
    });
}
r.d(
    t,
    {},
    {
        Ay: function (e) {
            let { channels: t, channel: r, onChange: i, disabled: _ } = e,
                h = a.useRef(null),
                f = (0, p.Ay)(r),
                x = `Channel: #${f}`;
            return (0, n.jsx)(o.Y, {
                targetElementRef: h,
                position: "bottom",
                align: "left",
                renderPopout: (e) => {
                    let { closePopout: a } = e;
                    return (0, n.jsxs)(l.W, {
                        navId: "cap-channel-picker",
                        "aria-label": "Choose a Cap channel",
                        onClose: a,
                        onSelect: void 0,
                        children: [
                            t.map((e) =>
                                (0, n.jsx)(
                                    s.iD,
                                    {
                                        id: `cap-channel-${e.id}`,
                                        group: "cap-channel",
                                        label: `#${(0, p.m1)(e, g.default, m.A)}`,
                                        checked: e.id === r.id,
                                        action: () => {
                                            (i(e.id), a());
                                        },
                                    },
                                    e.id,
                                ),
                            ),
                            (0, n.jsx)(s.Dr, {
                                id: "cap-add-channel",
                                label: "Add channel\u2026",
                                action: () => {
                                    (a(), (0, y.A)(i));
                                },
                            }),
                        ],
                    });
                },
                children: (e, t) => {
                    let { onClick: a } = e,
                        { isShown: i } = t;
                    return (0, n.jsx)("div", {
                        ref: h,
                        children: (0, n.jsx)(v.Ay, {
                            channel: r,
                            children: (0, n.jsx)(c.m, {
                                text: "Choose destination channel",
                                children: (0, n.jsx)(d.$, {
                                    text: x,
                                    "aria-label": x,
                                    variant: "secondary",
                                    size: "sm",
                                    icon: u.HashmarkIcon,
                                    disabled: _,
                                    "aria-haspopup": "menu",
                                    "aria-expanded": i,
                                    onClick: a,
                                }),
                            }),
                        }),
                    });
                },
            });
        },
        bi: b,
        gs: function (e, t, r) {
            return (
                e.find((e) => {
                    let { id: r } = e;
                    return r === t;
                }) ??
                e.find((e) => {
                    let { id: t } = e;
                    return t === r;
                }) ??
                e[0]
            );
        },
        sK: function () {
            return (0, i.yK)([_.A, h.A, f.A], () => b(_.A, h.A, f.A.getChannels()));
        },
    },
);
