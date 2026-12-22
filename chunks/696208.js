n(30146);
var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(43990),
    l = n(825484),
    o = n(150934),
    d = n(116711),
    u = n(592551);
n.d(
    t,
    {},
    {
        H: function (e) {
            let { leading: t, actions: n = [], actionsFullWidth: r = !1, leadingLayout: o = "default" } = e;
            if (null == t && n.length < 1) return null;
            let d = ["primary", "critical-primary", "expressive"],
                c = n.findLastIndex((e) => null != e.variant && d.includes(e.variant));
            return (0, i.jsxs)("footer", {
                className: a()(u.actionBar, u.section, { [u.actionBarLayoutChatInput]: "chat-input" === o }),
                children: [
                    null != t && (0, i.jsx)("div", { className: u.actionBarLeading, children: t }),
                    (0, i.jsx)("div", {
                        className: a()(u.actionBarTrailing, { [u.actionBarTrailingFullWidth]: r }),
                        children: (0, i.jsx)(l.e, {
                            fullWidth: r,
                            children: n?.map((e, t) => (0, i.jsx)(s.$, { autoFocus: e.autoFocus ?? c === t, ...e }, t)),
                        }),
                    }),
                ],
            });
        },
        e: function (e) {
            let { label: t, ...n } = e,
                { i18n: r } = (0, d.G9)();
            return (0, i.jsx)("div", {
                className: u.actionBarCheckbox,
                children: (0, i.jsx)(o.S, { ...n, label: t ?? r.MODAL_DONT_SHOW_AGAIN, labelType: "secondary" }),
            });
        },
    },
);
