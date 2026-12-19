var i = n(5377),
    r = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            if (null == e || "" === e.trim()) return null;
            let n = Number(e);
            if (!Number.isFinite(n)) return null;
            let l = new Date(n);
            if (Number.isNaN(l.getTime())) return null;
            if (t) return (0, i.mk)(l, !0);
            let s = { dateStyle: "short", timeStyle: "short" };
            try {
                return l.toLocaleString(r.intl.currentLocale, s);
            } catch {
                return l.toLocaleString(void 0, s);
            }
        },
    },
);
