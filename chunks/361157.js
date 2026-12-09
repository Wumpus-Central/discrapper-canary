n.d(
    e,
    {},
    {
        CF: function (t, e, n) {
            if (null == t) return e;
            let r = parseFloat(t);
            return Number.isNaN(r) ? null : Math.round(r * 10 ** n);
        },
        Ky: function (t, e) {
            return (
                (null == t && null == e) ||
                (null != t && null != e && t.amount === e.amount && t.currency === e.currency)
            );
        },
        Qn: function (t) {
            try {
                let e = new Intl.NumberFormat(void 0, { style: "currency", currency: t.toUpperCase() }).formatToParts(
                    0,
                );
                return e.find((t) => "currency" === t.type)?.value ?? t.toUpperCase();
            } catch {
                return t.toUpperCase();
            }
        },
        cU: function (t) {
            return t.replace(/[^0-9]/g, "");
        },
        o3: function () {
            let t = new Date(),
                e = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 1));
            return new Intl.DateTimeFormat(void 0, { dateStyle: "short", timeZone: "UTC" }).format(e);
        },
    },
);
