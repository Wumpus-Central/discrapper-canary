e.exports = function (e, t, n, i, a, o) {
    var s,
        l,
        u,
        c,
        d = [],
        f = n.type;
    if (
        ("keypress" !== f ||
            (n.code && "Arrow" === n.code.slice(0, 5)) ||
            (this.callbacks["any-character"] || []).forEach(function (e) {
                d.push(e);
            }),
        !this.callbacks[e])
    )
        return d;
    for (u = r(921194), "keyup" === f && u(e) && (t = [e]), s = 0; s < this.callbacks[e].length; ++s)
        if (
            ((l = this.callbacks[e][s]), i || !l.seq || this.sequenceLevels[l.seq] === l.level) &&
            f === l.action &&
            ((c = r(135926)), ("keypress" === f && !n.metaKey && !n.ctrlKey) || c(t, l.modifiers))
        ) {
            var p = !i && l.combo === a,
                h = i && l.seq === i && l.level === o;
            ((p || h) && this.callbacks[e].splice(s, 1), d.push(l));
        }
    return d;
};
