var r = n(839645),
    a = n(257309),
    o = n(358532),
    i = n(527728),
    u = n(606752);
function l(e) {
    var t = -1,
        n = null == e ? 0 : e.length;
    for (this.clear(); ++t < n;) {
        var r = e[t];
        this.set(r[0], r[1]);
    }
}
((l.prototype.clear = r),
    (l.prototype.delete = a),
    (l.prototype.get = o),
    (l.prototype.has = i),
    (l.prototype.set = u),
    (e.exports = l));
