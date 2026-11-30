var r = n(249297),
    a = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    o = /\\(\\)?/g;
e.exports = r(function (e) {
    var t = [];
    return (
        46 === e.charCodeAt(0) && t.push(""),
        e.replace(a, function (e, n, r, a) {
            t.push(r ? a.replace(o, "$1") : n || e);
        }),
        t
    );
});
