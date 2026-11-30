var r = n(574151);
e.exports = function (e, t) {
    if (e !== t) {
        var n = void 0 !== e,
            a = null === e,
            o = e == e,
            i = r(e),
            u = void 0 !== t,
            l = null === t,
            s = t == t,
            c = r(t);
        if ((!l && !c && !i && e > t) || (i && u && s && !l && !c) || (a && u && s) || (!n && s) || !o) return 1;
        if ((!a && !i && !c && e < t) || (c && n && o && !a && !i) || (l && n && o) || (!u && o) || !s) return -1;
    }
    return 0;
};
