var n = t(582128),
    a = t(855986),
    r = t(513425),
    i = t(540665),
    s = t(569319),
    u = t(285411),
    o = t(805330),
    d = t(258576),
    c = t(792996);
t.d(
    l,
    {},
    {
        L: function (e, l) {
            let { id: t, status: s, error: u } = l,
                f = (0, a.bG)([i.Ay], () => "open" === i.Ay.getConnState(e), [e]),
                m = (0, a.bG)([r.A], () => !r.A.isThinking(e) && !r.A.isCompacting(e), [e]),
                [h, g] = n.useState(null),
                p = n.useCallback(() => g({ frame: l, ok: (0, o.yR)(e, t) }), [l, e, t]),
                v = h?.frame === l ? h : null,
                x = v?.ok === !0 && f;
            if ("undone" === s) return null;
            if ("reverted" === s)
                return {
                    label: c.intl.string(d.default.uQRAzS),
                    body: c.intl.string(d.default["24OcbD"]),
                    note: null,
                    action: null,
                };
            let b = "failed" === u || v?.ok === !1;
            return {
                label: c.intl.string(d.default.iBrh0c),
                body: c.intl.string(d.default.sRY8wn),
                note: "busy" === u ? c.intl.string(d.default.QoixaY) : b ? c.intl.string(d.default["9fvHNe"]) : null,
                action:
                    "expired" === s
                        ? null
                        : {
                              text: c.intl.string("active" === s ? d.default["7q2YyD"] : d.default.FzX9h8),
                              confirm: "committed" === s,
                              disabled: !f || x || ("committed" === s && !m),
                              onPress: p,
                          },
            };
        },
        Q: function (e) {
            let l = (0, a.bG)([u.A], () => u.A.getSmartContext(e), [e]),
                t = n.useCallback((l) => (0, o.VF)(e, l), [e]);
            return (0, s.V)(l, t);
        },
    },
);
