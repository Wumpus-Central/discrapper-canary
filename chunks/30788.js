var r = n(980320),
    a = n(424478),
    o = n(188046),
    i = Object.prototype.hasOwnProperty;
e.exports = function (e) {
    if (!r(e)) return o(e);
    var t = a(e),
        n = [];
    for (var u in e) ("constructor" == u && (t || !i.call(e, u))) || n.push(u);
    return n;
};
