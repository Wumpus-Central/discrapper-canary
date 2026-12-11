var l = n(319400),
    u = n(258576),
    i = n(146587);
n.d(
    e,
    {},
    {
        A: function (t) {
            let e = t.detail?.trim();
            return null != e && "" !== e
                ? e
                : 20088 === t.code
                  ? i.intl.string(u.default.UXEDPw)
                  : i.intl.string(u.default.gMWZeG);
        },
        E: function (t) {
            let e = t?.status;
            if ("number" == typeof e && e >= 500) return i.intl.string(u.default.Fi7boI);
            if (t instanceof l.LG) {
                try {
                    let e = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != e && "" !== e) return e;
                } catch {}
                return "string" == typeof t.message && "" !== t.message.trim()
                    ? t.message.trim()
                    : i.intl.string(u.default.Fi7boI);
            }
            let n = t?.body;
            if (null != n && "object" == typeof n) {
                try {
                    let t = new l.LG({ body: n, status: "number" == typeof e ? e : 400 }),
                        u = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != u && "" !== u) return u;
                } catch {}
                let t = n.message;
                if ("string" == typeof t && "" !== t.trim()) return t.trim();
            }
            return i.intl.string(u.default.Fi7boI);
        },
    },
);
