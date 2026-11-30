var r = n(145126),
    a = n(629638),
    o = n(472822);
e.exports = function (e, t) {
    var n = this.__data__;
    if (n instanceof r) {
        var i = n.__data__;
        if (!a || i.length < 199) return (i.push([e, t]), (this.size = ++n.size), this);
        n = this.__data__ = new o(i);
    }
    return (n.set(e, t), (this.size = n.size), this);
};
