var n = l(146587);
l.d(
    t,
    {},
    {
        X: function (e, t) {
            let l = t ?? e.length;
            return 0 === l
                ? ""
                : 1 === l
                  ? n.intl.formatToPlainString(n.t["8s9z8P"], { first: e[0] })
                  : 2 === l
                    ? n.intl.formatToPlainString(n.t["i0K/dw"], { first: e[0], second: e[1] })
                    : 3 === l
                      ? n.intl.formatToPlainString(n.t["/KSOKY"], { first: e[0], second: e[1], third: e[2] })
                      : n.intl.formatToPlainString(n.t.xpU76u, {
                            first: e[0],
                            second: e[1],
                            third: e[2],
                            count: l - 3,
                        });
        },
    },
);
