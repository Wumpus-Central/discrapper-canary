var r = n(146587);
n.d(
    t,
    {},
    {
        X: function (e, t) {
            let n = t ?? e.length;
            return 0 === n
                ? ""
                : 1 === n
                  ? r.intl.formatToPlainString(r.t["8s9z8P"], { first: e[0] })
                  : 2 === n
                    ? r.intl.formatToPlainString(r.t["i0K/dw"], { first: e[0], second: e[1] })
                    : 3 === n
                      ? r.intl.formatToPlainString(r.t["/KSOKY"], { first: e[0], second: e[1], third: e[2] })
                      : r.intl.formatToPlainString(r.t.xpU76u, {
                            first: e[0],
                            second: e[1],
                            third: e[2],
                            count: n - 3,
                        });
        },
    },
);
