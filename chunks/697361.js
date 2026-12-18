function r(e, t) {
    return String(e).padStart(t, "0");
}
n.d(
    t,
    {},
    {
        R: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "seconds";
            if (e.length > 64) return null;
            let n = Date.parse(e);
            if (Number.isNaN(n)) return null;
            let s = new Date(n),
                a = `${r(s.getHours(), 2)}:${r(s.getMinutes(), 2)}:${r(s.getSeconds(), 2)}`;
            return "millis" === t ? `${a}.${r(s.getMilliseconds(), 3)}` : a;
        },
    },
);
