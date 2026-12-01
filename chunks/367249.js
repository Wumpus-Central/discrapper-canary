let n = r(864886);
e.exports = (e, t, r, i, a) => {
    "string" == typeof r && ((a = i), (i = r), (r = void 0));
    try {
        return new n(e instanceof n ? e.version : e, r).inc(t, i, a).version;
    } catch (e) {
        return null;
    }
};
