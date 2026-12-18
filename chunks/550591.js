var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(834730),
    o = n(866665),
    d = n(785332),
    u = n(728309);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    children: t,
                    text: n,
                    disableWrapper: a = !1,
                    disabled: c = !1,
                    hideOnClick: _ = !0,
                    shouldShow: E,
                    forceOpen: f,
                    selected: A = !1,
                } = e,
                h = r.useMemo(
                    () =>
                        null == n || c
                            ? null
                            : (0, i.jsx)(l.E, {
                                  variant: "body-md/semibold",
                                  color: "text-default",
                                  className: d.A_,
                                  children: n,
                              }),
                    [n, c],
                ),
                I = a ? t : (0, i.jsx)("div", { className: s()(u.p, { [u.w]: A }), children: t });
            return (0, i.jsx)(o.m, {
                __unsupportedReactNodeAsText: h,
                position: "right",
                spacing: 12,
                hideOnClick: _,
                shouldShow: E,
                forceOpen: f,
                ariaHidden: !0,
                asContainer: !a,
                children: I,
            });
        },
    },
);
