var r = e(185060),
    s = e(762479),
    a = /[&<>"']/g,
    c = RegExp(a.source);
p.exports = function (p) {
    return (p = s(p)) && c.test(p) ? p.replace(a, r) : p;
};
