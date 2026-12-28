var r = n(146587);
n.d(
    i,
    {},
    {
        X: function (t, i) {
            let n = i ?? t.length;
            return 0 === n
                ? ""
                : 1 === n
                  ? r.intl.formatToPlainString(r.t["8s9z8P"], { first: t[0] })
                  : 2 === n
                    ? r.intl.formatToPlainString(r.t["i0K/dw"], { first: t[0], second: t[1] })
                    : 3 === n
                      ? r.intl.formatToPlainString(r.t["/KSOKY"], { first: t[0], second: t[1], third: t[2] })
                      : r.intl.formatToPlainString(r.t.xpU76u, {
                            first: t[0],
                            second: t[1],
                            third: t[2],
                            count: n - 3,
                        });
        },
    },
);
