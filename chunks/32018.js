let n = r(864886),
    i = r(74509);
e.exports = (e, t, r) => {
    let a = null,
        o = null,
        s = null;
    try {
        s = new i(t, r);
    } catch (e) {
        return null;
    }
    return (
        e.forEach((e) => {
            s.test(e) && (!a || -1 === o.compare(e)) && (o = new n((a = e), r));
        }),
        a
    );
};
