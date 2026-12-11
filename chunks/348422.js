var r = n(49197),
    i = n(539405),
    a = n(593620),
    o = n(805760),
    u = n(233872);
function s(e) {
    var t = -1,
        n = null == e ? 0 : e.length;
    for (this.clear(); ++t < n;) {
        var r = e[t];
        this.set(r[0], r[1]);
    }
}
((s.prototype.clear = r),
    (s.prototype.delete = i),
    (s.prototype.get = a),
    (s.prototype.has = o),
    (s.prototype.set = u),
    (e.exports = s));
