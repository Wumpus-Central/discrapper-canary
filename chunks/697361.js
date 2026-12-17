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
            let a = new Date(r),
                s = `${n(a.getHours(), 2)}:${n(a.getMinutes(), 2)}:${n(a.getSeconds(), 2)}`;
            return "millis" === t ? `${s}.${n(a.getMilliseconds(), 3)}` : s;
        },
    },
);
