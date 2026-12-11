var r = n(524287),
    i = n(40956),
    a = n(424478);
e.exports = function (e) {
    return "function" != typeof e.constructor || a(e) ? {} : r(i(e));
};
