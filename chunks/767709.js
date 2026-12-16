var n = e(739305),
    o = e(410323),
    a = e(514575),
    i = e(412405),
    f = n.aTypedArray,
    p = n.getTypedArrayConstructor,
    y = n.exportTypedArrayMethod,
    u = o(n.TypedArrayPrototype.sort);
y("toSorted", function (r) {
    void 0 !== r && a(r);
    var t = f(this);
    return u(i(p(t), t), r);
});
