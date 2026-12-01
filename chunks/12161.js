var n = r(439619),
    i = r(906046),
    a = r(315646),
    o = r(741623),
    s = n("%Map%", !0),
    l = i("Map.prototype.get", !0),
    u = i("Map.prototype.set", !0),
    c = i("Map.prototype.has", !0),
    d = i("Map.prototype.delete", !0),
    f = i("Map.prototype.size", !0);
e.exports =
    !!s &&
    function () {
        var e,
            t = {
                assert: function (e) {
                    if (!t.has(e)) throw new o("Side channel does not contain " + a(e));
                },
                delete: function (t) {
                    if (e) {
                        var r = d(e, t);
                        return (0 === f(e) && (e = void 0), r);
                    }
                    return !1;
                },
                get: function (t) {
                    if (e) return l(e, t);
                },
                has: function (t) {
                    return !!e && c(e, t);
                },
                set: function (t, r) {
                    (e || (e = new s()), u(e, t, r));
                },
            };
        return t;
    };
