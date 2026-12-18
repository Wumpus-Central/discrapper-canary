var n = s(477900),
    r = s(582128),
    t = s(855986),
    o = s(771871),
    i = s(955475),
    l = s(163328),
    c = s(194261),
    d = s(866665),
    h = s(834730),
    u = s(396055),
    p = s(385703),
    v = s(255006),
    m = s(978138);
let g = { first: i.HashmarkIcon, thread: l.ThreadIcon, private: c.LockIcon };
s.d(
    a,
    {},
    {
        A: function (e) {
            let { mode: a, disabled: s, command: t, onChange: o } = e,
                i = r.useId();
            return (0, n.jsx)("div", {
                className: m.L$,
                role: "radiogroup",
                "aria-label": "How to start this conversation",
                children: (0, v.s4)(t).map((e) => {
                    let r = g[e.value];
                    return (0, n.jsx)(
                        d.m,
                        {
                            text: `${e.desc} Changes only this message.`,
                            children: (0, n.jsxs)("label", {
                                className: m.uK,
                                "data-selected": a === e.value,
                                children: [
                                    (0, n.jsx)("input", {
                                        className: m.hF,
                                        type: "radio",
                                        name: i,
                                        value: e.value,
                                        checked: a === e.value,
                                        disabled: s || e.disabled,
                                        onChange: () => o(e.value),
                                    }),
                                    (0, n.jsx)(r, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                                    (0, n.jsx)(h.E, {
                                        tag: "span",
                                        variant: "body-xs/medium",
                                        color: "none",
                                        children: e.name,
                                    }),
                                ],
                            }),
                        },
                        e.value,
                    );
                }),
            });
        },
        w: function () {
            let e = (0, t.bG)([p.A], () => p.A.getSendMode()),
                a = (0, t.bG)([p.A], () => p.A.getConfig()?.commands?.privateThread);
            return (0, n.jsx)(o.z, {
                label: "Start new conversations",
                description:
                    "The Cap channel is chosen separately. Projects can override this; the composer changes one message.",
                value: e,
                options: (0, v.s4)(a),
                onChange: u.aQ,
            });
        },
    },
);
