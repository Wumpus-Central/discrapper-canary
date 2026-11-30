var r = n(524287),
    a = n(40956),
    o = n(424478);
e.exports = function (e) {
    return "function" != typeof e.constructor || o(e) ? {} : r(a(e));
};
