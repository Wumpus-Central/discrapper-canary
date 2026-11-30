var r = n(309366),
    a = Array.prototype.splice;
e.exports = function (e) {
    var t = this.__data__,
        n = r(t, e);
    return !(n < 0) && (n == t.length - 1 ? t.pop() : a.call(t, n, 1), --this.size, !0);
};
