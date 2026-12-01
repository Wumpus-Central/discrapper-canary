e.exports = function (e, t) {
    var n,
        i,
        a,
        o,
        s,
        l,
        u = [];
    for (n = r(246734)(e), o = r(976617), s = r(577360), l = r(921194), a = 0; a < n.length; ++a)
        (o[(i = n[a])] && (i = o[i]),
            t && "keypress" !== t && s[i] && ((i = s[i]), u.push("shift")),
            l(i) && u.push(i));
    return ((t = this.pickBestAction(i, u, t)), { key: i, modifiers: u, action: t });
};
