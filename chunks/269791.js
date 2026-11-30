var r = n(424478),
    a = n(566205),
    o = Object.prototype.hasOwnProperty;
e.exports = function (e) {
    if (!r(e)) return a(e);
    var t = [];
    for (var n in Object(e)) o.call(e, n) && "constructor" != n && t.push(n);
    return t;
};
