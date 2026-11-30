var r = n(491238),
    a = n(879995),
    o = n(86177),
    i = n(850666),
    u = n(886154),
    l = n(18352),
    s = r ? r.prototype : void 0,
    c = s ? s.valueOf : void 0;
e.exports = function (e, t, n, r, s, f, d) {
    switch (n) {
        case "[object DataView]":
            if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) break;
            ((e = e.buffer), (t = t.buffer));
        case "[object ArrayBuffer]":
            if (e.byteLength != t.byteLength || !f(new a(e), new a(t))) break;
            return !0;
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
            return o(+e, +t);
        case "[object Error]":
            return e.name == t.name && e.message == t.message;
        case "[object RegExp]":
        case "[object String]":
            return e == t + "";
        case "[object Map]":
            var h = u;
        case "[object Set]":
            var p = 1 & r;
            if ((h || (h = l), e.size != t.size && !p)) break;
            var y = d.get(e);
            if (y) return y == t;
            ((r |= 2), d.set(e, t));
            var m = i(h(e), h(t), r, s, f, d);
            return (d.delete(e), m);
        case "[object Symbol]":
            if (c) return c.call(e) == c.call(t);
    }
    return !1;
};
