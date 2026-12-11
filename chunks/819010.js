var r = n(145126),
    i = n(629638),
    a = n(472822);
e.exports = function (e, t) {
    var n = this.__data__;
    if (n instanceof r) {
        var o = n.__data__;
        if (!i || o.length < 199) return (o.push([e, t]), (this.size = ++n.size), this);
        n = this.__data__ = new a(o);
    }
    return (n.set(e, t), (this.size = n.size), this);
};
