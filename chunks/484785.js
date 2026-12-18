var r = n(491238),
    i = n(879995),
    a = n(149758),
    o = n(850666),
    u = n(886154),
    s = n(18352),
    l = r ? r.prototype : void 0,
    c = l ? l.valueOf : void 0;
e.exports = function (e, t, n, r, l, f, d) {
    switch (n) {
        case "[object DataView]":
            if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) break;
            ((e = e.buffer), (t = t.buffer));
        case "[object ArrayBuffer]":
            if (e.byteLength != t.byteLength || !f(new i(e), new i(t))) break;
            return !0;
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
            return a(+e, +t);
        case "[object Error]":
            return e.name == t.name && e.message == t.message;
        case "[object RegExp]":
        case "[object String]":
            return e == t + "";
        case "[object Map]":
            var h = u;
        case "[object Set]":
            var p = 1 & r;
            if ((h || (h = s), e.size != t.size && !p)) break;
            var m = d.get(e);
            if (m) return m == t;
            ((r |= 2), d.set(e, t));
            var y = o(h(e), h(t), r, l, f, d);
            return (d.delete(e), y);
        case "[object Symbol]":
            if (c) return c.call(e) == c.call(t);
    }
    return !1;
};
