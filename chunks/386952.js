var i = n(477900),
    l = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(86304);
n.d(
    t,
    {},
    {
        e: function () {
            let [e, t] = l.useState(!1);
            return {
                isTruncated: e,
                ExpandableTextContainer: l.memo(function (e) {
                    let { showAll: n = !1, className: l, children: r, lineClamp: o = 2 } = e;
                    return (0, i.jsx)("div", {
                        ref: (e) => {
                            null != e && t(e.scrollHeight - e.clientHeight > 1);
                        },
                        className: s()(a.I, l),
                        style: n ? void 0 : { lineClamp: o, WebkitLineClamp: o },
                        children: r,
                    });
                }),
            };
        },
    },
);
