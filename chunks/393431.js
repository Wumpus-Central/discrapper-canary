var n = e(739305),
    o = e(503199),
    a = e(120394),
    i = n.aTypedArray;
(0, n.exportTypedArrayMethod)("at", function (r) {
    var t = i(this),
        e = o(t),
        n = a(r),
        f = n >= 0 ? n : e + n;
    return f < 0 || f >= e ? void 0 : t[f];
});
