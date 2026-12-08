var l = e(258576),
    i = e(792996);
function u(t) {
    let n = Number.isFinite(t) ? Math.max(0, Math.floor(t / 1e3)) : 0;
    return { hours: Math.floor(n / 3600), minutes: Math.floor(n / 60) % 60, seconds: n % 60 };
}
e.d(
    n,
    {},
    {
        C7: function (t) {
            let { hours: n, minutes: e, seconds: a } = u(t);
            return n > 0
                ? i.intl.formatToPlainString(l.default["rIbuN/"], { hours: n, minutes: e, seconds: a })
                : e > 0
                  ? i.intl.formatToPlainString(l.default["/D79R7"], { minutes: e, seconds: a })
                  : i.intl.formatToPlainString(l.default.KrqS00, { seconds: a });
        },
        MB: function (t) {
            let n = Math.max(1, Math.round(t / 1e3));
            if (n < 60) return i.intl.formatToPlainString(l.default["Cn+5go"], { count: n });
            let e = Math.round(n / 60);
            return e < 60
                ? i.intl.formatToPlainString(l.default.lUCXD2, { count: e })
                : i.intl.formatToPlainString(l.default.Y1OsON, { hours: Math.floor(e / 60), minutes: e % 60 });
        },
        Us: function (t) {
            let { hours: n, minutes: e } = u(t);
            return n > 0
                ? i.intl.formatToPlainString(l.default.HEBIhT, { hours: n, minutes: e })
                : e > 0
                  ? i.intl.formatToPlainString(l.default.vvpiqt, { minutes: e })
                  : i.intl.string(l.default.dCg2BH);
        },
        nY: function (t) {
            let n = Math.max(1, Math.round(t / 1e3));
            if (n < 60) return i.intl.formatToPlainString(l.default.yUXWd9, { count: n });
            let e = Math.round(n / 60);
            return e < 60
                ? i.intl.formatToPlainString(l.default.v7Gf5b, { count: e })
                : i.intl.formatToPlainString(l.default.kyqrd4, { hours: Math.floor(e / 60), minutes: e % 60 });
        },
    },
);
