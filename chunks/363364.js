var n = r(315646),
    i = r(741623),
    a = function (e, t, r) {
        for (var n, i = e; null != (n = i.next); i = n)
            if (n.key === t) return ((i.next = n.next), r || ((n.next = e.next), (e.next = n)), n);
    },
    o = function (e, t) {
        if (e) {
            var r = a(e, t);
            return r && r.value;
        }
    },
    s = function (e, t, r) {
        var n = a(e, t);
        n ? (n.value = r) : (e.next = { key: t, next: e.next, value: r });
    },
    l = function (e, t) {
        if (e) return a(e, t, !0);
    };
e.exports = function () {
    var e,
        t = {
            assert: function (e) {
                if (!t.has(e)) throw new i("Side channel does not contain " + n(e));
            },
            delete: function (t) {
                var r = e && e.next,
                    n = l(e, t);
                return (n && r && r === n && (e = void 0), !!n);
            },
            get: function (t) {
                return o(e, t);
            },
            has: function (t) {
                var r;
                return !!(r = e) && !!a(r, t);
            },
            set: function (t, r) {
                (e || (e = { next: void 0 }), s(e, t, r));
            },
        };
    return t;
};
