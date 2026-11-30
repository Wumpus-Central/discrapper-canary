var o = e(491238),
    n = Object.prototype,
    c = n.hasOwnProperty,
    i = n.toString,
    p = o ? o.toStringTag : void 0;
t.exports = function (t) {
    var r = c.call(t, p),
        e = t[p];
    try {
        t[p] = void 0;
        var o = !0;
    } catch (t) {}
    var n = i.call(t);
    return (o && (r ? (t[p] = e) : delete t[p]), n);
};
