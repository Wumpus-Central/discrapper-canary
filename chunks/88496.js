var r = n(309366);
e.exports = function (e, t) {
    var n = this.__data__,
        a = r(n, e);
    return (a < 0 ? (++this.size, n.push([e, t])) : (n[a][1] = t), this);
};
