var r = n(980320),
    i = n(424478),
    a = n(188046),
    o = Object.prototype.hasOwnProperty;
e.exports = function (e) {
    if (!r(e)) return a(e);
    var t = i(e),
        n = [];
    for (var u in e) ("constructor" == u && (t || !o.call(e, u))) || n.push(u);
    return n;
};
