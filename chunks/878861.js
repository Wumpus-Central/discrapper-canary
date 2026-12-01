var n = r(744784);
function i(e) {
    ((this.data = e), (this.left = null), (this.right = null), (this.red = !0));
}
function a(e) {
    ((this._root = null), (this._comparator = e), (this.size = 0));
}
function o(e) {
    return null !== e && e.red;
}
function s(e, t) {
    var r = e.get_child(!t);
    return (e.set_child(!t, r.get_child(t)), r.set_child(t, e), (e.red = !0), (r.red = !1), r);
}
function l(e, t) {
    return (e.set_child(!t, s(e.get_child(!t), !t)), s(e, t));
}
((i.prototype.get_child = function (e) {
    return e ? this.right : this.left;
}),
    (i.prototype.set_child = function (e, t) {
        e ? (this.right = t) : (this.left = t);
    }),
    (a.prototype = new n()),
    (a.prototype.insert = function (e) {
        var t = !1;
        if (null === this._root) ((this._root = new i(e)), (t = !0), this.size++);
        else {
            var r = new i(void 0),
                n = 0,
                a = 0,
                u = null,
                c = r,
                d = null,
                f = this._root;
            for (c.right = this._root; ;) {
                if (
                    (null === f
                        ? ((f = new i(e)), d.set_child(n, f), (t = !0), this.size++)
                        : o(f.left) && o(f.right) && ((f.red = !0), (f.left.red = !1), (f.right.red = !1)),
                    o(f) && o(d))
                ) {
                    var p = c.right === u;
                    f === d.get_child(a) ? c.set_child(p, s(u, !a)) : c.set_child(p, l(u, !a));
                }
                var h = this._comparator(f.data, e);
                if (0 === h) break;
                ((a = n), (n = h < 0), null !== u && (c = u), (u = d), (d = f), (f = f.get_child(n)));
            }
            this._root = r.right;
        }
        return ((this._root.red = !1), t);
    }),
    (a.prototype.remove = function (e) {
        if (null === this._root) return !1;
        var t = new i(void 0),
            r = t;
        r.right = this._root;
        for (var n = null, a = null, u = null, c = 1; null !== r.get_child(c);) {
            var d = c;
            ((a = n), (n = r), (r = r.get_child(c)));
            var f = this._comparator(e, r.data);
            if (((c = f > 0), 0 === f && (u = r), !o(r) && !o(r.get_child(c)))) {
                if (o(r.get_child(!c))) {
                    var p = s(r, c);
                    (n.set_child(d, p), (n = p));
                } else if (!o(r.get_child(!c))) {
                    var h = n.get_child(!d);
                    if (null !== h)
                        if (o(h.get_child(!d)) || o(h.get_child(d))) {
                            var m = a.right === n;
                            o(h.get_child(d)) ? a.set_child(m, l(n, d)) : o(h.get_child(!d)) && a.set_child(m, s(n, d));
                            var g = a.get_child(m);
                            ((g.red = !0), (r.red = !0), (g.left.red = !1), (g.right.red = !1));
                        } else ((n.red = !1), (h.red = !0), (r.red = !0));
                }
            }
        }
        return (
            null !== u && ((u.data = r.data), n.set_child(n.right === r, r.get_child(null === r.left)), this.size--),
            (this._root = t.right),
            null !== this._root && (this._root.red = !1),
            null !== u
        );
    }),
    (e.exports = a));
