var n = r(146587);
r.d(
    e,
    {},
    {
        X: function (t, e) {
            let r = e ?? t.length;
            return 0 === r
                ? ""
                : 1 === r
                  ? n.intl.formatToPlainString(n.t["8s9z8P"], { first: t[0] })
                  : 2 === r
                    ? n.intl.formatToPlainString(n.t["i0K/dw"], { first: t[0], second: t[1] })
                    : 3 === r
                      ? n.intl.formatToPlainString(n.t["/KSOKY"], { first: t[0], second: t[1], third: t[2] })
                      : n.intl.formatToPlainString(n.t.xpU76u, {
                            first: t[0],
                            second: t[1],
                            third: t[2],
                            count: r - 3,
                        });
        },
    },
);
