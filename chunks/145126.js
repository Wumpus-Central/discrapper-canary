var r = n(301837),
    a = n(397933),
    o = n(937524),
    i = n(615072),
    u = n(88496);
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
