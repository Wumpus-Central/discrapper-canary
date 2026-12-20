t.d(e, { default: () => y });
var l = t(477900),
    n = t(582128),
    i = t(617020),
    s = t(331322),
    r = t(683071),
    d = t(834730),
    u = t(559106),
    o = t(771871),
    c = t(452027),
    m = t(146587),
    b = t(670359);
function g(a) {
    let { groupName: e, option: t, checked: i, disabled: s, onChange: r } = a,
        c = n.useRef(null),
        m = n.useId(),
        g = `${m}-name`,
        h = `${m}-desc`;
    return (0, l.jsx)(u.vN, {
        focusTarget: c,
        ringTarget: c,
        within: !0,
        children: (0, l.jsxs)("label", {
            ref: c,
            className: b.uK,
            "data-selected": i || void 0,
            "data-disabled": s || void 0,
            children: [
                (0, l.jsx)("input", {
                    type: "radio",
                    className: b.hF,
                    name: e,
                    value: t.value,
                    checked: i,
                    disabled: s,
                    "aria-labelledby": g,
                    "aria-describedby": h,
                    onChange: () => r(t.value),
                }),
                (0, l.jsx)("span", { className: b.q3, children: (0, l.jsx)(o.T, { disabled: s, checked: i }) }),
                (0, l.jsxs)("span", {
                    className: b.Qq,
                    children: [
                        (0, l.jsx)(d.E, {
                            id: g,
                            tag: "span",
                            variant: "body-md/normal",
                            color: "text-strong",
                            children: t.name,
                        }),
                        (0, l.jsx)(d.E, {
                            id: h,
                            tag: "span",
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: t.desc,
                        }),
                    ],
                }),
            ],
        }),
    });
}
function h(a) {
    let { options: e, value: t, onChange: i, disabled: s } = a,
        r = n.useId();
    return (0, l.jsx)(c.D, {
        role: "radiogroup",
        label: m.intl.string(m.t["5XnRQ+"]),
        hideLabel: !0,
        disabled: s,
        children: (0, l.jsx)("div", {
            className: b.fF,
            children: e.map((a) =>
                (0, l.jsx)(
                    g,
                    { groupName: r, option: a, checked: a.value === t, disabled: s || a.disabled, onChange: i },
                    a.value,
                ),
            ),
        }),
    });
}
var f = t(413439),
    p = t(124147);
function v(a) {
    let e = m.intl.formatToPlainString(m.t["k2UNz+"], { days: a.durationDays });
    return a.available
        ? {
              value: a.durationDays,
              name: e,
              desc: m.intl.formatToPlainString(f.default.J2lLBg, { resumeDate: a.resumeDate }),
              disabled: !1,
          }
        : { value: a.durationDays, name: e, desc: m.intl.string(f.default["jZHMP/"]), disabled: !0 };
}
function y(a) {
    let e,
        {
            transitionState: t,
            onClose: u,
            durationOptions: o,
            availableUntilDate: c,
            lastPauseUntilDate: b,
            learnMoreUrl: g,
            onPause: y,
        } = a,
        [x, j] = n.useState(null),
        [D, k] = n.useState(!1),
        [C, N] = n.useState(!1),
        T = n.useRef(!1),
        E =
            ((e = o.filter((a) => a.available)),
            null == x ? (e[0] ?? null) : (e.find((a) => a.durationDays === x) ?? null));
    return (0, l.jsx)(i.k, {
        transitionState: t,
        onClose: u,
        dismissable: !D,
        gradientColor: "nitro-pink",
        graphic: { type: "image", src: p.A, aspectRatio: "6/4" },
        title: m.intl.string(f.default.HxH8gc),
        subtitle: m.intl.string(f.default["/+NUgG"]),
        actions: [
            { variant: "secondary", text: m.intl.string(m.t["ETE/oC"]), onClick: u, disabled: D },
            {
                variant: "primary",
                text: m.intl.string(f.default.puDUdO),
                onClick: async function () {
                    if (null != E && !T.current) {
                        ((T.current = !0), k(!0), N(!1));
                        try {
                            (await y(E.durationDays), u());
                        } catch {
                            ((T.current = !1), k(!1), N(!0));
                        }
                    }
                },
                loading: D,
                disabled: null == E,
            },
        ],
        children: (0, l.jsxs)(s.B, {
            gap: 16,
            children: [
                C
                    ? (0, l.jsx)(r.w, { type: "critical", role: "alert", message: m.intl.string(f.default.XBi8lv) })
                    : null,
                (0, l.jsx)(h, { options: o.map(v), value: E?.durationDays ?? null, onChange: j, disabled: D }),
                (0, l.jsx)(d.E, {
                    variant: "body-sm/normal",
                    children: m.intl.format(f.default["q/U8eC"], {
                        endDate: c,
                        resumeDate: (
                            E ??
                            o.find((a) => a.durationDays === x) ??
                            o.find((a) => a.available) ??
                            o.reduce((a, e) => (e.durationDays < a.durationDays ? e : a))
                        ).resumeDate,
                        helpdeskArticle: g,
                    }),
                }),
                null != b
                    ? (0, l.jsx)(d.E, {
                          variant: "body-sm/normal",
                          children: m.intl.format(f.default["bTe++m"], { resetDate: b }),
                      })
                    : null,
            ],
        }),
    });
}
