n.d(t, { z: () => h, T: () => I });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(189367),
    o = n(559106),
    d = n(452027),
    u = n(834730),
    c = n(561802);
function _(e) {
    let { disabled: t, isSelected: n } = e,
        [a, l] = (0, r.useState)(void 0),
        o = (0, r.useRef)(!1);
    return (
        (0, r.useEffect)(() => {
            if (!o.current) {
                o.current = !0;
                return;
            }
            l(n ? "animateIn" : "animateOut");
        }, [n]),
        (0, i.jsx)("div", {
            className: s()([c.standaloneRadioIndicator, "string" == typeof a && c[a]]),
            "data-selected": n,
            "data-disabled": t,
            children: (0, i.jsx)(E, {}),
        })
    );
}
function E() {
    return (0, i.jsxs)("svg", {
        "aria-hidden": "true",
        focusable: "false",
        className: c.radioIndicator,
        width: 20,
        height: 20,
        viewBox: "0 0 40 40",
        fill: "none",
        shapeRendering: "geometricPrecision",
        children: [
            (0, i.jsx)("circle", { cx: 20, cy: 20, r: 20, className: c.outerRadioBase }),
            (0, i.jsx)("circle", { cx: 20, cy: 20, r: 20, className: c.outerRadioFill }),
            (0, i.jsx)("circle", { cx: 20, cy: 20, r: 8, className: c.innerDotRadio }),
        ],
    });
}
function f(e) {
    let { desc: t, disabled: n, leadingIcon: a, name: d, value: _, isSelected: f } = e,
        A = (0, r.useRef)(null),
        h = (0, r.useRef)(null),
        I = r.useId(),
        p = `${I}label`,
        m = `${I}description`,
        g = null != t && "" !== t,
        [T, S] = (0, r.useState)(void 0),
        N = (0, r.useRef)(!1);
    return (
        (0, r.useEffect)(() => {
            if (!N.current) {
                N.current = !0;
                return;
            }
            S(f ? "animateIn" : "animateOut");
        }, [f]),
        (0, i.jsx)(o.vN, {
            focusTarget: A,
            ringTarget: A,
            within: !0,
            children: (0, i.jsxs)(l.sx, {
                className: s()(c.radioGroupOption, {
                    [c.withLeadingIcon]: null != a,
                    [c.animateIn]: "animateIn" === T,
                    [c.animateOut]: "animateOut" === T,
                }),
                value: _,
                isDisabled: n,
                inputRef: h,
                "aria-labelledby": p,
                "aria-describedby": g ? m : void 0,
                ref: A,
                children: [
                    (0, i.jsx)(E, {}),
                    null != a &&
                        (0, i.jsx)(a, {
                            className: c.radioItemIcon,
                            size: "sm",
                            color: "currentColor",
                            "aria-hidden": !0,
                            focusable: !1,
                        }),
                    (0, i.jsx)(u.E, { id: p, tag: "span", variant: "body-md/normal", children: d }),
                    g
                        ? (0, i.jsx)(u.E, {
                              id: m,
                              className: c.description,
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: t,
                          })
                        : null,
                ],
            }),
        })
    );
}
function A(e) {
    let { onChange: t, options: n, value: r, disabled: a = !1, "aria-labelledby": s, ...o } = e,
        u =
            null != t
                ? (e) => {
                      let i = n.find((t) => String(t.value) === e);
                      null != i && t(i.value);
                  }
                : void 0;
    return (0, i.jsx)(d.D, {
        ...o,
        children: (e) =>
            (0, i.jsx)(l.z6, {
                id: e.controlId,
                className: c.group,
                isDisabled: a,
                onChange: u,
                "aria-labelledby": s ?? e.labelId,
                "aria-describedby": e.describedById,
                "aria-errormessage": e.errorMessageId,
                "data-mana-component": "BaseRadioGroup",
                value: null != r ? String(r) : void 0,
                children: n.map((e, t) =>
                    (0, i.jsx)(
                        f,
                        { index: t, ...e, value: String(e.value), isSelected: r === e.value },
                        String(e.value),
                    ),
                ),
            }),
    });
}
function h(e) {
    return (0, i.jsx)(A, { ...e });
}
function I(e) {
    let { disabled: t, checked: n } = e;
    return (0, i.jsx)(_, { disabled: t, isSelected: n });
}
