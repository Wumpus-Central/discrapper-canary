e = n.nmd(e);
var r = n(20683),
    a = t && !t.nodeType && t,
    o = a && e && !e.nodeType && e,
    i = o && o.exports === a && r.process,
    u = (function () {
        try {
            var e = o && o.require && o.require("util").types;
            if (e) return e;
            return i && i.binding && i.binding("util");
        } catch (e) {}
    })();
e.exports = u;
