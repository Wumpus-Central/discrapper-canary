e = n.nmd(e);
var r = n(27650),
    i = t && !t.nodeType && t,
    a = i && e && !e.nodeType && e,
    o = a && a.exports === i ? r.Buffer : void 0,
    u = o ? o.allocUnsafe : void 0;
e.exports = function (e, t) {
    if (t) return e.slice();
    var n = e.length,
        r = u ? u(n) : new e.constructor(n);
    return (e.copy(r), r);
};
