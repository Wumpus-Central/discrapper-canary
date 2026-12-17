var l = n(477900),
    r = n(582128),
    i = n(503698),
    o = n.n(i),
    s = n(86304);
n.d(
    t,
    {},
    {
        e: function () {
            let [e, t] = r.useState(!1);
            return {
                isTruncated: e,
                ExpandableTextContainer: r.memo(function (e) {
                    let { showAll: n = !1, className: r, children: i, lineClamp: a = 2 } = e;
                    return (0, l.jsx)("div", {
                        ref: (e) => {
                            null != e && t(e.scrollHeight - e.clientHeight > 1);
                        },
                        className: o()(s.I, r),
                        style: n ? void 0 : { lineClamp: a, WebkitLineClamp: a },
                        children: i,
                    });
                }),
            };
        },
    },
);
