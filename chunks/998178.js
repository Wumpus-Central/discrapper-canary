var r = n(413053),
    a = n(86177),
    o = Object.prototype.hasOwnProperty;
e.exports = function (e, t, n) {
    var i = e[t];
    (o.call(e, t) && a(i, n) && (void 0 !== n || t in e)) || r(e, t, n);
};
