var e = l(319400),
    i = l(215380),
    u = l(146587);
l.d(
    n,
    {},
    {
        A: function (t) {
            let n = t.detail?.trim();
            return null != n && "" !== n
                ? n
                : 20088 === t.code
                  ? u.intl.string(i.default.UXEDPw)
                  : u.intl.string(i.default.gMWZeG);
        },
        E: function (t) {
            let n = t?.status;
            if ("number" == typeof n && n >= 500) return u.intl.string(i.default.Fi7boI);
            if (t instanceof e.LG) {
                try {
                    let n = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != n && "" !== n) return n;
                } catch {}
                return "string" == typeof t.message && "" !== t.message.trim()
                    ? t.message.trim()
                    : u.intl.string(i.default.Fi7boI);
            }
            let l = t?.body;
            if (null != l && "object" == typeof l) {
                try {
                    let t = new e.LG({ body: l, status: "number" == typeof n ? n : 400 }),
                        i = t.getAnyErrorMessageAndField()?.error?.trim();
                    if (null != i && "" !== i) return i;
                } catch {}
                let t = l.message;
                if ("string" == typeof t && "" !== t.trim()) return t.trim();
            }
            return u.intl.string(i.default.Fi7boI);
        },
    },
);
