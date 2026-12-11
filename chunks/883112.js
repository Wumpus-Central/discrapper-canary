var i = n(582128),
    r = n(536637),
    a = n.n(r),
    s = n(927813),
    l = n(379418);
let o = [
        [2 * s.A.Seconds.MINUTE, s.A.Seconds.SECOND],
        [5 * s.A.Seconds.MINUTE, s.A.Seconds.MINUTE],
        [45 * s.A.Seconds.MINUTE, 2 * s.A.Seconds.MINUTE],
        [21 * s.A.Seconds.HOUR, 5 * s.A.Seconds.MINUTE],
    ],
    d = 2 * s.A.Seconds.HOUR;
n.d(
    t,
    {},
    {
        A: function (e) {
            let [t, n] = i.useState(null);
            return (i.useEffect(() => {
                if ("R" !== e.format) return;
                let t = setInterval(
                    () => {
                        n({ parsed: e.parsed, formatted: l.kx.R(e.parsed) });
                    },
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a()(),
                            n = Math.abs(e.diff(t));
                        for (let [e, t] of o) if (n < 1e3 * e) return 1e3 * t;
                        return 1e3 * d;
                    })(e.parsed),
                );
                return () => clearInterval(t);
            }, [e.format, e.parsed]),
            "R" === e.format)
                ? null != t && t.parsed === e.parsed
                    ? t.formatted
                    : l.kx.R(e.parsed)
                : e.formatted;
        },
    },
);
