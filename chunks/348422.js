var r = n(49197),
    a = n(539405),
    o = n(593620),
    i = n(805760),
    u = n(233872);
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
