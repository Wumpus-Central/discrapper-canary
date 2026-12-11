let n = r(864886),
    i = r(46666),
    { ANY: a } = i,
    o = r(74509),
    s = r(4144),
    l = r(800670),
    u = r(596641),
    c = r(738018),
    d = r(569671);
e.exports = (e, t, r, f) => {
    let h, p, m, g, y;
    switch (((e = new n(e, f)), (t = new o(t, f)), r)) {
        case ">":
            ((h = l), (p = c), (m = u), (g = ">"), (y = ">="));
            break;
        case "<":
            ((h = u), (p = d), (m = l), (g = "<"), (y = "<="));
            break;
        default:
            throw TypeError('Must provide a hilo val of "<" or ">"');
    }
    if (s(e, t, f)) return !1;
    for (let r = 0; r < t.set.length; ++r) {
        let n = t.set[r],
            o = null,
            s = null;
        if (
            (n.forEach((e) => {
                (e.semver === a && (e = new i(">=0.0.0")),
                    (o = o || e),
                    (s = s || e),
                    h(e.semver, o.semver, f) ? (o = e) : m(e.semver, s.semver, f) && (s = e));
            }),
            o.operator === g ||
                o.operator === y ||
                ((!s.operator || s.operator === g) && p(e, s.semver)) ||
                (s.operator === y && m(e, s.semver)))
        )
            return !1;
    }
    return !0;
};
