t.extend = function (e) {
    var t,
        n,
        i,
        a,
        o = Array.prototype.slice.call(arguments, 1);
    for (t = 0, n = o.length; t < n; t += 1) if ((i = o[t])) for (a in i) r.call(i, a) && (e[a] = i[a]);
    return e;
};
var r = Object.prototype.hasOwnProperty;
t.hop = r;
