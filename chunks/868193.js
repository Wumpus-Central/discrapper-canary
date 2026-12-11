var l = e(319400),
    u = e(258576),
    i = e(146587);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = t.detail?.trim();
            return null != n && "" !== n
                ? n
                : 20088 === t.code
                  ? i.intl.string(u.default.UXEDPw)
                  : i.intl.string(u.default.gMWZeG);
        },
        E: function (t) {
            let n = t?.status;
            if ("number" == typeof n && n >= 500) return i.intl.string(u.default.Fi7boI);
            if (t instanceof l.LG) {
                try {
                    let n = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != n && "" !== n) return n;
                } catch {}
                return "string" == typeof t.message && "" !== t.message.trim()
                    ? t.message.trim()
                    : i.intl.string(u.default.Fi7boI);
            }
            let e = t?.body;
            if (null != e && "object" == typeof e) {
                try {
                    let t = new l.LG({ body: e, status: "number" == typeof n ? n : 400 }),
                        u = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != u && "" !== u) return u;
                } catch {}
                let t = e.message;
                if ("string" == typeof t && "" !== t.trim()) return t.trim();
            }
            return i.intl.string(u.default.Fi7boI);
        },
    },
);
