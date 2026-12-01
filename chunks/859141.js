e.exports = function (e, t, r, n) {
    var i = r ? r.call(n, e, t) : void 0;
    if (void 0 !== i) return !!i;
    if (e === t) return !0;
    if ("object" != typeof e || !e || "object" != typeof t || !t) return !1;
    var a = Object.keys(e),
        o = Object.keys(t);
    if (a.length !== o.length) return !1;
    for (var s = Object.prototype.hasOwnProperty.bind(t), l = 0; l < a.length; l++) {
        var u = a[l];
        if (!s(u)) return !1;
        var c = e[u],
            d = t[u];
        if (!1 === (i = r ? r.call(n, c, d, u) : void 0) || (void 0 === i && c !== d)) return !1;
    }
    return !0;
};
