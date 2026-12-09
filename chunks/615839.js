var a = r(258576),
    i = r(792996);
function o(t) {
    let n = Number.isFinite(t) ? Math.max(0, Math.floor(t / 1e3)) : 0;
    return { hours: Math.floor(n / 3600), minutes: Math.floor(n / 60) % 60, seconds: n % 60 };
}
r.d(
    n,
    {},
    {
        C7: function (t) {
            let { hours: n, minutes: r, seconds: l } = o(t);
            return n > 0
                ? i.intl.formatToPlainString(a.default["rIbuN/"], { hours: n, minutes: r, seconds: l })
                : r > 0
                  ? i.intl.formatToPlainString(a.default["/D79R7"], { minutes: r, seconds: l })
                  : i.intl.formatToPlainString(a.default.KrqS00, { seconds: l });
        },
        MB: function (t) {
            let n = Math.max(1, Math.round(t / 1e3));
            if (n < 60) return i.intl.formatToPlainString(a.default["Cn+5go"], { count: n });
            let r = Math.round(n / 60);
            return r < 60
                ? i.intl.formatToPlainString(a.default.lUCXD2, { count: r })
                : i.intl.formatToPlainString(a.default.Y1OsON, { hours: Math.floor(r / 60), minutes: r % 60 });
        },
        Us: function (t) {
            let { hours: n, minutes: r } = o(t);
            return n > 0
                ? i.intl.formatToPlainString(a.default.HEBIhT, { hours: n, minutes: r })
                : r > 0
                  ? i.intl.formatToPlainString(a.default.vvpiqt, { minutes: r })
                  : i.intl.string(a.default.dCg2BH);
        },
        nY: function (t) {
            let n = Math.max(1, Math.round(t / 1e3));
            if (n < 60) return i.intl.formatToPlainString(a.default.yUXWd9, { count: n });
            let r = Math.round(n / 60);
            return r < 60
                ? i.intl.formatToPlainString(a.default.v7Gf5b, { count: r })
                : i.intl.formatToPlainString(a.default.kyqrd4, { hours: Math.floor(r / 60), minutes: r % 60 });
        },
    },
);
