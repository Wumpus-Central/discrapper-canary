var t = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(140735),
    u = l(866665),
    o = l(408278),
    d = l(241326),
    c = l(417270),
    g = l(939249),
    v = l(245604),
    f = l(713517),
    p = l(146587),
    h = l(779447);
function b() {
    return (0, t.jsx)("div", { className: h.overlay });
}
function m(e) {
    let {
            fieldA11yLabel: n,
            variant: l,
            disabled: i = !1,
            isInteracting: r = !1,
            children: g,
            deleteButton: v,
            hasError: f = !1,
            ref: b,
        } = e,
        m = v?.type === "remove" ? p.intl.string(p.t.N86XcP) : p.intl.string(p.t.wgIPss);
    return (0, t.jsxs)("fieldset", {
        ref: b,
        className: a()(h.tile, h[l], { [h.disabled]: i, [h.isInteracting]: r, [h.hasError]: f }),
        children: [
            (0, t.jsx)(s.A, { tag: "legend", children: n }),
            g,
            !i &&
                null != v &&
                (0, t.jsx)("div", {
                    className: a()(h.deleteButtonWrapper, { [h.resetButton]: "reset" === v.type }),
                    children: (0, t.jsx)(u.m, {
                        text: m,
                        ariaHidden: !0,
                        children: (0, t.jsx)(o.K, {
                            "aria-label": v.accessibleLabel,
                            icon: "remove" === v.type ? d.TrashIcon : c.RetryIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            onClick: v.onClick,
                        }),
                    }),
                }),
        ],
    });
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    variant: n,
                    onClick: l,
                    fieldA11yLabel: r,
                    editButtonA11yLabel: u,
                    currentValueA11yLabel: o,
                    a11yHint: d,
                    renderPreview: c,
                    showOverlayOnHover: A = !1,
                    disabled: I = !1,
                    buttonRef: y,
                    affordance: C,
                    errorMessageId: k,
                    ...x
                } = e,
                j = "add" === C,
                N = i.useRef(null),
                { isHoveringOrFocusing: P } = (0, f.A)(N),
                E = P && !I,
                S = i.useRef(null),
                w = y ?? S,
                D = i.useId(),
                R = i.useId(),
                L = [D, null != d ? R : void 0, k].filter((e) => null != e).join(" "),
                G =
                    null != C && "add" !== C
                        ? {
                              ...C,
                              onClick: () => {
                                  (C.onClick(), w.current?.focus());
                              },
                          }
                        : void 0;
            return (0, t.jsx)(m, {
                ref: N,
                fieldA11yLabel: r,
                variant: n,
                disabled: I,
                isInteracting: E,
                deleteButton: G,
                hasError: null != k,
                children: (0, t.jsxs)("div", {
                    className: h.tileInner,
                    children: [
                        (0, t.jsx)(s.A, { id: D, children: p.intl.formatToPlainString(p.t.kzUdSh, { value: o }) }),
                        null != d && (0, t.jsx)(s.A, { id: R, children: d }),
                        (0, t.jsx)("div", { className: h.content, children: c(E) }),
                        (0, t.jsx)(g.D, {
                            innerRef: w,
                            className: h.tileButton,
                            "aria-label": u,
                            onClick: I ? void 0 : l,
                            "aria-disabled": I,
                            "aria-invalid": null != k || void 0,
                            "aria-describedby": L,
                            "aria-errormessage": k,
                            tabIndex: I ? -1 : 0,
                            ...x,
                        }),
                        A && !I && (0, t.jsx)(b, {}),
                        j &&
                            (0, t.jsx)("div", {
                                className: a()(h.iconContainer, {
                                    [h.iconAlignCenter]: "square" === n || "full-height-bar" === n,
                                    [h.iconAlignRight]: "bar" === n,
                                }),
                                children: (0, t.jsx)(v.CirclePlusIcon, {
                                    size: "md",
                                    className: h.overlayIcon,
                                    colorClass: h.overlayIconPrimaryColor,
                                    secondaryColorClass: h.overlayIconSecondaryColor,
                                }),
                            }),
                    ],
                }),
            });
        },
        Y: m,
    },
);
