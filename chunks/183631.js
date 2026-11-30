e = n.nmd(e);
var r = n(27650),
    a = t && !t.nodeType && t,
    o = a && e && !e.nodeType && e,
    i = o && o.exports === a ? r.Buffer : void 0,
    u = i ? i.allocUnsafe : void 0;
e.exports = function (e, t) {
    if (t) return e.slice();
    var n = e.length,
        r = u ? u(n) : new e.constructor(n);
    return (e.copy(r), r);
};
