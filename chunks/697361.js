function n(e, t) {
    return String(e).padStart(t, "0");
}
r.d(
    t,
    {},
    {
        R: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "seconds";
            if (e.length > 64) return null;
            let r = Date.parse(e);
            if (Number.isNaN(r)) return null;
            let s = new Date(r),
                a = `${n(s.getHours(), 2)}:${n(s.getMinutes(), 2)}:${n(s.getSeconds(), 2)}`;
            return "millis" === t ? `${a}.${n(s.getMilliseconds(), 3)}` : a;
        },
    },
);
