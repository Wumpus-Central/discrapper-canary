var i = n(477900),
    r = n(582128),
    a = n(452027),
    s = n(862301),
    l = n(939249),
    o = n(834730),
    d = n(81466),
    c = n(939538),
    u = n(305866),
    _ = n(265872),
    E = n(76254);
n.d(
    t,
    {},
    {
        J: function (e) {
            let { value: t, onSelect: n, dateFormat: A = "ll", minDate: f, maxDate: h, disabled: I = !1, ...p } = e,
                { required: m } = p,
                g = r.useRef(null),
                T = r.useId(),
                S = r.useId();
            return (0, i.jsx)(_.Y, {
                targetElementRef: g,
                renderPopout: function (e) {
                    let { closePopout: r } = e;
                    return (0, i.jsx)(u.l, {
                        id: S,
                        returnRef: g,
                        children: (0, i.jsx)(c.CalendarPicker, {
                            minDate: f,
                            maxDate: h,
                            value: t,
                            onSelect: (e) => {
                                (n(e), r());
                            },
                            calendarClassName: E.a,
                            autoFocus: !0,
                        }),
                    });
                },
                position: "bottom",
                children: (e) => {
                    let { onClick: n, onKeyDown: r, "aria-controls": c, "aria-expanded": u, ..._ } = e;
                    return (0, i.jsx)(a.D, {
                        ...p,
                        children: (e) => {
                            let a;
                            return (0, i.jsxs)(s.F, {
                                as: l.D,
                                tag: "div",
                                role: "combobox",
                                "aria-haspopup": "dialog",
                                innerRef: g,
                                disabled: I,
                                "aria-disabled": I,
                                ..._,
                                "aria-controls": null != c ? S : void 0,
                                "aria-expanded": u,
                                id: e?.controlId,
                                "aria-labelledby":
                                    (a = [e?.labelId, null != t ? T : void 0].filter((e) => null != e)).length > 0
                                        ? a.join(" ")
                                        : void 0,
                                "aria-describedby": e?.describedById,
                                "aria-errormessage": e?.errorMessageId,
                                "aria-invalid": e?.errorMessageId != null,
                                "aria-required": m,
                                className: E.k,
                                onClick: I ? void 0 : n,
                                onKeyDown: (e) => {
                                    (r(e), "ArrowDown" !== e.key || I || u || (e.preventDefault(), n()));
                                },
                                children: [
                                    (0, i.jsx)(o.E, { id: T, variant: "body-md/normal", children: t?.format(A) }),
                                    (0, i.jsx)(d.CalendarIcon, { size: "sm" }),
                                ],
                            });
                        },
                    });
                },
            });
        },
    },
);
