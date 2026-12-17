var n = r(477900),
    l = r(582128),
    a = r(395399);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { colors: t, angle: r = 180, padding: i = 16, children: c } = e,
                s = l.useMemo(() => {
                    if (t.length > 1) return `linear-gradient(${r}deg, ${t.join(", ")})`;
                    if (t.length > 0) {
                        let e = t[0];
                        return `linear-gradient(${r}deg, ${e}, ${e})`;
                    }
                }, [t, r]);
            return (0, n.jsx)("div", { className: a.k, style: { backgroundImage: s, padding: i }, children: c });
        },
    },
);
