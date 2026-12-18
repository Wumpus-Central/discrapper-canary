var s = r(916630);
r.d(
    t,
    {},
    {
        F: function (e) {
            if (null == e || "object" != typeof e || Array.isArray(e)) return;
            let t = Object.keys(e);
            if ("status" in e) {
                if (1 === t.length && s.s.includes(e.status)) return { status: e.status };
                if (
                    null === e.status &&
                    2 === t.length &&
                    "meaning" in e &&
                    "string" == typeof e.meaning &&
                    "" !== e.meaning.trim() &&
                    Array.from(e.meaning).length <= 120 &&
                    !/[\u0000-\u001f\u007f\u2028\u2029]/.test(e.meaning)
                )
                    return { status: null, meaning: e.meaning.trim() };
            }
        },
        d: function (e) {
            if (null == e || "object" != typeof e || Array.isArray(e) || !("name" in e)) return;
            let t = e.name;
            if (
                !(1 !== Object.keys(e).length || "string" != typeof t || /[\r\n\u2028\u2029]/.test(t)) &&
                0 !== t.trim().length &&
                !(Array.from(t).length > 40)
            )
                return { name: t.trim() };
        },
    },
);
