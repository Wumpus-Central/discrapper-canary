r.exports = function (r, t, n) {
    switch (n.length) {
        case 0:
            return r.call(t);
        case 1:
            return r.call(t, n[0]);
        case 2:
            return r.call(t, n[0], n[1]);
        case 3:
            return r.call(t, n[0], n[1], n[2]);
    }
    return r.apply(t, n);
};
