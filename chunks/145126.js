var r = n(301837),
    i = n(397933),
    a = n(937524),
    o = n(615072),
    u = n(88496);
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
