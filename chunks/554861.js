var r = n(574151);
e.exports = function (e, t) {
    if (e !== t) {
        var n = void 0 !== e,
            i = null === e,
            a = e == e,
            o = r(e),
            u = void 0 !== t,
            s = null === t,
            l = t == t,
            c = r(t);
        if ((!s && !c && !o && e > t) || (o && u && l && !s && !c) || (i && u && l) || (!n && l) || !a) return 1;
        if ((!i && !o && !c && e < t) || (c && n && a && !i && !o) || (s && n && a) || (!u && a) || !l) return -1;
    }
    return 0;
};
