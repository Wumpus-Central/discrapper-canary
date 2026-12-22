var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(805251),
    o = n(379261),
    d = n(834730),
    u = n(594615),
    c = n(198450);
function _(e) {
    let { accessory: t, leading: n } = e;
    if (null == t) return null;
    if (r.isValidElement(t)) return (0, i.jsx)("div", { className: s()({ [c.MG]: n }), children: t });
    if ("string" == typeof t) return (0, i.jsx)(d.E, { variant: "body-sm/normal", color: "text-subtle", children: t });
    if ("object" == typeof t && "type" in t)
        switch (t.type) {
            case "image":
                return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", src: t.src, className: c.mQ });
            case "avatar":
                return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", src: t.src, className: c.CD });
            case "badge":
                return (0, i.jsx)(l.E, { type: t.badgeType, variant: "primary" });
            default:
                return null;
        }
    return (0, i.jsx)("div", {
        className: c.MG,
        children: (0, i.jsx)(t, { size: "refresh_sm", color: "currentColor" }),
    });
}
n.d(
    t,
    {},
    {
        c: function (e) {
            let {
                    label: t,
                    description: n,
                    onClick: r,
                    "aria-hidden": a,
                    leading: l,
                    trailing: E,
                    inInput: f = !1,
                } = e,
                A = null;
            null != l &&
                (A = (0, i.jsx)("div", { className: c.R4, children: (0, i.jsx)(_, { accessory: l, leading: !0 }) }));
            let h = null;
            null != E && (h = (0, i.jsx)("div", { className: c.ZY, children: (0, i.jsx)(_, { accessory: E }) }));
            let I = !f && null != n && "" !== n,
                p = { gridColumnStart: null != A ? "2" : "1", gridColumnEnd: null != h ? "2" : "3" };
            return (0, i.jsxs)("div", {
                className: s()(u.uN, c.uK, { [u.MO]: f }),
                onClick: r,
                "aria-hidden": a,
                "data-has-description": I || void 0,
                children: [
                    A,
                    f
                        ? (0, i.jsx)(d.E, {
                              variant: "body-md/normal",
                              color: "currentColor",
                              lineClamp: 1,
                              style: p,
                              children: t,
                          })
                        : (0, i.jsx)(o.r, { variant: "body-md/normal", style: p, children: t }),
                    I &&
                        (0, i.jsx)(d.E, {
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            lineClamp: 1,
                            style: { gridColumnStart: null != A ? "2" : "1", gridColumnEnd: null != h ? "2" : "3" },
                            children: n,
                        }),
                    h,
                ],
            });
        },
    },
);
