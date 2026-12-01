e.exports = function (e, t, n) {
    var i,
        a,
        o,
        s,
        l = {},
        u = 0,
        c = !1;
    for (i = this.getMatches(e, t, n), a = 0; a < i.length; ++a) i[a].seq && (u = Math.max(u, i[a].level));
    for (a = 0; a < i.length; ++a) {
        if (i[a].seq) {
            if (i[a].level !== u) continue;
            ((c = !0), (l[i[a].seq] = 1), this.fireCallback(i[a].callback, n, i[a].combo, i[a].seq));
            continue;
        }
        c || this.fireCallback(i[a].callback, n, i[a].combo);
    }
    ((s = "keypress" === n.type && this.ignoreNextKeypress),
        (o = r(921194)),
        n.type !== this.nextExpectedAction || o(e) || s || this.resetSequences(l),
        (this.ignoreNextKeypress = c && "keydown" === n.type));
};
