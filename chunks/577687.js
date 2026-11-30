var r = n(541725),
    a = /^\s+/;
e.exports = function (e) {
    return e ? e.slice(0, r(e) + 1).replace(a, "") : e;
};
