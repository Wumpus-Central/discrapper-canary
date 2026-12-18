var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(52724),
    o = n(939249),
    d = n(452027),
    c = n(15626),
    u = n(834730),
    _ = n(818348),
    E = n(650583),
    f = n(704357);
let A = { NOT_SET: "", NONE: "0", SMALL: "7px 10px", MEDIUM: "10px" };
function h(e) {
    let { checked: t, radioItemIconClassName: n, icon: r, disabled: a } = e;
    return (0, i.jsxs)("div", {
        className: f.C4,
        children: [
            (0, i.jsxs)("svg", {
                "aria-hidden": "true",
                focusable: "false",
                className: s()(f.$l, n, { [f.mn]: t, [f.Rk]: a }),
                viewBox: "0 0 24 24",
                children: [
                    (0, i.jsx)("circle", { cx: "12", cy: "12", r: "12", className: f.au }),
                    (0, i.jsx)("circle", {
                        cx: "12",
                        cy: "12",
                        r: "12",
                        strokeWidth: 2,
                        fill: "none",
                        className: f.Bo,
                    }),
                    t ? (0, i.jsx)("circle", { cx: "12", cy: "12", r: "5", className: f.he }) : null,
                ],
            }),
            null != r &&
                (0, i.jsx)(r, { className: f.Kk, size: "md", color: "currentColor", "aria-hidden": !0, focusable: !1 }),
        ],
    });
}
function I(e) {
    let {
            disabled: t,
            checked: n,
            option: r,
            size: a,
            onClick: l,
            infoClassName: d,
            titleClassName: c,
            radioItemClassName: _,
            radioItemIconClassName: E,
            radioBarClassName: A,
            hasSelection: I,
            radioPosition: p = "left",
            icon: m,
            withTransparentBackground: g,
        } = e,
        T = r.color ?? "",
        S = n || !I,
        N = (0, i.jsx)(h, { checked: n, disabled: t, radioItemIconClassName: E, icon: m });
    return (0, i.jsx)(o.D, {
        "data-toggleable-component": "radiogroup",
        role: "radio",
        "aria-checked": n,
        "aria-label": "string" == typeof r.name ? r.name : void 0,
        onClick: t ? void 0 : l,
        tabIndex: !t && S ? 0 : -1,
        className: s()(f.AS, { [f.r9]: t, [f.EO]: !g }, _),
        children: (0, i.jsxs)("div", {
            style: { "--radio-bar-accent-color": T, padding: a },
            className: s()(f.tG, { [f.go]: "left" === p, [f.Xe]: "right" === p }, A),
            children: [
                "left" === p ? N : null,
                (0, i.jsxs)("div", {
                    className: s()(f.pq, d),
                    children: [
                        (0, i.jsx)(u.E, { variant: "body-md/medium", className: c, color: "none", children: r.name }),
                        null != r.desc && "" !== r.desc
                            ? (0, i.jsx)(u.E, { color: "none", variant: "body-sm/normal", children: r.desc })
                            : null,
                    ],
                }),
                "right" === p ? N : null,
            ],
        }),
    });
}
function p(e) {
    let {
            checked: t,
            disabled: n,
            option: a,
            size: s,
            infoClassName: l,
            hasSelection: o,
            titleClassName: d,
            radioItemClassName: c,
            radioItemIconClassName: u,
            radioBarClassName: _,
            withTransparentBackground: E = !1,
            radioPosition: f = "left",
            onClick: A,
        } = e,
        h = r.useCallback((e) => (e.preventDefault(), A?.(a)), [A, a]),
        p = n || a.disabled,
        { icon: m } = a;
    return (0, i.jsx)(I, {
        disabled: !!p,
        checked: t,
        hasSelection: o,
        option: a,
        onClick: h,
        size: s,
        infoClassName: l,
        titleClassName: d,
        radioItemClassName: c,
        radioItemIconClassName: u,
        radioBarClassName: _,
        radioPosition: f,
        icon: m,
        withTransparentBackground: E,
    });
}
function m() {
    let {
            orientation: e = "vertical",
            isDisabled: t = !1,
            labelledBy: n,
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        i = r.useRef(null),
        a = r.useMemo(
            () =>
                (0, l.C)({
                    getFocusableElements() {
                        let e = i.current;
                        return null != e ? Array.from(e.querySelectorAll('[role="radio"]')) : [];
                    },
                    getActiveElement: () => i.current?.ownerDocument.activeElement,
                }),
            [],
        );
    return {
        role: "radiogroup",
        onKeyDown: r.useCallback(
            async (t) => {
                if (null == i.current) return;
                let n = "vertical" === e ? E.dh.ARROW_UP : E.dh.ARROW_LEFT,
                    r = "vertical" === e ? E.dh.ARROW_DOWN : E.dh.ARROW_RIGHT;
                switch (t.key) {
                    case r: {
                        (t.stopPropagation(), t.preventDefault());
                        let e = await a.getNextFocusableElement({ wrap: !0 });
                        return e?.focus();
                    }
                    case n: {
                        (t.stopPropagation(), t.preventDefault());
                        let e = await a.getPreviousFocusableElement({ wrap: !0 });
                        return e?.focus();
                    }
                }
            },
            [a, e],
        ),
        ref: i,
        "aria-labelledby": n,
        "aria-orientation": e,
        "aria-disabled": t,
    };
}
function g(e) {
    let {
            itemInfoClassName: t,
            itemTitleClassName: n,
            radioItemClassName: a,
            collapsibleClassName: l,
            className: o,
            value: d = null,
            size: u = A.MEDIUM,
            radioPosition: E = "left",
            onChange: h = _.tE,
            disabled: I = !1,
            options: g = [],
            "aria-labelledby": T,
            orientation: S,
            withTransparentBackground: N,
        } = e,
        C = r.useContext(c._),
        { ref: O, ...R } = m({ labelledBy: T ?? C?.labelId, orientation: S, isDisabled: I }),
        y = g.some((e) => e.value === d);
    return (0, i.jsx)("div", {
        ...R,
        ref: O,
        className: s()(f.kL, o),
        id: C?.controlId,
        "aria-describedby": C?.describedById,
        "aria-errormessage": C?.errorMessageId,
        "aria-invalid": C?.errorMessageId != null,
        children: g.map((e) =>
            (0, i.jsx)(
                p,
                {
                    hasSelection: y,
                    disabled: I,
                    checked: d === e.value,
                    option: e,
                    onClick: h,
                    radioPosition: E,
                    size: u,
                    infoClassName: t,
                    titleClassName: n,
                    radioItemClassName: a,
                    radioItemIconClassName: e.radioItemIconClassName,
                    collapsibleClassName: l,
                    radioBarClassName: e.radioBarClassName,
                    withTransparentBackground: N,
                },
                e.value,
            ),
        ),
    });
}
n.d(
    t,
    {},
    {
        $d: function (e) {
            let { label: t, description: n, required: r, errorMessage: a, ...s } = e;
            return (0, i.jsx)(d.D, {
                label: t,
                description: n,
                required: r,
                errorMessage: a,
                children: (0, i.jsx)(g, { ...s }),
            });
        },
        Gx: function (e) {
            let { isSelected: t, label: n } = e;
            return { role: "radio", tabIndex: t ? 0 : -1, "aria-label": n, "aria-checked": t };
        },
        _u: m,
        r9: A,
    },
);
